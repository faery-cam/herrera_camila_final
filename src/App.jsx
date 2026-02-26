import { Route, Routes } from 'react-router-dom';
import Layout from './layout/Layout.jsx';

/*===========ROUTES==========*/
import Home from './pages/Home.jsx';
import Franchise from './pages/Franchise.jsx';
import SpikeChunsoft from './pages/SpikeChunsoft.jsx';
import DanganGames from './pages/DanganGames.jsx';
import Contact from './pages/Contact.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Gallery from './pages/Gallery.jsx';
import Ost from './pages/subsections/Ost.jsx'
import Timeline from './pages/subsections/Timeline.jsx';

export default function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/franquicia" element={<Franchise />} />
          <Route path="/franquicia/timeline" element={<Timeline />} />
          <Route path='/spike-chunsoft' element={<SpikeChunsoft />} />
          <Route path='/danganronpa-games' element={<DanganGames />} />
          <Route path='/contacto' element={<Contact />} />
          <Route path='/sobre-nosotros' element={<AboutUs />} />
          <Route path='/galeria' element={<Gallery />} />
          <Route path='/galeria/ost' element={<Ost />} />
        </Route>
      </Routes>
    </>
  )
}

