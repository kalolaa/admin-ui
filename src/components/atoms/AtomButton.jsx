function AtomButton({
  children,
  type = "button",
  onClick,
  disabled = false,
  variant = "primary",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`atom-button ${variant} ${className}`}
    >
      {children}
    </button>
  );
}

export default AtomButton;