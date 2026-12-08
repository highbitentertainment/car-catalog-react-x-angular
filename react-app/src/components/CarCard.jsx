
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function CarCard({ car, onDelete }) {
  const [imageError, setImageError] = useState(!car.image)

  return (
    <article className="car-card">
      {imageError ? (
        <div className="no-photo">Нет фото</div>
      ) : (
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          onError={() => setImageError(true)}
        />
      )}

      <div className="car-card-content">
        <h3>{car.make} {car.model}</h3>

        <p>Год выпуска: {car.year || 'Не указан'}</p>
        <p>Тип кузова: {car.type || 'Не указан'}</p>
        <p>Топливо: {car.fuel || 'Не указано'}</p>
        <p>Коробка: {car.gearbox || 'Не указана'}</p>
        <p>Мощность: {car.power ? `${car.power} л.с.` : 'Не указана'}</p>

        <p className="car-price">
          {car.price
            ? `${Number(car.price).toLocaleString('ru-RU')} ₽`
            : 'Цена не указана'}
        </p>

        <div className="card-actions">
          <Link
            to={`/cars/${encodeURIComponent(car.id)}`}
            className="primary-button"
          >
            Подробнее
          </Link>

          {onDelete && (
            <button
              className="delete-button"
              onClick={() => onDelete(car.id)}
            >
              Удалить
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
