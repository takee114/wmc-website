import SecondNavBar from "@/components/SecondNavBar";

export default function PackagesPage() {
  const packages = [
    {
      id: "comprehensive-male-over40",
      name: "Comprehensive Advance Program - Health Check-up Male (Over40)",
      price: "45000",
      duration: "3-4 hours",
      description: "Complete health screening package for adult males",
      ageGroup: "Male Over 40",
      tests: 15,
    },
    {
      id: "comprehensive-female-over40",
      name: "Comprehensive Advance Program-Female (Under40)",
      price: "30000",
      description: "Specialized health screening for women over 40",
      ageGroup: "Female Under 40",
      duration: "4-5 hours",
      tests: 18,
    },
    {
      id: "adolescent-male-program",
      name: "Adolescent Age Program Health Check-up - Male (12-18 Years)",
      price: "55000",
      description: "Health screening designed for teenagers and adolescents",
      ageGroup: "Male 12-18 Years",
      duration: "2-3 hours",
      tests: 10,
    },
    {
      id: "comprehensive-male-under40",
      name: "Comprehensive Advance Program - Male Health Check-up",
      price: "55000",
      duration: "3-4 hours",
      description: "Complete health screening package for adult males",
      ageGroup: "Male Under 40",
      tests: 15,
    },

    {
      id: "comprehensive-female-under40",
      name: "Comprehensive Advance Program-Female (Over40)",
      price: "37,900",
      description: "Specialized health screening for women over 40",
      ageGroup: "Female Over 40",
      duration: "4-5 hours",
      tests: 18,
    },
    {
      id: "adolescent-female-program",
      name: "Adolescent Age Program Health Check-up Female (12-18 Years)",
      price: "38,900",
      description: "Health screening designed for teenagers and adolescents",
      ageGroup: "Female 12-18 Years",
      duration: "2-3 hours",
      tests: 10,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-emerald-50 via-white to-blue-50">
      {/* Header */}
      <SecondNavBar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-extrabold text-emerald-700 mb-2 tracking-tight drop-shadow">
            Health Check-up Packages
          </h2>
          <p className="text-gray-600 text-lg">
            Choose from our comprehensive health screening packages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {packages.map((pkg, idx) => (
            <a key={pkg.id} href={`/packages/${pkg.id}`} className="group">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl relative flex flex-col min-h-[420px]">
                {/* Decorative icon */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg border-4 border-white
                    ${
                      idx === 0
                        ? "bg-emerald-100"
                        : idx === 1
                        ? "bg-pink-100"
                        : "bg-blue-100"
                    }`}
                    style={{ overflow: "visible" }}
                  >
                    <span
                      className={`text-5xl
                      ${
                        idx === 0
                          ? "text-emerald-600"
                          : idx === 1
                          ? "text-pink-600"
                          : "text-blue-600"
                      }`}
                      style={{ lineHeight: 1 }}
                    >
                      {idx === 0 ? "🧑‍⚕️" : idx === 1 ? "👩‍⚕️" : "🧒"}
                    </span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between p-8 pt-16">
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900 mb-4 text-center leading-snug">
                      {pkg.name}
                    </h3>
                    <p className="text-gray-600 text-base mb-6 text-center">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 mb-6">
                    <div className="flex justify-center gap-3 flex-wrap">
                      <span className="bg-emerald-50 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-100">
                        {pkg.ageGroup}
                      </span>
                      <span className="bg-blue-50 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full border border-blue-100">
                        {pkg.duration}
                      </span>
                      <span className="bg-amber-50 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full border border-amber-100">
                        {pkg.tests}+ tests
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
                    <div className="text-3xl font-bold text-emerald-600">
                      {pkg.price}
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-medium text-base group-hover:text-emerald-800 transition-colors">
                      View Details
                      <span className="ml-1 transition-transform group-hover:translate-x-1 text-2xl">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Soft divider */}
        <div className="my-16 border-t border-dashed border-emerald-200"></div>

        {/* Additional Information */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-emerald-700 mb-6 text-center">
            Why Choose Our Health Check-ups?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 shadow">
                <span className="text-blue-600 text-2xl">👨‍⚕️</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Expert Doctors
              </h4>
              <p className="text-gray-600 text-sm">
                Board-certified specialists
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 shadow">
                <span className="text-green-600 text-2xl">🏥</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Modern Equipment
              </h4>
              <p className="text-gray-600 text-sm">Latest medical technology</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 shadow">
                <span className="text-purple-600 text-2xl">⚡</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Fast Results</h4>
              <p className="text-gray-600 text-sm">
                Quick and accurate reporting
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3 shadow">
                <span className="text-amber-600 text-2xl">💎</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Premium Care</h4>
              <p className="text-gray-600 text-sm">Personalized service</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
