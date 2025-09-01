import React from 'react';
import Header from '../components/Header';
import SignupForm from '../components/SignupForm';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <SignupForm />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;