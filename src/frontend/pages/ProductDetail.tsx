import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productAPI } from '../api/client';
import { Product } from '../../shared/models';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const result = await productAPI.getById(parseInt(id!));
        setProduct(result);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="container">
      <Link to="/products">
        <button style={{ marginBottom: '20px' }}>Back to Products</button>
      </Link>
      <div className="product-detail">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div style={{ marginTop: '20px', color: '#666' }}>
          <p>Created: {new Date(product.created_at).toLocaleString()}</p>
          <p>Updated: {new Date(product.updated_at).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
