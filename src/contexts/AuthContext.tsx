import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, type AuthUser, type UserRole } from '../lib/supabase';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, role: UserRole) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  hasRole: (roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch role details for doctor, nurse, etc.
  const fetchUserDetails = async (userId: string) => {
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (userError || !userData) {
      console.error('Error fetching user:', userError);
      return null;
    }

    let roleDetails = null;
    const roleTables: Record<string, string> = {
      doctor: 'doctors',
      nurse: 'nurses',
      chemist: 'chemists',
      attendant: 'attendants',
      patient: 'patients',
    };

    const table = roleTables[userData.role];
    if (table) {
      const { data: roleData } = await supabase
        .from(table)
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      roleDetails = roleData;
    }

    return { ...userData, roleDetails };
  };

  // 🔹 Watch for auth state changes
  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      (async () => {
        if (session?.user) {
          const userDetails = await fetchUserDetails(session.user.id);
          setUser(userDetails);
        } else {
          setUser(null);
        }
        setLoading(false);
      })();
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const userDetails = await fetchUserDetails(session.user.id);
        setUser(userDetails);
      }
      setLoading(false);
    });
  }, []);

  // 🔹 Sign In existing user
  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    if (data.user) {
      const userDetails = await fetchUserDetails(data.user.id);
      setUser(userDetails);
    }
  };

  // 🔹 Sign Up new user
  const signUp = async (email: string, password: string, fullName: string, role: UserRole) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role },
      },
    });

    if (error) throw error;

    if (data.user) {
      // Insert into custom `users` table
      const { error: insertError } = await supabase.from('users').insert([
        { id: data.user.id, email, full_name: fullName, role },
      ]);

      if (insertError) console.error('User table insert error:', insertError);
      const userDetails = await fetchUserDetails(data.user.id);
      setUser(userDetails);
    }
  };

  // 🔹 Send Reset Password Email
  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  // 🔹 Sign Out
  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // 🔹 Role-based access
  const hasRole = (roles: UserRole[]) => (user ? roles.includes(user.role) : false);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        signIn,
        signUp,
        resetPassword,
        signOut,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 🔹 Hook to access auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
