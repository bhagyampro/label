import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Crop Shipping Labels for
            <span className="text-primary-600"> Free</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-powered tool for cropping, sorting, and resizing shipping labels from Amazon, Flipkart, Meesho, and more. No signup required.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/crop/meesho" className="btn-primary">
              Start Cropping Free
            </Link>
            <Link href="#features" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <ins className="adsbygoogle" style={{ display: 'block', textAlign: 'center' }} data-ad-client="ca-pub-XXXXXXXXXX" data-ad-slot="XXXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true" />
        </div>
      </div>

      {/* Tools Grid */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">All-in-One PDF Tools</h2>
            <p className="text-gray-600">Process your shipping labels and documents in seconds</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Meesho */}
            <Link href="/crop/meesho" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Meesho Label Crop</h3>
              <p className="text-gray-600 text-sm">Auto-detect and crop Meesho shipping labels to standard thermal size</p>
            </Link>

            {/* Flipkart */}
            <Link href="/crop/flipkart" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📬</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flipkart Label Crop</h3>
              <p className="text-gray-600 text-sm">Perfect sizing for Flipkart courier labels with barcode preservation</p>
            </Link>

            {/* Amazon */}
            <Link href="/crop/amazon" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📫</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Amazon Label Crop</h3>
              <p className="text-gray-600 text-sm">Crop Amazon shipping labels to standard 4x6 inch format</p>
            </Link>

            {/* Merge PDF */}
            <Link href="/merge" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📑</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Merge PDF</h3>
              <p className="text-gray-600 text-sm">Combine multiple PDFs into one document instantly</p>
            </Link>

            {/* Image to PDF */}
            <Link href="/jpg-to-pdf" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🖼️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Image to PDF</h3>
              <p className="text-gray-600 text-sm">Convert JPG, PNG images to PDF format quickly</p>
            </Link>

            {/* Compress PDF */}
            <Link href="/compress" className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📉</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Compress PDF</h3>
              <p className="text-gray-600 text-sm">Reduce PDF file size without losing quality</p>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600">Crop your shipping labels in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Your Label</h3>
              <p className="text-gray-600 text-sm">Drag and drop your PDF label file or click to browse</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Auto-Process</h3>
              <p className="text-gray-600 text-sm">Our AI automatically detects and crops to perfect dimensions</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Download Ready</h3>
              <p className="text-gray-600 text-sm">Get your perfectly sized label ready for printing</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is LabelCrop completely free to use?</h3>
              <p className="text-gray-600 text-sm">Yes, our shipping label cropping and formatting tools are completely free to use without any hidden charges or subscriptions.</p>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I crop Meesho or Flipkart shipping labels?</h3>
              <p className="text-gray-600 text-sm">Simply select your e-commerce platform (Meesho, Flipkart, or Amazon), upload your generated PDF label, and our AI will automatically resize, align, and crop the label to the perfect dimensions for printing.</p>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Does LabelCrop save or store my shipping data?</h3>
              <p className="text-gray-600 text-sm">No. Your privacy and data security are our top priority. All cropping and processing happens instantly, and your files are never stored on our servers.</p>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Why should I use an automated label cropper instead of manual printing?</h3>
              <p className="text-gray-600 text-sm">Our automated label cropper saves significant time, ensures perfect sizing that complies with strict courier standards, and prevents RTO (Return to Origin) caused by non-scannable or misplaced barcodes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help?</h2>
          <p className="text-primary-100 mb-6">Have questions or need support? We&apos;re here to help.</p>
          <a href="mailto:support@labelcrop.com" className="inline-block bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-primary-50 transition-colors">
            Contact Us
          </a>
        </div>
      </section>

      {/* Schema.org Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "LabelCrop",
            "url": "https://labelcrop.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://labelcrop.com"
            }
          })
        }}
      />
    </>
  );
}