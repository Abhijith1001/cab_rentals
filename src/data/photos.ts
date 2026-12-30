import type { ImageAsset } from "@/types";

/*
 * Licensed photography, hotlinked from the original hosts through next/image.
 *
 * The browser loads them straight from the hosts' CDNs at the size it needs;
 * see src/lib/image-loader.ts.
 *
 * - Pexels photos fall under the Pexels Licence (free for commercial use, no
 *   attribution required). We credit the photographer anyway.
 * - Wikimedia Commons photos carry Creative Commons or public-domain licences.
 *   CC BY and CC BY-SA require credit, a licence link and a source link; the
 *   /image-credits page lists all three. Photos may be cropped to fit layouts.
 *
 * Every vehicle photo shows the model it is listed against. Banners, tour and
 * blog covers are illustrative and are not pictures of our own vehicles.
 */

const PEXELS_LICENCE = "Pexels Licence";
const PEXELS_LICENCE_URL = "https://www.pexels.com/license/";

function pexels(id: number, width: number, height: number, photographer: string, alt: string, size = 1600): ImageAsset {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${size}`,
    alt,
    width: size,
    height: Math.round((size * height) / width),
    credit: `Photo by ${photographer} on Pexels`,
    licence: PEXELS_LICENCE,
    licenceUrl: PEXELS_LICENCE_URL,
    sourceUrl: `https://www.pexels.com/photo/${id}/`,
  };
}

