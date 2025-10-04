import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../api/client';
import { Product, PaginatedResponse } from '../../shared/models';

const Products: React.FC = () => {
  const [products, setProducts] = useState<PaginatedResponse<Product>>({
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = async (page: number = 1) => {
    try {
      setLoading(true);
      const result = await productAPI.getAll(page, 10);
      setProducts(result);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await productAPI.delete(id);
      loadProducts(products.page);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Products</h1>
        <Link to="/products/add">
          <button>Add Product</button>
        </Link>
      </div>

      <div className="product-grid">
        {products.data.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="product-actions">
              <Link to={`/products/${product.id}`}>
                <button>View</button>
              </Link>
              <Link to={`/products/${product.id}/edit`}>
                <button>Edit</button>
              </Link>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {products.totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={products.page === 1}
            onClick={() => loadProducts(products.page - 1)}
          >
            Previous
          </button>
          <span>
            Page {products.page} of {products.totalPages}
          </span>
          <button
            disabled={products.page === products.totalPages}
            onClick={() => loadProducts(products.page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
