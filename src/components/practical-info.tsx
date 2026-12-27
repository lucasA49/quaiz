import { Text } from "@/components/text";
import { site } from "@/config/site";
import { formatPhone, formatTime } from "@/lib/format";

const { name, address, access, phone, openingHours, services } = site;

const directions =
  address &&
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${address.street}, ${address.postalCode} ${address.city}`,
  )}`;

/** Adresse, accès et horaires. Ce qui manque dans src/config/site.ts n'est pas affiché. */
export function PracticalInfo() {
  if (!address && !phone && openingHours.length === 0) return null;

  return (
    <section id="infos" className="bg-charbon">
      <div className="page grid gap-x-20 gap-y-10 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
        <div>
          <h2 className="titre max-w-[10ch] text-[min(13.5vw,3.75rem)] sm:text-6xl lg:text-7xl xl:text-8xl">
            {access?.title ?? "Nous trouver"}
          </h2>
          {access && (
            <p className="mt-6 max-w-lg text-lg text-balance text-cendre lg:mt-8 lg:text-xl">
              <Text>{access.text}</Text>
            </p>
          )}
        </div>
        <div className="space-y-7 text-xl lg:self-end lg:text-2xl">
          {address && (
            <address className="leading-relaxed not-italic">
              <strong className="text-or">{name}</strong>
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
            </address>
          )}
          {phone && (
            <p>
              <a
                href={`tel:${phone}`}
                className="titre inline-block py-1.5 text-4xl text-or transition-colors hover:text-lin"
              >
                {formatPhone(phone)}
              </a>
            </p>
          )}
          {openingHours.length > 0 && (
            <dl className="text-xl">
              {openingHours.map((h) => (
                <div
                  key={h.label}
                  className="flex justify-between gap-6 border-b border-lin/15 py-4"
                >
                  <dt>{h.label}</dt>
                  <dd className="text-right font-bold whitespace-nowrap">
                    {formatTime(h.opens)} à {formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {services.length > 0 && (
            <p className="text-lg text-cendre first-letter:uppercase">{services.join(", ")}</p>
          )}
          {directions && (
            <a
              href={directions}
              target="_blank"
              rel="noopener"
              className="inline-block rounded-md border-2 border-lin/50 px-7 py-3 text-lg font-bold transition-colors hover:border-or hover:text-or"
            >
              Itinéraire<span className="sr-only"> (nouvel onglet)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
