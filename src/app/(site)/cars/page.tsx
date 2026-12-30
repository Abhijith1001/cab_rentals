import { TypeLanding } from "@/components/vehicles/type-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Self-drive car rental",
  description:
    "Rent a self-drive hatchback, sedan, SUV or seven-seater by the hour, day or week. Branch pickup or doorstep delivery.",
  path: "/cars",
});

export default function CarsPage() {
  return (
    <TypeLanding
      type="car"
      title="Self-drive cars"
      intro="From small hatchbacks for the city to seven-seaters for the family trip. Choose your dates to see what's free and the full price."
    />
  );
}
