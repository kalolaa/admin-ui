function AtomIcon({
  icon: Icon,
  src,
  alt = "Icon",
  size = 24,
  className = "",
  strokeWidth = 1.9,
}) {
  if (Icon) {
    return (
      <Icon
        className={className}
        width={size}
        height={size}
        size={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className}
    />
  );
}

export default AtomIcon;