import './DocumentModal.css';

const DocumentModal = ({ isOpen, title, content, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="" onClick={e => e.stopPropagation()}>
        <div className="modalhead">
          <h2>{title}</h2>
          <button className="close" onClick={onClose}>×</button>
        </div>
        <div className="modbody">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
};

export default DocumentModal;