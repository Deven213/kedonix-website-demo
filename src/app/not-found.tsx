import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section wrap grid min-h-[60vh] place-items-center text-center">
      <div>
        <p aria-hidden className="font-serif text-[clamp(5rem,14vw,9rem)] leading-none font-medium text-line-strong">404</p>
        <h1 className="h2 mx-auto mt-4">This page could not be found</h1>
        <p className="lead mx-auto">The page may have moved. Browse our collections or send us an enquiry.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn">View Products <ArrowRight /></Link>
          <Link href="/#enquiry" className="btn btn-outline">Get a Quote</Link>
        </div>
      </div>
    </section>
  );
}
