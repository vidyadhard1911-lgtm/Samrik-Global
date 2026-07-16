import { Link } from "@tanstack/react-router";
import { FaLinkedinIn, FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin, HiOutlineClock } from "react-icons/hi2";
import { COMPANY } from "@/constants/company";
import { NAV, SERVICES, INDUSTRIES } from "@/constants/site";
import logoHorizontalSrc from "@/assets/LogoWithTitle.svg";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1D2226] text-white/80 mt-24">
      <div className="container-page py-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <Link to="/" aria-label="Samrik Solutions — go to homepage" className="inline-flex items-center">
            <img
              src={logoHorizontalSrc}
              alt="Samrik Solutions Logo"
              width={520}
              height={130}
              className="h-28 w-auto max-w-[400px] object-contain brightness-0 invert"
            />
          </Link>
          <p className="text-sm leading-relaxed max-w-sm">
            An international BPO partner delivering customer experience, healthcare,
            finance and back-office services for ambitious enterprises.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {[
              { href: COMPANY.social.linkedin, icon: FaLinkedinIn, label: "Samrik Solutions on LinkedIn" },
              { href: COMPANY.social.facebook, icon: FaFacebookF, label: "Samrik Solutions on Facebook" },
              { href: COMPANY.social.x, icon: FaXTwitter, label: "Samrik Solutions on X (Twitter)" },
              { href: COMPANY.social.instagram, icon: FaInstagram, label: "Samrik Solutions on Instagram" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-white/80 hover:bg-primary hover:text-white transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Company</h3>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white transition-colors">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Services</h3>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link to="/services" className="hover:text-white transition-colors">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <HiOutlineMapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
              <span>{COMPANY.address.line1}, {COMPANY.address.line2}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <HiOutlinePhone className="h-4 w-4 text-primary flex-shrink-0" />
              <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <HiOutlineEnvelope className="h-4 w-4 text-primary flex-shrink-0" />
              <a href={COMPANY.emailHref} className="hover:text-white">{COMPANY.email}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <HiOutlineClock className="h-4 w-4 text-primary flex-shrink-0" />
              <span>{COMPANY.hours}</span>
            </li>
          </ul>
          <p className="text-xs text-white/50 pt-2">
            Industries: {INDUSTRIES.slice(0, 5).map((i) => i.name).join(" · ")}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
