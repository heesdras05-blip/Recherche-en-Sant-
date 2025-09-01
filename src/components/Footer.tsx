import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white/80 backdrop-blur-md border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">InscriptionPro</h3>
            <p className="text-gray-600 leading-relaxed">
              La plateforme moderne et sécurisée pour gérer vos inscriptions en toute simplicité.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Liens utiles</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-600">
              <li>support@inscriptionpro.com</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; 2025 InscriptionPro. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;