import { useState } from "react";
import AtomCard from "../atoms/AtomCard";
import FormSignIn from "./FormSignIn";
import FormForgotPassword from "./FormForgotPassword";
import OrganismRegisterPanel from "./OrganismRegisterPanel";

function OrganismLoginPanel({ onLogin }) {
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  return (
    <AtomCard className="auth-card">
      {showRegister ? (
        <>
          <OrganismRegisterPanel
            embedded
            onRegisterSuccess={() => {
              setShowRegister(false);
              setShowForgotPassword(false);
            }}
          />
          <p className="auth-switch">
            Already have an account?{" "}
            <button type="button" onClick={() => setShowRegister(false)}>
              Login
            </button>
          </p>
        </>
      ) : showForgotPassword ? (
        <>
          <h2>Forgot Password</h2>
          <FormForgotPassword onBack={() => setShowForgotPassword(false)} />
          <p className="auth-switch">
            Remember your password?{" "}
            <button type="button" onClick={() => setShowForgotPassword(false)}>
              Login
            </button>
          </p>
        </>
      ) : (
        <>
          <h2>Login</h2>
          <p className="auth-description">
            Welcome back please login to your account
          </p>
          <FormSignIn onLogin={onLogin} />
          <button
            type="button"
            className="forgot-password-button"
            onClick={() => setShowForgotPassword(true)}
          >
            Forgot Password?
          </button>
          <p className="auth-switch">
            Don&apos;t have an account?{" "}
            <button type="button" onClick={() => setShowRegister(true)}>
              Signup
            </button>
          </p>
          <p className="auth-credit">
            FINEbank · Secure personal finance
          </p>
        </>
      )}
    </AtomCard>
  );
}

export default OrganismLoginPanel;
