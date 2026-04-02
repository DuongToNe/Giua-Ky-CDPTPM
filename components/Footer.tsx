import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h3>VGS Apple</h3>
          <p>Địa chỉ: 123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
          <p>Hotline: 1900 1234</p>
          <p>Email: support@vgsapple.com</p>
        </div>
        <div className={styles.links}>
          <h4>Chính sách</h4>
          <ul>
            <li><a href="#">Chính sách bảo hành</a></li>
            <li><a href="#">Đổi trả</a></li>
            <li><a href="#">Thanh toán</a></li>
          </ul>
        </div>
        <div className={styles.social}>
          <h4>Theo dõi chúng tôi</h4>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Facebook">F</a>
            <a href="#" aria-label="Zalo">Z</a>
            <a href="#" aria-label="TikTok">T</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        © 2026 VGS Apple. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
