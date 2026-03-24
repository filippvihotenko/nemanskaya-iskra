import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-media">
        <img src={product.image_url} alt={product.name} className="product-image" />
      </div>
      <div className="product-card-body">
        <div className="product-card-head">
          <span className="badge">{product.price_segment}</span>
          <span className="product-card-tech">{product.technology}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.short_description}</p>
        <div className="product-card-footer">
          <div>
            <span className="product-card-label">Категория</span>
            <strong>{product.category}</strong>
          </div>
          <div>
            <span className="product-card-label">Ориентир цены</span>
            <strong>{Number(product.price).toLocaleString("ru-RU")} $</strong>
          </div>
        </div>
        <Link to={`/products/${product.id}`} className="button secondary wide-button">
          Подробнее
        </Link>
      </div>
    </article>
  );
}
