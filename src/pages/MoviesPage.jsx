import React from "react";
import ContentState from "../components/common/ContentState";
import HomeGenreGrid from "../features/home/components/HomeGenreGrid";
import MovieHero from "../features/movies/components/MovieHero";
import MovieRow from "../features/movies/components/MovieRow";
import MoviesPageSkeleton from "../features/movies/components/MoviesPageSkeleton";
import useMoviesPage from "../features/movies/hooks/useMoviesPage";

const MoviesStateScreen = ({
  variant = "empty",
  title,
  message,
  actionLabel,
  onAction,
}) => (
  <div className="flex min-h-screen items-center justify-center bg-color-bg px-5 pt-8 text-white md:pt-12">
    <div className="w-full max-w-md">
      <ContentState
        variant={variant}
        title={title}
        message={message}
        actionLabel={actionLabel}
        onAction={onAction}
      />
    </div>
  </div>
);

const MoviesPage = () => {
  const { hero, sections, genreTiles, loading, error, refetch } = useMoviesPage();

  if (loading || (!sections && !error)) {
    return <MoviesPageSkeleton />;
  }

  if (error) {
    return (
      <MoviesStateScreen
        variant="error"
        title="The movies collection is unavailable"
        message="We couldn't load movies right now. Check your connection and try again."
        actionLabel="Try again"
        onAction={refetch}
      />
    );
  }

  if (!sections || sections.length === 0) {
    return (
      <MoviesStateScreen
        title="No movies available right now"
        message="New movies will appear here soon. Check back or refresh the page."
        actionLabel="Refresh"
        onAction={refetch}
      />
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-color-bg font-montserrat text-white">
      <MovieHero />

      <main
        className={`mx-auto w-full max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-14 ${
          hero ? "pt-6 sm:pt-8 lg:pt-10" : "pt-12 md:pt-16"
        }`}
      >
        <div className="space-y-12 md:space-y-16">
          {sections.map((section) => (
            <MovieRow key={section.key} section={section} />
          ))}
        </div>

        <div className="mt-16 md:mt-20">
          <HomeGenreGrid genres={genreTiles} />
        </div>
      </main>
    </div>
  );
};

export default MoviesPage;
