import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const initialForm = {
  name: "",
  company_name: "",
  phone: "",
  email: "",
  comment: "",
  product_id: ""
};

export default function RequestPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/products")
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name || !form.phone || !form.email) {
      setError("Заполните имя, телефон и email.");
      return;
    }

    try {
      setError("");
      setMessage("");
      await apiRequest("/requests", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          product_id: form.product_id ? Number(form.product_id) : null
        })
      });
      setMessage("Заявка отправлена.");
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card form-card wide request-card">
      <div className="section-head">
        <span className="eyebrow">Заявка на консультацию</span>
        <h1>Оставьте контакты, и менеджер свяжется с вами</h1>
        <p>
          Поля «рекомендованный продукт» и «окупаемость» убраны из формы, потому что клиент не должен вводить их вручную.
          Эти данные рассчитываются отдельно в подборе и калькуляторе.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Имя
          <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
        </label>

        <label>
          Компания
          <input value={form.company_name} onChange={(e) => handleChange("company_name", e.target.value)} />
        </label>

        <label>
          Телефон
          <input value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} />
        </label>

        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} />
        </label>

        <label className="full">
          Интересующий аппарат
          <select value={form.product_id} onChange={(e) => handleChange("product_id", e.target.value)}>
            <option value="">Нужна помощь с выбором</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>

        <label className="full">
          Комментарий
          <textarea
            rows="5"
            value={form.comment}
            onChange={(e) => handleChange("comment", e.target.value)}
            placeholder="Например: нужен аппарат для салона красоты с упором на коррекцию фигуры и быстрый запуск процедур."
          />
        </label>

        <button type="submit" className="button">Отправить заявку</button>
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
      </form>
    </section>
  );
}
