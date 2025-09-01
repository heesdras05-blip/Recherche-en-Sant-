import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Check, AlertCircle, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ActivationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const { activateAccount } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setStatus('error');
      setMessage('Token d\'activation manquant');
      return;
    }

    const activate = async () => {
      const { success, error } = await activateAccount(token);
      
      if (success) {
        setStatus('success');
        setMessage('Votre compte a été activé avec succès !');
      } else {
        setStatus('error');
        setMessage(error?.message || 'Erreur lors de l\'activation du compte');
      }
    };

    activate();
  }, [searchParams, activateAccount]);

  return (
    <>
      <Header />
      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center">
              {status === 'loading' && (
                <>
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Activation en cours...</h2>
                  <p className="text-gray-600">Veuillez patienter pendant l'activation de votre compte.</p>
                </>
              )}

              {status === 'success' && (
                <>
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Compte activé !</h2>
                  <p className="text-gray-600 mb-6">{message}</p>
                  <Link
                    to="/login"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02]"
                  >
                    Se connecter
                  </Link>
                </>
              )}

              {status === 'error' && (
                <>
                  <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Erreur d'activation</h2>
                  <p className="text-gray-600 mb-6">{message}</p>
                  <div className="space-y-3">
                    <Link
                      to="/"
                      className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02]"
                    >
                      Créer un nouveau compte
                    </Link>
                    <Link
                      to="/login"
                      className="block text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      Déjà un compte ? Se connecter
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ActivationPage;