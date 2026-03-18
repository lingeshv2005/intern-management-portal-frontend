import { useNavigate } from "react-router-dom";

const RoleCard = ({ role, icon, title, subtitle, features, ctaLabel, ctaPath, delay = 0 }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`role-card ${role}`}
      style={{ opacity: 0, animation: `fadeIn 0.7s ease ${delay}s forwards` }}
    >
      {/* Header */}
      <div className="role-card-header">
        <div className="role-card-header-bg" />
        <div className="role-icon-wrap">{icon}</div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      {/* Body */}
      <div className="role-card-body">
        <ul className="role-features-list">
          {features.map((feature, i) => (
            <li key={i}>
              <span className="role-feature-check">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <button
          className="role-card-cta"
          onClick={() => navigate(ctaPath)}
        >
          {ctaLabel} →
        </button>
      </div>
    </div>
  );
};

export default RoleCard;