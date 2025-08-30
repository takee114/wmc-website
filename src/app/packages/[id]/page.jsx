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

  return (
    <div className="min-h-screen bg-gradient-to-tr from-emerald-50 via-white to-blue-50">
      {/* Header */}
      <SecondNavBar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10 items-stretch">
          {/* Left Column - Package Details */}
          <div className="xl:col-span-3 flex flex-col h-full">
            <div className="bg-white rounded-3xl shadow-2xl p-6 relative overflow-visible animate-fadeIn h-full flex flex-col">
              <div className="relative -mx-6 -mt-6 mb-6 h-48 md:h-64 rounded-t-3xl overflow-hidden">
                <Image
                  src={currentPackage.image}
                  alt={currentPackage.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 960px, 100vw"
                  priority
                />
              </div>
              <h2 className="text-4xl font-extrabold text-emerald-700 mb-3 text-center tracking-tight">
                {currentPackage.name}
              </h2>
              <div className="flex justify-center mb-8">
                <span className="block w-24 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-200 to-blue-300"></span>
              </div>
              <div className="text-4xl font-bold text-emerald-600 mb-8 text-center">
                ETB {currentPackage.price}
              </div>
              <p className="text-gray-600 text-lg mb-8 text-center">
                {currentPackage.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <span className="bg-emerald-50 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-100">
                  {currentPackage.ageGroup}
                </span>
                <span className="bg-blue-50 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full border border-blue-100">
                  {currentPackage.duration}
                </span>
                <span className="bg-amber-50 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full border border-amber-100">
                  {currentPackage.tests}+ tests
                </span>
              </div>

              {/* Discount Information Section */}
              {currentPackage.detailedBreakdown &&
                currentPackage.detailedBreakdown.items && (
                  <div className="border-t border-dashed border-emerald-200 pt-10 mt-10">
                    <h3 className="text-2xl font-bold text-emerald-700 mb-6 flex items-center gap-2">
                      <span className="text-emerald-500 text-2xl">💰</span>
                      Package Pricing
                    </h3>
                    <div className="bg-emerald-50 rounded-xl p-6">
                      {(() => {
                        const originalTotal =
                          currentPackage.detailedBreakdown.items
                            .filter((item) => item.unitPrice !== null)
                            .reduce((sum, item) => sum + item.unitPrice, 0);
                        const packagePrice =
                          currentPackage.detailedBreakdown.subtotal;
                        const totalSavings = originalTotal - packagePrice;
                        const discountPercentage =
                          originalTotal > 0
                            ? ((totalSavings / originalTotal) * 100).toFixed(0)
                            : 0;

                        return (
                          <div className="text-center">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                              <div>
                                <span className="block text-sm text-gray-600 mb-2">
                                  Individual Services Total
                                </span>
                                <span className="text-2xl font-bold text-gray-500 line-through">
                                  ETB {originalTotal.toLocaleString()}
                                </span>
                              </div>
                              <div>
                                <span className="block text-sm text-gray-600 mb-2">
                                  Package Price
                                </span>
                                <span className="text-3xl font-bold text-emerald-600">
                                  ETB {packagePrice.toLocaleString()}
                                </span>
                              </div>
                            </div>

                            <div className="bg-red-100 rounded-lg p-4 border-l-4 border-red-400 shadow-sm mb-4">
                              <div className="flex items-center justify-center gap-2">
                                <span className="text-2xl">🎉</span>
                                <div>
                                  <p className="text-red-700 font-bold text-lg">
                                    You Save {discountPercentage}%!
                                  </p>
                                  <p className="text-red-600 font-semibold">
                                    Total Savings: ETB{" "}
                                    {totalSavings.toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 border-l-4 border-emerald-400 shadow-sm">
                              <p className="text-gray-700 font-medium">
                                ✨ This package includes all services listed in
                                the inclusions at a significantly discounted
                                rate
                              </p>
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
