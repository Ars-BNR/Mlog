import cl from './ProductCard.module.css';

const ProductCard = ({ title, subtitle, price, image }) => {
  return (
    <div className={cl.card}>
      <div className={cl.card__image_wrapper}>
        <img src={image} alt={title} className={cl.card__image} />
      </div>
      <div className={cl.card__content}>
        <h3 className={cl.card__title}>{title}</h3>
        {subtitle && <p className={cl.card__subtitle}>{subtitle}</p>}
        <p className={cl.card__price}>{price} ₽</p>
      </div>
    </div>
  );
};

export default ProductCard;