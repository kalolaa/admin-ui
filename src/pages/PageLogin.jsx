import AuthLayout from "../components/templates/AuthLayout";
import OrganismLoginPanel from "../components/organisms/OrganismLoginPanel";

function PageLogin({ onLogin }) {
  return (
    <AuthLayout>
      <OrganismLoginPanel onLogin={onLogin} />
    </AuthLayout>
  );
}

export default PageLogin;