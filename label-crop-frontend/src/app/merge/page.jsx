'use client';

import { useState, useCallback } from 'react';
import FileUpload from '@/components/FileUpload';
import { mergePdfs, downloadFile } from '@/lib/api';

export default function MergePage() {
  const [processing, setProcessing] = useState(false);
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState(null);

  const handleFileSelect = useCallback((selectedFiles) => {
    setFiles(selectedFiles);
    setResult(null);
  }, []);

  const handleMerge = async () => {
    if (files.length < 2) return;

    setProcessing(true);
    try {
      const buffer = await mergePdfs(files);
      setResult(buffer);
    } catch (error) {
      alert('Failed to merge PDFs. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadFile(result, 'merged.pdf');
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📑</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Merge PDF</h1>
          <p className="text-gray-600">Combine multiple PDF files into one document</p>
        </div>

        {/* Upload Card */}
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 1: Upload Your PDFs</h2>
          <FileUpload onFilesSelected={handleFileSelect} accept=".pdf" multiple={true} />

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">📄</span>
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

        {/* Merge Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleMerge}
            disabled={files.length < 2 || processing}
            className={`btn-primary ${(files.length < 2 || processing) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {processing ? 'Merging...' : 'Merge PDFs'}
          </button>
          <p className="text-sm text-gray-500 mt-2">Upload at least 2 files to merge</p>
        </div>

        {/* Result */}
        {result && (
          <div className="card text-center">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">PDFs Merged Successfully!</h2>
            <p className="text-gray-600 text-sm mb-6">{files.length} files combined</p>
            <button onClick={handleDownload} className="btn-primary">
              Download Merged PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}