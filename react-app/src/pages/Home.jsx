
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">CAR CATALOG</span>
          <h1>Найди автомобиль своей мечты</h1>
          <p>
            Изучай характеристики автомобилей, сравнивай варианты
            и находи подходящую модель.
          </p>
          <Link to="/cars" className="primary-button">
            Перейти в каталог
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Возможности каталога</h2>
        <div className="features-grid">
          <article>
            <h3>Каталог</h3>
            <p>Просматривай автомобили и их характеристики.</p>
          </article>
          <article>
            <h3>Поиск</h3>
            <p>Находи автомобили по марке и модели.</p>
          </article>
          <article>
            <h3>Объявления</h3>
            <p>Добавляй собственные автомобили в каталог.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
