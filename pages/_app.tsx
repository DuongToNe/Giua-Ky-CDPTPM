import type { AppProps } from 'next/app';
import Layout from '../components/Layout';
import { CartProvider } from '../context/CartContext'; // Import CartProvider
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CartProvider> {/* Wrap the application with CartProvider */}
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </CartProvider>
  );
}

export default MyApp;
