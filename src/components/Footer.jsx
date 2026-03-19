import { useContext } from "react";
import { ProductFilter } from "../App";
import { Link } from "react-router-dom";

function Footer() {
  const chooseFilter = useContext(ProductFilter);
  return (
    <footer className="bg-accbg1 h-116 border-t-4 px-8 pt-12 border-accBorder">
      <div className="flex justify-between max-w-full h-80">
        <div className="flex flex-col gap-8 lg:gap-12 w-1/5 h-full">
          <div className="flex gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-7 text-accBlue"
            >
              <path
                fillRule="evenodd"
                d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z"
                clipRule="evenodd"
              />
            </svg>
            <h1 className="text-2xl text-accDark font-bold">
              LUXE<span className="text-accBlue">.</span>
            </h1>
          </div>
          <p className="text-gray-400">
            Your one-stop destination for premium lifestyle products, from
            jewelery to electronics. Quality guarenteed.
          </p>
          <div className="flex justify-evenly w-30">
            <div className="flex justify-center items-center text-accDark bg-accbg2 w-8 h-8 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
                />
              </svg>
            </div>
            <div className="flex justify-center items-center text-accDark bg-accbg2 w-8 h-8 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 w-1/5">
          <h3 className="uppercase text-lg tracking-wider font-bold text-accDark">
            Categories
          </h3>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Men's")}
            className="text-gray-400 hover:text-accBlue hover:cursor-pointer"
          >
            Men's Fashion
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Women's")}
            className="text-gray-400 hover:text-accBlue hover:cursor-pointer"
          >
            Women's Fashion
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Electronics")}
            className="text-gray-400 hover:text-accBlue hover:cursor-pointer"
          >
            Electronics
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Jewelery")}
            className="text-gray-400 hover:text-accBlue hover:cursor-pointer"
          >
            Jewelery
          </Link>
        </div>
        <div className="flex flex-col gap-8 w-1/5">
          <h3 className="uppercase text-lg tracking-wider font-bold text-accDark">
            Support
          </h3>
          <p className="text-gray-400">Help Center</p>
          <p className="text-gray-400">Shipping Policy</p>
          <p className="text-gray-400">Returns & Refunds</p>
          <p className="text-gray-400">Order Tracking</p>
        </div>
        <div className="flex flex-col gap-8 w-1/5">
          <h3 className="uppercase text-lg tracking-wider font-bold text-accDark">
            Newsletter
          </h3>
          <p className="text-gray-400">
            Get the latest updates on new arrivals and sales.
          </p>
          <input
            type="text"
            name="subscribeEmail"
            id="subscribeEmail"
            placeholder="Your email address"
            className="bg-accInput rounded-lg p-2 w-full focus:outline-none focus:inset-ring-2 focus:inset-ring-accBlue"
          />
          <button
            type="button"
            className="w-full h-10 mb-4 bg-accBlue text-white rounded-lg font-semibold border-2 border-accBlue hover:cursor-pointer hover:bg-white hover:text-accBlue hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            Subscribe
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center h-20 border-t-2 border-accBorder text-sm text-gray-400">
        <p>&#169; 2026 Luxe Store. Powered by FakeStore API.</p>
        <div className="flex gap-8">
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>Cookies</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
