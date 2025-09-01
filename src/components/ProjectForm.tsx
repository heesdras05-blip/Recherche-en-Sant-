import React, { useState } from 'react';
import { FileText, Send, AlertCircle, Check } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const ProjectForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [documents, setDocuments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (!isSupabaseConfigured()) {
        // Mode démo - simulation de soumission réussie
        console.log('Projet soumis en mode démo:', { title, description, documents });
        setIsSuccess(true);
        setTitle('');
        setDescription('');
        setDocuments('');
        setTimeout(() => setIsSuccess(false), 5000);
        setIsSubmitting(false);
        return;
      }

      const { error } = await supabase
        .from('projects')
        .insert({
          user_id: user!.id,
          title,
          description,
          status: 'submitted',
          documents: documents ? documents.split('\n').filter(doc => doc.trim()) : []
        });

      if (error) throw error;

      // Simuler l'envoi d'email au secrétariat
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-project-notification`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          documents: documents.split('\n').filter(doc => doc.trim()),
          userEmail: user!.email
        })
      }).catch(console.error); // Ne pas bloquer si l'email échoue

      setIsSuccess(true);
      setTitle('');
      setDescription('');
      setDocuments('');
      
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la soumission du projet');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Projet soumis avec succès !</h3>
        <p className="text-gray-600 mb-4">
          Votre demande a été transmise à notre unité de recherche. Vous recevrez une réponse sous 48h.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          Soumettre un autre projet
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Nouveau projet de recherche</h3>
        <p className="text-gray-600">
          Décrivez votre projet et listez les documents nécessaires. Notre équipe vous contactera rapidement.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center text-red-700">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span className="text-sm">{error}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Titre du projet *
          </label>
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              placeholder="Ex: Étude sur l'impact environnemental..."
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description détaillée *
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
            placeholder="Décrivez votre projet de recherche, vos objectifs, la méthodologie envisagée, les résultats attendus..."
            required
          />
          <p className="mt-1 text-sm text-gray-500">
            Minimum 50 caractères ({description.length}/50)
          </p>
        </div>

        <div>
          <label htmlFor="documents" className="block text-sm font-medium text-gray-700 mb-2">
            Documents nécessaires
          </label>
          <textarea
            id="documents"
            value={documents}
            onChange={(e) => setDocuments(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
            placeholder="Listez les documents que vous souhaitez envoyer (un par ligne):&#10;- CV détaillé&#10;- Lettre de motivation&#10;- Diplômes et certifications&#10;- Portfolio ou publications"
          />
          <p className="mt-1 text-sm text-gray-500">
            Listez chaque document sur une ligne séparée. Ces informations seront transmises au secrétariat.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || description.length < 50}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:ring-4 focus:ring-blue-300 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Soumission en cours...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Soumettre le projet
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;