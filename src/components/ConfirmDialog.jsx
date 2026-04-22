import React from 'react';

const ConfirmDialog = React.memo(function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  message,
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="dialog-box">
        <p className="dialog-text">{message}</p>
        <div className="modal-buttons">
          <button type="button" className="delete-btn" onClick={onConfirm}>
            Ha
          </button>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Yo'q
          </button>
        </div>
      </div>
    </div>
  );
});

export default ConfirmDialog;
