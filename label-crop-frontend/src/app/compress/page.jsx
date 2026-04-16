'use client';

import { useState, useCallback } from 'react';
import FileUpload from '@/components/FileUpload';
import { compressPdf, downloadFile } from '@/lib/api';

export default function CompressPage() {
  const [processing, setProcessing] = useState(false);
  const [file, setFile] = useState(null);
  const [originalSize, setOriginalSize] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileSelect = useCallback((selectedFile) => {
    setFile(selectedFile);
    setOriginalSize(selectedFile.size);
    setResult(null);
  }, []);

  const handleCompress = async () => {
    if (!file) return;

    setProcessing(true);
    try {
      const buffer = await compressPdf(file);
      setResult(buffer);
    } catch (error) {
      alert('Failed to compress PDF. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadFile(result, `compressed-${file.name}`);
    }
  };

  const savedBytes = originalSize && result ? originalSize - result.byteLength : 0;
  const savedPercent = originalSize && result ? Math.round((savedBytes / originalSize) * 100) : 0;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📉</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Compress PDF</h1>
          <p className="text-gray-600">Reduce PDF file size without losing quality</p>
        </div>

        {/* Upload Card */}
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 1: Upload Your PDF</h2>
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

        {/* Compress Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleCompress}
            disabled={!file || processing}
            className={`btn-primary ${(!file || processing) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {processing ? 'Compressing...' : 'Compress PDF'}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="card text-center">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">PDF Compressed Successfully!</h2>
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800">
                Saved <strong>{(savedBytes / 1024).toFixed(1)} KB</strong> ({savedPercent}% reduction)
              </p>
            </div>
            <button onClick={handleDownload} className="btn-primary mt-4">
              Download Compressed PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}