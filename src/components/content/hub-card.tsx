import { Clock, ExternalLink, MapPin, Phone, Truck } from "lucide-react";
import { Badge, Card } from "@/components/ui/layout";
import { business } from "@/config/business";
import type { Hub, OpeningHours, Weekday } from "@/types";

const order: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const short: Record<Weekday, string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

function formatClock(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "Every day", "Mon–Fri", or a list such as "Mon, Wed". */
function formatDays(days: Weekday[]) {
  const sorted = order.filter((d) => days.includes(d));
  if (sorted.length === 7) return "Every day";
  const first = order.indexOf(sorted[0]);
  const contiguous = sorted.every((d, i) => order.indexOf(d) === first + i);
  if (contiguous && sorted.length > 2) return `${short[sorted[0]]}–${short[sorted.at(-1)!]}`;
  return sorted.map((d) => short[d]).join(", ");
}

export function formatHours(hours: OpeningHours[]) {
  return hours.map((h) => ({ days: formatDays(h.days), time: `${formatClock(h.opens)} – ${formatClock(h.closes)}` }));
}

export const mapsUrl = (hub: Hub) =>
  `https://www.google.com/maps/search/?api=1&query=${hub.location.lat},${hub.location.lng}`;

export function HubCard({ hub, headingLevel: Heading = "h3" }: { hub: Hub; headingLevel?: "h3" | "h4" }) {
  const phone = hub.phone ?? business.phone;
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Heading className="text-lg font-semibold">{hub.name}</Heading>
        <Badge tone={hub.kind === "branch" ? "primary" : "neutral"}>
          {hub.kind === "branch" ? "Branch" : "Pickup point"}
        </Badge>
      </div>
      <ul className="mt-4 grid gap-3 text-ink-muted">
        <li className="flex gap-2">
          <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent-strong" />
          <span>
            <span className="sr-only">Address: </span>
            {hub.address.line1}, {hub.address.area}, {hub.address.city} {hub.address.pincode}
          </span>
        </li>
        <li className="flex gap-2">
          <Clock aria-hidden className="mt-1 size-4 shrink-0 text-accent-strong" />
          <span>
            <span className="sr-only">Opening hours: </span>
            {formatHours(hub.hours).map((h) => (
              <span key={h.days} className="block">
                <span className="font-semibold text-ink">{h.days}</span> {h.time}
              </span>
            ))}
          </span>
        </li>
        <li className="flex gap-2">
          <Phone aria-hidden className="mt-1 size-4 shrink-0 text-accent-strong" />
          <a href={`tel:${phone}`} className="underline-offset-4 hover:text-primary hover:underline">
            <span className="sr-only">Phone: </span>
            {phone}
          </a>
        </li>
        {hub.dispatchesDelivery && (
          <li className="flex gap-2">
            <Truck aria-hidden className="mt-1 size-4 shrink-0 text-accent-strong" />
            <span>Doorstep delivery dispatched from here</span>
          </li>
        )}
      </ul>
      <a
        href={mapsUrl(hub)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-12 items-center gap-1.5 pt-4 font-semibold text-primary underline-offset-4 hover:underline"
      >
        Open in Google Maps
        <ExternalLink aria-hidden className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Card>
  );
}
