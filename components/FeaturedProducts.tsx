import React from 'react';
import ProductCard from './ProductCard';
import styles from './FeaturedProducts.module.css';
import products from '../data/products.json'; // Importing the product data

// Define a shared Product type
interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  specs?: any;
}

interface FeaturedProductsProps {
  onProductSelect: (product: Product) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onProductSelect }) => {
  const featured = products.slice(0, 4); // Displaying first 4 as featured

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Sản phẩm nổi bật</h2>
      <div className={styles.grid}>
        {featured.map(product => (
          <ProductCard 
            key={product.id} 
            product={product as Product} 
            onDetailsClick={() => onProductSelect(product as Product)}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
