import BackButton from "../components/BackButton";
import ProductCard from "../components/ProductCard";

function Filters({ products, filterName }) {
  let filteredProducts;
  if(filterName){
    filteredProducts = products.filter(
      (product) => product.category.split(" ")[0] === filterName.toLowerCase(),
    );
  } else {
    filteredProducts = products;
  }

  return (
    <main className="relative md:flex md:flex-col md:items-center min-h-screen bg-accbg2">
      <BackButton />
      <h2 className="p-4 pl-16 text-accDark text-3xl font-bold underline">{filterName || "All Items"}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  md:gap-10 p-8 md:px-12 lg:max-w-7xl w-full">
        {filteredProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </main>
  );
}

export default Filters;
