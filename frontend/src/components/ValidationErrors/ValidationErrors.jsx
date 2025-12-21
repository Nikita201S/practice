import './ValidationErrors.css';

const ValidationErrors = ({ errors, onClose }) => {
  if (!errors || errors.length === 0) return null;

  return (
    <div className="validation-errors">
      <div className="errors-header">
        <h3>Ошибки валидации</h3>
        {onClose && (
          <button className="close-btn" onClick={onClose}>×</button>
        )}
      </div>
      <ul className="errors-list">
        {errors.map((error, index) => (
          <li key={index} className="error-item">{error}</li>
        ))}
      </ul>
    </div>
  );
};

export default ValidationErrors;