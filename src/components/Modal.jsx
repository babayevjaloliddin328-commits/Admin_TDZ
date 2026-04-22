import React, { useEffect, useState } from 'react';

const Modal = React.memo(function Modal({ isOpen, onClose, title, onSubmit, initialData, fields }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (initialData) {
      const data = {};
      fields.forEach(field => {
        data[field.name] = initialData[field.name] || '';
      });
      setFormData(data);
    } else {
      const data = {};
      fields.forEach(field => {
        data[field.name] = '';
      });
      setFormData(data);
    }
  }, [initialData, isOpen, fields]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3 className="modal-title">{title}</h3>
        <form onSubmit={handleSubmit} className="modal-form">
          {fields.map(field => (
            <div key={field.name}>
              {field.type === 'textarea' ? (
                <textarea
                  name={field.name}
                  placeholder={field.label}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  required={field.required}
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.label}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  required={field.required}
                />
              )}
            </div>
          ))}
          <div className="modal-buttons">
            <button type="submit" className="save-btn">
              Saqlash
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Bekor qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default Modal;
