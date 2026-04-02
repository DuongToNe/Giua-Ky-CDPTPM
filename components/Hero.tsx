import styles from './Hero.module.css';

const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.headline}>
          Mua điện thoại chính hãng<br />
          Giá tốt mỗi ngày
        </h1>
        <p className={styles.subheadline}>
          Tư vấn nhanh với AI – chọn đúng máy trong 30 giây
        </p>
        <div className={styles.ctaButtons}>
          <button className={styles.primaryCta}>Xem sản phẩm</button>
          <button className={styles.secondaryCta}>Chat với AI</button>
        </div>
      </div>
      <div className={styles.visual}>
        {/* Placeholder for the iPhone mockup */}
        <div className={styles.mockup}></div>
      </div>
    </div>
  );
};

export default Hero;
