import Head from 'next/head';
import { useState } from 'react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from '../components/FeaturedProducts';
import ProductModal from '../components/ProductModal';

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

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <>
      <Head>
        <title>VGS Apple - Mua điện thoại chính hãng</title>
        <meta name="description" content="Mua điện thoại chính hãng, giá tốt mỗi ngày. Tư vấn nhanh với AI." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Hero />
      <CategorySection />
      <FeaturedProducts onProductSelect={handleOpenModal} />
      
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      )}
      
      {/* Other sections will be added here */}
    </>
  );
}
