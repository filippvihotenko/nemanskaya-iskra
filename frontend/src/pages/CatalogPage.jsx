import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/products")
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="stack">
      <div className="page-intro">
        <span className="eyebrow">Каталог</span>
        <h1>Линейка оборудования для эстетических и восстановительных процедур</h1>
        <p>
          В каталоге собраны базовые, средние и premium-модели, чтобы клиент мог выбирать не только по типу технологии,
          но и по масштабу бизнеса, формату процедур и ценовому сегменту.
        </p>
      </div>

      {error && <div className="alert error">{error}</div>}

      <div className="catalog-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
