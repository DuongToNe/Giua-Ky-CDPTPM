// components/ProductModal.tsx
import React from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import styles from './ProductModal.module.css';

interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  specs?: { [key: string]: string };
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart(product);
    onClose(); // Optional: close modal after adding to cart
  };
  
  const formattedPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        <div className={styles.content}>
          <div className={styles.imageSection}>
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
            />
          </div>
          <div className={styles.detailsSection}>
            <h2>{product.name}</h2>
            <p className={styles.price}>{formattedPrice}</p>
            <div className={styles.specs}>
              <h4>Thông số kỹ thuật</h4>
              <ul>
                {product.specs && Object.entries(product.specs).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value}
                  </li>
                ))}
              </ul>
            </div>
            <button className={styles.addButton} onClick={handleAddToCart}>
              Thêm vào giỏ hàng
            </button>
            <button className={styles.chatButton}>
              💬 Chat với AI về sản phẩm này
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
