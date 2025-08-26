export const CircleLarge = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="104"
    height="104"
    viewBox="0 0 104 104"
    fill="none"
    className="absolute -right-15 -top-1/20 -translate-y-1/6 hidden lg:block"
  >
    <path
      d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z"
      fill="black"
    />
  </svg>
);

export const CircleSmall = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="50"
    height="50"
    viewBox="0 0 104 104"
    fill="none"
    className="absolute -left-12 top-1/2 -translate-y-1/2 hidden lg:block"
  >
    <path
      d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z"
      fill="black"
    />
  </svg>
);

export const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="!absolute !right-0 !lg:right-4 !top-1/2 -translate-y-1/2 
               bg-blue-500 text-white rounded-full w-10 h-10 
               flex items-center justify-center shadow-md 
               hover:bg-blue-600 z-10"
  >
    ❯
  </button>
);

export const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="!absolute !left-0 !lg:left-4 !top-1/2 -translate-y-1/2 
               bg-blue-500 text-white rounded-full w-10 h-10 
               flex items-center justify-center shadow-md 
               hover:bg-blue-600 z-10"
  >
    ❮
  </button>
);
