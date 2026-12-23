import { useState } from "react";
import AtomButton from "../atoms/AtomButton";
import MoleculeFormField from "../molecules/MoleculeFormField";

function FormForgotPassword({ onBack }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    if (!savedUser || email.trim() !== savedUser.email) {
      setMessage("Email tidak ditemukan!");
      return;
    }

    setMessage(
      "Email ditemukan. Silakan hubungi administrator untuk reset password."
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <MoleculeFormField
        id="forgot-email"
        name="email"
        label="Email"
        type="email"
        placeholder="Masukkan email terdaftar"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {message && (
        <p style={{ color: "white", fontSize: "13px" }}>
          {message}
        </p>
      )}

      <AtomButton type="submit">
        Check Email
      </AtomButton>

      <AtomButton type="button" onClick={onBack}>
        Back to Login
      </AtomButton>
    </form>
  );
}

export default FormForgotPassword;