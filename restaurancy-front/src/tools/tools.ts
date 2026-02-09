export const getStarScore = (score: number) => {
  const fullStars = Math.floor(score);
  const halfStar = score % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return {fullStars, halfStar, emptyStars};
};
