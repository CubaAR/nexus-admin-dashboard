import { Link } from 'react-router-dom';
import { Hexagon, Moon, Sun } from 'lucide-react';
import { AuthBrandPanel } from './components/AuthBrandPanel';
import { AuthFormFields } from './components/AuthFormFields';
import { useAuthPage } from './hooks/useAuthPage';
import { AUTH_DESCRIPTIONS, AUTH_TITLES } from './utils/authFormHelpers';

export function AuthPage({ mode }) {
  const auth = useAuthPage(mode);

  return (
    <main className="auth-page">
      <AuthBrandPanel />
      <section className="auth-form-panel">
        <button
          type="button"
          className="icon-button auth-theme-toggle"
          onClick={auth.toggleTheme}
          aria-label={auth.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {auth.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="auth-form-wrap">
          <Link className="auth-mobile-brand" to="/sign-in" aria-label="Nexus Admin home">
            <span className="auth-brand-mark">
              <Hexagon size={21} strokeWidth={2.5} />
            </span>
            Nexus Admin
          </Link>
          <div className="auth-heading">
            <h2>{AUTH_TITLES[mode]}</h2>
            <p>{AUTH_DESCRIPTIONS[mode]}</p>
          </div>
          {auth.error && (
            <div className="auth-alert auth-alert-error" role="alert">
              {auth.error}
            </div>
          )}
          {auth.notice && (
            <div className="auth-alert auth-alert-success" role="status">
              {auth.notice}
            </div>
          )}
          <form className="auth-form" onSubmit={auth.submit} noValidate>
            <AuthFormFields
              mode={mode}
              fullName={auth.fullName}
              setFullName={auth.setFullName}
              email={auth.email}
              setEmail={auth.setEmail}
              password={auth.password}
              setPassword={auth.setPassword}
              confirmPassword={auth.confirmPassword}
              setConfirmPassword={auth.setConfirmPassword}
              showPassword={auth.showPassword}
              setShowPassword={auth.setShowPassword}
              busy={auth.busy}
              canSubmitReset={auth.canSubmitReset}
              onFillDemo={auth.fillDemoDetails}
            />
          </form>
          <div className="auth-form-footer">
            {mode === 'sign-in' && (
              <>
                New to Nexus? <Link to="/sign-up">Create an account</Link>
              </>
            )}
            {mode === 'sign-up' && (
              <>
                Already have an account? <Link to="/sign-in">Sign in</Link>
              </>
            )}
            {(mode === 'forgot-password' || mode === 'reset-password') && (
              <Link to="/sign-in">Back to sign in</Link>
            )}
          </div>
          <p className="auth-legal">Your workspace data and account are secured by Supabase.</p>
        </div>
      </section>
    </main>
  );
}
