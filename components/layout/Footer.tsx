import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-200 text-green-900 pt-14 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/fbalogo.png"
                alt="Fantasy Bank Logo"
                width={100}
                height={100}
                className="rounded"
              />
            </div>

            <p className="text-sm text-green-900 leading-relaxed">
              Banking across Africa made simple. Send, receive, and withdraw
              money seamlessly across countries through one unified network.
            </p>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-green-900">
              <li>
                <Link href="/how-it-works">How it works</Link>
              </li>
              <li>
                <Link href="/transfer">Send Money</Link>
              </li>
              <li>
                <Link href="/branches">Branches</Link>
              </li>
              <li>
                <Link href="/ddashboard">Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-green-900">
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/support">Support</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-green-900">
              <li>Email: support@fantasybank.africa</li>
              <li>Phone: +234 XXX XXX XXXX</li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-green-800 my-8"></div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-green-900 gap-4">
          <p>
            © {new Date().getFullYear()} Fantasy Bank of Africa. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="text-green-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-green-900">
              Terms of Service
            </Link>
            <Link href="/security" className="text-green-900">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
