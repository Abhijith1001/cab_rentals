import type { BlogCategory, BlogPost, ImageAsset, TopicFaq } from "@/types";
import { blogPhotos } from "./photos";

/*
 * SAMPLE CONTENT. Original copy written for the demo. Articles give general
 * guidance; distances are approximate and rules can change, so they should
 * be reviewed before launch. There are no reviews here on purpose.
 */

export const blogCategories: BlogCategory[] = [
  {
    sample: true,
    slug: "rental-guides",
    name: "Rental guides",
    description: "How self-drive rental works: documents, prices, deposits and choosing the right vehicle.",
  },
  {
    sample: true,
    slug: "road-trips",
    name: "Road trips",
    description: "Weekend drives and longer routes from the cities we serve.",
  },
  {
    sample: true,
    slug: "riding",
    name: "Riding",
    description: "Practical advice for scooter and motorcycle riders, from city commutes to long tours.",
  },
];

const cover = (slug: string): ImageAsset => {
  const photo = blogPhotos[slug];
  if (!photo) throw new Error(`No cover photo for post "${slug}"`);
  return photo;
};

const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 200));

type PostInput = Omit<BlogPost, "readingMinutes" | "sample" | "cover">;

const posts: PostInput[] = [
  {
    slug: "documents-you-need-to-rent",
    title: "The documents you need to rent a self-drive car or bike",
    excerpt:
      "A driving licence for the right vehicle class, one photo ID, and a few minutes before pickup. Here's exactly what we check and why.",
    categorySlug: "rental-guides",
    author: "Editorial team",
    publishedAt: "2026-11-04",
    body: `Renting a vehicle you will drive yourself means we hand over the keys to someone we have just met. The document check is how we make sure that person is allowed to drive it. It takes a few minutes, and most of it can be done online before you arrive.

## What every driver needs

- **A valid driving licence** that covers the vehicle class. Cars need a licence for light motor vehicles (LMV). Motorcycles need a motorcycle class; if your licence only covers gearless two-wheelers, choose a scooter.
- **One photo ID** with your name: a passport, voter ID, PAN card, or a masked Aadhaar where only the last four digits are visible.
- **Age and experience** that match the vehicle. Most cars need drivers aged 21 or over; luxury cars and big bikes need 25 or over and at least three years on your licence. Each vehicle page lists its rules.

Learner's licences aren't accepted for self-drive rentals.

## Upload before, show the original at pickup

You can upload photos of your licence and ID during checkout. Our team reviews them before your trip, so pickup is quick. At pickup we still ask to see the **original licence**. Digital copies in DigiLocker or mParivahan are useful at traffic checks, but they don't replace the handover check.

If a document is unclear, expired or doesn't match your booking name, we'll ask you to upload it again. Your booking stays confirmed while you do, but we can't hand over the vehicle until the documents are approved.

## Visiting from abroad?

Bring your home licence, an International Driving Permit and your passport. The permit must be valid for the dates of your trip.

## Additional drivers

Anyone else who will drive needs to be added as an additional driver and go through the same check. Driving by anyone who isn't on the booking breaks the rental terms and may leave you liable for any damage.

## How we look after your documents

We only use your documents to verify you for rentals. Access is limited to the staff who review them, and we delete them after the retention period in our [privacy policy](/legal/privacy). See the [FAQ](/faq#documents) for more.`,
  },
  {
    slug: "how-to-read-a-rental-quote",
    title: "How to read a rental quote: rental, deposit, tax and add-ons",
    excerpt:
      "Every charge on your quote has its own line. Here's what each one means, which parts come back to you, and how extra hours are billed.",
    categorySlug: "rental-guides",
    author: "Editorial team",
    publishedAt: "2026-11-18",
    body: `Before you pay, the review step shows an itemised quote. Nothing is added later without its own line and an explanation. Here's how to read it.

## The rental charge

This is the price of the **package** you chose: hourly, daily with a km allowance, daily with unlimited km, or a weekly pack. You pay for full units of that package. If your trip runs a few hours past the last full unit, those hours are billed at the package's extra-hour rate, and **the extra hours never cost more than one more full unit**.

For example, a two-day package booked for 2 days and 3 hours is two full days plus three extra hours.

## Kilometre allowance

Limited packages include a set number of kilometres per unit, such as 250 km a day for most cars. Go over the total and you pay a per-km rate shown on the package card. Unlimited-km packages have no excess.

## Delivery, return and one-way fees

- **Doorstep delivery** is priced by distance from the nearest branch.
- **Returning to a different branch** in the same city has a small flat fee.
- **Returning in another city** has a one-way fee, shown when you choose a different return city.

## Add-ons

Damage protection, child seats, extra drivers, pillion helmets and similar extras appear with their own price, per day or per booking.

## Discounts

If an offer applies, it appears as a discount line. We apply the best eligible offer; offers don't stack.

## Tax

Tax is calculated on the charges after any discount and shown as its own line.

## The refundable deposit

The **security deposit** is collected with your payment but kept separate from the charges. After you return the vehicle we inspect it and refund the deposit. If there are deductions, such as fuel below the pickup level or damage, each one is itemised. See our [cancellation and refund policy](/legal/cancellation-and-refunds) for timings.`,
  },
  {
    slug: "weekend-drives-from-bengaluru",
    title: "Four weekend drives from Bengaluru",
    excerpt:
      "From a sunrise run to Nandi Hills to two days among Coorg's coffee estates: four trips, what to rent for each, and when to leave.",
    categorySlug: "road-trips",
    author: "Editorial team",
    publishedAt: "2026-12-02",
    body: `Bengaluru's traffic is the main thing between you and a good weekend drive. Leave early, and the roads open up within an hour. These four trips go from a half day to a long weekend. Distances are approximate, from the city centre.

## Nandi Hills (about 60 km)

The classic first drive. Leave before dawn to reach the top for sunrise, then be back in the city for a late breakfast. A **hatchback or scooter** is plenty. Check the opening times before you go, as access to the top is timed.

## Mysuru (about 145 km)

A comfortable day out on a good highway, with palaces, markets and food worth the trip. A **sedan or compact SUV** makes the highway relaxed. Start early on weekends to avoid the slow exit from the city.

## Chikkamagaluru (about 245 km)

Coffee estates, viewpoints and cooler air. The last stretch climbs through hill roads, so plan **two days**. A **compact SUV** handles the broken patches comfortably; on a bike, an **adventure tourer** is the better choice.

## Coorg, Madikeri (about 250 km)

Winding ghat roads and homestays in the estates. Take it slowly, especially after rain. A **weekly pack** works well if you plan to stay a few days, because it costs less than paying day by day.

## Before you set off

- Choose an **unlimited-km** package for the longer trips, so you aren't watching the odometer.
- Fuel up before leaving the city; stations thin out on hill roads.
- In the monsoon (roughly June to September), allow extra time and avoid driving the ghats after dark.
- Read our [Bengaluru page](/locations/bengaluru) for pickup points and local driving notes.`,
  },
  {
    slug: "monsoon-riding-checklist",
    title: "Riding in the monsoon: a practical checklist",
    excerpt:
      "Wet roads change how a motorcycle grips, stops and gets seen. A short checklist for before you ride and while you're out.",
    categorySlug: "riding",
    author: "Editorial team",
    publishedAt: "2026-10-21",
    body: `The monsoon makes India's roads beautiful and slippery at the same time. Riding through it is about being seen, keeping grip and giving yourself more room for everything.

## Before you ride

- **Check the tyres.** Look for good tread depth and correct pressure. Our bikes are checked before every handover, but ask us if anything looks worn.
- **Test the brakes** at low speed before joining traffic.
- **Wear the right gear:** a full-face helmet with a clear visor, a rain suit over your clothes, and gloves with grip.
- **Waterproof your phone and documents.** A zip bag inside a jacket pocket works.

## On the road

- **Slow down and double your following distance.** Braking distances grow on wet roads.
- **Brake gently and early,** using both brakes. Avoid sudden braking while leaning.
- **Avoid painted lines, metal plates and leaves,** which are slippery when wet.
- **Ride around puddles when you can.** They hide potholes.
- **Use your headlight** in daytime rain so others can see you.
- **Watch for oil on the road** after the first rain of the season, when it rises to the surface.

## If it's too heavy, stop

Heavy rain cuts visibility for everyone. Pull over somewhere safe and wait it out. Never shelter under a flyover on the carriageway itself.

## After the ride

Let us know if the bike stalled, the brakes felt soft or anything else changed. Report it in the app or call the number on your booking. Damage protection is available as an [add-on](/faq#on-the-road) when you book.`,
  },
  {
    slug: "renting-an-electric-vehicle",
    title: "Renting an electric car or scooter: what to know first",
    excerpt:
      "Charging, range and regenerative braking explained simply, so your first electric rental feels as easy as any other.",
    categorySlug: "rental-guides",
    author: "Editorial team",
    publishedAt: "2026-12-09",
    body: `Electric vehicles are quiet, smooth and cheap to run, and they suit city driving especially well. A few habits make the first rental stress-free.

## Range depends on how you drive

The range shown on the dashboard is an estimate. It drops with higher speeds, the air conditioning on full, heavy loads and long climbs. It rises in slow city traffic, where **regenerative braking** recovers energy every time you slow down.

## Plan your charging

- Every electric vehicle leaves our branch with **at least 80% charge**.
- For trips beyond the city, look up chargers on your route before you leave, and plan to arrive with a comfortable margin.
- Electric cars come with a **portable charging cable** for a standard socket. It's slow, so treat it as a top-up overnight rather than a quick fix.

## Driving feels different

- There is **no gear lever**: select drive and go. Power arrives instantly, so press the accelerator gently at first.
- **Regenerative braking** slows the vehicle when you lift off the accelerator. Many drivers find they barely touch the brake in traffic.
- Electric vehicles are very quiet at low speed. Watch for pedestrians who may not hear you coming.

## Returning the vehicle

Return it with roughly the charge you collected it with. If it comes back much lower, a charging fee applies, itemised on your bill like any other charge.

## Is an EV right for your trip?

For city errands, commutes and short day trips, yes. For long highway days with few chargers on the route, a petrol or diesel vehicle may be simpler. Compare options on the [fleet page](/fleet).`,
  },
  {
    slug: "self-drive-or-cab",
    title: "Self-drive or cab: which suits your trip?",
    excerpt:
      "Both get you there. The better choice depends on how many stops you'll make, who's travelling, and whether you enjoy the drive.",
    categorySlug: "rental-guides",
    author: "Editorial team",
    publishedAt: "2026-10-07",
    body: `A rented car you drive yourself and a cab with a driver solve different problems. Here's a simple way to choose.

## Self-drive suits you when

- **You want to stop wherever you like.** Viewpoints, roadside food, a detour you spotted on the map.
- **The trip runs over several days.** You keep the vehicle with you instead of arranging rides each day.
- **You're travelling as a group or a family.** One vehicle carries everyone and the luggage, on your schedule.
- **You enjoy driving or riding.** For many people, the drive is the point of the trip.

## A cab suits you when

- **You'd rather rest or work** while someone else drives.
- **You're going point to point** with no stops in between.
- **You don't hold a licence** for the vehicle you need, or you're not comfortable on unfamiliar roads.

## What to compare

Look at the whole trip, not just the headline price. With self-drive, add fuel, tolls and parking to the rental. With a cab, check what happens to waiting time, night charges and the driver's food and stay on multi-day trips.

## Try both

Many people use both: a cab to the airport, then a self-drive car for the days away. If you'd like to try self-drive for the first time, start with a short [hourly package](/cars) in town.`,
  },
  {
    slug: "road-trips-from-jaipur",
    title: "Three easy road trips from Jaipur",
    excerpt:
      "A stepwell, a lakeside town and a national park: three drives from Jaipur that work as day trips or easy overnights.",
    categorySlug: "road-trips",
    author: "Editorial team",
    publishedAt: "2026-12-16",
    body: `Jaipur's highways run long and open, which makes it an easy base for road trips. October to March is the time to go. Distances below are approximate.

## Abhaneri stepwell (about 95 km)

A half-day trip to one of the region's best-known stepwells. Leave early to see it in soft morning light, and combine it with a stop in a nearby village for lunch. Any **hatchback or sedan** will do.

## Ajmer and Pushkar (about 145 km)

Two very different towns close together: Ajmer's busy shrine city and Pushkar's lakeside lanes. Park at the edge of Pushkar and walk in, as the centre is crowded. Plan a **full day**, or stay overnight.

## Ranthambore (about 180 km)

The national park near Sawai Madhopur is known for its tigers. Book safari permits separately through the official channels well in advance; our rental covers the drive there, not the safari. An **SUV** is comfortable for the journey, but you'll ride in the park's own vehicles.

## Tips for Rajasthan roads

- **Start early or late.** Midday heat is tiring even in winter, and extreme from April to June.
- **Fill up at half a tank.** Fuel stations can be far apart.
- **Watch for animals** on the road at dawn and dusk.
- **Don't drive on sand.** Off-road and dune driving isn't allowed in our vehicles.

See the [Jaipur page](/locations/jaipur) for pickup points and local notes.`,
  },
];

