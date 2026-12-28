import Link from "next/link";
import { Layers } from "lucide-react";

export const metadata = { title: "Page not found | Antony Cyriac Thekkedath" };
export default function Missing() {
  return (
    <section className="wrap error-page">
      <div className="kicker">404 / Page not found</div>
      <h1>
        This page is missing<span>.</span>
      </h1>
      <p>The link may be out of date. You can still browse all my case studies.</p>
      <Link href="/#projects" className="button primary">
        <Layers />
        View My Work
      </Link>
      <Link href="/" className="text-link">
        Return home
      </Link>
    </section>
  );
}
