import BackButton from "../components/BackButton";
import ProductCard from "../components/ProductCard";

function Search({ products, searching }) {
  let filteredProducts;
  if (products) {
    if (!searching) {
      filteredProducts = [...products];
    } else {
      filteredProducts = products.filter((product) =>
        product.title
          .trim()
          .toLowerCase()
          .includes(searching.trim().toLowerCase()),
      );
    }
  }

  return (
    <main className="relative md:flex md:flex-col md:items-center min-h-screen bg-accbg2 ">
      <BackButton />
      <h2 className="p-4 pl-16 md:pl-32 lg:pl-48 text-accDark text-3xl font-bold self-start">Search results for {searching}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  md:gap-10 p-8 md:px-12 lg:max-w-7xl w-full">
        {filteredProducts.length > 0 ?
          filteredProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          )) : <h3 className="text-2xl col-span-4 text-accDark text-center p-10">No items match your search</h3>}
      </div>
    </main>
  );
}

export default Search;
