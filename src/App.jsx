import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout';
import Home from './pages/Home';
import Franchise from './pages/Franchise';


export default function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/franquicia" element={<Franchise />} />
          <Route />
        </Route>
      </Routes>
    </>
  )
}

