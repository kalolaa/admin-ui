
function AtomInput({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={onChange}
      autoComplete="off"
    />
  );
}

export default AtomInput;
