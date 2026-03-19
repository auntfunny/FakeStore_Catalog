import { createContext, useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import "./index.css";
import Header from "./components/Header";
import FooterMobile from "./components/FooterMobile";
import Home from "./pages/Home";
import axios from "axios";
import Footer from "./components/Footer";
import Filters from "./pages/Filters";
import Individual from "./pages/Individual";
import Search from "./pages/Search";

export const ProductFilter = createContext();

function App() {
  const [products, setProducts] = useState([]);
  const [filterName, setFilterName] = useState("");
  const [searching, setSearching] = useState("");
  const [loading, setLoading] = useState(true);
  const isBigScreen = useMediaQuery("(min-width: 768px)");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        const { data } = await axios.get("https://fakestoreapi.com/products");
        setProducts(data);
      } catch (error) {
        console.error("Something went wrong: ", error);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, filterName]);

  const chooseFilter = (value) => {
    setFilterName(value);
  };

  const handleInput = (event) => {
    setSearching(event.target.value);
  }
  
  useEffect(() => {
    if(searching && pathname !== "/search"){
      navigate(`/search`)
    }
  }, [searching]);

  return (
    <>
      <ProductFilter value={chooseFilter}>
        <Header handleInput={handleInput}/>
        <Routes>
          <Route path="/" element={<Home products={products} loading={loading} />}></Route>
          <Route
            path="/filters"
            element={<Filters products={products} filterName={filterName} />}
          ></Route>
          <Route path="/product/:id" element={<Individual />}></Route>
          <Route path="/search" element={<Search products={products} searching={searching}/>}></Route>
        </Routes>
        {isBigScreen ? <Footer handleInput={handleInput}s/> : <FooterMobile />}
      </ProductFilter>
    </>
  );
}

export default App;

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
};
