import Link from "next/link";
import { accountLinks, quickLinks } from "@/lib/data";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedInIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Subscribe */}
          <div>
            <h2 className="text-xl font-bold mb-5">Exclusive</h2>
            <h3 className="font-semibold mb-2">Subscribe</h3>
            <p className="text-sm text-gray-400 mb-4">Get 10% off your first order</p>
            <div className="flex items-center border border-white/40 rounded px-3 py-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent text-sm outline-none flex-1 placeholder:text-gray-500 text-white min-w-0"
              />
              <button className="text-white ml-2 hover:text-gray-300 transition-colors shrink-0" aria-label="Subscribe">
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-5">Support</h3>
            <address className="not-italic space-y-3 text-sm text-gray-400">
              <p>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
              <p>exclusive@gmail.com</p>
              <p>+88015-88888-9999</p>
            </address>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold mb-5">Account</h3>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className="font-semibold mb-5">Quick Link</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="font-semibold mb-5">Download App</h3>
            <p className="text-xs text-gray-400 mb-3">Save $3 with App New User Only</p>
            <div className="flex gap-3 mb-5">
              {/* QR placeholder */}
              <div className="w-20 h-20 bg-white rounded flex items-center justify-center shrink-0">
                <span className="text-black text-[9px] text-center leading-tight px-1">
                  QR<br />Code
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="border border-white/20 rounded px-3 py-1.5 text-center cursor-pointer hover:border-white/40 transition-colors">
                  <p className="text-gray-400 text-[9px]">GET IT ON</p>
                  <p className="text-xs font-semibold">Google Play</p>
                </div>
                <div className="border border-white/20 rounded px-3 py-1.5 text-center cursor-pointer hover:border-white/40 transition-colors">
                  <p className="text-gray-400 text-[9px]">Download on the</p>
                  <p className="text-xs font-semibold">App Store</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {[
                { icon: <FacebookIcon className="w-5 h-5" />, label: "Facebook" },
                { icon: <TwitterIcon className="w-5 h-5" />, label: "Twitter" },
                { icon: <InstagramIcon className="w-5 h-5" />, label: "Instagram" },
                { icon: <LinkedInIcon className="w-5 h-5" />, label: "LinkedIn" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-white hover:text-gray-400 transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-gray-500">
          © Copyright Rimel 2022. All right reserved
        </div>
      </div>
    </footer>
  );
}
