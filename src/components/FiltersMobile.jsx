import { useContext } from "react";
import { ProductFilter } from "../App";
import { Link } from "react-router-dom";

function FiltersMobile() {
  const chooseFilter = useContext(ProductFilter);

  return (
    <nav className="w-full h-60 my-6 p-6 bg-accbg4">
      <h3 className="text-xl text-accDark font-semibold">Shop by Category</h3>
      <div className="flex justify-evenly items-center w-full h-40 gap-16 px-8 overflow-x-auto ">
        <Link to="/filters" onClick={() => chooseFilter("Men's")} className="flex flex-col gap-2 items-center justify-center text-accDark hover:text-accBlue">
          <div className="flex justify-center items-center w-20 h-20 rounded-full bg-accbg2">
            <svg
              fill="currentColor"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
              className="size-8"
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                <title>ionicons-v5-j</title>
                <circle cx="256" cy="56" r="56"></circle>
                <path d="M304,128H208a64.19,64.19,0,0,0-64,64V299.52c0,10.85,8.43,20.08,19.27,20.47A20,20,0,0,0,184,300V200.27a8.18,8.18,0,0,1,7.47-8.25,8,8,0,0,1,8.53,8V489a23,23,0,0,0,23,23h0a23,23,0,0,0,23-23V346.34A10.24,10.24,0,0,1,255.33,336,10,10,0,0,1,266,346V489a23,23,0,0,0,23,23h0a23,23,0,0,0,23-23V200.27a8.18,8.18,0,0,1,7.47-8.25,8,8,0,0,1,8.53,8v99.52c0,10.85,8.43,20.08,19.27,20.47A20,20,0,0,0,368,300V192A64.19,64.19,0,0,0,304,128Z"></path>
              </g>
            </svg>
          </div>
          <p className="font-semibold">Men's</p>
        </Link>
        <Link to="/filters" onClick={() => chooseFilter("Women's")} className="flex flex-col gap-2 items-center justify-center text-accDark hover:text-accBlue">
          <div className="flex justify-center items-center w-20 h-20 rounded-full bg-accbg2">
            <svg
              fill="currentColor"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
              className="size-8"
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                <title>ionicons-v5-r</title>
                <circle cx="255.75" cy="56" r="56"></circle>
                <path d="M394.63,277.9,384.3,243.49s0-.07,0-.11l-22.46-74.86h-.05l-2.51-8.45a44.87,44.87,0,0,0-43-32.08h-120a44.84,44.84,0,0,0-43,32.08l-2.51,8.45h-.06l-22.46,74.86s0,.07,0,.11L117.88,277.9c-3.12,10.39,2.3,21.66,12.57,25.14a20,20,0,0,0,25.6-13.18l25.58-85.25h0l2.17-7.23A8,8,0,0,1,199.33,200a7.78,7.78,0,0,1-.17,1.61v0L155.43,347.4A16,16,0,0,0,170.75,368h29V482.69c0,16.46,10.53,29.31,24,29.31s24-12.85,24-29.31V368h16V482.69c0,16.46,10.53,29.31,24,29.31s24-12.85,24-29.31V368h30a16,16,0,0,0,15.33-20.6L313.34,201.59a7.52,7.52,0,0,1-.16-1.59,8,8,0,0,1,15.54-2.63l2.17,7.23h0l25.57,85.25A20,20,0,0,0,382.05,303C392.32,299.56,397.74,288.29,394.63,277.9Z"></path>
              </g>
            </svg>
          </div>
          <p className="font-semibold">Women's</p>
        </Link>
        <Link to="/filters" onClick={() => chooseFilter("Electronics")} className="flex flex-col gap-2 items-center justify-center text-accDark hover:text-accBlue">
          <div className="flex justify-center items-center w-20 h-20 rounded-full bg-accbg2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
              />
            </svg>
          </div>
          <p className="font-semibold">Electronics</p>
        </Link>
        <Link to="/filters" onClick={() => chooseFilter("Jewelery")} className="flex flex-col gap-2 items-center justify-center text-accDark hover:text-accBlue">
          <div className="flex justify-center items-center w-20 h-20 rounded-full bg-accbg2">
            <svg
              fill="currentColor"
              viewBox="0 0 512 512"
              version="1.1"
              xmlSpace="preserve"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              className="size-8 "
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <g id="jewel_ring-ring-diamond-valentine-jewellery">
                  {" "}
                  <path d="M311.304,146.57l19.392-19.391c4.319-4.317,6.651-9.9,6.945-15.585c0-0.028,0.016-0.051,0.016-0.079 c0-0.04-0.022-0.073-0.023-0.113c0.244-5.588-1.465-11.263-5.223-15.918L319.109,78.82c-4.064-5.039-9.196-8.885-14.914-11.413 c-0.092-0.048-0.188-0.072-0.282-0.116C299.025,65.176,293.726,64,288.242,64h-64.48c-5.481,0-10.78,1.175-15.667,3.291 c-0.1,0.047-0.202,0.072-0.3,0.124c-5.717,2.532-10.85,6.383-14.923,11.437l-13.258,16.602c-3.767,4.667-5.48,10.343-5.243,15.931 c-0.001,0.046-0.026,0.085-0.026,0.131c0,0.032,0.018,0.059,0.019,0.091c0.294,5.683,2.627,11.26,6.942,15.573l19.392,19.391 C144.153,168.662,104,223.667,104,288c0,83.84,68.16,152,152,152c83.84,0,152-68.16,152-152 C408,223.667,367.847,168.662,311.304,146.57z M264,119.516h51.734L264,171.246V119.516z M230.677,80h50.646L256,101.102 L230.677,80z M248,171.246l-51.734-51.73H248V171.246z M318.349,103.516h-40.248l23.245-19.369 c1.941,1.313,3.768,2.812,5.283,4.689L318.349,103.516z M205.352,88.867c1.524-1.891,3.358-3.398,5.307-4.717l23.241,19.365H193.65 L205.352,88.867z M256,392c-57.36,0-104-46.64-104-104c0-51.779,38.046-94.697,87.635-102.583C244.033,189.58,249.939,192,256,192 s11.967-2.42,16.365-6.583C321.955,193.303,360,236.221,360,288C360,345.36,313.36,392,256,392z"></path>{" "}
                </g>{" "}
                <g id="Layer_1"></g>{" "}
              </g>
            </svg>
          </div>
          <p className="font-semibold">Jewelery</p>
        </Link>
      </div>
    </nav>
  );
}

export default FiltersMobile;
