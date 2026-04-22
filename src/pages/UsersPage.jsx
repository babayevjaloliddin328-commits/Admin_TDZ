import React, { useEffect, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Modal from '../components/Modal';
import Table from '../components/Table';
import { useUsers } from '../hooks/useUsers';

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Ism' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Rol' },
];

function UsersPage() {
  const { users, loading, error, fetchUsers, addUser, updateUser, deleteUser } = useUsers();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const searchText = search.toLowerCase();

  const filteredUsers = users.filter((user) => {
    const id = String(user.id).toLowerCase();
    const name = String(user.name || '').toLowerCase();
    const email = String(user.email || '').toLowerCase();
    const role = String(user.role || '').toLowerCase();

    if (id.includes(searchText)) return true;
    if (name.includes(searchText)) return true;
    if (email.includes(searchText)) return true;
    if (role.includes(searchText)) return true;

    return false;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleOpenDeleteDialog = (id) => {
    setSelectedUserId(id);
    setConfirmOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleCloseDialog = () => {
    setConfirmOpen(false);
    setSelectedUserId(null);
  };

  const handleSubmitUser = async (formData) => {
    if (editingUser) {
      await updateUser(editingUser.id, formData);
    } else {
      await addUser(formData);
    }

    handleCloseModal();
  };

  const handleDeleteUser = async () => {
    await deleteUser(selectedUserId);
    handleCloseDialog();
  };

  return (
    <div className="page">
      <div className="page-header users-header">
        <h1>Users Page</h1>
        <button type="button" className="add-btn" onClick={handleOpenAddModal}>
          Qo'shish
        </button>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Qidirish..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
      </div>

      {loading ? <p className="info-text">Yuklanmoqda...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <Table
        columns={columns}
        data={paginatedUsers}
        onEdit={handleOpenEditModal}
        onDelete={handleOpenDeleteDialog}
      />

      <div className="pagination">
        <button
          type="button"
          className="page-btn"
          onClick={() => setCurrentPage((prevPage) => prevPage - 1)}
          disabled={currentPage === 1}
        >
          Oldingi
        </button>
        <span className="page-number">
          {currentPage} / {totalPages}
        </span>
        <button
          type="button"
          className="page-btn"
          onClick={() => setCurrentPage((prevPage) => prevPage + 1)}
          disabled={currentPage === totalPages}
        >
          Keyingi
        </button>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={editingUser ? 'Foydalanuvchini tahrirlash' : 'Foydalanuvchi qo\'shish'}
        onSubmit={handleSubmitUser}
        initialData={editingUser}
        fields={[
          { name: 'name', label: 'Ism', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'role', label: 'Rol', type: 'text', required: true },
        ]}
      />

      <ConfirmDialog
        open={confirmOpen}
        onClose={handleCloseDialog}
        onConfirm={handleDeleteUser}
        message="Rostdan ham o'chirmoqchimisiz?"
      />
    </div>
  );
}

export default UsersPage;
