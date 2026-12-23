import { useState } from "react";
import AtomButton from "../atoms/AtomButton";
import AtomCheckbox from "../atoms/AtomCheckbox";
import MoleculeFormField from "../molecules/MoleculeFormField";

function FormSignIn({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    if (!savedUser) {
      setError("Akun belum terdaftar!");
      return;
    }

    if (
      email.trim() !== savedUser.email ||
      password !== savedUser.password
    ) {
      setError("Email atau password salah!");
      return;
    }

    setError("");
    if (remember) {
      localStorage.setItem("rememberedEmail", email.trim());
    } else {
      localStorage.removeItem("rememberedEmail");
    }
    onLogin(savedUser);
  };

  return (
    <form onSubmit={handleSubmit}>
      <MoleculeFormField
        id="email"
        name="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <MoleculeFormField
        id="password"
        name="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <AtomCheckbox
        label="Remember me"
        checked={remember}
        onChange={(e) => setRemember(e.target.checked)}
      />

      {error && <p style={{ color: "#ffd0d0" }}>{error}</p>}

      <AtomButton type="submit">Login</AtomButton>
    </form>
  );
}

export default FormSignIn;
