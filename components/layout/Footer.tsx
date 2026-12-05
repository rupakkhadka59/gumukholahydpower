import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const CONTACT = {
  email: "ghumukholahydro@gmail.com",
  phone: "", // add the real number here, e.g. "+977-1-XXXXXXX" (hidden while empty)
  headOffice: ["Kathmandu Metropolitan City", "Ward No. 15, Kathmandu, Nepal"],
  projectSite: "Kalinchowk Rural Municipality, Dolakha",
};

const QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Project", href: "/projects" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Reports", href: "/reports" },
  { label: "Notice & News", href: "/news" },
  { label: "Downloads", href: "/downloads" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const headingClass =
  "mb-5 font-display text-sm font-semibold uppercase tracking-widest text-[#FAFAF7]";
const linkClass = "transition-colors hover:text-[#7FA88A]";

export default function Footer() {
  return (
    <footer className="bg-[#0C3D5C] text-[rgba(250,250,247,0.70)]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:gap-12">
          {/* Brand */}
          <div className="space-y-5 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt="Gumukhola Bhayakure Hydropower Limited logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full bg-white/10 object-contain p-1"
              />
              <span className="font-display text-lg font-bold leading-snug tracking-tight text-[#FAFAF7]">
                Gumukhola Bhayakure Hydropower Limited
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              Developing the 950 kW Gumu Khola run-of-river hydropower project in
              Dolakha, generating clean energy for Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#7FA88A]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FAFAF7]">Head Office</p>
                  <p>{CONTACT.headOffice[0]}</p>
                  <p>{CONTACT.headOffice[1]}</p>
                  <p className="mt-2 text-xs text-[rgba(250,250,247,0.50)]">
                    Project site: {CONTACT.projectSite}
                  </p>
                </div>
              </li>

              {CONTACT.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0 text-[#7FA88A]" aria-hidden="true" />
                  <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className={linkClass}>
                    {CONTACT.phone}
                  </a>
                </li>
              )}

              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-[#7FA88A]" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className={`min-w-0 break-all ${linkClass}`}>
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center text-sm text-[rgba(250,250,247,0.45)] md:flex-row md:justify-between md:text-left">
          <p>
            &copy; {new Date().getFullYear()} Gumukhola Bhayakure Hydropower Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map(({ label, href }) => (
              <Link key={href} href={href} className={linkClass}>
                {label}
              </Link>
            ))}
            <Link href="/admin/login" className={`${linkClass} opacity-50 hover:opacity-100`}>
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}