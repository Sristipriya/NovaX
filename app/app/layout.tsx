import { AppProvider } from '@/lib/context/app-context';
import { Sidebar } from '@/components/app/Sidebar';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

import { AppShell } from '@/components/app-shell';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/auth/sign-in');

  return (
    <AppProvider>
      <AppShell>
        {children}
      </AppShell>
    </AppProvider>
  );
}
