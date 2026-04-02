import styles from './CategorySection.module.css';

const categories = [
  { name: 'iPhone', icon: '📱' },
  { name: 'Samsung', icon: '📱' },
  { name: 'Phụ kiện', icon: '🎧' },
  { name: 'Smartwatch', icon: '⌚' },
];

const CategorySection = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Danh mục sản phẩm</h2>
      <div className={styles.grid}>
        {categories.map((category) => (
          <div key={category.name} className={styles.card}>
            <span className={styles.icon}>{category.icon}</span>
            <h3 className={styles.cardTitle}>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
