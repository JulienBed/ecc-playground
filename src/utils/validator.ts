// NOTE: Ce fichier contient de la duplication intentionnelle — cible pour /refactor-clean
// Les trois fonctions validateEmail, validateUsername, validatePassword
// répètent le même pattern de validation au lieu d'utiliser un helper commun.

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): ValidationResult {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }
  if (typeof email !== 'string') {
    return { valid: false, error: 'Email must be a string' };
  }
  if (email.length < 3) {
    return { valid: false, error: 'Email is too short' };
  }
  if (email.length > 254) {
    return { valid: false, error: 'Email is too long' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Email format is invalid' };
  }
  return { valid: true };
}

export function validateUsername(username: string): ValidationResult {
  if (!username) {
    return { valid: false, error: 'Username is required' };
  }
  if (typeof username !== 'string') {
    return { valid: false, error: 'Username must be a string' };
  }
  if (username.length < 3) {
    return { valid: false, error: 'Username is too short' };
  }
  if (username.length > 50) {
    return { valid: false, error: 'Username is too long' };
  }
  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(username)) {
    return { valid: false, error: 'Username format is invalid' };
  }
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { valid: false, error: 'Password is required' };
  }
  if (typeof password !== 'string') {
    return { valid: false, error: 'Password must be a string' };
  }
  if (password.length < 8) {
    return { valid: false, error: 'Password is too short' };
  }
  if (password.length > 128) {
    return { valid: false, error: 'Password is too long' };
  }
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  if (!hasUppercase || !hasNumber) {
    return { valid: false, error: 'Password format is invalid' };
  }
  return { valid: true };
}

export function validateTitle(title: string): ValidationResult {
  if (!title) {
    return { valid: false, error: 'Title is required' };
  }
  if (typeof title !== 'string') {
    return { valid: false, error: 'Title must be a string' };
  }
  if (title.length < 3) {
    return { valid: false, error: 'Title is too short' };
  }
  if (title.length > 200) {
    return { valid: false, error: 'Title is too long' };
  }
  return { valid: true };
}
