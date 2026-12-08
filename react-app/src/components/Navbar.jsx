
import { NavLink } from 'react-router-dom'

function getAngularComparisonUrl() {
  let customCars = []

  try {
    customCars = JSON.parse(
      localStorage.getItem('customCars') || '[]'
    )

    if (!Array.isArray(customCars)) {
      customCars = []
    }
  } catch {
    customCars = []
  }

  const url = new URL(
    `${window.location.protocol}//${window.location.hostname}:4200/compare`
  )

  url.searchParams.set('importCars', JSON.stringify(customCars))

  return url.toString()
}

export default function Navbar() {
  return (
    <header className="navbar">
      <nav>
        <NavLink to="/cars">Автомобили</NavLink>

        <NavLink to="/add-car">
          Добавить автомобиль
        </NavLink>

        <a
          href={getAngularComparisonUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Сравнение в Angular
        </a>
      </nav>
    </header>
  )
}
