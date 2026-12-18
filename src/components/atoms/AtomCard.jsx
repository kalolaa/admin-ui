function AtomCard({ children, className = "" }) {
  return (
    <div className={`atom-card ${className}`}>
      {children}
    </div>
  );
}

export default AtomCard;