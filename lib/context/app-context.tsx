'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import type { Organization, Workspace, Profile } from '@/lib/types/domain';

interface AppContextValue {
  user: User | null; profile: Profile | null;
  currentOrg: Organization | null; currentWorkspace: Workspace | null;
  organizations: Organization[]; isLoading: boolean;
  setCurrentOrg: (org: Organization) => void;
  setCurrentWorkspace: (ws: Workspace) => void;
  refreshOrgs: () => Promise<void>;
  signOut: () => Promise<void>;
}
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [currentOrg, setCurrentOrg] = useState<Organization | null>(null);
  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  const loadUserData = useCallback(async (userId: string) => {
    const { data: p } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (p) setProfile(p as Profile);
    const { data: m } = await supabase.from('organization_members').select('org_id, organizations(*)').eq('user_id', userId);
    const orgs = (m??[]).map((r: {organizations: unknown}) => r.organizations as Organization);
    setOrganizations(orgs);
    if (orgs.length > 0) {
      setCurrentOrg(orgs[0]);
      const { data: ws } = await supabase.from('workspaces').select('*').eq('org_id', orgs[0].id).limit(1).single();
      if (ws) setCurrentWorkspace(ws as Workspace);
    }
  }, [supabase]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) loadUserData(user.id).finally(() => setIsLoading(false));
      else setIsLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      if (session?.user) loadUserData(session.user.id);
      else { setProfile(null); setOrganizations([]); setCurrentOrg(null); setCurrentWorkspace(null); }
    });
    return () => subscription.unsubscribe();
  }, [loadUserData, supabase.auth]);

  const refreshOrgs = useCallback(async () => { if (user) await loadUserData(user.id); }, [user, loadUserData]);
  const signOut = useCallback(async () => { await supabase.auth.signOut(); }, [supabase.auth]);

  return (
    <AppContext.Provider value={{ user, profile, currentOrg, currentWorkspace, organizations, isLoading, setCurrentOrg, setCurrentWorkspace, refreshOrgs, signOut }}>
      {children}
    </AppContext.Provider>
  );
}
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
