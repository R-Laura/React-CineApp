import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Movies from "./pages/Movies";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import MovieDetail from "./pages/MovieDetail";
import { ROUTES } from './constants/routes.js';

export default function App() {

  return (
    <Router>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />}>
            <Route path={ROUTES.ABOUT} element={<About />} />
          </Route>
          <Route path={ROUTES.OFFERS} element={<Offers />} />
          <Route path={ROUTES.MOVIES} element={<Movies />} />
          <Route path={ROUTES.MOVIEDETAIL} element={<MovieDetail />} />
          <Route path="*" element={<h1 className="error-page">404- Page not found</h1>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

