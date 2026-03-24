import { Link } from "react-router-dom";

const benefits = [
  {
    title: "Быстрый первичный выбор",
    text: "Клиент отвечает на несколько вопросов и сразу получает рекомендацию по подходящей модели."
  },
  {
    title: "Понимание экономики покупки",
    text: "Калькулятор показывает ориентировочную месячную выручку и срок окупаемости аппарата."
  },
  {
    title: "Переход к заявке без лишних шагов",
    text: "После подбора пользователь может сразу оставить контакты и перейти к консультации."
  }
];

const focusProducts = [
  { name: "SFERA TUBE MED", note: "восстановительные и деликатные протоколы" },
  { name: "B-FLEXY", note: "коррекция фигуры и body-направление" },
  { name: "R-SLEEK", note: "premium-сегмент и интенсивные протоколы" }
];

export default function HomePage() {
  return (
    <div className="stack">
      <section className="hero-shell">
        <div className="hero-panel-main">
          <span className="eyebrow">Профессиональный подбор оборудования</span>
          <h1>Подберите аппарат под задачи салона, клиники или wellness-центра</h1>
          <p>
            Сервис помогает оценить, какое оборудование лучше подходит под формат бизнеса, какие задачи оно закрывает
            и насколько быстро инвестиция может начать работать на выручку.
          </p>
          <div className="hero-actions">
            <Link to="/quiz" className="button">
              Пройти подбор
            </Link>
            <Link to="/catalog" className="button secondary">
              Открыть каталог
            </Link>
          </div>
        </div>

        <div className="hero-panel-side">
          <div className="hero-side-card hero-stat-card">
            <span className="hero-stat-value">6</span>
            <span className="hero-stat-label">моделей в каталоге</span>
          </div>
          <div className="hero-side-card hero-list-card">
            <span className="eyebrow">Фокус линейки</span>
            <ul className="focus-list">
              {focusProducts.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="benefit-grid">
        {benefits.map((item) => (
          <article key={item.title} className="benefit-card">
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="showcase-block">
        <div className="showcase-copy">
          <span className="eyebrow">Как работает сервис</span>
          <h2>От выбора оборудования к осмысленной заявке</h2>
          <p>
            Пользователь не теряется в длинном каталоге: сначала понимает, какой тип решения нужен его бизнесу, затем
            оценивает окупаемость и только после этого оставляет заявку на консультацию.
          </p>
        </div>
        <div className="showcase-steps">
          <div className="showcase-step">
            <span>01</span>
            <strong>Подбор по 3 вопросам</strong>
          </div>
          <div className="showcase-step">
            <span>02</span>
            <strong>Расчёт окупаемости</strong>
          </div>
          <div className="showcase-step">
            <span>03</span>
            <strong>Заявка на консультацию</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
