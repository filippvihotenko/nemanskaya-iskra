import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest(`/products/${id}`)
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return <div className="alert error">{error}</div>;
  }

  if (!product) {
    return <div className="surface-card">Загрузка...</div>;
  }

  return (
    <section className="product-layout">
      <div className="product-hero-card">
        <div className="product-hero-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="lead">{product.short_description}</p>
          <p>{product.full_description}</p>
          <div className="hero-actions">
            <Link to="/payback" className="button">
              Рассчитать окупаемость
            </Link>
            <Link to="/request" className="button secondary">
              Оставить заявку
            </Link>
          </div>
        </div>
        <div className="product-hero-media">
          <img src={product.image_url} alt={product.name} className="product-detail-image" />
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-card">
          <span className="product-card-label">Технология</span>
          <strong>{product.technology}</strong>
        </div>
        <div className="detail-card">
          <span className="product-card-label">Область применения</span>
          <strong>{product.application_area}</strong>
        </div>
        <div className="detail-card">
          <span className="product-card-label">Ценовой сегмент</span>
          <strong>{product.price_segment}</strong>
        </div>
        <div className="detail-card">
          <span className="product-card-label">Ориентир цены</span>
          <strong>{Number(product.price).toLocaleString("ru-RU")} $</strong>
        </div>
      </div>
    </section>
  );
}
