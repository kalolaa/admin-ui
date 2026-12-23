import AtomLabel from "../atoms/AtomLabel";
import AtomInput from "../atoms/AtomInput";

function MoleculeFormField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  required = false,
  disabled = false,
}) {
  return (
    <div className="form-field">
      <AtomLabel htmlFor={id || name}>
        {label}
      </AtomLabel>

      <AtomInput
        id={id || name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
      />
    </div>
  );
}

export default MoleculeFormField;