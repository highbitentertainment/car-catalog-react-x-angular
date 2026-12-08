
import { useParams } from 'react-router-dom'
import { useState } from 'react'

export default function CarDetails() {
  const { id } = useParams()

  const apiCars = JSON.parse(localStorage.getItem('apiCars') || '[]')
  const customCars = JSON.parse(localStorage.getItem('customCars') || '[]')

  const car = [...apiCars, ...customCars].find(
    item => item.id === decodeURIComponent(id)
  )

  const [imageError, setImageError] = useState(!car?.image)

  if (!car) {
    return (
      <main>
        <h1>Автомобиль не найден</h1>
        <p>Возможно, объявление было удалено.</p>
      </main>
    )
  }

  return (
    <main className="details">
      <h1>{car.make} {car.model}</h1>

      {imageError ? (
        <div className="no-photo details-no-photo">Нет фото</div>
      ) : (
        <img
          className="details-image"
          src={car.image}
          alt={`${car.make} ${car.model}`}
          onError={() => setImageError(true)}
        />
      )}

      <section className="details-panel">
        <h2>Характеристики</h2>

        <div className="specifications">
          <p>Марка: <strong>{car.make}</strong></p>
          <p>Модель: <strong>{car.model}</strong></p>
          <p>Год выпуска: <strong>{car.year || 'Не указан'}</strong></p>
          <p>Тип кузова: <strong>{car.type || 'Не указан'}</strong></p>
          <p>Топливо: <strong>{car.fuel || 'Не указано'}</strong></p>
          <p>Коробка: <strong>{car.gearbox || 'Не указана'}</strong></p>
          <p>Мощность: <strong>{car.power ? `${car.power} л.с.` : 'Не указана'}</strong></p>
          <p>
            Цена: <strong>
              {car.price
                ? `${Number(car.price).toLocaleString('ru-RU')} ₽`
                : 'Не указана'}
            </strong>
          </p>
        </div>
      </section>
    </main>
  )
}
