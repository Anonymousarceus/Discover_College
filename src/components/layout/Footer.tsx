"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: "Explore", href: "/discover" },
      { label: "Rankings", href: "/" },
      { label: "Compare", href: "/compare" },
      { label: "Placements", href: "/" },
    ],
    Company: [
      { label: "About", href: "/" },
      { label: "Blog", href: "/" },
      { label: "Contact", href: "/" },
      { label: "Careers", href: "/" },
    ],
    Legal: [
      { label: "Privacy", href: "/" },
      { label: "Terms", href: "/" },
      { label: "Cookies", href: "/" },
    ],
  };

  return (
    <footer className="bg-black text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-3">Bloom AI</h3>
            <p className="text-sm text-slate-400">
              Premium college discovery and comparison platform.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-sm mb-4 text-white">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <p className="text-sm text-slate-400 mb-4 md:mb-0">
            © {currentYear} Bloom AI. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            {[
              { name: "Twitter", icon: "𝕏", href: "#" },
              { name: "LinkedIn", icon: "in", href: "#" },
              { name: "Instagram", icon: "📷", href: "#" },
            ].map((social) => (
              <Link
                key={social.name}
                href={social.href}
                className="text-slate-400 hover:text-white transition-colors duration-200"
                title={social.name}
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