export const blogPosts: BlogPost[] = posts.map((post) => ({
  ...post,
  sample: true,
  readingMinutes: readingMinutes(post.body),
  cover: cover(post.slug),
}));

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const faqTopics: { topic: TopicFaq["topic"]; title: string }[] = [
  { topic: "booking", title: "Booking" },
  { topic: "documents", title: "Documents" },
  { topic: "payments", title: "Payments and deposits" },
  { topic: "cancellation", title: "Cancellations and refunds" },
  { topic: "on-the-road", title: "On the road" },
  { topic: "programmes", title: "Programmes" },
];

export const faqs: TopicFaq[] = [
  // Booking
  {
    id: "booking-how",
    topic: "booking",
    question: "How do I book a vehicle?",
    answer:
      "Choose your city, pickup point and times in the booking panel, pick a vehicle and a package, add any extras, then sign in. We hold the vehicle for you while you add your documents, review the price and pay.",
  },
  {
    id: "booking-hold",
    topic: "booking",
    question: "How long is a vehicle held for me during checkout?",
    answer:
      "15 minutes from the moment checkout starts after you sign in. When you start paying, we make sure you have at least 10 minutes to finish. If the hold runs out, the vehicle is released and you can check availability again with your choices kept.",
  },
  {
    id: "booking-different-return",
    topic: "booking",
    question: "Can I return the vehicle somewhere else?",
    answer:
      "Yes. Returning to another branch in the same city has a small flat fee. Returning in another city is possible on some routes for a one-way fee. Both are shown before you pay.",
  },
  {
    id: "booking-delivery",
    topic: "booking",
    question: "Can you deliver the vehicle to my address?",
    answer:
      "In most areas, yes. Choose doorstep delivery and enter your address. The delivery fee depends on the distance from the nearest branch and is shown as its own line in your quote.",
  },
  {
    id: "booking-extend",
    topic: "booking",
    question: "Can I extend my trip?",
    answer:
      "Contact us before your return time. If the vehicle is free, we'll extend the booking and charge the extra time at your package's rates. Late returns without notice are billed as extra hours and may block the next customer's trip.",
  },
  // Documents
  {
    id: "documents-what",
    topic: "documents",
    question: "Which documents do I need?",
    answer:
      "A valid driving licence for the vehicle class (LMV for cars, a motorcycle class for bikes) and one photo ID such as a passport, voter ID, PAN card or masked Aadhaar. Learner's licences aren't accepted.",
  },
  {
    id: "documents-when",
    topic: "documents",
    question: "When do I upload my documents?",
    answer:
      "During checkout, after you sign in. If your documents are already approved and valid past your return date, we skip this step. You also need to show the original licence at pickup.",
  },
  {
    id: "documents-rejected",
    topic: "documents",
    question: "What happens if my documents are rejected?",
    answer:
      "Your booking stays confirmed and we tell you what to fix. Upload a clearer or valid document and we'll review it again. We can't hand over the vehicle until the documents are approved.",
  },
  {
    id: "documents-storage",
    topic: "documents",
    question: "How do you store my licence and ID?",
    answer:
      "In private storage that only the staff who review documents can open, with every view logged. We delete them after the retention period set out in our privacy policy.",
  },
  // Payments
  {
    id: "payments-methods",
    topic: "payments",
    question: "How can I pay?",
    answer:
      "Online at checkout by UPI, card, net banking or wallet, through our payment provider. We don't see or store your full card details.",
  },
  {
    id: "payments-failed",
    topic: "payments",
    question: "My payment failed. What now?",
    answer:
      "Your vehicle stays on hold, so you can try again while the hold timer runs. If money left your account but the booking didn't confirm, it is either confirmed automatically when the payment reaches us or refunded in full.",
  },
  {
    id: "payments-deposit",
    topic: "payments",
    question: "When do I get my security deposit back?",
    answer:
      "After you return the vehicle and we inspect it. The full deposit comes back unless there are deductions such as low fuel, unpaid tolls or damage, each itemised on your bill.",
  },
  {
    id: "payments-tax",
    topic: "payments",
    question: "Is tax included in the price?",
    answer:
      "Vehicle prices on listings are before tax. Tax is calculated on the charges after any discount and shown as a separate line before you pay.",
  },
  // Cancellation
  {
    id: "cancel-how",
    topic: "cancellation",
    question: "How do I cancel a booking?",
    answer:
      "Go to your account, open the booking and choose Cancel. You'll see the exact refund before you confirm. Once your trip has started, call us instead.",
  },
  {
    id: "cancel-refund",
    topic: "cancellation",
    question: "How much do I get back if I cancel?",
    answer:
      "48 hours or more before pickup: 100% of the charges. Between 24 and 48 hours: 50%. Less than 24 hours: no refund of the charges. Your security deposit is always refunded in full.",
  },
  {
    id: "cancel-by-us",
    topic: "cancellation",
    question: "What if you cancel my booking?",
    answer:
      "If we have to cancel, for example because the vehicle broke down, you get a full refund of everything you paid. We'll also try to offer you a similar vehicle first.",
  },
  {
    id: "cancel-no-show",
    topic: "cancellation",
    question: "What happens if I don't turn up?",
    answer:
      "If you don't collect the vehicle within two hours of the start time and haven't contacted us, the booking is marked as a no-show. The charges aren't refunded; the deposit is.",
  },
  // On the road
  {
    id: "road-breakdown",
    topic: "on-the-road",
    question: "What do I do if the vehicle breaks down?",
    answer:
      "Move somewhere safe, switch on the hazard lights and call the number on your booking. We'll arrange help or a replacement vehicle where possible.",
  },
  {
    id: "road-accident",
    topic: "on-the-road",
    question: "What if I have an accident?",
    answer:
      "Make sure everyone is safe, call emergency services if anyone is hurt, then call us straight away. Take photos and don't move the vehicle unless it's unsafe to leave it. Some incidents need a police report for insurance.",
  },
  {
    id: "road-fuel-tolls",
    topic: "on-the-road",
    question: "Who pays for fuel, tolls and fines?",
    answer:
      "You do. Return the vehicle at the fuel or charge level you collected it at. Cars have a FASTag; tolls are added to your bill at cost. Traffic fines during your trip are passed on to you.",
  },
  {
    id: "road-damage-protection",
    topic: "on-the-road",
    question: "What does damage protection cover?",
    answer:
      "It lowers the amount you pay towards accidental damage to a fixed, smaller sum. It doesn't cover damage from breaking the rental terms, such as off-road driving or driving under the influence.",
  },
  {
    id: "road-interstate",
    topic: "on-the-road",
    question: "Can I drive into another state?",
    answer:
      "Yes. Rules and taxes for self-drive vehicles crossing state borders vary, so check them before you go and keep any receipts.",
  },
  // Programmes
  {
    id: "programmes-subscription",
    topic: "programmes",
    question: "How is a subscription different from a rental?",
    answer:
      "A subscription gives you a car for months at a fixed monthly fee with a monthly km allowance, usually with maintenance included. It suits people who need a car for longer without buying one.",
  },
  {
    id: "programmes-carpool",
    topic: "programmes",
    question: "How does the weekday carpool work?",
    answer:
      "You book a seat on a fixed office route for a whole week, choosing your pickup and drop-off stops. Seats are limited on each departure.",
  },
  {
    id: "programmes-tours",
    topic: "programmes",
    question: "Do I need my own motorcycle for a tour?",
    answer:
      "No. You can rent a suitable bike from us for the tour, or bring your own if it meets the tour's requirements.",
  },
  {
    id: "programmes-loyalty",
    topic: "programmes",
    question: "How do loyalty points work?",
    answer:
      "Members earn points on completed rentals and can use them towards future bookings. Points expire after a set period; your account shows when.",
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const aboutCopy = {
  intro:
    "We rent cars, scooters and motorcycles that you drive yourself, by the hour, the day or the week. You choose the vehicle, the package and where to collect it; we make sure it's clean, checked and ready, and that the price you see is the price you pay.",
  principles: [
    {
      title: "Every charge on its own line",
      body: "Rental, delivery, add-ons, discount, tax and the refundable deposit are shown separately before you pay. If anything is deducted later, it's itemised and explained.",
    },
    {
      title: "Vehicles checked before every trip",
      body: "Tyres, brakes, lights, fluids and cleanliness are checked at each handover. If something isn't right at pickup, tell us and we'll fix it or swap the vehicle.",
    },
    {
      title: "Your documents, handled carefully",
      body: "Licence and ID uploads are kept in private storage, seen only by the staff who verify them, and deleted after a fixed retention period.",
    },
    {
      title: "Honest reviews only",
      body: "Reviews on this site can only come from customers who completed a trip with us. We don't write, buy or edit them.",
    },
  ],
  howItWorks: [
    { title: "Choose", body: "Pick a city, times and a vehicle. Compare packages side by side." },
    { title: "Verify", body: "Sign in and upload your licence and ID once. We review them before your trip." },
    { title: "Drive", body: "Collect from a branch or have it delivered. Return it and get your deposit back after inspection." },
  ],
};
