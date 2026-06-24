import { AppProvider } from '@/lib/context/app-context';
import { Sidebar } from '@/components/app/Sidebar';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

import { AppShell } from '@/components/app-shell';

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

  if (needsOnboarding) {
    return (
      <AppProvider>
        <div className="flex h-screen bg-background overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {children}
          </div>
        </div>
      </AppProvider>
    );
  }

  return (
    <AppProvider>
      <AppShell>
        {children}
      </AppShell>
    </AppProvider>
  );
}
