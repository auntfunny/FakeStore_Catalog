import { useContext } from "react";
import BackButton from "../components/BackButton";
import ProductCard from "../components/ProductCard";
import { ApiLoadError } from "../App";
import ErrorLoadMessage from "../components/ErrorLoadMessage";

function Filters({ products, filterName }) {
  const apiError = useContext(ApiLoadError);
  let filteredProducts;
  if (filterName) {
    filteredProducts = products.filter(
      (product) => product.category.split(" ")[0] === filterName.toLowerCase(),
    );
  } else {
    filteredProducts = products;
  }
  if(filterName === "Men's" || filterName === "Women's"){
    filterName += " Clothing"
  }

  return (
    <main className="relative md:flex md:flex-col md:items-center min-h-screen bg-accbg2">
      <BackButton />
      {apiError ? (
        <ErrorLoadMessage />
      ) : (
        <div className="md:flex md:flex-col md:items-center">
          <h2 className="p-4 pl-16 text-accDark text-3xl font-bold underline">
            {filterName || "All Items"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  md:gap-10 p-8 md:px-12 lg:max-w-7xl w-full">
            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

export default Filters;
