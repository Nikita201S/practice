import './DocumentModal.css';

const DocumentModal = ({ isOpen, title, content, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="document-content">
            {content}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-close" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  );
};

export default DocumentModal;