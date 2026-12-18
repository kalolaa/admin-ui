
import { useState } from "react";
import AtomCard from "../atoms/AtomCard";
import AtomButton from "../atoms/AtomButton";
import MoleculeFormField from "../molecules/MoleculeFormField";

function OrganismLoginPanel({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("LOGIN DIKLIK");

    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    console.log("DATA USER:", savedUser);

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
    console.log("LOGIN BERHASIL");
    onLogin(savedUser);
  };

  return (
    <AtomCard>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <MoleculeFormField
          id="email"
          label="Email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <MoleculeFormField
          id="password"
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p style={{ color: "#ffb3b3" }}>{error}</p>
        )}

        <AtomButton type="submit">Login</AtomButton>
      </form>
    </AtomCard>
  );
}

export default OrganismLoginPanel;
