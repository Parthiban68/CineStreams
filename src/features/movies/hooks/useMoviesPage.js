import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HOME_GENRES } from "../../home/homeGenres";
import {
  fetchMoviesPageFailure,
  fetchMoviesPageStart,
  fetchMoviesPageSuccess,
} from "../../../store/slices/moviesPageSlice";
import { MOVIE_SECTIONS } from "../moviesSections";

const buildSections = (results) => {
  const seen = new Set();

  return MOVIE_SECTIONS.reduce((sections, section, index) => {
    const result = results[index];

    if (result.status !== "fulfilled") {
      return sections;
    }

    const items = (result.value || [])
      .filter((movie) => {
        if (!movie?.id || seen.has(movie.id)) {
          return false;
        }

        seen.add(movie.id);
        return true;
      })
      .slice(0, 20);

    if (items.length > 0) {
      sections.push({
        key: section.key,
        title: section.title,
        eyebrow: section.eyebrow,
        description: section.description,
        items,
      });
    }

    return sections;
  }, []);
};

const buildGenreTiles = (sections) => {
  const pool = sections.flatMap((section) => section.items);

  return HOME_GENRES.map((genre) => {
    const featured = pool.find(
      (movie) =>
        (movie.genre_ids || []).includes(genre.id) &&
        (movie.backdrop_path || movie.poster_path)
    );

    return {
      ...genre,
      imagePath: featured?.backdrop_path || featured?.poster_path || null,
    };
  });
};

const useMoviesPage = () => {
  const dispatch = useDispatch();
  const { hero, sections, genreTiles, loading, error } = useSelector(
    (state) => state.moviesPage
  );
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadMoviesPage = async () => {
      dispatch(fetchMoviesPageStart());

      try {
        const results = await Promise.allSettled(
          MOVIE_SECTIONS.map((section) => section.load())
        );

        if (cancelled) return;

        const hasSuccessfulRequest = results.some(
          (result) => result.status === "fulfilled"
        );

        if (!hasSuccessfulRequest) {
          const firstFailure = results.find(
            (result) => result.status === "rejected"
          );

          throw (
            firstFailure?.reason ||
            new Error("Unable to load the movies collection.")
          );
        }

        const nextSections = buildSections(results);
        const heroPool = nextSections.flatMap((section) => section.items);
        const nextHero =
          heroPool.find((movie) => movie.backdrop_path && movie.overview) ||
          heroPool[0] ||
          null;

        dispatch(
          fetchMoviesPageSuccess({
            hero: nextHero,
            sections: nextSections,
            genreTiles: buildGenreTiles(nextSections),
          })
        );
      } catch (loadError) {
        if (cancelled) return;

        dispatch(
          fetchMoviesPageFailure(
            loadError?.message || "Unable to load the movies collection."
          )
        );
      }
    };

    loadMoviesPage();

    return () => {
      cancelled = true;
    };
  }, [dispatch, reloadKey]);

  return {
    hero,
    sections,
    genreTiles,
    loading,
    error,
    refetch: () => setReloadKey((key) => key + 1),
  };
};

export default useMoviesPage;
