import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const supabase = createClient()
    const body = await request.json()
    
    // Generate a unique 8-character link ID
    const link_id = Math.random().toString(36).substring(2, 10)

    const { data, error } = await supabase
      .from('payment_links')
      .insert([
        {
          link_id: link_id,
          amount: body.amount,
          description: body.description,
          private_settlement: body.private_settlement,
          wallet_address: body.wallet_address || 'G_DEMO_ADDRESS',
          customer_info: body.customer_info || null,
          metadata: body.metadata ? { note: body.metadata } : null,
          currency: 'XLM' // Hardcoded for now based on UI
        }
      ])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    console.error('Error creating payment link:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
