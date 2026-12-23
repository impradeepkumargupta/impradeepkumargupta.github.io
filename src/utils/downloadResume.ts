import type React from 'react';
import { RESUME_FILENAME, RESUME_URL } from '../data/portfolioData';

export async function handleResumeDownload(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }

  e.preventDefault();

  try {
    const response = await fetch(RESUME_URL, { cache: 'no-store' });
    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      const buffer = await response.arrayBuffer();
      const header = new TextDecoder().decode(buffer.slice(0, 4));

      if (contentType.includes('pdf') || header === '%PDF') {
        const blobUrl = URL.createObjectURL(new Blob([buffer], { type: 'application/pdf' }));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = RESUME_FILENAME;
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
        return;
      }
    }
  } catch {
    // Fall back to direct URL navigation
  }

  window.location.assign(RESUME_URL);
}
