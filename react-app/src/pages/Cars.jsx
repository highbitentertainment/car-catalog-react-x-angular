
import { useEffect, useState } from 'react'
import CarCard from '../components/CarCard'

const API =
  'https://api.carsdataset.com/api/v1/preview/search?page=1&page_size=100'

export default function Cars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('all')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortYear, setSortYear] = useState('')

  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API)

        if (!response.ok) {
          throw new Error(`Ошибка API: ${response.status}`)
        }

        const data = await response.json()

        if (!Array.isArray(data.results)) {
          throw new Error('Некорректный ответ API')
        }

        const formattedCars = data.results.map((car, index) => ({
          id: `${car.brand}-${car.model}-${car.year}-${index}`,
          make: car.brand,
          model: car.model,
          year: car.year,
          type: car.segment || '',
          fuel: car.fuel_type || '',
          gearbox: car.transmission || '',
          power: car.power_hp || '',
          price: '',
          image: `https://carapi.trustcar.info/getImage?make=${encodeURIComponent(car.brand)}&model=${encodeURIComponent(car.model)}`,
          source: 'api'
        }))

        const saved = JSON.parse(
          localStorage.getItem('customCars') || '[]'
        )

        setCars([...formattedCars, ...saved])
        localStorage.setItem('apiCars', JSON.stringify(formattedCars))
      } catch (err) {
        setError(err.message || 'Не удалось загрузить автомобили')
      } finally {
        setLoading(false)
      }
    }

    loadCars()
  }, [])

  function deleteCar(id) {
    const saved = JSON.parse(
      localStorage.getItem('customCars') || '[]'
    )

    const updated = saved.filter(car => car.id !== id)

    localStorage.setItem('customCars', JSON.stringify(updated))
    setCars(current => current.filter(car => car.id !== id))
  }

  const brands = [...new Set(
    cars.map(car => car.make).filter(Boolean)
  )]

  let filteredCars = cars.filter(car => {
    const name = `${car.make} ${car.model}`.toLowerCase()

    const matchesSearch = name.includes(search.toLowerCase())
    const matchesBrand = brand === 'all' || car.make === brand
    const matchesPrice =
      !maxPrice || (car.price && Number(car.price) <= Number(maxPrice))

    return matchesSearch && matchesBrand && matchesPrice
  })

  if (sortYear === 'newest') {
    filteredCars.sort(
      (a, b) => Number(b.year || 0) - Number(a.year || 0)
    )
  } else if (sortYear === 'oldest') {
    filteredCars.sort(
      (a, b) => Number(a.year || 0) - Number(b.year || 0)
    )
  }

  if (loading) {
    return <main><p className="status-message">Загрузка автомобилей...</p></main>
  }

  if (error) {
    return (
      <main>
        <h1>Не удалось загрузить каталог</h1>
        <p className="status-message">{error}</p>
        <button
          className="primary-button"
          onClick={() => window.location.reload()}
        >
          Повторить загрузку
        </button>
      </main>
    )
  }

  return (
    <main>
      <div className="page-heading">
        <div>
          <h1>Автомобили</h1>
          <p className="page-description">
            Найдено автомобилей: {filteredCars.length}
          </p>
        </div>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Поиск по марке или модели"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={brand}
          onChange={e => setBrand(e.target.value)}
        >
          <option value="all">Все марки</option>
          {brands.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Цена до (₽)"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />

        <select
          value={sortYear}
          onChange={e => setSortYear(e.target.value)}
        >
          <option value="">Без сортировки</option>
          <option value="newest">Сначала новые</option>
          <option value="oldest">Сначала старые</option>
        </select>
      </div>

      {filteredCars.length > 0 ? (
        <div className="cars-grid">
          {filteredCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              onDelete={
                car.source === 'custom' ? deleteCar : null
              }
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">Автомобили не найдены.</p>
      )}
    </main>
  )
}
