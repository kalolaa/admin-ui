
import { useEffect, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import PageLogin from "./pages/PageLogin";
import PageRegister from "./pages/PageRegister";
import PageDashboard from "./pages/PageDashboard";

function HomePage() {
  return (
    <main className="template-center">
      <div className="atom-card auth-card">
        <h2>Welcome to FINEbank</h2>
        <p className="auth-description">
          Kelola keuanganmu dengan mudah.
        </p>
        <Link to="/login">Login</Link>
        {" | "}
        <Link to="/register">Register</Link>
      </div>
    </main>
  );
}

function LoginRoute({ onLogin }) {
  const navigate = useNavigate();

  return (
    <PageLogin
      onLogin={(loggedUser) => {
        onLogin(loggedUser);
        navigate("/dashboard");
      }}
    />
  );
}

function RegisterRoute() {
  const navigate = useNavigate();

  return (
    <PageRegister
      onRegisterSuccess={() => navigate("/login")}
    />
  );
}

function DashboardRoute({ user, onLogout, onUpdateUser }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <PageDashboard
      user={user}
      onLogout={onLogout}
      onUpdateUser={onUpdateUser}
    />
  );
}

function ErrorPage() {
  return (
    <main className="template-center">
      <div className="atom-card auth-card">
        <h2>404</h2>
        <p className="auth-description">
          Halaman yang kamu cari tidak ditemukan.
        </p>
        <Link to="/">Kembali ke Home</Link>
      </div>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem("sessionUser") || "null"
    );
  });

  useEffect(() => {
    const handleStorage = () => {
      const session = localStorage.getItem("sessionUser");
      setUser(session ? JSON.parse(session) : null);
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleLogin = (loggedUser) => {
    localStorage.setItem(
      "sessionUser",
      JSON.stringify(loggedUser)
    );
    setUser(loggedUser);
  };

  const handleUpdateUser = (updatedUser) => {
    localStorage.setItem(
      "registeredUser",
      JSON.stringify(updatedUser)
    );
    localStorage.setItem(
      "sessionUser",
      JSON.stringify(updatedUser)
    );
    setUser(updatedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("sessionUser");
    setUser(null);
  };

  const router = createBrowserRouter([
    { path: "/", element: <HomePage /> },
    {
      path: "/login",
      element: <LoginRoute onLogin={handleLogin} />,
    },
    {
      path: "/register",
      element: <RegisterRoute />,
    },
    {
      path: "/dashboard",
      element: (
        <DashboardRoute
          user={user}
          onLogout={handleLogout}
          onUpdateUser={handleUpdateUser}
        />
      ),
    },
    {
      path: "*",
      element: <ErrorPage />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
