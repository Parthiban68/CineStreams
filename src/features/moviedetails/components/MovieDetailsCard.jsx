import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  IoArrowBack,
  IoCalendarOutline,
  IoFilmOutline,
  IoLanguageOutline,
  IoPlay,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";
import useMovieDetails from "../hooks/useMovieDetails";
import {
  SkeletonBase,
  SkeletonText,
} from "../../../components/skeletons";
import ContentState from "../../../components/common/ContentState";
import TrailerModal from "../../../components/common/TrailerModal";
import { getTrailer } from "../../../utils/trailer";

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";

const formatReleaseDate = (releaseDate) => {
  if (!releaseDate) return "Release date unavailable";

  const date = new Date(releaseDate);
  if (Number.isNaN(date.getTime())) return "Release date unavailable";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatMoney = (value) => {
  if (!value) return "Not available";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

const MovieDetailsSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="Loading movie details"
    className="min-h-[100svh] overflow-hidden bg-color-bg px-5 pb-20 pt-8 sm:px-8 sm:pt-10 lg:px-14 lg:pt-14"
  >
    <div aria-hidden="true" className="mx-auto w-full max-w-[1600px] space-y-8">
      <div className="flex items-center justify-between gap-4">
        <SkeletonBase className="h-10 w-32 rounded-full" />
        <SkeletonBase className="h-8 w-28 rounded-full" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[24rem_minmax(0,1fr)]">
        <SkeletonBase className="mx-auto aspect-[2/3] w-52 rounded-2xl sm:w-60 lg:mx-0 lg:w-full" />

        <div className="space-y-5">
          <SkeletonBase className="h-4 w-36 rounded-full" />
          <SkeletonBase className="h-12 w-4/5 rounded-2xl sm:h-16" />
          <div className="flex flex-wrap gap-2">
            <SkeletonBase className="h-8 w-20 rounded-full" />
            <SkeletonBase className="h-8 w-24 rounded-full" />
            <SkeletonBase className="h-8 w-28 rounded-full" />
          </div>
          <SkeletonText lines={4} lineClassName="h-3.5" />
          <div className="flex flex-wrap gap-2">
            <SkeletonBase className="h-7 w-20 rounded-full" />
            <SkeletonBase className="h-7 w-24 rounded-full" />
            <SkeletonBase className="h-7 w-16 rounded-full" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <SkeletonBase className="h-11 w-36 rounded-full" />
            <SkeletonBase className="h-11 w-32 rounded-full" />
          </div>
          <div className="grid gap-3 pt-4 sm:grid-cols-2">
            <SkeletonBase className="h-24 rounded-2xl" />
            <SkeletonBase className="h-24 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const MovieDetailsState = ({ title, message, isError = false }) => (
  <div
    className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-color-bg px-5 pb-16 pt-8 text-white sm:px-8 lg:px-14"
    role={isError ? "alert" : undefined}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-color-primary/[0.07] blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-white/[0.04] blur-3xl" />
    </div>

    <div className="relative z-10 w-full max-w-xl">
      <Link
        to="/movie"
        className="mb-5 inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white/70 transition duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
      >
        <IoArrowBack size={16} />
        Back to Movies
      </Link>

      <ContentState
        variant={isError ? "error" : "empty"}
        title={title}
        message={message}
        className="border-white/10 bg-color-bg/70 backdrop-blur-sm"
      />
    </div>
  </div>
);

const FactCard = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm">
    <span className="mt-0.5 text-color-primary">{icon}</span>
    <span className="min-w-0">
      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
        {label}
      </span>
      <span className="mt-1 block truncate text-sm font-semibold text-white/80">
        {value}
      </span>
    </span>
  </div>
);

