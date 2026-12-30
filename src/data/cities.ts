import type { City } from "@/types";

/*
 * SAMPLE DATA. The brief's city list is still "[LIST]". These four cities
 * show how city pages work; distances are approximate road distances from
 * the city centre and should be checked before launch.
 */
export const cities: City[] = [
  {
    sample: true,
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    timezone: "Asia/Kolkata",
    centre: { lat: 12.9716, lng: 77.5946 },
    spotWindowMinutes: 60,
    interHubReturnFeePaise: 30000,
    content: {
      headline: "Self-drive in Bengaluru, from the city to the coffee hills",
      intro:
        "Most Bengaluru trips start with a decision about traffic. Weekday mornings and evenings on the Outer Ring Road and Hosur Road can double a journey, so our pickup points sit close to metro stations and main roads. Collect early on a Saturday and you can be on the Nandi Hills road before the city wakes up, or halfway to Mysuru by breakfast.",
      drivingNotes: [
        "Leave extra time for airport runs: the airport is a long drive north of the centre and the approach roads slow down at peak hours.",
        "Helmets are compulsory for both rider and pillion on every two-wheeler. Every bike booking includes one helmet; add a second for a pillion.",
        "June to September brings regular rain. Our cars carry working wipers and demisters, but allow more time and distance on wet roads.",
        "Parking in central areas is tight. Use paid lots and avoid no-parking zones, where vehicles are towed.",
      ],
      popularTrips: [
        { name: "Nandi Hills", distanceKm: 60, summary: "A sunrise drive and an easy first trip in a new car." },
        { name: "Mysuru", distanceKm: 145, summary: "Palaces and markets, a comfortable day out on a good highway." },
        { name: "Chikkamagaluru", distanceKm: 245, summary: "Coffee estates and hill roads; plan two days." },
        { name: "Coorg (Madikeri)", distanceKm: 250, summary: "Winding ghat roads best taken slowly in an SUV or on a tourer." },
      ],
      faqs: [
        {
          id: "blr-airport",
          question: "Can I collect a car at Bengaluru airport?",
          answer:
            "Yes, with doorstep delivery to the airport parking area. Choose 'Deliver to an address' in the booking panel and add your flight time in the notes so we can watch for delays.",
        },
        {
          id: "blr-interstate",
          question: "Can I drive a Bengaluru car into Tamil Nadu or Kerala?",
          answer:
            "Yes. Interstate trips are allowed. Border permits and taxes for self-drive vehicles vary by state, so check the current rules before you set out and keep the receipts.",
        },
        {
          id: "blr-ev",
          question: "Where can I charge an electric car in Bengaluru?",
          answer:
            "Public chargers are spread across the city and along the Mysuru road. Every EV leaves our branch with at least 80% charge, and the handover sheet lists the charging cable that comes with it.",
        },
      ],
    },
  },
  {
    sample: true,
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    timezone: "Asia/Kolkata",
    centre: { lat: 18.5204, lng: 73.8567 },
    spotWindowMinutes: 60,
    interHubReturnFeePaise: 25000,
    content: {
      headline: "Self-drive in Pune, gateway to the Sahyadri ghats",
      intro:
        "Pune sits at the edge of the Western Ghats, which makes it one of the best cities in India for a weekend drive. Lonavala and the hill forts are close, the Konkan coast is a day away, and Mumbai is a quick run down the expressway. Our pickup points cover the IT corridors in the west and the older city in the centre.",
      drivingNotes: [
        "Two-wheelers are not allowed on the Mumbai–Pune Expressway. Bike trips to Mumbai or Lonavala use the old highway.",
        "Ghat sections get heavy fog in the monsoon (roughly June to September). Drive with dipped headlights and keep your distance.",
        "Expressway tolls are paid by FASTag. Every car has an active tag; toll charges are added to your final bill at cost.",
        "Hinjewadi and Kharadi traffic peaks around office hours. Collect outside those windows if you can.",
      ],
      popularTrips: [
        { name: "Lonavala", distanceKm: 65, summary: "Viewpoints and waterfalls, busiest in the monsoon." },
        { name: "Mahabaleshwar", distanceKm: 120, summary: "Strawberry farms and a winding climb through the ghats." },
        { name: "Mumbai", distanceKm: 150, summary: "Down the expressway by car; bikes take the old highway." },
        { name: "Diveagar beach", distanceKm: 170, summary: "A quiet Konkan beach town reached over the Tamhini ghat." },
      ],
      faqs: [
        {
          id: "pune-mumbai-oneway",
          question: "Can I pick up in Pune and return in Mumbai?",
          answer:
            "One-way trips between cities on our network are possible where we have a branch at the other end. The booking panel shows the one-way fee once you choose a different return city.",
        },
        {
          id: "pune-monsoon",
          question: "Is it safe to drive to Lonavala in the monsoon?",
          answer:
            "Many people do, but the ghats get fog, heavy rain and crowded viewpoints. Start early, avoid parking on the road shoulder, and choose a car with good ground clearance.",
        },
        {
          id: "pune-bike-highway",
          question: "Which route do bikes take to Lonavala?",
          answer:
            "The old Mumbai–Pune highway. Two-wheelers aren't allowed on the expressway, so plan your route before you set off.",
        },
      ],
    },
  },
  {
    sample: true,
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    timezone: "Asia/Kolkata",
    centre: { lat: 17.385, lng: 78.4867 },
    spotWindowMinutes: 45,
    interHubReturnFeePaise: 30000,
    content: {
      headline: "Self-drive in Hyderabad, from the Old City to the Deccan plateau",
      intro:
        "Hyderabad spreads wide, from the Old City around Charminar to the office towers of Gachibowli and HITEC City, so a vehicle of your own makes a real difference. Wide arterial roads make city driving easier than in most metros, and the open Deccan landscape is a few hours away in any direction.",
      drivingNotes: [
        "Many access-controlled roads restrict two-wheelers. Check the signs before taking a bike onto a ring road or expressway.",
        "Summer afternoons (April to June) are very hot. Carry water, check the coolant warning light, and don't leave pets or children in a parked car.",
        "Old City lanes around Charminar are narrow and busy. Park at the edge and walk in.",
        "Forest roads to some temples and reserves close to traffic at night. Plan return times before you set out.",
      ],
      popularTrips: [
        { name: "Warangal", distanceKm: 145, summary: "Kakatiya-era fort and temples, an easy day trip." },
        { name: "Nagarjuna Sagar", distanceKm: 150, summary: "A large dam and reservoir on the Krishna river." },
        { name: "Srisailam", distanceKm: 215, summary: "A temple town reached through forest; check road timings." },
        { name: "Bidar", distanceKm: 145, summary: "Fort and old madrasa ruins across the Karnataka border." },
      ],
      faqs: [
        {
          id: "hyd-airport",
          question: "Do you deliver to Hyderabad airport?",
          answer:
            "Yes. Choose doorstep delivery and enter the airport as your address. A delivery fee applies based on distance from the nearest branch.",
        },
        {
          id: "hyd-spot",
          question: "How quickly can I get a car in Hyderabad?",
          answer:
            "Spot booking in Hyderabad shows vehicles ready for collection within 45 minutes at a branch near you.",
        },
        {
          id: "hyd-fuel",
          question: "Do I return the car with a full tank?",
          answer:
            "Return it at the same fuel level you collected it at. If it comes back lower, we charge the fuel cost plus a small refuelling fee, itemised on your invoice.",
        },
      ],
    },
  },
  {
    sample: true,
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    timezone: "Asia/Kolkata",
    centre: { lat: 26.9124, lng: 75.7873 },
    spotWindowMinutes: 90,
    interHubReturnFeePaise: 20000,
    content: {
      headline: "Self-drive in Jaipur, the start of a Rajasthan road trip",
      intro:
        "Jaipur is where many Rajasthan road trips begin. The city has forts on every ridge, and beyond it the highways run long and straight towards Ajmer, Ranthambore and the desert. October to March is the season to drive here: clear days, cool mornings, and the best light on the old city's pink walls.",
      drivingNotes: [
        "The walled city's lanes are narrow and crowded. Park outside the gates and explore on foot or by bike.",
        "April to June is extremely hot. Drive early or late in the day and carry more water than you think you need.",
        "Highway stretches are long and quiet. Watch for animals on the road, especially at dawn and dusk.",
        "Fuel stations can be far apart on desert routes. Fill up when you're at half a tank.",
      ],
      popularTrips: [
        { name: "Abhaneri stepwell", distanceKm: 95, summary: "One of the region's best-known stepwells, a half-day trip." },
        { name: "Ajmer and Pushkar", distanceKm: 145, summary: "A shrine city and a lakeside town, close together." },
        { name: "Ranthambore", distanceKm: 180, summary: "National park safaris; book park permits separately." },
        { name: "Delhi", distanceKm: 280, summary: "A full day on the highway; plan an overnight stop." },
      ],
      faqs: [
        {
          id: "jpr-desert",
          question: "Can I take a rental car into the desert?",
          answer:
            "On paved roads, yes. Off-road driving and driving on sand dunes isn't allowed in any of our vehicles, and damage from it isn't covered.",
        },
        {
          id: "jpr-season",
          question: "When is the best time for a road trip from Jaipur?",
          answer:
            "October to March. Summer heat from April to June makes long daytime drives uncomfortable, and the monsoon can flood smaller roads.",
        },
        {
          id: "jpr-hotel-delivery",
          question: "Can you deliver a car to my hotel?",
          answer:
            "Yes. Choose doorstep delivery in the booking panel and enter your hotel's address. Many hotels in the walled city are hard to reach by car, so we may suggest meeting at the nearest gate.",
        },
      ],
    },
  },
];
