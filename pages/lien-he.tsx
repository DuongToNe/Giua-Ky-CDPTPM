import Head from 'next/head';
import styles from '../components/ProductPage.module.css'; // Re-use styles

const LienHePage = () => {
  return (
    <>
      <Head>
        <title>Liên hệ - VGS Apple</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Liên hệ</h1>
        <p>Bạn có thể liên hệ với chúng tôi qua các thông tin dưới đây:</p>
        <ul>
          <li><strong>Địa chỉ:</strong> 123 Đường ABC, Quận 1, TP. Hồ Chí Minh</li>
          <li><strong>Hotline:</strong> 1900 1234</li>
          <li><strong>Email:</strong> support@vgsapple.com</li>
        </ul>
      </div>
    </>
  );
};

export default LienHePage;
