import { useContext, useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import FiltersMobile from "./FiltersMobile";
import { ApiLoadError, useMediaQuery } from "../App";
import { Link } from "react-router-dom";
import { ProductFilter } from "../App";
import ProductCardSkeleton from "./ProductCardSkeleton";
import ErrorLoadMessage from "./ErrorLoadMessage";

function ProductList({ products, loading }) {
  const chooseFilter = useContext(ProductFilter);
  const apiError = useContext(ApiLoadError);
  const [loadNum, setLoadNum] = useState(4);
  const isBigScreen = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    if(apiError){
      setLoadNum(0);
    }
  }, [apiError]);

  const moreProducts = () => {
    setLoadNum((load) => load + 4);
  };

  const displayedProducts = products.slice(0, loadNum);

  return (
    <section className="flex flex-col items-center">
      <div className="flex justify-between w-full lg:max-w-7xl px-5 pt-8">
        <h3 className="text-xl font-semibold text-accDark">Our Products</h3>
        <Link to="/filters" onClick={() => chooseFilter("")} className="flex items-center gap-1 p-1 px-2 rounded-2xl text-accBlue font-semibold hover:bg-gray-200 transition-colors duration-200 ease-in-out">
          <p>See All</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="size-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  md:gap-10 p-8 md:px-12 lg:max-w-7xl w-full">
        {loading ? (
          Array(4).fill().map((item, index) => (
            <ProductCardSkeleton key={index} />
          ))
        ) : apiError ? <ErrorLoadMessage /> :(
          displayedProducts.map((item) => (
            <ProductCard product={item} key={item.id} />
          ))
        )}
      </div>
      {loadNum < products.length && (
        <button
          type="button"
          onClick={moreProducts}
          className="w-60 h-10 mb-4 border-2 border-accBlue bg-accBlue text-white rounded-lg font-semibold hover:cursor-pointer hover:bg-white hover:text-accBlue hover:shadow-lg transition-all duration-300 ease-in-out"
        >
          Show More Products
        </button>
      )}
      <p className="text-gray-400 mb-4">{loadNum} of {products.length} products</p>
      {!isBigScreen && <FiltersMobile/>}
    </section>
  );
}

export default ProductList;
