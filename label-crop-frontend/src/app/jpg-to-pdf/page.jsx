'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { compressPdf, downloadFile } from '@/lib/api';

export default function JpgToPdfPage() {
  const [processing, setProcessing] = useState(false);
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(acceptedFiles);
    setResult(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    multiple: true,
  });

  const handleConvert = async () => {
    if (files.length === 0) return;

    setProcessing(true);
    try {
      // For now, we'll use the compress endpoint as a placeholder
      // In production, you'd use a PDF library like jsPDF
      alert('Image to PDF conversion coming soon!');
    } catch (error) {
      alert('Failed to convert. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🖼️</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Image to PDF</h1>
          <p className="text-gray-600">Convert JPG, PNG images to PDF format</p>
        </div>

        {/* Upload Card */}
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 1: Upload Your Images</h2>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <div className="text-4xl mb-4">📷</div>
            {isDragActive ? (
              <p className="text-primary-600 font-medium">Drop images here...</p>
            ) : (
              <>
                <p className="text-gray-700 font-medium mb-2">Drag & drop images here, or click to browse</p>
                <p className="text-gray-500 text-sm">Supports JPG, PNG, WebP</p>
              </>
            )}
          </div>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🖼️</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{file.name}</p>
                      <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setFiles(files.filter((_, j) => j !== i))}
                    className="text-gray-400 hover:text-red-500"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Convert Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleConvert}
            disabled={files.length === 0 || processing}
            className={`btn-primary ${(files.length === 0 || processing) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {processing ? 'Converting...' : 'Convert to PDF'}
          </button>
          <p className="text-sm text-gray-500 mt-2">Coming soon - use Merge PDF for now</p>
        </div>
      </div>
    </div>
  );
}