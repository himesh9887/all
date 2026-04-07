import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Gallery page for SPS — City School
// Save as: src/pages/Gallery.jsx
// - Responsive masonry-style grid with lightbox (keyboard support)
// - Lazy loading images, fallback placeholders
// - "Load more" to paginate client-side

const INITIAL_IMAGES = [
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg",
  
];

export default function Gallery() {
  const [images, setImages] = useState(INITIAL_IMAGES);
  const [visible, setVisible] = useState(6); // how many to show initially
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  useEffect(() => {
    function onKey(e) {
      if (lightboxIndex === -1) return;
      if (e.key === "Escape") setLightboxIndex(-1);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, images.length]);

  const loadMore = () => setVisible((v) => Math.min(images.length, v + 6));

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(-1);
  const prev = (e) => { e.stopPropagation(); setLightboxIndex((i) => (i - 1 + images.length) % images.length); };
  const next = (e) => { e.stopPropagation(); setLightboxIndex((i) => (i + 1) % images.length); };

  // Optional: upload preview (client-only) — not persisted
  const handleUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const newImgs = files.map((f) => URL.createObjectURL(f));
    setImages((cur) => [...newImgs, ...cur]);
    setVisible((v) => v + newImgs.length);
  };

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">Gallery</h1>
            <p className="mt-2 text-sm text-gray-600">Photos from events, campus life, sports and activities.</p>
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 px-3 py-2 bg-white border rounded cursor-pointer">
              <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
              Upload (demo)
            </label>
            <Link to="/contact" className="px-3 py-2 border rounded">Contact</Link>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {images.slice(0, visible).map((src, i) => (
              <button
                key={src + i}
                onClick={() => openLightbox(i)}
                className="w-full block rounded overflow-hidden focus:outline-none focus:ring-2 focus:ring-sky-300"
                aria-label={`Open image ${i + 1}`}
              >
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.src = "/assets/placeholder-rect.jpg")}
                  className="w-full mb-4 object-cover rounded"
                />
              </button>
            ))}
          </div>

          <div className="mt-6 text-center">
            {visible < images.length ? (
              <button onClick={loadMore} className="px-4 py-2 bg-sky-600 text-white rounded-md">Load more</button>
            ) : (
              <div className="text-sm text-gray-500">End of gallery</div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex > -1 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={closeLightbox} role="dialog" aria-modal="true">
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightboxIndex]}
              alt={`Preview ${lightboxIndex + 1}`}
              className="w-full max-h-[80vh] object-contain rounded"
              onError={(e) => (e.currentTarget.src = "/assets/placeholder-rect.jpg")}
            />

            <button onClick={closeLightbox} className="absolute top-3 right-3 p-2 bg-white/90 rounded-full">✕</button>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full">‹</button>
            <button onClick={next} className="absolute right-12 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full">›</button>

            <div className="mt-2 text-sm text-white text-center">{lightboxIndex + 1} / {images.length}</div>
          </div>
        </div>
      )}
    </div>
  );
}
