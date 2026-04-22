import React, { useEffect, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Modal from '../components/Modal';
import { useProducts } from '../hooks/useProducts';

function ProductsPage() {
  const { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct } = useProducts();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const searchText = search.toLowerCase();

  const filteredProducts = products.filter((product) => {
    const id = String(product.id).toLowerCase();
    const name = String(product.name || '').toLowerCase();
    const title = String(product.title || '').toLowerCase();
    const price = String(product.price || '').toLowerCase();
    const category = String(product.category || '').toLowerCase();

    if (id.includes(searchText)) return true;
    if (name.includes(searchText)) return true;
    if (title.includes(searchText)) return true;
    if (price.includes(searchText)) return true;
    if (category.includes(searchText)) return true;

    return false;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleOpenDeleteDialog = (id) => {
    setSelectedProductId(id);
    setConfirmOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleCloseDialog = () => {
    setConfirmOpen(false);
    setSelectedProductId(null);
  };

  const handleSubmitProduct = async (formData) => {
    const productData = {
      name: formData.title,
      title: formData.title,
      price: formData.price,
      category: formData.category,
      image: formData.image,
      description: formData.description,
    };

    if (editingProduct) {
      await updateProduct(editingProduct.id, productData);
    } else {
      await addProduct(productData);
    }

    handleCloseModal();
  };

  const handleDeleteProduct = async () => {
    await deleteProduct(selectedProductId);
    handleCloseDialog();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Mahsulotlar</h1>
        <button type="button" className="add-btn" onClick={handleOpenAddModal}>
          Mahsulot qo'shish
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? <p className="info-text">Yuklanmoqda...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      {!loading && !error ? (
        <>
          <div className="product-list">
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <img
                    src={product.image}
                    alt={product.title || product.name}
                    className="product-image"
                  />
                  <h3 className="product-title">{product.title || product.name}</h3>
                  <p className="product-text">Nomi: {product.name || product.title}</p>
                  <p className="product-text">Puli: ${product.price}</p>
                  <p className="product-text">Kategoriya: {product.category}</p>
                  <div className="action-buttons">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => handleOpenEditModal(product)}
                    >
                      Tahrirlash
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleOpenDeleteDialog(product.id)}
                    >
                      O'chirish
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="info-text">Mahsulot topilmadi</p>
            )}
          </div>

          {totalPages > 1 ? (
            <div className="pagination">
              <button
                type="button"
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Oldingi
              </button>
              <span>
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                className="page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Keyingi
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={editingProduct ? 'Mahsulotni tahrirlash' : 'Mahsulot qo\'shish'}
        onSubmit={handleSubmitProduct}
        initialData={{
          ...editingProduct,
          title: editingProduct?.title || editingProduct?.name || '',
        }}
        fields={[
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'price', label: 'Narx', type: 'number', required: true },
          { name: 'category', label: 'Kategoriya', type: 'text', required: true },
          { name: 'image', label: 'Rasm URL', type: 'text', required: true },
          { name: 'description', label: 'Tavsif', type: 'textarea', required: false },
        ]}
      />

      <ConfirmDialog
        open={confirmOpen}
        onClose={handleCloseDialog}
        onConfirm={handleDeleteProduct}
        message="Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?"
      />
    </div>
  );
}

export default ProductsPage;
