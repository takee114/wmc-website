"use client";
import SecondNavBar from "@/components/SecondNavBar";
import React from "react";

function MainComponent() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortBy, setSortBy] = React.useState("date");

<<<<<<< HEAD
  const activities = [
    {
      id: 1,
      title: "Blood Donation Drive - Main Event",
      category: "healthcare",
      date: "March 2025",
      dateSort: "2025-03",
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
      date: "February 2025",
      dateSort: "2025-02",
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
      date: "January 2025",
      dateSort: "2025-01",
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
      date: "April 2025",
      dateSort: "2025-04",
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
      date: "May 2025",
      dateSort: "2025-05",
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
    {
      id: 6,
      title:
        "Washington Healthcare Honored for 10-Day Medical Outreach at Eka Kotebe General Hospital",
      category: "community",
      date: "Aug 2025",
      dateSort: "2025-08",
      image: "/assets/csr/Eka.webp",
      description:
        "Washington Healthcare is proud to have been recognized by Eka Kotebe General Hospital for our contribution to a 10-day medical outreach campaign held from August 6-15, 2025, which reached and benefited more than 4,000 individuals. This recognition celebrates our ongoing commitment to the national motto “Volunteering for a Healthy Community” and highlights the impact of collective efforts in strengthening community health.During the campaign, Washington Healthcare provided 20 free MRI scans, 50 free CT scans, triaged over 1,000 individuals, and dispatched 4 standby emergency ambulance services, bringing critical healthcare services closer to the communities. This honor reaffirms the value of initiatives that extend quality healthcare to those with limited access and resources. At Washington Healthcare, we believe community health is not only vital for individual well-being but also a driving force for the nation’s growth.",
      impact: {
        metric: "More than 4,000+ individuals benefited ",
        detail: "Volunteering for a Healthy Community",
        number: 500,
      },
      tags: [
        "20 free MRI scans",
        "50 free CT scans",
        "Triaged over 1,000 individuals",
        "dispatched 4 standby emergency ambulance services",
      ],
      location: "Eka Kotebe General Hospital",
      duration: "10 day",
      budget: "$30,000",
      partners: ["Eka Kotebe General Hospital"],
    },
  ];
=======
const activities = [
  {
    id: 1,
    title: "Blood Donation",
    category: "healthcare",
    date: "March 2025",
    dateSort: "2025-03",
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
    partners: ["Red Cross", "Local Hospitals"],
  },

  {
    id: 3,
    title: "First Aid Awareness Campaign",
    category: "education",
    date: "January 2025",
    dateSort: "2025-01",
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
    partners: ["Health Ministry", "Local Schools"],
  },

  {
    id: 4,
    title: "Women Run for Health",
    category: "community",
    date: "March 2025",
    dateSort: "2025-03",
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
    partners: ["Local Government", "Women’s Rights Organizations"],
  },

  {
    id: 5,
    title: "10-Day Medical Outreach at Eka Kotebe General Hospital",
    category: "healthcare",
    date: "August 2025",
    dateSort: "2025-08",
    image: "/assets/csr/ekaKotebeOutreach.webp",
    description:
      "Washington Healthcare led a 10-day outreach (Aug 6–15, 2025) benefiting over 4,000 people with free MRI, CT scans, triage, and ambulance services. The campaign embraced the national motto 'Volunteering for a Healthy Community.'",
    impact: {
      metric: "4,000+ Beneficiaries",
      detail: "Free MRI, CT scans, triage & ambulance support provided",
      number: 4000,
    },
    tags: ["Medical Outreach", "Healthcare Access", "Community"],
    location: "Eka Kotebe General Hospital",
    duration: "10 days",
    partners: ["Eka Kotebe General Hospital"],
  },

  {
    id: 6,
    title: "Donation to Displaced Families from Tigray Region",
    category: "community",
    date: "July 2025",
    dateSort: "2025-07",
    image: "/assets/csr/tigrayDonation.webp",
    description:
      "Washington Healthcare donated grain worth 1 million ETB to displaced families from the Tigray region. This gesture of care and solidarity provided essential supplies and hope during times of hardship.",
    impact: {
      metric: "1 Million ETB",
      detail: "Grain donated to support displaced families",
      number: 1000000,
    },
    tags: ["Humanitarian Aid", "Community Support", "Solidarity"],
    location: "Tigray Region",
    duration: "1 day",
    partners: ["Local Authorities"],
  },
];

>>>>>>> ef2039296f18971d25e2d876889230578994c7c8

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NavBar */}
      <SecondNavBar />

      {/* Filters and Search */}
      <section className="bg-white py-4 sticky top-0 z-20 shadow-md border-b">
        <div className="max-w-6xl mx-auto px-4">
          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all transform hover:scale-105 border-2 whitespace-nowrap text-sm sm:text-base
                  ${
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
                <span className="bg-white bg-opacity-20 px-2 py-0.5 rounded-full text-xs font-bold">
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
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredAndSortedActivities.map((activity, index) => (
            <div
              key={activity.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-40 sm:h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs sm:text-sm font-semibold backdrop-blur-sm border border-white border-opacity-30"
                  style={{
                    backgroundColor: getCategoryColor(activity.category),
                  }}
                >
                  {activity.date}
                </div>
                <div className="absolute top-3 right-3 bg-white bg-opacity-95 p-1.5 sm:p-2 rounded-full shadow-lg">
                  <i
                    className={
                      categories.find((c) => c.id === activity.category)
                        ?.icon || "fas fa-star"
                    }
                    style={{ color: getCategoryColor(activity.category) }}
                  ></i>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#0A3161] mb-2 line-clamp-2">
                  {activity.title}
                </h3>
                <p className="text-gray-600 mb-3 text-sm leading-relaxed line-clamp-3">
                  {activity.description}
                </p>

                {/* Impact Section */}
                <div
                  className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 rounded-lg mb-3 border-l-4"
                  style={{
                    borderLeftColor: getCategoryColor(activity.category),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div
                        className="text-xl sm:text-2xl font-bold mb-1"
                        style={{ color: getCategoryColor(activity.category) }}
                      >
                        {activity.impact.metric}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        {activity.impact.detail}
                      </div>
                    </div>
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        backgroundColor: getCategoryColor(activity.category),
                      }}
                    >
                      <i className="fas fa-chart-line text-white text-sm sm:text-base"></i>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-1.5 sm:space-y-2 mb-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="fas fa-map-marker-alt w-4 text-[#1362A1]"></i>
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="fas fa-clock w-4 text-[#B98C2E]"></i>
                    <span>{activity.duration}</span>
                  </div>
                 
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {activity.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                  {activity.tags.length > 3 && (
                    <span className="px-2.5 py-1 bg-[#B98C2E] bg-opacity-10 text-[#B98C2E] text-xs rounded-full border border-[#B98C2E] border-opacity-30">
                      +{activity.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Partners */}
                <div className="border-t pt-2 border-gray-100">
                  <div className="text-xs text-[#1362A1] mb-1 font-semibold">
                    Partners:
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    {activity.partners.join(", ")}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default MainComponent;
