
import { useState } from "react";
import AtomCard from "../atoms/AtomCard";
import AtomButton from "../atoms/AtomButton";
import MoleculeFormField from "../molecules/MoleculeFormField";

function OrganismRegisterPanel() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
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

    const user = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));

    alert("Registrasi berhasil! Akun berhasil disimpan.");

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <AtomCard className="register-card">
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
        />

        <MoleculeFormField
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="Masukkan email"
          value={form.email}
          onChange={handleChange}
        />

        <MoleculeFormField
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Masukkan password"
          value={form.password}
          onChange={handleChange}
        />

        <MoleculeFormField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Konfirmasi password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        {error && (
          <p style={{ color: "#ffb3b3", fontSize: "13px" }}>
            {error}
          </p>
        )}

        <div className="register-actions">
          <AtomButton type="submit">Register</AtomButton>
          <AtomButton type="reset" variant="secondary">
            Cancel
          </AtomButton>
        </div>
      </form>

      <p className="register-footer">
        Dengan mendaftar, kamu menyetujui ketentuan layanan kami.
      </p>
    </AtomCard>
  );
}

export default OrganismRegisterPanel;
