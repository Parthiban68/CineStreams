import apiClient from "../../../services/apiClient";

const requestMovies = async (path, params) => {
  const response = await apiClient.get(path, { params });
  return (response.data.results || []).filter((movie) => movie && !movie.adult);
};

export const getTrendingMovies = () =>
  requestMovies("/trending/movie/week");

export const getPopularMovies = () =>
  requestMovies("/movie/popular", { page: 1 });

export const getTopRatedMovies = () =>
  requestMovies("/movie/top_rated", { page: 1 });

export const getNowPlayingMovies = () =>
  requestMovies("/movie/now_playing", { page: 1 });

export const getUpcomingMovies = () =>
  requestMovies("/movie/upcoming", { page: 1 });
