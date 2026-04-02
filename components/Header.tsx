import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './Header.module.css';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">VGS Apple</Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/">Trang chủ</Link>
          <Link href="/iphone">iPhone</Link>
          <Link href="/samsung">Samsung</Link>
          <Link href="/phu-kien">Phụ kiện</Link>
          <Link href="/khuyen-mai">Khuyến mãi</Link>
          <Link href="/lien-he">Liên hệ</Link>
        </nav>
        <div className={styles.icons}>
          <span>🔍</span>
          <Link href="/cart" className={styles.cartIcon}>
            <span>🛒</span>
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </Link>
          <span>💬</span>
          <button className={styles.loginButton}>Đăng nhập</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
