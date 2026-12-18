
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
}) {
  return (
    <div className="form-field">
      <AtomLabel htmlFor={id || name}>
        {label}
      </AtomLabel>

      <AtomInput
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default MoleculeFormField;
