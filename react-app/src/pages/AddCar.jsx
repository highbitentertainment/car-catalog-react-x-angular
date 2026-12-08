
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  make: '',
  model: '',
  year: '',
  type: '',
  fuel: '',
  gearbox: '',
  power: '',
  price: '',
  image: ''
}

export default function AddCar() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const year = Number(form.year)
    const price = Number(form.price)
    const power = Number(form.power)

    if (Object.values(form).some(value => !String(value).trim())) {
      setError('Заполните все поля.')
      return
    }

    if (year < 1886 || year > new Date().getFullYear() + 1) {
      setError('Укажите корректный год выпуска.')
      return
    }

    if (price <= 0 || power <= 0) {
      setError('Цена и мощность должны быть больше нуля.')
      return
    }

    const saved = JSON.parse(localStorage.getItem('customCars') || '[]')

    const newCar = {
      ...form,
      id: `custom-${Date.now()}`,
      source: 'custom'
    }

    localStorage.setItem(
      'customCars',
      JSON.stringify([...saved, newCar])
    )

    navigate('/cars')
  }

  return (
    <main className="form-page">
      <h1>Добавить автомобиль</h1>
      <p className="page-description">
        Укажите характеристики автомобиля для нового объявления.
      </p>

      <form className="car-form" onSubmit={handleSubmit}>
        <label>
          Марка
          <input
            name="make"
            value={form.make}
            onChange={handleChange}
            placeholder="BMW"
            required
          />
        </label>

        <label>
          Модель
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="M5"
            required
          />
        </label>

        <label>
          Год выпуска
          <input
            name="year"
            type="number"
            min="1886"
            max={new Date().getFullYear() + 1}
            value={form.year}
            onChange={handleChange}
            placeholder="2022"
            required
          />
        </label>

        <label>
          Цена (₽)
          <input
            name="price"
            type="number"
            min="1"
            value={form.price}
            onChange={handleChange}
            placeholder="5000000"
            required
          />
        </label>

        <label>
          Тип кузова
          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="Седан"
            required
          />
        </label>

        <label>
          Тип топлива
          <input
            name="fuel"
            value={form.fuel}
            onChange={handleChange}
            placeholder="Бензин"
            required
          />
        </label>

        <label>
          Коробка передач
          <input
            name="gearbox"
            value={form.gearbox}
            onChange={handleChange}
            placeholder="Автомат"
            required
          />
        </label>

        <label>
          Мощность (л.с.)
          <input
            name="power"
            type="number"
            min="1"
            value={form.power}
            onChange={handleChange}
            placeholder="625"
            required
          />
        </label>

        <label className="full-width">
          Ссылка на фотографию
          <input
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="https://example.com/car.jpg"
            required
          />
        </label>

        {error && <p className="form-error full-width">{error}</p>}

        <button type="submit" className="primary-button full-width">
          Опубликовать объявление
        </button>
      </form>
    </main>
  )
}