const CC: Record<string, string> = {
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

/**
 * A Wikimedia Commons photo. `path` is the hashed upload path, e.g.
 * "8/87/Toyota_Innova_Crysta_2.4_Z_side.jpg". `width` is the largest
 * thumbnail we use (1280px, or 960px for smaller originals).
 */
function commons(
  path: string,
  width: number,
  height: number,
  author: string,
  licence: keyof typeof CC | "Public domain",
  alt: string,
): ImageAsset {
  const file = path.split("/").pop()!;
  return {
    src: `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${width}px-${file}`,
    alt,
    width,
    height,
    credit: `Photo by ${author}, via Wikimedia Commons`,
    licence,
    licenceUrl: licence === "Public domain" ? undefined : CC[licence],
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${decodeURIComponent(file)}`,
  };
}

/* ------------------------------------------------------------------ */
/* Vehicles: the first photo is the card image                         */
/* ------------------------------------------------------------------ */

export const vehiclePhotos: Record<string, ImageAsset[]> = {
  "maruti-suzuki-swift": [
    pexels(37718607, 7008, 4672, "Gautham", "Black Maruti Suzuki Swift parked on a tree-lined roadside"),
    commons(
      "8/85/Suzuki_Swift_%282024%29_hybrid_DSC_7924.jpg",
      1280, 784, "Alexander Migl", "CC BY-SA 4.0",
      "Light green fourth-generation Suzuki Swift, rear three-quarter view",
    ),
  ],
  "hyundai-i20": [
    commons(
      "f/fe/2020_Hyundai_i20_1.5_Asta_%28O%29_Diesel_%28India%29_front_view.png",
      1280, 778, "The Drivers Hub", "CC BY 3.0",
      "White Hyundai i20, front three-quarter view",
    ),
  ],
  "honda-city": [
    commons(
      "5/5c/2022_Honda_City_ZX_i-VTEC_%28India%29_front_view.jpg",
      1280, 720, "Dairokkan9", "CC BY-SA 4.0",
      "Red Honda City saloon, front three-quarter view",
    ),
    commons(
      "b/b9/2023_Honda_City_e-HEV_RS.jpg",
      1280, 960, "Chanokchon", "CC BY-SA 4.0",
      "White Honda City e:HEV RS on display at a motor show",
    ),
  ],
  "hyundai-creta": [
    pexels(18218673, 6000, 3376, "Chikkku Thekkekara", "Black Hyundai Creta parked on grass under a clear sky"),
    commons(
      "2/21/2024_Hyundai_Creta_1.5_MPi_SX%28O%29_%28India%29_front_view.png",
      1280, 768, "CARS WORLD Kannada", "CC BY 3.0",
      "White 2024 Hyundai Creta, front three-quarter view",
    ),
  ],
  "tata-nexon-ev": [
    commons(
      "e/ea/2020_Tata_Nexon_EV_%28India%29_front_view.png",
      1280, 853, "DriveSpark", "CC BY 3.0",
      "Teal Tata Nexon EV, front three-quarter view",
    ),
  ],
  "maruti-suzuki-ertiga": [
    commons(
      "2/23/2022_Maruti_Suzuki_Ertiga_LXi.jpg",
      1280, 848, "Ramakrishna Mission Vidyapith", "Public domain",
      "White Maruti Suzuki Ertiga parked on grass, front three-quarter view",
    ),
  ],
  "toyota-innova-crysta": [
    commons(
      "8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
      1280, 835, "Premnath Kudva", "CC BY-SA 4.0",
      "White Toyota Innova Crysta, front three-quarter view",
    ),
    commons(
      "8/87/Toyota_Innova_Crysta_2.4_Z_side.jpg",
      1280, 720, "Premnath Kudva", "CC BY-SA 4.0",
      "White Toyota Innova Crysta, side view",
    ),
  ],
  "mahindra-thar": [
    pexels(20707193, 6000, 4000, "Rubaitul Azad", "Dark green Mahindra Thar beside a mustard field, with mountains behind"),
  ],
  "mahindra-xuv700": [
    commons(
      "b/ba/2021_Mahindra_XUV700_2.2_AX7_%28India%29_front_view.png",
      1280, 720, "DriveSpark", "CC BY 3.0",
      "Blue Mahindra XUV700, front three-quarter view",
    ),
    commons(
      "3/35/2023_Mahindra_XUV700_AX7L_front.jpg",
      1280, 640, "LuvsMG481", "CC BY-SA 4.0",
      "White Mahindra XUV700, front three-quarter view",
    ),
  ],
  "bmw-3-series-gran-limousine": [
    pexels(28522338, 4592, 3448, "HRK Gallery", "Blue BMW 3 Series saloon parked in the sun"),
  ],
  "mercedes-benz-c-class": [
    pexels(27019870, 4912, 3264, "Mike Bird", "Blue Mercedes-Benz C-Class saloon parked in front of green hedges"),
  ],
  "honda-activa": [
    commons(
      "d/dd/Honda_Activa_6G.jpg",
      1280, 960, "Alka", "CC BY-SA 4.0",
      "Grey Honda Activa 6G scooter, side view",
    ),
  ],
  "tvs-jupiter": [
    commons(
      "1/19/TVS_Jupiter_Scooter.jpg",
      1280, 960, "SnapMeUp", "CC BY 4.0",
      "Bronze TVS Jupiter scooter parked outside a house",
    ),
  ],
  "ather-450x": [
    pexels(41414496, 3248, 2432, "Saurabh Thorat", "White Ather 450X electric scooter parked in the countryside in Maharashtra"),
  ],
  "honda-shine-125": [
    commons(
      "7/72/Honda_Shine.JPG",
      960, 720, "Perumalnadar", "CC0",
      "Black Honda Shine motorcycle, side view (earlier model year)",
    ),
  ],
  "bajaj-pulsar-ns200": [
    pexels(18699418, 6048, 4024, "framesbypc", "Black Bajaj Pulsar NS motorcycle parked beside a flowering hedge"),
  ],
  "royal-enfield-classic-350": [
    pexels(36429479, 6000, 3375, "Willians Huerta", "Dark green Royal Enfield Classic 350 with a brown seat, parked outdoors"),
    pexels(37638820, 8256, 5504, "Miguel Cuenca", "Red Royal Enfield Classic 350 parked in the sun"),
  ],
  "royal-enfield-himalayan-450": [
    commons(
      "c/c0/Royal-Enfield-Himalayan-450.jpg",
      1280, 918, "Rouv1505", "CC BY-SA 4.0",
      "White Royal Enfield Himalayan 450 parked at a motorcycle meet",
    ),
    commons(
      "e/e9/Royal_Enfield_Himalayan_450_Mana_Black.jpg",
      1280, 960, "MotorideSA", "CC BY-SA 4.0",
      "Black Royal Enfield Himalayan 450 on display",
    ),
  ],
  "ktm-390-duke": [
    commons(
      "8/8d/Ktm_duke_390.jpg",
      1280, 977, "28pg", "CC BY-SA 4.0",
      "White and orange KTM 390 Duke, side view",
    ),
    commons(
      "4/48/Moscow%2C_KTM_Duke_390_motorcycle_September_2024_05.jpg",
      1280, 960, "Retired electrician", "CC0",
      "White and orange KTM 390 Duke parked on a street",
    ),
  ],
  "royal-enfield-super-meteor-650": [
    commons(
      "0/0a/Royal_Enfield_Super_Meteor_650_%2802%29.jpg",
      1280, 853, "iMahesh", "CC BY-SA 4.0",
      "Red Royal Enfield Super Meteor 650 parked in front of bougainvillea",
    ),
  ],
  "kawasaki-z900": [
    commons(
      "1/11/Z9002020.jpg",
      1280, 960, "THEJECUTIVO", "CC BY-SA 4.0",
      "Green and black Kawasaki Z900 parked outdoors",
    ),
    commons(
      "3/35/KawasakiZ900.jpg",
      1280, 853, "T.doi.z900", "CC BY-SA 4.0",
      "Black Kawasaki Z900 parked in a paved courtyard",
    ),
  ],
};

/* ------------------------------------------------------------------ */
/* Page banners                                                        */
/* ------------------------------------------------------------------ */

export type BannerKey =
  | "home"
  | "cars"
  | "bikes"
  | "fleet"
  | "luxury"
  | "deals"
  | "spot"
  | "subscription"
  | "leasing"
  | "tours"
  | "ridersClub"
  | "locations";

export const bannerPhotos: Record<BannerKey, ImageAsset> = {
  home: pexels(26932995, 4500, 3000, "Balaci Media", "Gold BMW saloon on a mountain road above forested hills", 2400),
  cars: pexels(37955325, 6000, 4000, "Raj Barla", "SUV on an open highway at sunset near Sambalpur, Odisha", 2400),
  bikes: pexels(34765191, 4640, 2610, "Pixel9inja", "Motorcycle parked on a remote mountain road under a cloudy sky", 2400),
  fleet: pexels(29566906, 5217, 3478, "Luke Miller", "Rows of new SUVs parked in an outdoor lot", 2400),
  luxury: pexels(35417660, 6993, 3934, "Kadir Aycan", "Mercedes-Benz saloon in a dimly lit underground car park", 2400),
  deals: pexels(593172, 5760, 3840, "Taras Makarenko", "Highway at sunset, seen from a moving car", 2400),
  spot: pexels(11718450, 6000, 3376, "Parmjeet Sond", "Light trails of traffic on a city flyover at night", 2400),
  subscription: pexels(7475632, 5472, 3648, "Erik Mclean", "Dark blue estate car parked in the driveway of a brick cottage", 2400),
  leasing: pexels(8425040, 5450, 3638, "Pavel Danilyuk", "Man in a grey suit getting out of a black car outside an office building", 2400),
  tours: pexels(28238704, 6123, 4082, "Prajwal Malve", "Group of motorcyclists riding through the mountains of Spiti Valley", 2400),
  ridersClub: pexels(40987654, 6000, 4000, "Caio Rosendo", "Group of motorcyclists riding together on a sunny day", 2400),
  locations: pexels(14845309, 4080, 3072, "Umar Andrabi", "Bengaluru skyline lit up at dusk", 2400),
};

/* ------------------------------------------------------------------ */
/* Tours and blog                                                      */
/* ------------------------------------------------------------------ */

export const tourPhotos: Record<string, ImageAsset> = {
  "coffee-country-loop": pexels(8872828, 3598, 2433, "Jacob Riesel", "Motorcyclist on a narrow road through green hills and plantations"),
  "konkan-coast-ride": pexels(9644710, 5472, 3080, "rajeev shinde", "Aerial view of Kunkeshwar beach on the Konkan coast"),
  "thar-desert-loop": pexels(37415417, 7008, 4672, "Harsh Kukadiya", "Jeep on a long, dusty desert road near Jaisalmer"),
  "deccan-heritage-ride": pexels(18320349, 6000, 4000, "Abhinandan J. Patil", "Stone pavilions of the Vijaya Vittala temple in Hampi"),
};

export const blogPhotos: Record<string, ImageAsset> = {
  "documents-you-need-to-rent": pexels(97079, 3888, 2592, "Negative Space", "A hand passing a set of car keys to another person"),
  "how-to-read-a-rental-quote": pexels(3570237, 4500, 3000, "Hook Tell", "Payment terminal, receipts and banknotes on a wooden desk"),
  "weekend-drives-from-bengaluru": pexels(39375906, 6000, 4000, "Suhas Hanjar", "Aerial view of a winding hill road through green countryside near Bengaluru"),
  "monsoon-riding-checklist": pexels(5195561, 6240, 4160, "cottonbro studio", "Motorcyclist with headlight on, riding a wet highway in the rain"),
  "renting-an-electric-vehicle": pexels(9800006, 5184, 3888, "Kindel Media", "Grey electric SUV plugged in at an outdoor charging point"),
  "self-drive-or-cab": pexels(10452314, 4928, 3264, "Messala Ciulla", "Hands on the steering wheel during a drive"),
  "road-trips-from-jaipur": pexels(19446861, 6000, 4000, "Abhinav Sharma", "Amber Fort on the hills above Jaipur"),
};
