// pages/cart.tsx
import Head from 'next/head';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from '../styles/Cart.module.css';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartCount } = useCart();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const formattedTotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total);

  return (
    <>
      <Head>
        <title>Giỏ hàng - VGS Apple</title>
      </Head>
      <div className={styles.container}>
        <h1 className={styles.title}>Giỏ hàng của bạn</h1>
        {cartCount > 0 ? (
          <div className={styles.cartLayout}>
            <div className={styles.cartItems}>
              {cartItems.map(item => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemImage} />
                  <div className={styles.itemDetails}>
                    <h3>{item.name}</h3>
                    <p>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}</p>
                  </div>
                  <div className={styles.itemQuantity}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <div className={styles.itemTotal}>
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                  </div>
                  <button className={styles.removeItem} onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              ))}
            </div>
            <div className={styles.cartSummary}>
              <h2>Tổng cộng</h2>
              <div className={styles.summaryRow}>
                <span>Tạm tính</span>
                <span>{formattedTotal}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Phí vận chuyển</span>
                <span>Miễn phí</span>
              </div>
              <div className={styles.summaryTotal}>
                <span>Tổng</span>
                <span>{formattedTotal}</span>
              </div>
              <button className={styles.checkoutButton}>Tiến hành Thanh toán</button>
            </div>
          </div>
        ) : (
          <div className={styles.emptyCart}>
            <p>Giỏ hàng của bạn đang trống.</p>
            <Link href="/" className={styles.continueShopping}>
              Tiếp tục mua sắm
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;
