import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from './components/header'
import MapView from './components/mapView'
import PlaceDetails from './components/placeDetails'
import './App.css'

function App() {
  return (
    <div className='p-4'>
      <Header />
      <Router>
        <Routes>
          <Route path="/" element={<MapView />} />
          <Route path="/place/:id" element={<PlaceDetails />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
