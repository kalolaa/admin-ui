
import AuthLayout from "../components/templates/AuthLayout";
import AtomCard from "../components/atoms/AtomCard";
import OrganismRegisterPanel from "../components/organisms/OrganismRegisterPanel";

function PageRegister({ onRegisterSuccess }) {
  return (
    <AuthLayout>
      <AtomCard className="auth-card">
        <OrganismRegisterPanel
          onRegisterSuccess={onRegisterSuccess}
        />
      </AtomCard>
    </AuthLayout>
  );
}

export default PageRegister;
