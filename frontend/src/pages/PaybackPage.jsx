import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

export default function PaybackPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    product_id: 1,
    average_check: 120,
    clients_per_day: 5,
    work_days_per_month: 22
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/products")
      .then((items) => {
        setProducts(items);
        if (items.length > 0) {
          setForm((prev) => ({ ...prev, product_id: items[0].id }));
        }
      })
      .catch((err) => setError(err.message));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      const response = await apiRequest("/payback/calculate", {
        method: "POST",
        body: JSON.stringify({
          product_id: Number(form.product_id),
          average_check: Number(form.average_check),
          clients_per_day: Number(form.clients_per_day),
          work_days_per_month: Number(form.work_days_per_month)
        })
      });
      setResult(response);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="split-layout">
      <form className="surface-card form-card" onSubmit={handleSubmit}>
        <div className="page-intro compact-intro">
          <span className="eyebrow">Калькулятор окупаемости</span>
          <h1>Оцените экономический потенциал покупки</h1>
          <p>Расчёт строится на среднем чеке, количестве клиентов в день и числе рабочих дней в месяц.</p>
        </div>

        <label>
          Модель оборудования
          <select value={form.product_id} onChange={(e) => setForm({ ...form, product_id: e.target.value })}>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Средний чек процедуры
          <input type="number" min="0" value={form.average_check} onChange={(e) => setForm({ ...form, average_check: e.target.value })} />
        </label>

        <label>
          Клиентов в день
          <input type="number" min="0" value={form.clients_per_day} onChange={(e) => setForm({ ...form, clients_per_day: e.target.value })} />
        </label>

        <label>
          Рабочих дней в месяц
          <input type="number" min="1" value={form.work_days_per_month} onChange={(e) => setForm({ ...form, work_days_per_month: e.target.value })} />
        </label>

        <button type="submit" className="button">Рассчитать</button>
        {error && <div className="alert error">{error}</div>}
      </form>

      <div className="surface-card recommendation-card">
        {result ? (
          <>
            <span className="eyebrow">Результат расчёта</span>
            <h2>{result.product.name}</h2>
            <div className="metric-board">
              <div className="metric-card">
                <span>Месячная выручка</span>
                <strong>{Number(result.monthly_revenue).toLocaleString("ru-RU")} $</strong>
              </div>
              <div className="metric-card">
                <span>Срок окупаемости</span>
                <strong>{Number(result.payback_months).toFixed(1)} мес.</strong>
              </div>
            </div>
          </>
        ) : (
          <>
            <span className="eyebrow">Как считается</span>
            <h2>Простая и понятная формула</h2>
            <p>Месячная выручка = средний чек × клиентов в день × рабочих дней в месяц. Срок окупаемости = цена оборудования / месячная выручка.</p>
          </>
        )}
      </div>
    </section>
  );
}
