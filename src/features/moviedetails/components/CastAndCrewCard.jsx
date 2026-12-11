import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IoClose, IoPeopleOutline } from "react-icons/io5";
import {
  SkeletonAvatar,
  SkeletonBase,
  SkeletonText,
} from "../../../components/skeletons";

const FALLBACK_AVATAR = "https://via.placeholder.com/160x160?text=Cast";

const formatReleaseDate = (releaseDate) => {
  if (!releaseDate) return "Not available";

  const date = new Date(releaseDate);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const InfoRow = ({ label, children }) => (
  <div className="flex gap-3 border-b border-white/[0.06] py-3 last:border-b-0">
    <span className="w-28 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">
      {label}
    </span>
    <span className="min-w-0 text-sm leading-6 text-white/75">{children}</span>
  </div>
);

const CastSectionSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="Loading cast and crew"
    className="mx-auto w-full max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-14"
  >
    <div aria-hidden="true" className="grid gap-8 border-t border-white/[0.08] pt-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-4">
        <SkeletonBase className="h-4 w-24 rounded-full" />
        <SkeletonText lines={4} lineClassName="h-3.5" />
        <SkeletonBase className="h-36 rounded-2xl" />
      </div>
      <div className="space-y-4">
        <SkeletonBase className="h-4 w-20 rounded-full" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex w-24 shrink-0 flex-col items-center gap-2">
              <SkeletonAvatar className="h-24 w-24" />
              <SkeletonBase className="h-2.5 w-20 rounded-full" />
              <SkeletonBase className="h-2.5 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const CastAndCrewCard = () => {
  const { list, loading, error } = useSelector((state) => state.movieDetailsById);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  if (loading) return <CastSectionSkeleton />;
  if (error || !list) return null;

  const cast = list.credits?.cast || [];
  const genres = list.genres || [];
  const countries = list.production_countries || [];
  const rating =
    typeof list.vote_average === "number" ? list.vote_average.toFixed(1) : "Not available";

  return (
    <div className="bg-color-bg font-montserrat text-white">
      <div className="mx-auto w-full max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-14">
        <div className="grid gap-8 border-t border-white/[0.08] pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-color-primary" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Storyline
              </p>
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              About the film
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              {list.overview || "No overview available for this movie."}
            </p>

            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-1 sm:px-5">
              <InfoRow label="Rating">{rating}</InfoRow>
              <InfoRow label="Release date">{formatReleaseDate(list.release_date)}</InfoRow>
              {genres.length > 0 && (
                <InfoRow label="Genres">{genres.map((genre) => genre.name).join(", ")}</InfoRow>
              )}
              {countries.length > 0 && (
                <InfoRow label="Countries">
                  {countries.map((country) => country.name).join(", ")}
                </InfoRow>
              )}
              {list.runtime ? <InfoRow label="Duration">{list.runtime} mins</InfoRow> : null}
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-color-primary/70">
                  Cast &amp; crew
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  The cast
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <IoPeopleOutline className="text-white/20" size={24} />
                {cast.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="text-sm font-semibold text-color-primary transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
                  >
                    See all
                  </button>
                )}
              </div>
            </div>

            {cast.length > 0 ? (
              <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide sm:mx-0 sm:px-0">
                {cast.slice(0, 8).map((actor, index) => (
                  <li
                    key={`${actor.id}-${index}`}
                    className="flex w-24 shrink-0 flex-col items-center text-center sm:w-28"
                  >
                    <img
                      src={
                        actor.profile_path
                          ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                          : FALLBACK_AVATAR
                      }
                      alt={actor.name}
                      className="h-20 w-20 rounded-full border-2 border-white/10 object-cover shadow-md sm:h-24 sm:w-24"
                      loading="lazy"
                    />
                    <span className="mt-2 block w-full truncate text-xs font-semibold text-white/85">
                      {actor.name}
                    </span>
                    <span className="block w-full truncate text-[11px] text-white/40">
                      {actor.character}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-8 text-sm text-white/50">
                Cast information is not available.
              </div>
            )}
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Full cast and crew"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border-t border-white/10 bg-color-bg px-4 py-6 sm:px-6 sm:py-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-color-primary/70">
                  Full cast &amp; crew
                </p>
                <h4 className="mt-1 text-lg font-semibold text-white">
                  {list.original_title || list.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close cast drawer"
                autoFocus
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/70 transition duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
              >
                <IoClose size={20} />
              </button>
            </div>

            <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
              {cast.map((actor, index) => (
                <li key={`${actor.id}-${index}`} className="flex flex-col items-center text-center">
                  <img
                    src={
                      actor.profile_path
                        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                        : FALLBACK_AVATAR
                    }
                    alt={actor.name}
                    className="mb-2 h-20 w-20 rounded-full border border-white/10 object-cover shadow-md sm:h-24 sm:w-24"
                    loading="lazy"
                  />
                  <p className="w-full truncate text-sm font-semibold text-white">{actor.name}</p>
                  <p className="w-full truncate text-xs text-white/45">{actor.character}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CastAndCrewCard;
