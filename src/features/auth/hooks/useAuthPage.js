import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/useAuthStore';
import { useUiStore } from '../../../store/useUiStore';
import {
  isAuthConfigured,
  sendPasswordReset,
  sessionFromRecoveryUrl,
  signUp,
  toSession,
  updatePassword,
} from '../authClient';
import { resolveReturnPath, validateAuthForm } from '../utils/authFormHelpers';

const DEMO_CREDENTIALS = {
  email: 'demo@nexus-admin.app',
  password: 'DemoUser@2026!',
};

export function useAuthPage(mode) {
  const signIn = useAuthStore((s) => s.signIn);
  const session = useAuthStore((s) => s.session);
  const setSession = useAuthStore((s) => s.setSession);
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const navigate = useNavigate();
  const location = useLocation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [recoverySession, setRecoverySession] = useState(() => sessionFromRecoveryUrl());

  useEffect(() => {
    if (recoverySession) setSession(recoverySession);
  }, [recoverySession, setSession]);

  useEffect(() => {
    if (mode === 'reset-password' && !recoverySession && !session) {
      setError('This password reset link is missing or expired. Request a new one to continue.');
    }
  }, [mode, recoverySession, session]);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    const validationMessage = validateAuthForm({
      mode,
      fullName,
      email,
      password,
      confirmPassword,
    });
    if (validationMessage) return setError(validationMessage);
    if (!isAuthConfigured) {
      return setError(
        'Authentication is not configured yet. Add the Supabase URL and anon key to .env.local.',
      );
    }
    setBusy(true);
    try {
      if (mode === 'sign-in') {
        await signIn(email.trim(), password);
        navigate(resolveReturnPath(location.state?.from), { replace: true });
      } else if (mode === 'sign-up') {
        const result = await signUp(email.trim(), password, fullName.trim());
        if (result.access_token && result.refresh_token && result.user) {
          setSession(toSession(result));
          navigate('/overview', { replace: true });
        } else {
          setNotice('Account created. Check your inbox to confirm your email, then sign in.');
        }
      } else if (mode === 'forgot-password') {
        await sendPasswordReset(email.trim());
        setNotice('If an account exists for this email, a password reset link is on its way.');
      } else {
        const activeSession = recoverySession ?? session;
        if (!activeSession)
          throw new Error('This reset link has expired. Request another reset email.');
        setSession(await updatePassword(activeSession, password));
        window.history.replaceState(null, '', '/reset-password');
        setRecoverySession(null);
        setNotice('Your password has been updated. You can now continue to your dashboard.');
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  }

  function fillDemoDetails() {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError('');
    setNotice('');
  }

  return {
    fullName,
    setFullName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    showPassword,
    setShowPassword,
    busy,
    error,
    notice,
    theme,
    toggleTheme,
    submit,
    fillDemoDetails,
    canSubmitReset: mode === 'reset-password' && !recoverySession && !session,
  };
}
