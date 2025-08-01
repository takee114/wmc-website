"use client";
import SecondNavBar from "@/components/SecondNavBar";
import React from "react";
function MainComponent() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortBy, setSortBy] = React.useState("date");

  const activities = [
    {
      id: 1,
      title: "Blood Donation Drive - Main Event",
      category: "healthcare",
      date: "March 2024",
      dateSort: "2024-03",
      image: "/assets/csr/bloodDonation_1.webp",
      description:
        "Our main blood donation drive brought together hundreds of volunteers to support local hospitals and save lives. The event focused on raising awareness about the importance of regular blood donation.",
      impact: {
        metric: "300+ Units",
        detail: "Blood collected for patients in need",
        number: 300,
      },
      tags: ["Blood Donation", "Healthcare", "Community"],
      location: "City Hospital",
      duration: "1 day",
      budget: "$10,000",
      partners: ["Red Cross", "Local Hospitals"],
    },
    {
      id: 2,
      title: "Blood Donation Drive - Outreach",
      category: "healthcare",
      date: "February 2024",
      dateSort: "2024-02",
      image: "/assets/csr/bloodDonation_2.webp",
      description:
        "A follow-up outreach blood donation campaign targeting remote communities, ensuring a steady supply of blood for emergencies and surgeries.",
      impact: {
        metric: "150+ Units",
        detail: "Blood collected from rural donors",
        number: 150,
      },
      tags: ["Blood Donation", "Outreach", "Healthcare"],
      location: "Rural Clinics",
      duration: "1 day",
      budget: "$5,000",
      partners: ["Red Cross", "Community Leaders"],
    },
    {
      id: 3,
      title: "First Aid Awareness Campaign",
      category: "education",
      date: "January 2024",
      dateSort: "2024-01",
      image: "/assets/csr/firstAidCampaign.webp",
      description:
        "A city-wide campaign teaching essential first aid skills to students and community members. Workshops included CPR, wound care, and emergency response techniques.",
      impact: {
        metric: "500+ Trained",
        detail: "Participants gained life-saving skills",
        number: 500,
      },
      tags: ["First Aid", "Education", "Safety"],
      location: "Schools & Community Centers",
      duration: "2 weeks",
      budget: "$8,000",
      partners: ["Health Ministry", "Local Schools"],
    },
    {
      id: 4,
      title: "Women Run for Health",
      category: "community",
      date: "April 2024",
      dateSort: "2024-04",
      image: "/assets/csr/womenRun_1.webp",
      description:
        "A marathon event promoting women's health, fitness, and empowerment. Over 1,000 women participated, raising funds for women's health initiatives.",
      impact: {
        metric: "1,000+ Participants",
        detail: "Funds raised for women's health programs",
        number: 1000,
      },
      tags: ["Women Empowerment", "Health", "Fitness"],
      location: "City Center",
      duration: "1 day",
      budget: "$50,000",
      partners: ["Local Government", "Women’s Rights Organizations"],
    },
    {
      id: 5,
      title: "Women Run - Mental Health Edition",
      category: "community",
      date: "May 2024",
      dateSort: "2024-05",
      image: "/assets/csr/womenRun_2.webp",
      description:
        "A special marathon event focused on mental health awareness for women, featuring workshops, counseling, and support resources.",
      impact: {
        metric: "500+ Attendees",
        detail: "Mental health resources distributed",
        number: 500,
      },
      tags: ["Mental Health", "Women Empowerment", "Community Support"],
      location: "Community Park",
      duration: "1 day",
      budget: "$30,000",
      partners: ["Mental Health Association", "Local Businesses"],
    },
  ];

  const categories = [
    {
      id: "all",
      name: "All Activities",
      icon: "fas fa-th-large",
      color: "#0A3161",
    },
    {
      id: "environmental",
      name: "Environmental",
      icon: "fas fa-leaf",
      color: "#1C603B",
    },
    {
      id: "healthcare",
      name: "Healthcare",
      icon: "fas fa-heartbeat",
      color: "#8A181A",
    },
    {
      id: "education",
      name: "Education",
      icon: "fas fa-graduation-cap",
      color: "#1362A1",
    },
    {
      id: "community",
      name: "Community",
      icon: "fas fa-users",
      color: "#B98C2E",
    },
  ];

  const filteredAndSortedActivities = React.useMemo(() => {
    let filtered =
      selectedCategory === "all"
        ? activities
        : activities.filter(
            (activity) => activity.category === selectedCategory
          );

    if (searchTerm) {
      filtered = filtered.filter(
        (activity) =>
          activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          activity.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          activity.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return b.dateSort.localeCompare(a.dateSort);
        case "impact":
          return b.impact.number - a.impact.number;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }, [selectedCategory, searchTerm, sortBy]);

  const getCategoryColor = (category) => {
    switch (category) {
      case "environmental":
        return "#1C603B";
      case "healthcare":
        return "#8A181A";
      case "education":
        return "#1362A1";
      case "community":
        return "#B98C2E";
      default:
        return "#0A3161";
    }
  };

  const totalImpact = React.useMemo(() => {
    return filteredAndSortedActivities.reduce(
      (sum, activity) => sum + activity.impact.number,
      0
    );
  }, [filteredAndSortedActivities]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NavBar */}
  <SecondNavBar />  
      {/* Filters and Search */}
      <section className="bg-white py-8 sticky top-0 z-20 shadow-md border-b">
        <div className="max-w-6xl mx-auto px-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 border-2 ${
                  selectedCategory === category.id
                    ? "text-white shadow-lg scale-105"
                    : "text-gray-600 bg-gray-50 hover:bg-gray-100 border-gray-200"
                }`}
                style={{
                  backgroundColor:
                    selectedCategory === category.id
                      ? category.color
                      : undefined,
                  borderColor:
                    selectedCategory === category.id
                      ? category.color
                      : undefined,
                }}
              >
                <i className={category.icon}></i>
                {category.name}
                <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-bold">
                  {category.id === "all"
                    ? activities.length
                    : activities.filter((a) => a.category === category.id)
                        .length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedActivities.map((activity, index) => (
            <div
              key={activity.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={activity.image}
                  alt={`${activity.title} - CSR initiative showing positive community impact`}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-semibold backdrop-blur-sm border border-white border-opacity-30"
                  style={{
                    backgroundColor: getCategoryColor(activity.category),
                  }}
                >
                  {activity.date}
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-95 p-2 rounded-full shadow-lg">
                  <i
                    className={
                      categories.find((c) => c.id === activity.category)
                        ?.icon || "fas fa-star"
                    }
                    style={{ color: getCategoryColor(activity.category) }}
                  ></i>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0A3161] mb-3 line-clamp-2">
                  {activity.title}
                </h3>

                <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                  {activity.description}
                </p>

                {/* Impact Section */}
                <div
                  className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg mb-4 border-l-4"
                  style={{
                    borderLeftColor: getCategoryColor(activity.category),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div
                        className="text-2xl font-bold mb-1"
                        style={{ color: getCategoryColor(activity.category) }}
                      >
                        {activity.impact.metric}
                      </div>
                      <div className="text-sm text-gray-600">
                        {activity.impact.detail}
                      </div>
                    </div>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        backgroundColor: getCategoryColor(activity.category),
                      }}
                    >
                      <i className="fas fa-chart-line text-white"></i>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="fas fa-map-marker-alt w-4 text-[#1362A1]"></i>
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="fas fa-clock w-4 text-[#B98C2E]"></i>
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="fas fa-dollar-sign w-4 text-[#1C603B]"></i>
                    <span>{activity.budget}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {activity.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                  {activity.tags.length > 3 && (
                    <span className="px-3 py-1 bg-[#B98C2E] bg-opacity-10 text-[#B98C2E] text-xs rounded-full border border-[#B98C2E] border-opacity-30">
                      +{activity.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Partners */}
                <div className="border-t pt-3 border-gray-100">
                  <div className="text-xs text-[#1362A1] mb-1 font-semibold">
                    Partners:
                  </div>
                  <div className="text-sm text-gray-600">
                    {activity.partners.join(", ")}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAndSortedActivities.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-[#1362A1] to-[#B98C2E] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-search text-4xl text-[#1362A1]"></i>
            </div>
            <h3 className="text-2xl font-semibold text-[#0A3161] mb-3">
              No activities found
            </h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              {searchTerm
                ? `No activities match "${searchTerm}". Try adjusting your search terms or filters.`
                : "Try selecting a different category to see more activities."}
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="bg-[#1362A1] text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default MainComponent;