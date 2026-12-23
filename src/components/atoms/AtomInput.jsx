function AtomInput({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
  autoComplete = "off",
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={onChange}
      required={required}
      disabled={disabled}
      autoComplete={autoComplete}
    />
  );
}

export default AtomInput;