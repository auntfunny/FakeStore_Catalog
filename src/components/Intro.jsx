function Intro() {
  return (
    <div className="bg-[url(/model_image.png)] md:bg-[url(/store.jfif)] bg-cover bg-center w-full md:w-11/12 md:my-6 md:rounded-2xl h-140">
      <div className="flex flex-col items-center justify-center md:items-start px-16 gap-6 w-full h-full md:rounded-2xl bg-[#0a112aa1] md:bg-linear-to-r md:from-[#0a112aa1] md:to-[#8c7c6fa1]">
        <p className="text-accBlue font-bold uppercase tracking-wider p-1 px-3 rounded-2xl md:bg-[#135ce930]">
          New Collection 2024
        </p>
        <h2 className="text-white text-4xl md:text-6xl font-extrabold">
          Redefine Your
          <br />
          <span className="md:text-accBlue">Everyday Style</span>
        </h2>
        <p className="md:hidden text-gray-300 text-center w-xs">
          Discover our curated collection of premium essentials designed for the
          modern lifestyle.
        </p>
        <p className="hidden md:block text-gray-300 text-lg w-md">
          Explore our curated selection of premium electronics and high-fashion
          apparel tailored for the modern lifestyle.
        </p>
        <div className="flex flex-col md:flex-row gap-6">
          <button
            type="button"
            className="w-xs md:w-52 rounded-xl border-2 border-accBlue bg-accBlue text-white h-14 font-semibold hover:cursor-pointer hover:bg-white hover:text-accBlue hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            Shop Collection
          </button>
          <button
            type="button"
            className="w-xs md:w-52 rounded-xl bg-[#77777755] border-2 border-[#77777794] text-white h-14 font-semibold hover:cursor-pointer hover:bg-[#77777796] hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            <span className="md:hidden">View Lookbook</span><span className="hidden md:inline">View Deals</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Intro;
