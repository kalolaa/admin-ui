function AtomGoogleButton({ onClick, disabled = false }) {
  return (
    <button
      type="button"
      className="atom-google-button"
      onClick={onClick}
      disabled={disabled}
    >
      <span className="google-icon">G</span>
      Continue with Google
    </button>
  );
}

export default AtomGoogleButton;