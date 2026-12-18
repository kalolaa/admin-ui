
import TemplateCenter from "../components/templates/TemplateCenter";
import OrganismLoginPanel from "../components/organisms/OrganismLoginPanel";

function PageLogin({ onLogin }) {
  return (
    <TemplateCenter>
      <OrganismLoginPanel onLogin={onLogin} />
    </TemplateCenter>
  );
}

export default PageLogin;
