'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

export default function FileUpload({ onFilesSelected, accept = '.pdf', multiple = false, maxSize = 10485760 }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);

    if (rejectedFiles.length > 0) {
      const file = rejectedFiles[0];
      if (file.file.size > maxSize) {
        setError(`File too large. Maximum size is ${maxSize / 1048576}MB`);
      } else {
        setError('Invalid file type. Please upload PDF files.');
      }
      return;
    }

    if (multiple) {
      onFilesSelected(acceptedFiles);
    } else {
      onFilesSelected(acceptedFiles[0]);
    }
  }, [onFilesSelected, multiple, maxSize]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple,
    maxSize,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="text-4xl mb-4">📄</div>
        {isDragActive ? (
          <p className="text-primary-600 font-medium">Drop the file here...</p>
        ) : (
          <>
            <p className="text-gray-700 font-medium mb-2">
              Drag & drop your PDF here, or click to browse
            </p>
            <p className="text-gray-500 text-sm">
              Maximum file size: {maxSize / 1048576}MB
            </p>
          </>
        )}
      </div>

      {error && (
        <div className="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-lg">
          {error}
        </div>
      )}
    </div>
  );
}