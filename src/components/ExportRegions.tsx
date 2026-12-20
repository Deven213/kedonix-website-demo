import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { REGIONS } from "@/data/site";

// Country names exactly as the site lists them → ISO 3166-1 codes for the flag files in /public/flags
// (SVGs from the MIT-licensed country-flag-icons set).
const ISO: Record<string, string> = {
  UAE: "AE",
  "Saudi Arabia": "SA",
  Oman: "OM",
  Qatar: "QA",
  Kuwait: "KW",
  Greece: "GR",
  Italy: "IT",
  Poland: "PL",
  UK: "GB",
  Spain: "ES",
  USA: "US",
  Mexico: "MX",
  Brazil: "BR",
  Chile: "CL",
  Malaysia: "MY",
  Vietnam: "VN",
  Australia: "AU",
  Philippines: "PH",
  Kenya: "KE",
  Nigeria: "NG",
  "South Africa": "ZA",
  Egypt: "EG",
  Russia: "RU",
  Kazakhstan: "KZ",
  Uzbekistan: "UZ",
};

/** Export network: the introduction on the left; the six regions, each with its countries and flags, on the right */
export default function ExportRegions() {
  return (
    <section id="export" aria-labelledby="export-title" className="section wrap">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="reveal lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:col-span-4 lg:self-start">
          <p className="eyebrow">Export network</p>
          <h2 id="export-title" className="h2 text-ink">
            Where we ship
          </h2>
          <p className="lead">
            Containers leave from India&apos;s west-coast ports for importers, distributors and project buyers in six regions.
          </p>
          <Link href="/#enquiry" className="btn mt-8">
            Ask about your port <ArrowRight />
          </Link>
        </div>

        {/* hairline grid: the 1px gaps show the line colour behind the regions */}
        <ol className="reveal grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {REGIONS.map((r, i) => {
            const countries = r.countries.split(",").map(c => c.trim());
            return (
              <li key={r.name} className="group relative bg-bg p-6 transition-colors duration-500 hover:bg-surface sm:p-7">
                {/* gold rule that draws across the top on hover */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-x-100" />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-h3 text-ink">{r.name}</h3>
                  <span className="t-meta text-muted tabular-nums transition-colors duration-500 group-hover:text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3" aria-label={`Countries in ${r.name}`}>
                  {countries.map(c => (
                    <li key={c} className="flex items-center gap-2 text-[0.9375rem] text-body">
                      {ISO[c] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`/flags/${ISO[c]}.svg`}
                          alt=""
                          width={21}
                          height={14}
                          loading="lazy"
                          className="h-3.5 w-[21px] shrink-0 rounded-[1px] object-cover shadow-[0_0_0_1px_rgb(29_48_41/0.12)]"
                        />
                      )}
                      {c}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
