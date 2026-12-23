import { useState } from "react";
import AtomButton from "../atoms/AtomButton";
import AtomCheckbox from "../atoms/AtomCheckbox";
import MoleculeFormField from "../molecules/MoleculeFormField";

function OrganismRegisterPanel({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setAgree(false);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Semua kolom wajib diisi!");
      return;
    }

    if (form.password.length < 8) {
      setError("Password minimal 8 karakter!");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Konfirmasi password tidak cocok!");
      return;
    }

    if (!agree) {
      setError("Kamu harus menyetujui ketentuan layanan!");
      return;
    }

    const user = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));

    handleReset();
    alert("Registrasi berhasil! Silakan login.");

    onRegisterSuccess?.();
  };

  return (
    <div className="register-content">
      <div className="register-header">
        <h1>Create an account</h1>
        <p>Daftar akun baru untuk mulai menggunakan layanan.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <MoleculeFormField
          id="name"
          name="name"
          label="Nama Lengkap"
          placeholder="Masukkan nama lengkap"
          value={form.name}
          onChange={handleChange}
          required
        />

        <MoleculeFormField
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="Masukkan email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <MoleculeFormField
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Masukkan password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <MoleculeFormField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Konfirmasi password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <AtomCheckbox
          label="Saya menyetujui ketentuan layanan"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />

        {error && (
          <p style={{ color: "#ffb3b3", fontSize: "13px" }}>
            {error}
          </p>
        )}

        <div className="register-actions">
          <AtomButton type="submit">Register</AtomButton>

          <AtomButton
            type="button"
            onClick={handleReset}
            variant="secondary"
          >
            Cancel
          </AtomButton>
        </div>
      </form>

      <p className="register-footer">
        Dengan mendaftar, kamu menyetujui ketentuan layanan kami.
      </p>
    </div>
  );
}

export default OrganismRegisterPanel;