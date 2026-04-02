import React, { useState } from 'react';
import Head from 'next/head';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal'; // Import modal
import styles from './ProductPage.module.css';
import allProducts from '../data/products.json';

interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  specs?: Record<string, string>;
}

interface ProductPageProps {
  category: string;
  pageTitle: string;
}

const ProductPage: React.FC<ProductPageProps> = ({ category, pageTitle }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const products = allProducts.filter(p => p.category === category);

  return (
    <>
      <Head>
        <title>{pageTitle} - VGS Apple</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>{pageTitle}</h1>
        {products.length > 0 ? (
          <div className={styles.grid}>
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product as Product}
                onDetailsClick={handleOpenModal}
              />
            ))}
          </div>
        ) : (
          <p>Hiện chưa có sản phẩm nào trong danh mục này.</p>
        )}
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default ProductPage;
