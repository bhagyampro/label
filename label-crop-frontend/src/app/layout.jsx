import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'LabelCrop - Free Shipping Label Cropper & PDF Tools',
  description: 'AI-powered tool for cropping, sorting, and resizing shipping labels from Amazon, Flipkart, Meesho, and more. Streamline your eCommerce logistics with precision and efficiency.',
  keywords: 'shipping label cropper, Meesho label, Flipkart label, Amazon label, PDF merge, image to PDF, free tool',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />

        {/* AdSense */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (adsbygoogle = window.adsbygoogle || []).push({
                google_ad_client: 'ca-pub-XXXXXXXXXX',
                enable_page_level_ads: true
              });
            `
          }}
        />
      </body>
    </html>
  );
}