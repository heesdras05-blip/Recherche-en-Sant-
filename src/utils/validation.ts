import type { FormData, FormErrors } from '../types/form';

export const validateForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};

  // Validation du prénom
  if (!data.firstName.trim()) {
    errors.firstName = 'Le prénom est requis';
  } else if (data.firstName.length < 2) {
    errors.firstName = 'Le prénom doit contenir au moins 2 caractères';
  }

  // Validation du nom
  if (!data.lastName.trim()) {
    errors.lastName = 'Le nom est requis';
  } else if (data.lastName.length < 2) {
    errors.lastName = 'Le nom doit contenir au moins 2 caractères';
  }

  // Validation de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = 'L\'email est requis';
  } else if (!emailRegex.test(data.email)) {
    errors.email = 'Format d\'email invalide';
  }

  // Validation du mot de passe
  if (!data.password) {
    errors.password = 'Le mot de passe est requis';
  } else if (data.password.length < 8) {
    errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(data.password)) {
    errors.password = 'Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre';
  }

  // Validation de la confirmation du mot de passe
  if (!data.confirmPassword) {
    errors.confirmPassword = 'La confirmation du mot de passe est requise';
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas';
  }

  return errors;
};

export const validateField = (name: string, value: string, allData?: FormData): string => {
  switch (name) {
    case 'firstName':
      if (!value.trim()) return 'Le prénom est requis';
      if (value.length < 2) return 'Le prénom doit contenir au moins 2 caractères';
      break;
    case 'lastName':
      if (!value.trim()) return 'Le nom est requis';
      if (value.length < 2) return 'Le nom doit contenir au moins 2 caractères';
      break;
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return 'L\'email est requis';
      if (!emailRegex.test(value)) return 'Format d\'email invalide';
      break;
    case 'password':
      if (!value) return 'Le mot de passe est requis';
      if (value.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères';
      if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
        return 'Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre';
      }
      break;
    case 'confirmPassword':
      if (!value) return 'La confirmation du mot de passe est requise';
      if (allData && value !== allData.password) return 'Les mots de passe ne correspondent pas';
      break;
  }
  return '';
};