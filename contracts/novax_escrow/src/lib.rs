#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, token};

#[contracttype]
pub enum DataKey {
    EscrowState(String),
}

#[contracttype]
#[derive(Clone)]
pub struct EscrowRecord {
    pub depositor: Address,
    pub recipient: Address,
    pub arbiter: Address,
    pub asset: Address,
    pub amount: i128,
    pub status: u32, // 0 = Pending, 1 = Funded, 2 = Released, 3 = Refunded
}

#[contract]
pub struct NovaXEscrowContract;

#[contractimpl]
impl NovaXEscrowContract {
    pub fn init_escrow(
        env: Env,
        escrow_id: String,
        depositor: Address,
        recipient: Address,
        arbiter: Address,
        asset: Address,
        amount: i128,
    ) {
        depositor.require_auth();
        
        // Transfer funds to the contract
        let client = token::Client::new(&env, &asset);
        client.transfer(&depositor, &env.current_contract_address(), &amount);

        // Save escrow state
        let record = EscrowRecord {
            depositor,
            recipient,
            arbiter,
            asset,
            amount,
            status: 1, // Funded
        };
        env.storage().instance().set(&DataKey::EscrowState(escrow_id), &record);
    }

    pub fn release(env: Env, escrow_id: String) {
        let mut record: EscrowRecord = env.storage().instance().get(&DataKey::EscrowState(escrow_id.clone())).unwrap();
        
        // Either the depositor or arbiter can release funds
        if !record.depositor.has_auth() {
            record.arbiter.require_auth();
        }

        if record.status != 1 {
            panic!("Escrow not funded");
        }

        // Transfer funds to recipient
        let client = token::Client::new(&env, &record.asset);
        client.transfer(&env.current_contract_address(), &record.recipient, &record.amount);

        record.status = 2; // Released
        env.storage().instance().set(&DataKey::EscrowState(escrow_id), &record);
    }

    pub fn refund(env: Env, escrow_id: String) {
        let mut record: EscrowRecord = env.storage().instance().get(&DataKey::EscrowState(escrow_id.clone())).unwrap();
        
        // Either the recipient or arbiter can refund to the depositor
        if !record.recipient.has_auth() {
            record.arbiter.require_auth();
        }

        if record.status != 1 {
            panic!("Escrow not funded");
        }

        // Transfer funds back to depositor
        let client = token::Client::new(&env, &record.asset);
        client.transfer(&env.current_contract_address(), &record.depositor, &record.amount);

        record.status = 3; // Refunded
        env.storage().instance().set(&DataKey::EscrowState(escrow_id), &record);
    }
}
