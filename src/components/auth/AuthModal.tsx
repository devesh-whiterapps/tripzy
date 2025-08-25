import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthMode = 'login' | 'signup' | 'forgot';

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>('login');

  const titles = {
    login: 'Welcome Back',
    signup: 'Create Account',
    forgot: 'Reset Password',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={titles[mode]}
      size="sm"
    >
      {mode === 'login' && (
        <LoginForm
          onToggleMode={() => setMode('signup')}
          onForgotPassword={() => setMode('forgot')}
        />
      )}
      
      {mode === 'signup' && (
        <SignUpForm
          onToggleMode={() => setMode('login')}
        />
      )}
      
      {mode === 'forgot' && (
        <ForgotPasswordForm
          onBack={() => setMode('login')}
        />
      )}
    </Modal>
  );
}