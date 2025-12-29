import packageData from "../package";
import SecondNavBar from "@/components/SecondNavBar";
import Link from "next/link";
import Image from "next/image";

export default function PackageDetailPage({ params }) {
  const { id } = params;
  const currentPackage = packageData[id];

  if (!currentPackage) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-emerald-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-xl p-10">
          <h1 className="text-3xl font-extrabold text-emerald-700 mb-4">
            Package Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The requested package could not be found.
          </p>
          <a
            href="/packages"
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow"
          >
            Back to Packages
          </a>
        </div>
      </div>
    );
  }

  // Remove date check and enable discount always
  const isDiscountActive = true;

  const originalPackagePrice = parseFloat(currentPackage.price.replace(/,/g, ""));
  const displayPriceValue = isDiscountActive ? originalPackagePrice * 0.5 : originalPackagePrice;
  const displayPrice = displayPriceValue.toLocaleString();

  return (
    <div className="min-h-screen bg-gray-50/30">
      {/* Header */}
      <SecondNavBar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10 items-stretch">
          {/* Left Column - Package Details */}
          <div className="xl:col-span-3 flex flex-col h-full">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 relative overflow-visible animate-fadeIn h-full flex flex-col">
              <div className="relative -mx-8 -mt-8 mb-8 h-64 md:h-80 rounded-t-3xl overflow-hidden group">
                <Image
                  src={currentPackage.image}
                  alt={currentPackage.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 960px, 100vw"
                  priority
                />
                {isDiscountActive && (
                  <div className="absolute top-6 right-6 z-10">
                    <div className="bg-white/95 backdrop-blur-md px-5 py-2 rounded-full shadow-lg ring-1 ring-black/5 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-gray-900 font-bold text-base">50% OFF</span>
                    </div>
                  </div>
                )}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center tracking-tight leading-tight">
                {currentPackage.name}
              </h2>
              <div className="flex justify-center mb-8">
                <span className="block w-16 h-1 rounded-full bg-gray-200"></span>
              </div>

              <div className="flex flex-col items-center mb-8">
                {isDiscountActive && (
                  <span className="text-xl text-gray-400 line-through font-medium mb-1 translate-y-2">
                    ETB {currentPackage.price}
                  </span>
                )}
                <div className="text-6xl font-extrabold text-gray-900 tracking-tight text-center">
                  <span className="text-2xl font-semibold text-gray-400 align-top mr-2 mt-4 inline-block">ETB</span>
                  {displayPrice}
                </div>
                {isDiscountActive && (
                  <div className="mt-4 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-100">
                    From January 1 to 31
                  </div>
                )}
              </div>

              <p className="text-gray-500 text-lg mb-10 text-center leading-relaxed">
                {currentPackage.description}
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-10">
                <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full">
                  {currentPackage.ageGroup}
                </span>
                <span className="bg-blue-50 text-blue-700 text-sm font-semibold px-5 py-2.5 rounded-full">
                  {currentPackage.duration}
                </span>
                <span className="bg-emerald-50 text-emerald-700 text-sm font-semibold px-5 py-2.5 rounded-full">
                  {currentPackage.tests}+ tests
                </span>
              </div>

              {/* Discount Information Section */}
              {currentPackage.detailedBreakdown &&
                currentPackage.detailedBreakdown.items && (
                  <div className="border-t border-gray-100 pt-10 mt-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <span className="text-xl">💰</span>
                      </div>
                      Package Pricing
                    </h3>
                    <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                      {(() => {
                        const originalTotal =
                          currentPackage.detailedBreakdown.items
                            .filter((item) => item.unitPrice !== null)
                            .reduce((sum, item) => sum + item.unitPrice, 0);

                        const basePackagePrice = currentPackage.detailedBreakdown.subtotal;
                        const packagePrice = isDiscountActive ? basePackagePrice * 0.5 : basePackagePrice;

                        const totalSavings = originalTotal - packagePrice;
                        const discountPercentage =
                          originalTotal > 0
                            ? ((totalSavings / originalTotal) * 100).toFixed(0)
                            : 0;

                        return (
                          <div className="text-center">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                              <div className="text-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                <span className="block text-sm font-semibold text-gray-500 mb-1 uppercase tracking-wider">
                                  Individual Services
                                </span>
                                <span className="text-2xl font-bold text-gray-400 line-through">
                                  ETB {originalTotal.toLocaleString()}
                                </span>
                              </div>
                              <div className="text-left p-4 bg-white rounded-xl shadow-sm border border-gray-100 ring-1 ring-emerald-500/20">
                                <span className="block text-sm font-semibold text-emerald-600 mb-1 uppercase tracking-wider">
                                  {isDiscountActive ? "January Special Price" : "Package Price"}
                                </span>
                                <span className="text-3xl font-bold text-gray-900">
                                  ETB {packagePrice.toLocaleString()}
                                </span>
                              </div>
                            </div>

                            <div className="bg-white rounded-xl p-6 border border-emerald-100 shadow-sm mb-6 flex items-center justify-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-0">
                                <span className="text-2xl">🎁</span>
                              </div>
                              <div className="text-left">
                                <p className="text-gray-900 font-bold text-lg">
                                  You Save <span className="text-emerald-600">{discountPercentage}%</span>
                                </p>
                                <p className="text-gray-500 font-medium">
                                  Total Savings: ETB {totalSavings.toLocaleString()}
                                </p>
                              </div>
                            </div>

                            <div className="text-gray-500 text-sm italic">
                              * This package includes all services listed in the inclusions.
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}

              {/* Terms and Conditions */}
              <div className="border-t border-dashed border-emerald-200 pt-10 mt-10">
                <h3 className="text-2xl font-bold text-emerald-700 mb-6 flex items-center gap-2">
                  <span className="text-emerald-500 text-2xl">📜</span>
                  Terms and Conditions
                </h3>
                <ul className="space-y-5">
                  {currentPackage.terms.map((term, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 bg-emerald-50 rounded-xl p-4 border-l-4 border-emerald-400 shadow-sm"
                    >
                      <span className="text-emerald-500 font-bold mt-1">
                        {index + 1}.
                      </span>
                      <span className="text-gray-700 leading-relaxed">
                        {term}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="/packages"
                  className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow text-center"
                >
                  <span className="ml-2 text-2xl">👈</span>
                  Back to Packages
                </Link>
                <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow text-center">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Package Inclusions */}
          <div className="xl:col-span-1 flex flex-col h-full">
            <div className="bg-emerald-500 text-white rounded-t-3xl px-6 py-4 shadow-lg">
              <h3 className="text-2xl font-bold text-center">
                Package Inclusions
              </h3>
            </div>
            <div className="bg-white rounded-b-3xl shadow-lg p-6 flex-1 flex flex-col">
              <div className="space-y-8">
                {Object.entries(currentPackage.inclusions).map(
                  ([category, tests], categoryIndex) => (
                    <div key={categoryIndex}>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                        <h4 className="font-semibold text-gray-900">
                          {category}
                        </h4>
                      </div>
                      {tests.length > 0 && (
                        <ul className="ml-6 space-y-2 list-disc text-gray-700">
                          {tests.map((test, testIndex) => (
                            <li key={testIndex}>{test}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="mt-16 bg-white rounded-3xl shadow-lg p-10 animate-fadeIn">
          <h3 className="text-2xl font-bold text-emerald-700 mb-8 text-center">
            What to Expect
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                <span className="text-blue-600 text-3xl">⏰</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Duration</h4>
              <p className="text-gray-600">
                Approximately {currentPackage.duration}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                <span className="text-green-600 text-3xl">🩺</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Preparation</h4>
              <p className="text-gray-600">{currentPackage.preparation}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                <span className="text-purple-600 text-3xl">📋</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Results</h4>
              <p className="text-gray-600">{currentPackage.results}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
