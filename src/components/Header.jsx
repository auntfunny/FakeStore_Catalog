import { useState, useContext } from "react";
import MobileHeaderButtons from "./MobileHeaderButtons";
import DesktopHeaderButtons from "./DesktopHeaderButtons";
import { useMediaQuery } from "../App";
import { Link } from "react-router-dom";
import { ProductFilter } from "../App";

function Header({ handleInput }) {
  const chooseFilter = useContext(ProductFilter);
  const [navBar, setNavBar] = useState(false);
  const [searchBar, setSearchBar] = useState(false);
  const isBigScreen = useMediaQuery("(min-width: 768px)");
  let navClasses, searchClasses;

  const toggleNavBar = () => {
    setNavBar(!navBar);
    if (searchBar) {
      setSearchBar(!searchBar);
    }
  };

  const toggleSearchBar = () => {
    setSearchBar(!searchBar);
    if (navBar) {
      setNavBar(!navBar);
    }
  };
  if (navBar) {
    navClasses =
      "overflow-hidden max-h-100 absolute top-20 left-0 md:static md:max-h-100 flex justify-between items-center px-4 w-full md:w-80 lg:w-100 text-accDark bg-accbg1 font-semibold transition-all duration-300 ease-in-out";
  } else {
    navClasses =
      "overflow-hidden max-h-0 absolute top-20 left-0 md:static md:max-h-100 flex justify-between items-center px-4 w-full md:w-80 lg:w-100 text-accDark bg-accbg1 font-semibold transition-all duration-300 ease-in-out";
  }

  if (searchBar) {
    searchClasses =
      "overflow-hidden max-h-100 absolute top-20 left-0 lg:hidden flex justify-center w-full bg-accbg1 transition-all duration-300 ease-in-out";
  } else {
    searchClasses =
      "overflow-hidden max-h-0 absolute top-20 left-0 lg:hidden flex justify-center w-full bg-accbg1 transition-all duration-300 ease-in-out";
  }

  return (
    <header className="sticky top-0 z-10 flex gap-8 justify-between items-center p-4 border-b-4 border-accBorder bg-accbg2 md:bg-accbg1 w-full h-20">
      <button
        type="button"
        onClick={toggleNavBar}
        className="md:hidden hover:shadow p-1 rounded-lg"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-6 text-accDark"
        >
          <path
            fillRule="evenodd"
            d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <div className="flex items-center gap-1 lg:gap-2">
        <Link to="/" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-8 hidden md:block text-accBlue"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z"
              clipRule="evenodd"
            />
          </svg>
          <h1 className="text-2xl md:text-3xl text-accBlue md:text-accDark font-bold">
            LUXE<span className="hidden md:inline text-accBlue">.</span>
          </h1>
        </Link>
        <nav className={navClasses} onClick={navBar ? toggleNavBar : undefined}>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Men's")}
            className="my-2 hover:text-accBlue hover:cursor-pointer"
          >
            Men's
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Women's")}
            className="my-2 hover:text-accBlue hover:cursor-pointer"
          >
            Women's
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Electronics")}
            className="my-2 hover:text-accBlue hover:cursor-pointer"
          >
            Electronics
          </Link>
          <Link
            to="/filters"
            onClick={() => chooseFilter("Jewelery")}
            className="my-2 hover:text-accBlue hover:cursor-pointer"
          >
            Jewelery
          </Link>
        </nav>
        <div className={searchClasses}>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="size-4 text-gray-400 absolute top-4 left-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            <input
              onInput={handleInput}
              type="text"
              placeholder="Search Products..."
              className="w-xs bg-accInput p-1 pl-6 my-2 placeholder:text-gray-400 rounded-lg focus:outline-none focus:inset-ring-2 focus:inset-ring-accBlue"
            />
          </div>
        </div>
      </div>
      {isBigScreen ? (
        <DesktopHeaderButtons handleInput={handleInput} />
      ) : (
        <MobileHeaderButtons toggleSearchBar={toggleSearchBar} />
      )}
    </header>
  );
}

export default Header;
