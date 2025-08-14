import Link from "next/link";

const SecondNavBar = () => {
  return (
    <header
      className="text-white px-4 shadow z-10 sticky top-0"
      style={{
        background:
          "linear-gradient(to bottom, #1d5599ff 0%, #1d5599ff 15%, #FFFFFF 98%, #1d5599ff 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3">
          <img
            src="/assets/FinalLogo.webp"
            alt="Washington Healthcare Logo"
            className="w-[7rem] h-[6rem]"
          />
          <span className="text-lg md:text-xl font-bold tracking-tight">
            Washington Healthcare
          </span>
        </Link>
        <Link
          href="/"
          className="px-4 py-2 rounded-full bg-tertiary hover:bg-[#8A181A] transition-colors text-white font-medium text-sm md:text-base"
        >
          <i className="fas fa-home mr-2"></i>
          Home
        </Link>
      </div>
    </header>
  );
};

export default SecondNavBar;
