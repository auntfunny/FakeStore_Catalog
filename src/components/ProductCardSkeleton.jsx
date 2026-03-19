function ProductCardSkeleton() {
  return (
    <div
      className="relative flex flex-col md:justify-between w-full gap-1 md:p-4 bg-gray-200 rounded-lg animate-pulse"
    >
      <div className="flex justify-center items-center w-full h-64 bg-gray-400 rounded-xl animate-pulse">
      </div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mt-2"></div>
      <div className="h-6 bg-gray-300 rounded w-full mt-2"></div>
      <div className="flex justify-between items-center mt-2">
        <div className="h-6 bg-gray-300 rounded w-1/4"></div>
        <div className="hidden md:flex gap-1">
          <div className="h-4 w-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-4 bg-gray-300 rounded"></div>
          <div className="h-4 bg-gray-300 rounded w-8 ml-1"></div>
        </div>
      </div>
      <div className="h-10 bg-gray-300 rounded-xl mt-2"></div>
      <div className="absolute top-3 right-3 w-10 h-10 bg-gray-300 rounded-full"></div>
    </div>
  );
}

export default ProductCardSkeleton;
