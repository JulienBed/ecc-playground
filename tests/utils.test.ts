import { validateEmail, validateUsername, validatePassword, validateTitle } from '../src/utils/validator';

describe('validateEmail', () => {
  it('accepts valid email', () => {
    expect(validateEmail('user@example.com').valid).toBe(true);
  });

  it('rejects empty string', () => {
    const result = validateEmail('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Email is required');
  });

  it('rejects invalid format', () => {
    expect(validateEmail('not-an-email').valid).toBe(false);
  });
});

describe('validateUsername', () => {
  it('accepts valid username', () => {
    expect(validateUsername('john_doe').valid).toBe(true);
  });

  it('rejects too short username', () => {
    const result = validateUsername('ab');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Username is too short');
  });

  it('rejects special characters', () => {
    expect(validateUsername('john doe!').valid).toBe(false);
  });
});

describe('validatePassword', () => {
  it('accepts strong password', () => {
    expect(validatePassword('SecurePass1').valid).toBe(true);
  });

  it('rejects too short password', () => {
    expect(validatePassword('Short1').valid).toBe(false);
  });

  it('rejects password without uppercase', () => {
    expect(validatePassword('nouppercase1').valid).toBe(false);
  });
});

describe('validateTitle', () => {
  it('accepts valid title', () => {
    expect(validateTitle('My Task Title').valid).toBe(true);
  });

  it('rejects empty title', () => {
    expect(validateTitle('').valid).toBe(false);
  });
});
