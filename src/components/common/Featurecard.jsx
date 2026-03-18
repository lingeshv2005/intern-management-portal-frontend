const FeatureCard = ({ icon, title, description, colorClass = "blue", delay = 0 }) => {
  return (
    <div
      className="feature-card"
      style={{ animationDelay: `${delay}s`, opacity: 0, animation: `fadeIn 0.6s ease ${delay}s forwards` }}
    >
      <div className={`feature-card-icon ${colorClass}`}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default FeatureCard;