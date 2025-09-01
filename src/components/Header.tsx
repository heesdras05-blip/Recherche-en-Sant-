import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <UserPlus className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">InscriptionPro</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Accueil
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Connexion
            </Link>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              À propos
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;