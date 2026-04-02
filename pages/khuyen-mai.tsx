import Head from 'next/head';
import styles from '../components/ProductPage.module.css'; // Re-use styles

const KhuyenMaiPage = () => {
  return (
    <>
      <Head>
        <title>Khuyến mãi - VGS Apple</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Khuyến mãi</h1>
        <p>Hiện tại chưa có chương trình khuyến mãi nào. Vui lòng quay lại sau!</p>
      </div>
    </>
  );
};

export default KhuyenMaiPage;
