import { Dashboard } from '@/components/dashboard';
import { getAnalyticsSummary } from '@/lib/services/invoice-service';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic'; // ensure real-time data fetching

export default async function OverviewPage() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/auth/sign-in');

  const { data: orgMember } = await sb.from('organization_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)
    .single();
  
  let summary = null;
  if (orgMember) {
    summary = await getAnalyticsSummary(orgMember.org_id);
  }

  return <Dashboard summary={summary as any} />;
}
