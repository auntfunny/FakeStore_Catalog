import { useNavigate } from "react-router-dom";

function BackButton() {
    const navigate = useNavigate()
    
    const previousPage = () => {
        navigate(-1);
    }

  return (
    <button type="button" onClick={previousPage} className="group absolute top-3 left-3 flex justify-center items-center bg-accbg4 w-8 md:w-12 h-8 md:h-12 rounded-full text-accDark hover:cursor-pointer hover:bg-gray-300 hover:text-accBlue hover:shadow transition-all duration-200 ease-in-out">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="size-6 md:size-8 group-hover:-translate-x-1 transition-transform duration-200 ease-in-out"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 19.5 8.25 12l7.5-7.5"
        />
      </svg>
    </button>
  );
}

export default BackButton;
