import React from 'react';

const Table = React.memo(function Table({ columns, data, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
            <th>Amallar</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item) => (
              <tr key={item.id}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.key === 'image' ? (
                      <img src={item[column.key]} alt="Product" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                    ) : (
                      item[column.key]
                    )}
                  </td>
                ))}
                <td>
                  <div className="action-buttons">
                    <button type="button" className="edit-btn" onClick={() => onEdit(item)}>
                      Tahrirlash
                    </button>
                    <button type="button" className="delete-btn" onClick={() => onDelete(item.id)}>
                      O'chirish
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 1} className="empty-row">
                Ma'lumot topilmadi
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
});

export default Table;
