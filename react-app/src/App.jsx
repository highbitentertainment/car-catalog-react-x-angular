import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Cars from './pages/Cars'
import CarDetails from './pages/CarDetails'
import AddCar from './pages/AddCar'

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/cars" replace />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/add-car" element={<AddCar />} />
        <Route path="*" element={<Navigate to="/cars" replace />} />
      </Routes>
    </>
  )
}
