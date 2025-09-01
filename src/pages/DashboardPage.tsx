import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import DashboardHeader from '../components/DashboardHeader';
import ProjectForm from '../components/ProjectForm';
import ProjectList from '../components/ProjectList';
import Footer from '../components/Footer';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface UserProfile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  is_active: boolean;
}

const DashboardPage: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'new' | 'projects'>('new');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
      return;
    }

    if (user) {
      // Charger le profil utilisateur
      const loadProfile = async () => {
        if (!isSupabaseConfigured()) {
          // Mode démo
          setProfile({
            id: 'demo-user',
            first_name: 'Utilisateur',
            last_name: 'Démo',
            email: user.email || 'demo@example.com',
            is_active: true
          });
          return;
        }

        const { data } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        
        if (data) {
          setProfile(data);
          if (!data.is_active) {
            navigate('/');
          }
        }
      };

      loadProfile();
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user || !profile) {
    return null;
  }

  return (
    <>
      <DashboardHeader profile={profile} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenue, {profile.first_name} !
          </h1>
          <p className="text-gray-600">
            Gérez vos projets de recherche et soumettez vos demandes à notre unité.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
          {!isSupabaseConfigured() && (
            <div className="mx-8 mt-8 mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <div className="flex items-center text-yellow-700">
                <AlertCircle className="h-5 w-5 mr-2" />
                <div>
                  <p className="text-sm font-medium">Mode démo actif</p>
                  <p className="text-xs mt-1">
                    Connectez Supabase pour activer la sauvegarde et l'envoi d'emails.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('new')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'new'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Nouveau projet
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'projects'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Mes projets
              </button>
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'new' && <ProjectForm />}
            {activeTab === 'projects' && <ProjectList />}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DashboardPage;