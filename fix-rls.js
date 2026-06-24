const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://postgres:1912Divyanshu@@db.ffmmqfmcckxybpawwpnk.supabase.co:5432/postgres',
});

async function run() {
  try {
    await client.connect();
    
    // Drop the old policy and create the new one
    await client.query(`
      DROP POLICY IF EXISTS "orgs: member select" ON public.organizations;
      CREATE POLICY "orgs: member select" ON public.organizations FOR SELECT USING (public.is_org_member(id) OR owner_id = auth.uid());
    `);
    
    console.log('RLS Policy updated successfully.');
  } catch (err) {
    console.error('Error updating policy', err);
  } finally {
    await client.end();
  }
}

run();
