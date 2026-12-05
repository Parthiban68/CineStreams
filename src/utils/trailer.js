export const getTrailer = (videos) => {
  const results = videos?.results || [];

  return (
    results.find(
      (video) =>
        video.site === "YouTube" &&
        (video.type === "Trailer" || video.type === "Teaser")
    ) || null
  );
};
