'use client';

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import FileUpload from '@/components/FileUpload';
import { cropPdf, downloadFile } from '@/lib/api';

const platformInfo = {
  meesho: {
    name: 'Meesho',
    description: 'Crop your Meesho shipping labels to standard thermal size for easy printing',
    icon: '📦',
  },
  flipkart: {
    name: 'Flipkart',
    description: 'Perfect sizing for Flipkart courier labels with barcode preservation',
    icon: '📬',
  },
  amazon: {
    name: 'Amazon',
    description: 'Crop Amazon shipping labels to standard 4x6 inch format',
    icon: '📫',
  },
};

export default function CropPage() {
  const params = useParams();
  const platform = params.platform?.toLowerCase() || 'meesho';
  const info = platformInfo[platform] || platformInfo.meesho;

  const [processing, setProcessing] = useState(false);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileSelect = useCallback((selectedFile) => {
    setFile(selectedFile);
    setResult(null);
  }, []);

  const handleCrop = async () => {
    if (!file) return;

    setProcessing(true);
    try {
      const buffer = await cropPdf(file, platform);
      setResult(buffer);
    } catch (error) {
      alert('Failed to process PDF. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadFile(result, `cropped-${platform}-label.pdf`);
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">{info.icon}</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{info.name} Label Crop</h1>
          <p className="text-gray-600">{info.description}</p>
        </div>

        {/* Ad Banner */}
        <div className="bg-gray-100 rounded-lg py-4 mb-8 text-center">
          <ins className="adsbygoogle" style={{ display: 'block', textAlign: 'center' }} data-ad-client="ca-pub-XXXXXXXXXX" data-ad-slot="XXXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true" />
        </div>

        {/* Upload Card */}
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 1: Upload Your Label</h2>
          <FileUpload onFilesSelected={handleFileSelect} accept=".pdf" multiple={false} />

          {file && (
            <div className="mt-4 flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg">
              <div className="flex items-center">
                <span className="text-2xl mr-3">📄</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-gray-400 hover:text-red-500"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Process Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleCrop}
            disabled={!file || processing}
            className={`btn-primary ${(!file || processing) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {processing ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : (
              'Crop Label'
            )}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="card text-center">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Label Cropped Successfully!</h2>
            <p className="text-gray-600 text-sm mb-6">Your label has been cropped to standard thermal size</p>
            <button onClick={handleDownload} className="btn-primary">
              Download Cropped Label
            </button>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-primary-50 rounded-xl p-6">
          <h3 className="font-semibold text-primary-900 mb-2">Why use LabelCrop?</h3>
          <ul className="text-sm text-primary-800 space-y-2">
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              Saves time - No more manual resizing in editing software
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              Perfect sizing - Complies with courier standards every time
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              Barcode preserved - No more RTO due to unreadable barcodes
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              100% Private - Files are processed instantly and never stored
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}