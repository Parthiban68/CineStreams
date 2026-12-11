import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
} from "./services/moviePageService";

export const MOVIE_SECTIONS = [
  {
    key: "trending",
    title: "Trending Movies",
    eyebrow: "This week",
    description: "The films everyone is watching and talking about right now.",
    load: getTrendingMovies,
  },
  {
    key: "popular",
    title: "Popular Movies",
    eyebrow: "Audience favourites",
    description: "Big crowd-pleasers and must-watch hits.",
    load: getPopularMovies,
  },
  {
    key: "top-rated",
    title: "Top Rated Movies",
    eyebrow: "Critically acclaimed",
    description: "The highest-rated films worth your time.",
    load: getTopRatedMovies,
  },
  {
    key: "now-playing",
    title: "Now Playing",
    eyebrow: "In theatres",
    description: "Fresh releases currently lighting up the big screen.",
    load: getNowPlayingMovies,
  },
  {
    key: "upcoming",
    title: "Upcoming Movies",
    eyebrow: "Coming soon",
    description: "New stories on the way to CineStream.",
    load: getUpcomingMovies,
  },
];
