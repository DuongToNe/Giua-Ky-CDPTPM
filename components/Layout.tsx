import React from 'react';
import Header from './Header';
import Footer from './Footer';
import dynamic from 'next/dynamic';

const AiChatWidget = dynamic(() => import('./AiChatWidget'), { ssr: false });
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
      <AiChatWidget /> {/* Add the chat widget here */}
    </>
  );
};

export default Layout;
