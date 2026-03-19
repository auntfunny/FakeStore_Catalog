import Intro from "../components/Intro";
import ProductList from "../components/ProductList";

function Home({ products, loading }) {
  return (
    <main className="md:flex md:flex-col md:items-center min-h-screen bg-accbg2">
      <Intro />
      <ProductList products={products} loading={loading} />
    </main>
  );
}

export default Home;
