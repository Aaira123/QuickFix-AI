// Mock service provider database for the informal service economy (Karachi Edition)
// Includes AC repair, electricians, plumbers, and home cleaners.
// Each provider has multiple rating and operational attributes for the 6-factor matching algorithm.

export const mockProviders = [
  {
    id: "p1",
    name: "Zia AC Solutions",
    specialization: "Inverter AC, Gas Leakage, Compressor Repair",
    category: "AC Repair",
    baseRate: 1500, // PKR
    rating: 4.9,
    reviewRecencyDays: 2, // 2 days ago
    reliabilityScore: 0.98, // 98% on-time/completion score
    cancellationRate: 0.02, // 2% cancellation risk
    capacityPerDay: 5,
    currentJobsToday: 2, // Not fully booked
    sectors: ["Clifton", "DHA", "Gulshan", "Johar"], // Active Karachi areas
    availabilitySlots: ["09:00 AM - 11:00 AM", "11:00 AM - 01:00 PM", "03:00 PM - 05:00 PM", "05:00 PM - 07:00 PM"],
    recentReviews: [
      { text: "Excellent AC diagnosis. Fixed my inverter perfectly in Clifton.", rating: 5, date: "2 days ago" },
      { text: "Very professional and had all the right tools.", rating: 5, date: "5 days ago" }
    ]
  },
  {
    id: "p2",
    name: "Kamran Cooling Tech",
    specialization: "General AC Service, Filter Cleaning",
    category: "AC Repair",
    baseRate: 1000,
    rating: 4.3,
    reviewRecencyDays: 14, // 14 days ago (less recent)
    reliabilityScore: 0.85, // 85% on-time/completion score
    cancellationRate: 0.12, // 12% cancellation risk (higher)
    capacityPerDay: 6,
    currentJobsToday: 5, // Almost fully booked
    sectors: ["Clifton", "Saddar", "Nazimabad"],
    availabilitySlots: ["01:00 PM - 03:00 PM", "03:00 PM - 05:00 PM"],
    recentReviews: [
      { text: "Good cleaning, but arrived 30 mins late in Saddar.", rating: 4, date: "14 days ago" }
    ]
  },
  {
    id: "p3",
    name: "Sajid Electrician",
    specialization: "Short Circuit Fixes, DB Box Wiring, Smart Home Installation",
    category: "Electrician",
    baseRate: 1200,
    rating: 4.8,
    reviewRecencyDays: 3,
    reliabilityScore: 0.95,
    cancellationRate: 0.04,
    capacityPerDay: 4,
    currentJobsToday: 1,
    sectors: ["Clifton", "DHA", "Gulshan", "Johar"],
    availabilitySlots: ["09:00 AM - 11:00 AM", "11:00 AM - 01:00 PM", "02:00 PM - 04:00 PM", "04:00 PM - 06:00 PM"],
    recentReviews: [
      { text: "Found the short circuit in 10 minutes in DHA. Brilliant job!", rating: 5, date: "3 days ago" }
    ]
  },
  {
    id: "p4",
    name: "Asif Wiring Expert",
    specialization: "Fan Repair, Light Fitting, Socket Replacement",
    category: "Electrician",
    baseRate: 800,
    rating: 4.1,
    reviewRecencyDays: 1,
    reliabilityScore: 0.88,
    cancellationRate: 0.08,
    capacityPerDay: 6,
    currentJobsToday: 3,
    sectors: ["Gulshan", "Johar", "Saddar"],
    availabilitySlots: ["11:00 AM - 01:00 PM", "05:00 PM - 07:00 PM"],
    recentReviews: [
      { text: "Cheap and quick socket replacement in Gulshan.", rating: 4, date: "1 day ago" }
    ]
  },
  {
    id: "p5",
    name: "Irfan Plumber",
    specialization: "Water Tank Leakage, Clogged Pipes, Commode Installation",
    category: "Plumber",
    baseRate: 1400,
    rating: 4.7,
    reviewRecencyDays: 1,
    reliabilityScore: 0.94,
    cancellationRate: 0.03,
    capacityPerDay: 5,
    currentJobsToday: 2,
    sectors: ["Clifton", "DHA", "Gulshan", "Nazimabad"],
    availabilitySlots: ["09:00 AM - 11:00 AM", "11:00 AM - 01:00 PM", "03:00 PM - 05:00 PM"],
    recentReviews: [
      { text: "Fixed the severe tank leakage with premium adhesive in Nazimabad.", rating: 5, date: "1 day ago" }
    ]
  },
  {
    id: "p6",
    name: "Babar Pipe Specialist",
    specialization: "Taps Repair, Kitchen Sink Unclogging",
    category: "Plumber",
    baseRate: 900,
    rating: 4.4,
    reviewRecencyDays: 8,
    reliabilityScore: 0.90,
    cancellationRate: 0.06,
    capacityPerDay: 5,
    currentJobsToday: 4, // high load
    sectors: ["Clifton", "Johar", "Nazimabad"],
    availabilitySlots: ["01:00 PM - 03:00 PM", "03:00 PM - 05:00 PM"],
    recentReviews: [
      { text: "Unclogged kitchen sink easily in Gulistan-e-Johar.", rating: 4, date: "8 days ago" }
    ]
  },
  {
    id: "p7",
    name: "Noman Deep Cleaners",
    specialization: "Sofa Cleaning, Carpet Shampooing, Full Home Wash",
    category: "Cleaner",
    baseRate: 2500,
    rating: 4.9,
    reviewRecencyDays: 4,
    reliabilityScore: 0.97,
    cancellationRate: 0.02,
    capacityPerDay: 3,
    currentJobsToday: 0, // Wide open availability
    sectors: ["Clifton", "DHA", "Gulshan", "Johar"],
    availabilitySlots: ["09:00 AM - 12:00 PM", "02:00 PM - 05:00 PM"],
    recentReviews: [
      { text: "Made my old sofa look brand new in DHA. Recommended!", rating: 5, date: "4 days ago" }
    ]
  },
  {
    id: "p8",
    name: "HomeFresh Cleaning",
    specialization: "Kitchen Deep Clean, Bathroom Cleaning",
    category: "Cleaner",
    baseRate: 1800,
    rating: 4.2,
    reviewRecencyDays: 5,
    reliabilityScore: 0.86,
    cancellationRate: 0.10,
    capacityPerDay: 4,
    currentJobsToday: 2,
    sectors: ["DHA", "Saddar", "Nazimabad"],
    availabilitySlots: ["10:00 AM - 01:00 PM", "02:00 PM - 05:00 PM"],
    recentReviews: [
      { text: "Bathroom cleaning was decent.", rating: 4, date: "5 days ago" }
    ]
  }
];
