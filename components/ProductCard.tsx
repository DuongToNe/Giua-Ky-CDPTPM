import React from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

// This needs to be a more complete product definition for the cart
interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  specs?: any; // Add specs for modal view
}

interface ProductCardProps {
  product: Product;
  onDetailsClick: (product: Product) => void; // Prop for handling details click
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDetailsClick }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering other click events
    addToCart(product);
  };

  const formattedPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

  return (
    <div className={styles.card} onClick={() => onDetailsClick(product)}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
        />
      </div>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.price}>{formattedPrice}</p>
      <div className={styles.rating}>
        <span>⭐</span>
        <span>{product.rating}</span>
      </div>
      <div className={styles.buttons}>
        <button className={styles.detailsButton} onClick={() => onDetailsClick(product)}>Xem chi tiết</button>
        <button className={styles.addButton} onClick={handleAddToCart}>Thêm vào giỏ</button>
      </div>
    </div>
  );
};

export default ProductCard;
