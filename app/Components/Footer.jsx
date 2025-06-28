import Link from "next/link"
import { Facebook, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto w-11/12 py-12 pt-20">
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Gadget & Cheap-Top-notch China Wholesale Marketplace</h2>
          <p className="text-gray-300 text-sm leading-relaxed max-w-none">
            Gadget & Cheap, established in 2015, is the premier B2B cross-border e-commerce wholesale marketplace in China,
            connecting more than 1 million registered buyers from over 20 countries and regions worldwide. Our
            comprehensive platform offers over 30 million products across 26 categories, including electronics, home and
            gadgets, toys, outdoors, renewable energy items, and custom products, to name a few. We prioritize reliability,
            convenience, and efficiency, enabling our esteemed global buyers and sellers to connect and trade
            seamlessly. Our partnership with trusted international shipping couriers, such as DHL, UPS, FedEx, and more,
            guarantees prompt and cost-effective delivery services. Our popular business model is ideal for drop shippers
            looking for trouble-free sourcing options from reliable suppliers, with the items shipped directly to their
            customers, reducing inventory management efforts and shipping expenses. Join us today and experience the
            power of Gadget & Cheap!
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Dispatch & Delivery */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Dispatch & Delivery</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Delivery Options
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Customs & Import Tax
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Tracking Your Items
                </Link>
              </li>
            </ul>
          </div>

          {/* Refund & Return */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Refund & Return</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Gadget & Cheap Service Pledge
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Refund & Return Process
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Gadget & Cheap Resolution Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Customer Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  US Local Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Policy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Management & Compliance
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Security & Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  About Cookies
                </Link>
              </li>
            </ul>
          </div>

          {/* Partnership & Payment */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Partnership</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Affiliate Program
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold text-lg mb-4">Payment</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Coupon
                </Link>
              </li>
            </ul>
          </div>

          {/* Blog & IP Protection */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Blog</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                  Shopping Guides & Insights
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold text-lg mb-4">IP Protection Portal</h3>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          {/* Community */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Community</h3>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Mobile App Section */}
          <div className="flex items-center gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Get Gadget & Cheap on your Mobile</h3>
            </div>

            {/* QR Code */}
            <div className="w-20 h-20 bg-white p-2 rounded">
              <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2v-2zM15 15h2v2h-2v-2zM13 17h2v2h-2v-2zM15 19h2v2h-2v-2zM17 13h2v2h-2v-2zM19 15h2v2h-2v-2zM17 17h2v2h-2v-2zM19 19h2v2h-2v-2z" />
                </svg>
              </div>
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-col gap-2">
              <Link
                href="#"
                className="flex items-center gap-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-gray-300">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Link>

              <Link
                href="#"
                className="flex items-center gap-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-gray-300">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
