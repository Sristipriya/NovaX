import { AppProvider } from '@/lib/context/app-context';
import { Sidebar } from '@/components/app/Sidebar';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/auth/sign-in');

  // Check if user has completed onboarding (has an org)
  const { data: membership } = await supabase
    .from('organization_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)
    .single();

  const needsOnboarding = !membership;

  return (
    <AppProvider>
      <div className="flex h-screen bg-navy-950 overflow-hidden">
        {!needsOnboarding && <Sidebar />}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {children}
        </div>
      </div>
    </AppProvider>
  );
}
