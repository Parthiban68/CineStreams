import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";

const TrailerModal = ({
  open,
  trailer,
  title,
  onClose,
  accentClassName = "text-kids-sun/70",
  focusRingClassName = "focus-visible:ring-kids-sun",
}) => {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || !trailer) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} trailer`}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-color-bg shadow-2xl shadow-black/70"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-color-bg px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p
              className={`text-[10px] font-bold uppercase tracking-[0.18em] ${accentClassName}`}
            >
              Official trailer
            </p>
            <h2 className="mt-0.5 truncate text-sm font-bold text-white sm:text-base">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close trailer"
            autoFocus
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/70 transition duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 ${focusRingClassName}`}
          >
            <IoClose size={20} />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&rel=0`}
            title={`${title} trailer`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
