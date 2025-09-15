import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import API from '../services/api';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function ReaderPage(){
  const { uuid } = useParams();
  const [fileUrl, setFileUrl] = useState('');
  const [numPages, setNumPages] = useState(null);
  const [highlights, setHighlights] = useState([]);
  
  const pageContainers = useRef({});

  useEffect(()=> {
    const base = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    setFileUrl(`${base}/api/pdfs/${uuid}/file`);
    fetchHighlights();
    
  }, [uuid]);

  async function fetchHighlights(){
    try {
      const res = await API.get(`/api/highlights/${uuid}`);
      setHighlights(res.data || []);
    } catch (err) { console.error(err); }
  }

  function handleGetSelection(pageNumber){
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const text = selection.toString().trim();
    if (!text) return;
    const container = pageContainers.current[pageNumber];
    if (!container) { selection.removeAllRanges(); return; }
    const parentRect = container.getBoundingClientRect();
    const rects = [];
    for (let rIndex = 0; rIndex < selection.rangeCount; rIndex++){
      const range = selection.getRangeAt(rIndex);
      const clientRects = range.getClientRects();
      for (const r of clientRects){
       
        const x = (r.left - parentRect.left) / parentRect.width;
        const y = (r.top - parentRect.top) / parentRect.height;
        const w = r.width / parentRect.width;
        const h = r.height / parentRect.height;
       
        rects.push({ x: Math.max(0, x), y: Math.max(0, y), w: Math.max(0, w), h: Math.max(0, h) });
      }
    }
    selection.removeAllRanges();
    if (rects.length === 0) return;
  
    API.post('/api/highlights', { pdfUUID: uuid, page: pageNumber, text, rects })
      .then(()=> fetchHighlights())
      .catch(e=> console.error('save highlight', e));
  }

  return (
    <div>
      <h3>Reader</h3>
      <div>
        <Document file={fileUrl} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
          {Array.from({ length: numPages || 0 }, (_, i) => {
            const pageNumber = i + 1;
            return (
              <div
                key={pageNumber}
                ref={el => { if (el) pageContainers.current[pageNumber] = el; }}
                onMouseUp={() => handleGetSelection(pageNumber)}
                style={{ position: 'relative', marginBottom: 12 }}
              >
                <Page pageNumber={pageNumber} width={900} renderTextLayer={true} />
                {/* draw highlights for this page */}
                {highlights.filter(h => h.page === pageNumber).map(h => (
                  h.rects.map((r, idx) => (
                    <div key={`${h._id}-${idx}`}
                      title={h.text}
                      style={{
                        position: 'absolute',
                        left: `${r.x * 100}%`,
                        top: `${r.y * 100}%`,
                        width: `${r.w * 100}%`,
                        height: `${r.h * 100}%`,
                        backgroundColor: 'rgba(255,255,0,0.45)',
                        pointerEvents: 'none'
                      }}
                    />
                  ))
                ))}
              </div>
            );
          })}
        </Document>
      </div>
    </div>
  );
}
