import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { LevelCode, Profile } from '../types/database';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  isAdmin: boolean;
  isConfigured: boolean;
  signUp: (input: {
    email: string;
    password: string;
    fullName: string;
    currentLevel?: LevelCode;
    learningGoal?: string;
  }) => Promise<{ error: string | null; needsEmailConfirmation?: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  updateProfile: (updates: {
    full_name?: string;
    display_name?: string;
    current_level?: LevelCode;
    learning_goal?: string;
  }) => Promise<{ error: string | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const loadProfile = async (userId: string) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (!error && data) {
      setProfile(data as Profile);
    }
  };

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await loadProfile(data.session.user.id);
      }
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        await loadProfile(nextSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signUp: AuthContextValue['signUp'] = async ({
    email,
    password,
    fullName,
    currentLevel = 'A1',
    learningGoal = 'Everyday communication',
  }) => {
    if (!supabase) {
      return { error: 'Authentication service is not configured yet.' };
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          display_name: fullName || email.split('@')[0],
          current_level: currentLevel,
        },
        emailRedirectTo: `${window.location.origin}/auth`,
      },
    });

    if (error) return { error: error.message };

    if (data.user && data.session) {
      await supabase
        .from('profiles')
        .update({
          full_name: fullName,
          display_name: fullName || email.split('@')[0],
          current_level: currentLevel,
          learning_goal: learningGoal,
        })
        .eq('id', data.user.id);
      await loadProfile(data.user.id);
    }

    return {
      error: null,
      needsEmailConfirmation: Boolean(data.user && !data.session),
    };
  };

  const signIn: AuthContextValue['signIn'] = async (email, password) => {
    if (!supabase) {
      return { error: 'Authentication service is not configured yet.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data.user) await loadProfile(data.user.id);
    return { error: null };
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  const sendPasswordReset: AuthContextValue['sendPasswordReset'] = async (email) => {
    if (!supabase) {
      return { error: 'Authentication service is not configured yet.' };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return { error: error ? error.message : null };
  };

  const updatePassword: AuthContextValue['updatePassword'] = async (newPassword) => {
    if (!supabase) {
      return { error: 'Authentication service is not configured yet.' };
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return { error: error ? error.message : null };
  };

  const updateProfile: AuthContextValue['updateProfile'] = async (updates) => {
    if (!supabase || !user) {
      return { error: 'You must be logged in to update your profile.' };
    }
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: updates.full_name,
        display_name: updates.display_name,
        current_level: updates.current_level,
        learning_goal: updates.learning_goal,
      })
      .eq('id', user.id);

    if (error) return { error: error.message };
    await loadProfile(user.id);
    return { error: null };
  };

  const refreshProfile = async () => {
    if (user) {
      await loadProfile(user.id);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        isAdmin: profile?.role === 'admin',
        isConfigured: isSupabaseConfigured,
        signUp,
        signIn,
        signOut,
        sendPasswordReset,
        updatePassword,
        updateProfile,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
