import { Route, Routes } from 'react-router-dom';
import Layout from './layout/Layout.jsx';

/*===========ROUTES==========*/
import Home from './pages/Home.jsx';
import Franchise from './pages/Franchise.jsx';
import Timeline from './pages/subsections/Timeline.jsx';
import DanganGames from './pages/DanganGames.jsx';
import GameSheet from './pages/subsections/GameSheet.jsx';
import Characters from './pages/Characters.jsx';
import Protagonist from './pages/subsections/Protagonist.jsx';
import Gallery from './pages/Gallery.jsx';
import Ost from './pages/subsections/Ost.jsx';
import Executions from './pages/subsections/Executions.jsx';
import Game from './pages/Game.jsx';
import SpikeChunsoft from './pages/SpikeChunsoft.jsx';
import MoreGames from './pages/subsections/MoreGames.jsx';
import Contact from './pages/Contact.jsx';
import AboutUs from './pages/AboutUs.jsx';

/*===========ROUTES==========*/

export default function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/franquicia" element={<Franchise />} />
          <Route path="/franquicia/timeline" element={<Timeline />} />
          <Route path='/danganronpa-games' element={<DanganGames />} />
          <Route path='/danganronpa-games/ficha' element={<GameSheet />} />
          <Route path='/personajes' element={<Characters />} />
          <Route path='/personajes/protagonistas' element={<Protagonist />} />
          <Route path='/galeria' element={<Gallery />} />
          <Route path='/galeria/ost' element={<Ost />} />
          <Route path='/galeria/ejecuciones' element={<Executions />} />
          <Route path='/juego' element={<Game />} />
          <Route path='/spike-chunsoft' element={<SpikeChunsoft />} />
          <Route path='/spike-chunsoft/mas-juegos' element={<MoreGames />} />
          <Route path='/contacto' element={<Contact />} />
          <Route path='/sobre-nosotros' element={<AboutUs />} />

        </Route >
      </Routes >
    </>
  )
}

