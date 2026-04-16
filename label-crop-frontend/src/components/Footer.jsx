import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-white">LabelCrop</span>
            <p className="mt-4 text-gray-400 text-sm">
              AI-powered tool for cropping, sorting, and resizing shipping labels. Streamline your eCommerce logistics with precision and efficiency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/#features" className="hover:text-white">Features</Link></li>
              <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-white font-semibold mb-4">Tools</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/crop/meesho" className="hover:text-white">Meesho Label Crop</Link></li>
              <li><Link href="/crop/flipkart" className="hover:text-white">Flipkart Label Crop</Link></li>
              <li><Link href="/crop/amazon" className="hover:text-white">Amazon Label Crop</Link></li>
              <li><Link href="/merge" className="hover:text-white">Merge PDF</Link></li>
              <li><Link href="/compress" className="hover:text-white">Compress PDF</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {currentYear} LabelCrop. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Free forever. No data stored.</p>
        </div>
      </div>
    </footer>
  );
}