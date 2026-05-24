import { Link } from "react-router-dom";
import "../css/Auth.css";

export default function AuthPage({ children, title, subtitle, link, linkText }) {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>{title}</h1>
        <p>
          {subtitle} <Link to={link}>{linkText}</Link>
        </p>

        {children}

      </div>
    </div>
  );
}
