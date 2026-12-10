import Link from "next/link";

const brandSocialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/shirtsmeer/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=1401878839686540" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCY8q2hJRgH1TwGvf5dLxF1A" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-900 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-5">
        {/* Brand Overview */}
        <div className="md:col-span-1">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">
            Shirts<span className="text-blue-400">Meer</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Precision color matching matrices, shirt brand reviews, and sartorial guides for men.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Explore</h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">All Style Guides</Link></li>
            <li><Link href="/color-matcher" className="hover:text-white transition-colors">Color Matcher</Link></li>
          </ul>
        </div>

        {/* Tools & Guides */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Tools &amp; Guides</h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/shirt-size-calculator" className="hover:text-white transition-colors">Shirt Size Calculator</Link></li>
            <li><Link href="/shirt-care" className="hover:text-white transition-colors">Shirt Care</Link></li>
            <li><Link href="/guides/shirt-fit-and-sizing" className="hover:text-white transition-colors">Shirt Fit and Sizing</Link></li>
            <li><Link href="/guides/shirt-fabric-and-care" className="hover:text-white transition-colors">Shirt Fabric and Care</Link></li>
          </ul>
        </div>

        {/* Brand Social Profiles */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Follow ShirtsMeer</h3>
          <ul className="space-y-2 text-xs">
            {brandSocialLinks.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Compliance */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Legal & Info</h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/author/aneel-haider" className="hover:text-white transition-colors">Founder &amp; Editor</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white transition-colors">Affiliate Disclaimer</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
            <li><Link href="/dmca" className="hover:text-white transition-colors">DMCA Notice</Link></li>
            <li><Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} ShirtsMeer.com. All rights reserved.
      </div>
    </footer>
  );
}
