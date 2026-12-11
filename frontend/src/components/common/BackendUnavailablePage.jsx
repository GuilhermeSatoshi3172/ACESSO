import { Link } from "react-router";
import DemoLayout from "../layout/DemoLayout.jsx";

export default function BackendUnavailablePage({
  title,
  description,
  linkTo = "/",
  linkLabel = "Voltar à vitrine",
}) {
  return (
    <DemoLayout title={title} description={description}>
      <Link to={linkTo}>{linkLabel}</Link>
    </DemoLayout>
  );
}