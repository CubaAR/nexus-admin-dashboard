import { LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthPasswordField } from './AuthPasswordField';

const SUBMIT_LABELS = {
  'sign-in': 'Sign in',
  'sign-up': 'Create account',
  'forgot-password': 'Send reset link',
  'reset-password': 'Update password',
};

export function AuthFormFields({
  mode,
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
  canSubmitReset,
  onFillDemo,
}) {
  return (
    <>
      {mode === 'sign-up' && (
        <label className="auth-field">
          <span>Full name</span>
          <input
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            required
          />
        </label>
      )}
      {mode !== 'reset-password' && (
        <label className="auth-field">
          <span>Email address</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>
      )}
      {mode !== 'forgot-password' && (
        <AuthPasswordField
          label={mode === 'reset-password' ? 'New password' : 'Password'}
          autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
          value={password}
          onChange={setPassword}
          show={showPassword}
          onToggleShow={() => setShowPassword((v) => !v)}
        />
      )}
      {(mode === 'sign-up' || mode === 'reset-password') && (
        <label className="auth-field">
          <span>Confirm password</span>
          <input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Enter your password again"
            required
          />
          {mode === 'sign-up' && (
            <small>Use at least 8 characters, including a letter and a number.</small>
          )}
        </label>
      )}
      {mode === 'sign-in' && (
        <div className="auth-form-between">
          <span>
            <LockKeyhole size={14} /> Secure sign-in
          </span>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
      )}
      <button className="auth-submit" type="submit" disabled={busy || canSubmitReset}>
        {busy ? 'Please wait…' : SUBMIT_LABELS[mode]}
      </button>
      {mode === 'sign-in' && onFillDemo && (
        <button className="auth-secondary" type="button" onClick={onFillDemo} disabled={busy}>
          Fill Demo Details
        </button>
      )}
    </>
  );
}
