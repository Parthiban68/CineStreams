import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  IoArrowBack,
  IoCalendarOutline,
  IoClose,
  IoFilmOutline,
  IoLanguageOutline,
  IoPlay,
  IoSparkles,
  IoStar,
  IoTimeOutline,
  IoPeopleOutline,
} from "react-icons/io5";
import useMovieDetails from "../../moviedetails/hooks/useMovieDetails";
import { SkeletonBase, SkeletonText } from "../../../components/skeletons";
import ContentState from "../../../components/common/ContentState";

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";

const formatReleaseDate = (releaseDate) => {
  if (!releaseDate) return "Coming soon";

  const date = new Date(releaseDate);
  if (Number.isNaN(date.getTime())) return "Coming soon";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getTrailer = (videos) => {
  const results = videos?.results || [];
  return (
    results.find(
      (video) =>
        video.site === "YouTube" &&
        (video.type === "Trailer" || video.type === "Teaser")
    ) || null
  );
};

const KidsDetailsSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="Loading Kids movie details"
    className="min-h-[100svh] overflow-hidden bg-color-bg px-5 pb-20 pt-8 font-montserrat sm:px-8 sm:pt-10 lg:px-14 lg:pt-14"
  >
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[1600px] space-y-8"
    >
      <div className="flex items-center justify-between">
        <SkeletonBase className="h-10 w-32 rounded-full" />
        <SkeletonBase className="h-8 w-28 rounded-full" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[24rem_minmax(0,1fr)]">
        <SkeletonBase className="mx-auto aspect-[2/3] w-52 rounded-[2rem] sm:w-60 lg:mx-0 lg:w-full" />

        <div className="space-y-5">
          <SkeletonBase className="h-4 w-44 rounded-full" />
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
            <SkeletonBase className="h-11 w-36 rounded-full" />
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

const KidsDetailsState = ({ title, message, isError = false }) => (
  <div
    className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-color-bg px-5 pb-16 pt-8 font-montserrat text-white sm:px-8 lg:px-14"
    role={isError ? "alert" : undefined}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-kids-accent/[0.07] blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-kids-sky/[0.06] blur-3xl" />
    </div>

    <div className="relative z-10 w-full max-w-xl">
      <Link
        to="/kids"
        className="mb-5 inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white/70 transition duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-kids-sun"
      >
        <IoArrowBack size={16} />
        Back to Kids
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

const KidsMovieDetails = () => {
  const { id } = useParams();
  const { list, loading, error } = useMovieDetails(id);
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    if (!trailerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setTrailerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [trailerOpen]);

  if (loading) {
    return <KidsDetailsSkeleton />;
  }

  if (error) {
    return (
      <KidsDetailsState
        isError
        title="This adventure is hiding"
        message="We couldn't load this Kids movie right now. Head back to the Kids universe and pick another story."
      />
    );
  }

  if (!list) {
    return (
      <KidsDetailsState
        title="This movie is not here"
        message="This Kids title may have moved or is no longer available. Try another pick from the Kids universe."
      />
    );
  }

  const title = list.title || list.original_title || "Untitled";
  const backdrop = list.backdrop_path || list.poster_path;
  const year = list.release_date ? list.release_date.slice(0, 4) : null;
  const rating =
    typeof list.vote_average === "number" && list.vote_average > 0
      ? list.vote_average.toFixed(1)
      : null;
  const genres = list.genres || [];
  const cast = list.credits?.cast || [];
  const director = list.credits?.crew?.find(
    (member) => member.job === "Director"
  );
  const trailer = getTrailer(list.videos);

  const facts = [
    {
      icon: <IoCalendarOutline size={18} />,
      label: "Release",
      value: formatReleaseDate(list.release_date),
    },
    {
      icon: <IoTimeOutline size={18} />,
      label: "Run time",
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
      icon: <IoPeopleOutline size={18} />,
      label: "Director",
      value: director?.name || "Not available",
    },
  ];

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-color-bg font-montserrat text-white">
      <div aria-hidden="true" className="absolute inset-0">
        {backdrop ? (
          <img
            src={`${IMAGE_BASE}${backdrop}`}
            alt=""
            className="h-full w-full object-cover object-[center_28%] opacity-50"
          />
        ) : (
          <div className="h-full w-full bg-color-bg" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-color-bg via-color-bg/90 to-color-bg/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-color-bg via-color-bg/25 to-color-bg/80" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-[30%] h-96 w-96 rounded-full bg-kids-accent/[0.08] blur-3xl" />
        <div className="absolute -right-48 bottom-0 h-[28rem] w-[28rem] rounded-full bg-kids-sky/[0.07] blur-3xl" />
        <div className="absolute right-[18%] top-[18%] h-2 w-2 rotate-45 bg-kids-sun/60" />
        <div className="absolute left-[45%] top-[16%] h-1.5 w-1.5 rounded-full bg-kids-mint/60" />
        <div className="absolute bottom-[28%] left-[8%] h-1 w-1 rotate-45 bg-kids-violet/60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-20 pt-8 sm:px-8 sm:pt-10 lg:px-14 lg:pt-14">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/kids"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 text-sm font-semibold text-white/75 backdrop-blur-sm transition duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-kids-sun focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
          >
            <IoArrowBack size={16} />
            Back to Kids
          </Link>

          {/* <span className="inline-flex items-center gap-2 rounded-full border border-kids-sun/30 bg-kids-sun/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-kids-sun backdrop-blur-sm">
            <IoSparkles size={13} />
            Kids pick
          </span> */}
        </div>

        <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-16">
          <div className="mx-auto w-52 sm:w-60 lg:mx-0 lg:w-full">
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.05] p-2 shadow-2xl shadow-black/50 backdrop-blur-sm">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 flex h-9 w-9 rotate-[-8deg] items-center justify-center rounded-full bg-kids-sun text-color-bg shadow-lg"
              >
                <IoSparkles size={17} />
              </div>

              {list.poster_path ? (
                <img
                  src={`${IMAGE_BASE}${list.poster_path}`}
                  alt={`${title} poster`}
                  className="aspect-[2/3] w-full rounded-[1.55rem] object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center rounded-[1.55rem] bg-gradient-to-br from-white/[0.08] to-white/[0.02] text-white/25">
                  <IoFilmOutline size={46} />
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-xs font-semibold text-white/60 backdrop-blur-sm lg:justify-start">
              <IoSparkles className="shrink-0 text-kids-mint" size={15} />
              A CineStream Kids adventure
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-kids-accent">
              Now showing in CineStream Kids
            </p>

            <h1 className="mt-2 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {title}
            </h1>

            {list.tagline && (
              <p className="mt-3 max-w-2xl text-sm font-medium text-white/60 sm:text-base">
                {list.tagline}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/70 sm:text-sm">
              {rating && (
                <span className="inline-flex items-center gap-1 rounded-full bg-kids-sun px-2.5 py-1 text-[#211306]">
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
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1">
                All ages
              </span>
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              {list.overview || "No story summary is available for this movie."}
            </p>

            {genres.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {genres.map((genre, index) => {
                  const colors = [
                    "border-white/10 bg-white/[0.06]",
                  ];

                  return (
                    <span
                      key={genre.id}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        colors[index % colors.length]
                      }`}
                    >
                      {genre.name}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {trailer && (
                <button
                  type="button"
                  onClick={() => setTrailerOpen(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-color-bg transition duration-200 hover:bg-kids-sun focus:outline-none focus-visible:ring-2 focus-visible:ring-kids-sun focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
                >
                  <IoPlay size={15} />
                  Watch trailer
                </button>
              )}
              <Link
                to="/kids"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition duration-200 hover:border-white/35 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-color-bg"
              >
                <IoSparkles size={16} />
                Find more adventures
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm"
                >
                  <span className="mt-0.5 text-kids-sky">{fact.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                      {fact.label}
                    </span>
                    <span className="mt-1 block truncate text-sm font-semibold text-white/80">
                      {fact.value}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {cast.length > 0 && (
          <section className="mt-12 rounded-[2rem] border border-white/[0.08] bg-white/[0.035] px-5 py-6 backdrop-blur-sm sm:px-7 sm:py-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-kids-sun/70">
                  Meet the characters
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  The cast
                </h2>
              </div>
              <IoPeopleOutline className="text-white/20" size={26} />
            </div>

            <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide sm:mx-0 sm:px-0">
              {cast.slice(0, 10).map((actor) => (
                <li
                  key={actor.id}
                  className="flex w-24 shrink-0 flex-col items-center text-center sm:w-28"
                >
                  {actor.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                      alt={actor.name}
                      className="h-20 w-20 rounded-full border-2 border-white/15 object-cover sm:h-24 sm:w-24"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/10 bg-white/[0.06] text-white/25 sm:h-24 sm:w-24">
                      <IoPeopleOutline size={26} />
                    </div>
                  )}
                  <span className="mt-2 block w-full truncate text-xs font-semibold text-white/85">
                    {actor.name}
                  </span>
                  <span className="block w-full truncate text-[11px] text-white/40">
                    {actor.character}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {trailerOpen && trailer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} trailer`}
          onClick={() => setTrailerOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-color-bg shadow-2xl shadow-black/70"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-color-bg px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-kids-sun/70">
                  Official trailer
                </p>
                <h2 className="mt-0.5 truncate text-sm font-bold text-white sm:text-base">
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close trailer"
                autoFocus
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/70 transition duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-kids-sun"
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
      )}
    </div>
  );
};

export default KidsMovieDetails;
