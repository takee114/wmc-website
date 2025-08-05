// components/articleData.js
export const categories = [
  {
    id: "all",
    name: "All Articles",
    icon: "fas fa-newspaper",
    color: "#0A3161",
  },
  {
    id: "health-tips",
    name: "Health Tips",
    icon: "fas fa-heart",
    color: "#1C603B",
  },
  {
    id: "medical-news",
    name: "Medical News",
    icon: "fas fa-stethoscope",
    color: "#8A181A",
  },
  {
    id: "hospital-updates",
    name: "Hospital Updates",
    icon: "fas fa-hospital",
    color: "#1362A1",
  },
  {
    id: "patient-stories",
    name: "Patient Stories",
    icon: "fas fa-user-friends",
    color: "#B98C2E",
  },
];

export const articles = [
  // Health Tips Articles
  {
    id: 1,
    title: "10 Essential Heart Health Tips for a Stronger Tomorrow",
    excerpt:
      "Discover proven strategies to maintain cardiovascular health and prevent heart disease through lifestyle changes and regular checkups.",
    category: "health-tips",
    author: "Dr. Getachew Molla",
    date: "2025-01-25",
    readTime: "5 min read",
    image: "/assets/csr/womenRun_1.webp",
  },
  {
    id: 5,
    title: "Nutrition Guidelines for Diabetes Management",
    excerpt:
      "Expert advice on maintaining a healthy diet while managing diabetes, with practical meal planning tips and recipes.",
    category: "health-tips",
    author: "Dr. Tigist Bekele",
    date: "2025-01-21",
    readTime: "8 min read",
    image: "/assets/csr/womenRun_2.webp",
  },
  {
    id: 7,
    title: "Mental Health Awareness: Breaking the Stigma",
    excerpt:
      "Understanding mental health challenges and available support services at Washington Medical Center.",
    category: "health-tips",
    author: "Dr. Hanan Mohammed",
    date: "2025-01-19",
    readTime: "6 min read",
    image: "/assets/csr/womenRun_2.webp",
  },
  {
    id: 10,
    title: "Emergency Preparedness: What Every Family Should Know",
    excerpt:
      "Essential emergency preparedness tips and when to seek immediate medical attention at our 24/7 emergency services.",
    category: "health-tips",
    author: "Emergency Department Team",
    date: "2025-01-16",
    readTime: "7 min read",
    image: "https://ucarecdn.com/8b9c0d1e-2f3a-4b5c-6d7e-8f9a0b1c2d3e/",
  },
  {
    id: 11,
    title: "Sleep Hygiene: The Foundation of Good Health",
    excerpt:
      "Learn about the importance of quality sleep and practical strategies to improve your sleep patterns for better overall health.",
    category: "health-tips",
    author: "Dr. Sofia Alemayehu",
    date: "2025-01-15",
    readTime: "6 min read",
    image: "https://ucarecdn.com/9c0d1e2f-3a4b-5c6d-7e8f-9a0b1c2d3e4f/",
  },
  {
    id: 12,
    title: "Hydration: Why Water is Your Best Medicine",
    excerpt:
      "Discover the many benefits of proper hydration and how it affects every system in your body, from digestion to cognitive function.",
    category: "health-tips",
    author: "Dr. Mekdes Tadesse",
    date: "2025-01-12",
    readTime: "4 min read",
    image: "https://ucarecdn.com/0d1e2f3a-4b5c-6d7e-8f9a-0b1c2d3e4f5a/",
  },

  // Medical News Articles
  {
    id: 3,
    title: "Breakthrough in Pediatric Care: New Treatment Options",
    excerpt:
      "Latest advances in pediatric medicine now available at our Bole Bulbula branch, offering hope for children with complex conditions.",
    category: "medical-news",
    author: "Dr. Dawit Haile",
    date: "2025-01-23",
    readTime: "7 min read",
    image: "https://ucarecdn.com/1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d/",
  },
  {
    id: 8,
    title: "Revolutionary Cancer Treatment Shows Promise",
    excerpt:
      "New immunotherapy treatments available at our oncology department show remarkable results in clinical trials.",
    category: "medical-news",
    author: "Dr. Bekele Girma",
    date: "2025-01-18",
    readTime: "9 min read",
    image: "/assets/csr/womenRun_1.webp",
  },
  {
    id: 13,
    title: "COVID-19 Variants: What You Need to Know",
    excerpt:
      "Stay informed about the latest COVID-19 variants, their symptoms, and how our vaccination programs are adapting to provide protection.",
    category: "medical-news",
    author: "Dr. Yared Solomon",
    date: "2025-01-11",
    readTime: "8 min read",
    image: "https://ucarecdn.com/1e2f3a4b-5c6d-7e8f-9a0b-1c2d3e4f5a6b/",
  },
  {
    id: 14,
    title: "Artificial Intelligence in Diagnostic Medicine",
    excerpt:
      "How our hospital is implementing AI-assisted diagnostics to improve accuracy and efficiency in patient care.",
    category: "medical-news",
    author: "Dr. Abebe Tadesse",
    date: "2025-01-09",
    readTime: "10 min read",
    image: "https://ucarecdn.com/2f3a4b5c-6d7e-8f9a-0b1c-2d3e4f5a6b7c/",
  },
  {
    id: 15,
    title: "Advancements in Minimally Invasive Surgery",
    excerpt:
      "Learn about cutting-edge surgical techniques that reduce recovery time and improve outcomes for patients with various conditions.",
    category: "medical-news",
    author: "Dr. Hirut Mengistu",
    date: "2025-01-07",
    readTime: "7 min read",
    image: "https://ucarecdn.com/3a4b5c6d-7e8f-9a0b-1c2d-3e4f5a6b7c8d/",
  },

  // Hospital Updates Articles
  {
    id: 2,
    title: "Washington Medical Center Opens New Cardiac Wing",
    excerpt:
      "Our state-of-the-art cardiac facility at Gurd Sholla branch is now operational, featuring advanced equipment and specialized care units.",
    category: "hospital-updates",
    author: "Hospital Administration",
    date: "2025-01-24",
    readTime: "3 min read",
    image: "/assets/csr/womenRun_1.webp",
  },
  {
    id: 6,
    title: "New Maternity Services Now Available",
    excerpt:
      "Enhanced maternity care services launched at Bole Bulbula, including prenatal classes and postpartum support programs.",
    category: "hospital-updates",
    author: "Dr. Meron Asefa",
    date: "2025-01-20",
    readTime: "4 min read",
    image: "https://ucarecdn.com/4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a/",
  },
  {
    id: 16,
    title: "Washington Medical Center Receives Excellence Award",
    excerpt:
      "Our hospital has been recognized for outstanding patient care and medical excellence by the National Healthcare Association.",
    category: "hospital-updates",
    author: "Communications Department",
    date: "2025-01-05",
    readTime: "3 min read",
    image: "https://ucarecdn.com/4a5b6c7d-8e9f-0a1b-2c3d-4e5f6a7b8c9d/",
  },
  {
    id: 17,
    title: "New Telemedicine Services for Remote Patients",
    excerpt:
      "Washington Medical Center now offers comprehensive telemedicine options for patients who cannot travel to our facilities.",
    category: "hospital-updates",
    author: "Dr. Ayana Tesfaye",
    date: "2025-01-03",
    readTime: "5 min read",
    image: "https://ucarecdn.com/5b6c7d8e-9f0a-1b2c-3d4e-5f6a7b8c9d0e/",
  },
  {
    id: 18,
    title: "Expanded Emergency Department Hours",
    excerpt:
      "Our emergency services at the main campus will now operate with additional staff during peak hours to reduce wait times.",
    category: "hospital-updates",
    author: "Dr. Bereket Haile",
    date: "2024-12-30",
    readTime: "2 min read",
    image: "https://ucarecdn.com/6c7d8e9f-0a1b-2c3d-4e5f-6a7b8c9d0e1f/",
  },

  // Patient Stories Articles
  {
    id: 4,
    title: "Sarah's Journey: From Emergency to Recovery",
    excerpt:
      "A mother's inspiring story of recovery after emergency surgery at our Bole Rwanda branch, highlighting our emergency care excellence.",
    category: "patient-stories",
    author: "Sarah Alemayehu",
    date: "2025-01-22",
    readTime: "6 min read",
    image: "/assets/csr/womenRun_1.webp",
  },
  {
    id: 9,
    title: "Ahmed's Recovery: A Testament to Our Orthopedic Care",
    excerpt:
      "Professional athlete's successful recovery from complex knee surgery showcases our orthopedic excellence.",
    category: "patient-stories",
    author: "Ahmed Hassan",
    date: "2025-01-17",
    readTime: "5 min read",
    image: "https://ucarecdn.com/7a8b9c0d-1e2f-3a4b-5c6d-7e8f9a0b1c2d/",
  },
  {
    id: 19,
    title: "Overcoming COVID-19: Abebe's Path to Recovery",
    excerpt:
      "The inspiring story of how our ICU team helped Abebe recover from severe COVID-19 complications and return to his family.",
    category: "patient-stories",
    author: "Abebe Kebede",
    date: "2024-12-28",
    readTime: "7 min read",
    image: "https://ucarecdn.com/7d8e9f0a-1b2c-3d4e-5f6a-7b8c9d0e1f2a/",
  },
  {
    id: 20,
    title: "Kidist's Battle with Cancer: A Story of Hope",
    excerpt:
      "How innovative cancer treatments and supportive care at our oncology department helped Kidist overcome stage 3 lymphoma.",
    category: "patient-stories",
    author: "Kidist Teferra",
    date: "2024-12-25",
    readTime: "8 min read",
    image: "https://ucarecdn.com/8e9f0a1b-2c3d-4e5f-6a7b-8c9d0e1f2a3b/",
  },
  {
    id: 21,
    title: "From Heart Failure to Marathon: Daniel's Comeback",
    excerpt:
      "After receiving a pacemaker at our cardiac unit, Daniel transformed his life and now promotes heart health awareness.",
    category: "patient-stories",
    author: "Daniel Tekle",
    date: "2024-12-22",
    readTime: "6 min read",
    image: "https://ucarecdn.com/9f0a1b2c-3d4e-5f6a-7b8c-9d0e1f2a3b4c/",
  },
];

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const getCategoryColor = (categoryId) => {
  const category = categories.find((c) => c.id === categoryId);
  return category ? category.color : "#0A3161";
};
