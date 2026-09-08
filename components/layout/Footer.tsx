import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="overflow-hidden"
      style={{ background: "#0C3D5C", color: "rgba(250,250,247,0.70)" }}
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.webp"
                alt="Gumukhola Bhayakure Hydropower Limited logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-contain p-1"
                style={{ background: "rgba(255,255,255,0.08)" }}
              />
              <span
                className="font-display font-bold text-lg sm:text-xl tracking-tight leading-snug"
                style={{ color: "#FAFAF7" }}
              >
                Gumukhola Bhayakure Hydropower Limited
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed">
              Powering our communities with clean, reliable, and sustainable
              hydropower. Committed to environmental stewardship and engineering
              excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="mb-5 font-display font-semibold text-sm uppercase tracking-widest"
              style={{ color: "#FAFAF7" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "About Us",      href: "/about" },
                { label: "Our Projects",  href: "/projects" },
                { label: "How It Works",  href: "/how-it-works" },
                { label: "Downloads",     href: "/downloads" },
                { label: "Careers",       href: "/careers" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="transition-colors hover:text-[#7FA88A]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="mb-5 font-display font-semibold text-sm uppercase tracking-widest"
              style={{ color: "#FAFAF7" }}
            >
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "#7FA88A" }} />
                <span>
                  Lamidanda 05,<br />
                  Kalinchowk Rural Municipality,<br />
                  Dolakha, Nepal
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" style={{ color: "#7FA88A" }} />
                <span>+977-9812345678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" style={{ color: "#7FA88A" }} />
                <span className="min-w-0 break-words">info@gumukholahydro.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3
              className="mb-5 font-display font-semibold text-sm uppercase tracking-widest"
              style={{ color: "#FAFAF7" }}
            >
              Newsletter
            </h3>
            <p className="mb-4 text-sm">
              Stay updated with our latest projects and sustainability
              initiatives.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 text-sm rounded-lg outline-none transition-all focus:ring-2 focus:ring-[#4CAF50]/40"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#FAFAF7",
                }}
                required
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "#4CAF50",
                  color: "#fff",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 flex flex-col items-center gap-4 border-t pt-8 text-center text-sm md:flex-row md:justify-between md:text-left"
          style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(250,250,247,0.40)" }}
        >
          <p>&copy; {new Date().getFullYear()} Gumukhola Bhayakure Hydropower Limited. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-end">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Staff Login", href: "/admin/login", dim: true },
            ].map(({ label, href, dim }) => (
              <Link
                key={href}
                href={href}
                className={`transition-colors hover:text-[#7FA88A] ${dim ? "opacity-40 hover:opacity-100" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
