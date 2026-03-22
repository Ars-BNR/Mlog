import ProductCard from '../Card/ProductCard';
import cl from './TrendingSection.module.css';

const TrendingSection = ({ products }) => {
  return (
    <section className={cl.section}>
      <h2 className={cl.section__title}>В тренде</h2>
      <div className={cl.section__scroll_container}>
        <div className={cl.section__cards}>
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;