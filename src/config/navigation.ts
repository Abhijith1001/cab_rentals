export interface NavLink {
  href: string;
  label: string;
  description?: string;
}

export const primaryNav: NavLink[] = [
  { href: "/cars", label: "Cars" },
  { href: "/bikes", label: "Bikes" },
  { href: "/fleet", label: "Fleet" },
  { href: "/deals", label: "Deals" },
];

export const moreNav: NavLink[] = [
  { href: "/spot", label: "Spot booking", description: "Ready to drive within the hour" },
  { href: "/subscription", label: "Subscription", description: "A car for months, one monthly fee" },
  { href: "/carpool", label: "Weekday carpool", description: "Weekly seats on office routes" },
  { href: "/leasing", label: "Leasing", description: "Longer terms for people and teams" },
  { href: "/luxury", label: "Luxury", description: "Premium cars and big bikes" },
  { href: "/tours", label: "Motorcycle tours", description: "Guided multi-day rides" },
  { href: "/riders-club", label: "Riders' club", description: "Rides, perks and community" },
  { href: "/loyalty", label: "Loyalty", description: "Earn points on every trip" },
  { href: "/affiliate", label: "Affiliates", description: "Refer customers, earn commission" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Rent",
    links: [
      { href: "/cars", label: "Cars" },
      { href: "/bikes", label: "Bikes" },
      { href: "/fleet", label: "Fleet" },
      { href: "/spot", label: "Spot booking" },
      { href: "/deals", label: "Deals" },
      { href: "/luxury", label: "Luxury" },
    ],
  },
  {
    title: "Programmes",
    links: [
      { href: "/subscription", label: "Subscription" },
      { href: "/carpool", label: "Weekday carpool" },
      { href: "/leasing", label: "Leasing" },
      { href: "/tours", label: "Motorcycle tours" },
      { href: "/riders-club", label: "Riders' club" },
      { href: "/loyalty", label: "Loyalty" },
      { href: "/affiliate", label: "Affiliates" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/terms", label: "Terms" },
      { href: "/legal/cancellation-and-refunds", label: "Cancellation and refunds" },
      { href: "/contact#grievance", label: "Grievance officer" },
      { href: "/image-credits", label: "Image credits" },
    ],
  },
];
