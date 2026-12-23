function AtomCheckbox({
  label,
  checked,
  onChange,
  name,
  disabled = false,
}) {
  return (
    <label className="atom-checkbox">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span>{label}</span>
    </label>
  );
}

export default AtomCheckbox;