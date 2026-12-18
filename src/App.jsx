import { useEffect, useState } from "react";
import PageLogin from "./pages/PageLogin";
import PageRegister from "./pages/PageRegister";
import PageDashboard from "./pages/PageDashboard";

function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("sessionUser") || "null");
  });

  const [page, setPage] = useState(() =>
    localStorage.getItem("sessionUser") ? "dashboard" : "login"
  );

  useEffect(() => {
    const handleStorage = () => {
      const session = localStorage.getItem("sessionUser");

      if (!session) {
        setUser(null);
        setPage("login");
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleLogin = (loggedUser) => {
    localStorage.setItem("sessionUser", JSON.stringify(loggedUser));
    setUser(loggedUser);
    setPage("dashboard");
  };

  const handleUpdateUser = (updatedUser) => {
    localStorage.setItem("registeredUser", JSON.stringify(updatedUser));
    localStorage.setItem("sessionUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("sessionUser");
    setUser(null);
    setPage("login");
  };

  return (
    <>
      {page !== "dashboard" && (
        <nav>
          <button onClick={() => setPage("login")}>Login</button>
          <button onClick={() => setPage("register")}>Register</button>
        </nav>
      )}

      {page === "login" && <PageLogin onLogin={handleLogin} />}
      {page === "register" && <PageRegister />}

      {page === "dashboard" && user && (
        <PageDashboard
          user={user}
          onLogout={handleLogout}
          onUpdateUser={handleUpdateUser}
        />
      )}
    </>
  );
}

export default App;