import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<any>;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
  activateAccount: (token: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    // Récupérer la session actuelle
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
    if (!isSupabaseConfigured()) {
      // Mode démo - simulation d'inscription réussie
      return { 
        data: { user: { id: 'demo-user', email } }, 
        error: null 
      };
    }

    try {
      // Créer l'utilisateur avec Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Générer un token d'activation unique
        const activationToken = crypto.randomUUID();
        
        // Créer le profil utilisateur
        const { error: profileError } = await supabase
          .from('user_profiles')
          .upsert({
            id: data.user.id,
            first_name: firstName,
            last_name: lastName,
            email: email,
            is_active: false,
            activation_token: activationToken
          }, {
            onConflict: 'id'
          });

        if (profileError) throw profileError;

        // Envoyer l'email d'activation via Edge Function
        await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-activation-email`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            firstName,
            lastName,
            activationToken: activationToken
          })
        });
      }

      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      // Mode démo - simulation de connexion
      if (email === 'demo@example.com' && password === 'password123') {
        return { 
          data: { user: { id: 'demo-user', email } }, 
          error: null 
        };
      } else {
        return { 
          data: null, 
          error: { message: 'Email ou mot de passe incorrect (Mode démo: demo@example.com / password123)' }
        };
      }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Vérifier si le compte est activé
      if (data.user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('is_active')
          .eq('id', data.user.id)
          .single();

        if (profile && !profile.is_active) {
          await supabase.auth.signOut();
          throw new Error('Votre compte n\'est pas encore activé. Vérifiez votre email.');
        }
      }

      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const signOut = async () => {
    if (!isSupabaseConfigured()) {
      return;
    }
    await supabase.auth.signOut();
  };

  const activateAccount = async (token: string) => {
    if (!isSupabaseConfigured()) {
      // Mode démo - simulation d'activation réussie
      return { success: true, error: null };
    }

    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({ is_active: true })
        .eq('activation_token', token)
        .select()
        .single();

      if (error) throw error;
      if (!data) throw new Error('Token d\'activation invalide');

      return { success: true, error: null };
    } catch (error) {
      return { success: false, error };
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    activateAccount,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};