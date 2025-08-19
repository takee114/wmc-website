import Link from "next/link";
const SecondNavBar = () => {
  return (
    <header className="bg-[#0A3161] text-white  px-4 shadow z-10 sticky top-0">
      {" "}
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {" "}
        <Link href="/" className="flex items-center space-x-3">
          {" "}
          <img
            src="/assets/white_logo.webp"
            alt="Washington Healthcare Logo"
            className="w-20 h-20 object-contain hover:scale-105 transition-transform duration-300 rounded-lg"
          />{" "}
          <span className="text-lg md:text-xl font-bold tracking-tight">
            {" "}
            Washington Healthcare{" "}
          </span>{" "}
        </Link>{" "}
        <Link
          href="/"
          className="px-4 py-2 rounded-full bg-tertiary hover:bg-[#8A181A] transition-colors text-white font-medium text-sm md:text-base flex items-center justify-center"
        >
          {" "}
          <i className="fas fa-home mr-2"></i> Home{" "}
        </Link>{" "}
      </div>{" "}
    </header>
  );
};
export default SecondNavBar;
