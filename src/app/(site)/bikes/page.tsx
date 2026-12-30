import { TypeLanding } from "@/components/vehicles/type-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bike and scooter rental",
  description:
    "Rent a scooter, commuter, cruiser or adventure motorcycle by the hour, day or week. Helmet included with every bike.",
  path: "/bikes",
});

export default function BikesPage() {
  return (
    <TypeLanding
      type="bike"
      title="Bikes and scooters"
      intro="Scooters for town, cruisers for the highway and adventure bikes for the hills. Every booking includes a rider helmet."
    />
  );
}
