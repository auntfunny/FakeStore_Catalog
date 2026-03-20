import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <main className="relative flex flex-col justify-center items-center gap-6 bg-accbg2 w-full min-h-screen md:min-h-100 p-4">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl text-accDark">
        Page Not Found
      </h2>
      <p className="text-center">
        The page you are searching for doesn't exist, maybe we will make it
        later
      </p>
      <Link
        to="/"
        className="flex justify-center items-center gap-2 w-60 h-10 mb-4 border-2 border-accBlue bg-accBlue text-white rounded-lg font-semibold hover:cursor-pointer hover:bg-white hover:text-accBlue hover:shadowLg transition-all duration-300 ease-in-out"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
          />
        </svg>
        Back to Home
      </Link>
    </main>
  );
}

export default PageNotFound;
