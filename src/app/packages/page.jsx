import SecondNavBar from "@/components/SecondNavBar";
import packages from "./package";
import Link from "next/link";
import Image from "next/image";

export default function PackagesPage() {
  const isDiscountActive = true;

  // Convert packages object to array with id
  const packageList = Object.entries(packages).map(([id, pkg]) => {
    const originalPrice = parseFloat(pkg.price.replace(/,/g, ""));
    const displayPrice = isDiscountActive ? originalPrice * 0.7 : originalPrice;
    return {
      ...pkg,
      id,
      originalPrice,
      displayPrice: displayPrice.toLocaleString(),
    };
  });

  const minPrice = Math.min(...packageList.map(p => parseFloat(p.displayPrice.replace(/,/g, ""))));

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <SecondNavBar />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
            Health Packages
          </h2>
          <p className="text-gray-500 text-xl leading-relaxed font-light">
            Comprehensive screening for your peace of mind.
          </p>
          {isDiscountActive && (
            <div className="mt-10 animate-fadeIn">
              <div className="inline-flex flex-col items-center bg-white/90 backdrop-blur-xl border border-white/40 shadow-2xl rounded-xl p-8 ring-1 ring-black/5">
                <span className="text-red-800 font-serif font-bold tracking-[0.2em] uppercase text-xs border-b border-red-800/20 pb-2 mb-3">
                  Limited Time Offer
                </span>
                <div className="text-gray-900 font-serif font-bold text-3xl mb-1">
                  Starting From April 13 to 27
                </div>
                <div className="text-emerald-600 font-extrabold text-4xl mb-2 drop-shadow-sm">
                  30% OFF
                </div>
                <div className="text-gray-500 font-medium tracking-wide text-sm uppercase">
                  Starting at ETB {minPrice.toLocaleString()}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packageList.map((pkg, idx) => (
            <Link key={pkg.id} href={`/packages/${pkg.id}`} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ring-1 ring-black/5 h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    width={600}
                    height={400}
                    priority={idx < 3}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {isDiscountActive && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg ring-1 ring-black/5 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-gray-900 font-bold text-sm tracking-wide">30% OFF</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col p-8">
                  <div className="flex-1">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 leading-tight group-hover:text-emerald-700 transition-colors">
                      {pkg.name}
                    </h3>
                    {pkg.description && (
                      <p className="text-gray-500 text-base leading-relaxed mb-6 font-light">
                        {pkg.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-md tracking-wide">
                      {pkg.ageGroup}
                    </span>
                    <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-md tracking-wide">
                      {pkg.duration}
                    </span>
                    <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-3 py-1 rounded-md tracking-wide">
                      {pkg.tests}+ tests
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-6 flex items-end justify-between">
                    <div>
                      {isDiscountActive && (
                        <div className="text-sm text-gray-400 line-through font-medium mb-1">
                          ETB {pkg.price}
                        </div>
                      )}
                      <div className="text-3xl font-bold text-gray-900 tracking-tight font-serif">
                        <span className="text-base font-semibold text-gray-500 mr-1 font-sans">ETB</span>
                        {pkg.displayPrice}
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Apple-style Divider */}
        <div className="my-20 border-t border-gray-200"></div>

        {/* Additional Information */}
        <div className="mt-12">
          <h3 className="text-3xl font-serif font-bold text-gray-900 mb-12 text-center">
            The Gold Standard of Care
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110 duration-300">
                <span className="text-blue-600 text-3xl">👨‍⚕️</span>
              </div>
              <h4 className="font-serif font-bold text-gray-900 text-lg mb-2">
                Expert Doctors
              </h4>
              <p className="text-gray-500 leading-relaxed font-light">
                Board-certified specialists dedicated to your health.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110 duration-300">
                <span className="text-emerald-600 text-3xl">🏥</span>
              </div>
              <h4 className="font-serif font-bold text-gray-900 text-lg mb-2">
                Modern Equipment
              </h4>
              <p className="text-gray-500 leading-relaxed font-light">State-of-the-art medical technology.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110 duration-300">
                <span className="text-purple-600 text-3xl">⚡</span>
              </div>
              <h4 className="font-serif font-bold text-gray-900 text-lg mb-2">Fast Results</h4>
              <p className="text-gray-500 leading-relaxed font-light">
                Quick, accurate, and digital reporting.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110 duration-300">
                <span className="text-amber-600 text-3xl">💎</span>
              </div>
              <h4 className="font-serif font-bold text-gray-900 text-lg mb-2">Premium Care</h4>
              <p className="text-gray-500 leading-relaxed font-light">Personalized service tailored to you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