const MovieDetailsCard = () => {
  const { id } = useParams();
  const { list, loading, error } = useMovieDetails(id);
  const [trailerOpen, setTrailerOpen] = useState(false);

  if (loading) {
    return <MovieDetailsSkeleton />;
  }

  if (error) {
    return (
      <MovieDetailsState
        isError
        title="Movie details are unavailable"
        message="We couldn't load this movie right now. Please try again in a moment."
      />
    );
  }

  if (!list) {
    return (
      <MovieDetailsState
        title="Movie not found"
        message="This movie may no longer be available."
      />
    );
  }

  const title = list.original_title || list.title || "Untitled";
  const backdrop = list.backdrop_path || list.poster_path;
  const year = list.release_date ? list.release_date.slice(0, 4) : null;
  const rating =
    typeof list.vote_average === "number" && list.vote_average > 0
      ? list.vote_average.toFixed(1)
      : null;
  const genres = list.genres || [];
  const trailer = getTrailer(list.videos);
  const director = list.credits?.crew?.find((member) => member.job === "Director");
  const facts = [
    {
      icon: <IoCalendarOutline size={18} />,
      label: "Release",
      value: formatReleaseDate(list.release_date),
    },
    {
      icon: <IoTimeOutline size={18} />,
      label: "Runtime",
      value: list.runtime ? `${list.runtime} minutes` : "Not available",
    },
    {
      icon: <IoLanguageOutline size={18} />,
      label: "Language",
      value: list.original_language
        ? list.original_language.toUpperCase()
        : "Not available",
    },
    {
      icon: <IoFilmOutline size={18} />,
      label: "Status",
      value: list.status || "Not available",
    },
  ];

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-color-bg font-montserrat text-white">
      <div aria-hidden="true" className="absolute inset-0">
        {backdrop ? (
          <img
            src={`${IMAGE_BASE}${backdrop}`}
            alt=""
            className="h-full w-full object-cover object-[center_28%] opacity-40"
          />
        ) : (
          <div className="h-full w-full bg-color-bg" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-color-bg via-color-bg/90 to-color-bg/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-color-bg via-color-bg/30 to-color-bg/75" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-[25%] h-96 w-96 rounded-full bg-color-primary/[0.07] blur-3xl" />
        <div className="absolute -right-48 bottom-0 h-[28rem] w-[28rem] rounded-full bg-white/[0.04] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-14 pt-8 sm:px-8 sm:pt-10 lg:px-14 lg:pt-14">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/movie"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 text-sm font-semibold text-white/75 backdrop-blur-sm transition duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
          >
            <IoArrowBack size={16} />
            Back to Movies
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-color-primary/30 bg-color-primary/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-color-primary backdrop-blur-sm">
            CineStream Movie
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-16">
          <div className="mx-auto w-52 sm:w-60 lg:mx-0 lg:w-full">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-black/50 backdrop-blur-sm">
              {list.poster_path ? (
                <img
                  src={`${IMAGE_BASE}${list.poster_path}`}
                  alt={`${title} poster`}
                  className="aspect-[2/3] w-full rounded-[1rem] object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center rounded-[1rem] bg-gradient-to-br from-white/[0.08] to-white/[0.02] text-white/25">
                  <IoFilmOutline size={46} />
                </div>
              )}
            </div>

            {director && (
              <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                  Director
                </p>
                <p className="mt-1 font-semibold text-white/85">{director.name}</p>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-color-primary/80">
              Now in focus
            </p>

            <h1 className="mt-2 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {title}
            </h1>

            {list.tagline && (
              <p className="mt-3 max-w-2xl text-sm font-medium text-white/55 sm:text-base">
                {list.tagline}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/70 sm:text-sm">
              {rating && (
                <span className="inline-flex items-center gap-1 rounded-full bg-color-primary px-2.5 py-1 text-color-bg">
                  <IoStar size={12} />
                  {rating}
                </span>
              )}
              {year && (
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1">
                  {year}
                </span>
              )}
              {list.runtime ? (
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1">
                  {list.runtime} min
                </span>
              ) : null}
              {list.original_language && (
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 uppercase">
                  {list.original_language}
                </span>
              )}
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              {list.overview || "No overview available for this movie."}
            </p>

            {genres.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white/75"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {trailer && (
                <button
                  type="button"
                  onClick={() => setTrailerOpen(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-color-bg transition duration-200 hover:bg-color-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
                >
                  <IoPlay size={15} />
                  Watch trailer
                </button>
              )}
              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition duration-200 hover:border-white/35 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
              >
                + Watchlist
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <FactCard
                  key={fact.label}
                  icon={fact.icon}
                  label={fact.label}
                  value={fact.value}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
              Budget
            </p>
            <p className="mt-2 text-sm font-semibold text-white/80">
              {formatMoney(list.budget)}
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
              Revenue
            </p>
            <p className="mt-2 text-sm font-semibold text-white/80">
              {formatMoney(list.revenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
              Countries
            </p>
            <p className="mt-2 text-sm font-semibold text-white/80">
              {list.production_countries?.length
                ? list.production_countries.map((country) => country.name).join(", ")
                : "Not available"}
            </p>
          </div>
        </div>
      </div>

      <TrailerModal
        open={trailerOpen}
        trailer={trailer}
        title={title}
        onClose={() => setTrailerOpen(false)}
        accentClassName="text-color-primary/80"
        focusRingClassName="focus-visible:ring-color-primary"
      />
    </div>
  );
};

export default MovieDetailsCard;
