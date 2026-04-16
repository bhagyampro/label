const API_BASE = 'https://label-crop-api.yourusername.workers.dev';

export async function cropPdf(file, platform = 'auto') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('platform', platform);

  const response = await fetch(`${API_BASE}/api/crop`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to crop PDF');
  }

  return response.arrayBuffer();
}

export async function mergePdfs(files) {
  const formData = new FormData();
  files.forEach((file, i) => {
    formData.append('files', file);
  });

  const response = await fetch(`${API_BASE}/api/merge`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to merge PDFs');
  }

  return response.arrayBuffer();
}

export async function compressPdf(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/api/compress`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to compress PDF');
  }

  return response.arrayBuffer();
}

export function downloadFile(arrayBuffer, filename) {
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}