import Link from "next/link";

const SecondNavBar = () => {
  return (
    <header className="w-full text-white shadow-md backdrop-blur-xl backdrop-saturate-150 z-30 sticky top-0 bg-[#0A3161]">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-3 px-4">
        {/* Logo & Title */}
        <Link href="/" className="flex items-center space-x-3">
          <img
            src="/assets/WhiteFinalLogo.webp"
            alt="Washington Healthcare Logo"
            className="w-[7rem] h-[6rem] object-contain hover:scale-105 transition-transform duration-300"
          />
          <span className="text-xl font-bold tracking-tight md:block hidden">
            Washington Healthcare
          </span>
        </Link>

        {/* Home Button */}
        <Link
          href="/"
          className="px-4 py-2 rounded-full bg-tertiary hover:bg-[#8A181A] transition-all duration-300 text-white font-medium text-sm md:text-base flex items-center justify-center shadow-sm"
        >
          <i className="fas fa-home mr-2"></i>
          Home
        </Link>
      </div>
    </header>
  );
};

export default SecondNavBar;
