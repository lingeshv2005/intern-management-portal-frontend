/**
 * Loader
 * Full-screen loading state shown during lazy-load or auth resolution.
 * Uses classes defined in App.css (.loader-fullscreen, .loader-spinner, .loader-text)
 */
const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="loader-fullscreen">
      <div className="loader-spinner" />
      <p className="loader-text">{text}</p>
    </div>
  );
};

export default Loader;