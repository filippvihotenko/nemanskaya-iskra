import { useState } from "react";
import { apiRequest } from "../api/client";

const initialForm = {
  business_type: "beauty_salon",
  goal: "body_shaping",
  budget_level: "medium"
};

export default function QuizPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      const response = await apiRequest("/quiz/recommend", {
        method: "POST",
        body: JSON.stringify(form)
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
          <span className="eyebrow">Подбор оборудования</span>
          <h1>Найдите подходящую модель за пару шагов</h1>
          <p>Подбор учитывает тип бизнеса, основную задачу оборудования и ожидаемый бюджетный сегмент.</p>
        </div>

        <label>
          Тип предприятия
          <select value={form.business_type} onChange={(e) => setForm({ ...form, business_type: e.target.value })}>
            <option value="beauty_salon">Салон красоты</option>
            <option value="beauty_clinic">Косметологическая клиника</option>
            <option value="wellness_center">Wellness-центр</option>
            <option value="spa_center">SPA-центр</option>
            <option value="medical_center">Медицинский центр</option>
            <option value="clinic">Клиника</option>
          </select>
        </label>

        <label>
          Основная задача
          <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
            <option value="quick_start">Быстрый запуск body-направления</option>
            <option value="body_shaping">Коррекция фигуры</option>
            <option value="drainage">Лимфодренаж и мягкие курсовые процедуры</option>
            <option value="rehabilitation">Восстановительные процедуры</option>
            <option value="premium_body">Премиальная интенсивная коррекция</option>
            <option value="multi_service">Несколько направлений услуг</option>
          </select>
        </label>

        <label>
          Бюджетный сегмент
          <select value={form.budget_level} onChange={(e) => setForm({ ...form, budget_level: e.target.value })}>
            <option value="basic">Базовый</option>
            <option value="medium">Средний</option>
            <option value="premium">Премиум</option>
          </select>
        </label>

        <button type="submit" className="button">Получить рекомендацию</button>
        {error && <div className="alert error">{error}</div>}
      </form>

      <div className="surface-card recommendation-card">
        {result ? (
          <>
            <span className="eyebrow">Результат подбора</span>
            <h2>{result.product.name}</h2>
            <p>{result.explanation}</p>
            <div className="recommendation-preview">
              <img src={result.product.image_url} alt={result.product.name} className="recommendation-image" />
            </div>
            <div className="detail-card">
              <span className="product-card-label">Технология</span>
              <strong>{result.product.technology}</strong>
            </div>
            <div className="detail-card">
              <span className="product-card-label">Ориентир цены</span>
              <strong>{Number(result.product.price).toLocaleString("ru-RU")} $</strong>
            </div>
          </>
        ) : (
          <>
            <span className="eyebrow">Результат</span>
            <h2>Здесь появится рекомендованная модель</h2>
            <p>После ответа на вопросы сервис покажет аппарат и кратко объяснит, почему он лучше всего подходит под ваш сценарий.</p>
          </>
        )}
      </div>
    </section>
  );
}
