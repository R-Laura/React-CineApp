export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  OFFERS: "/offers",
  MOVIES: "/movies",
  MOVIEDETAIL: "/movies/:id",
};

export const createMovieDetailLink = (id) => {
  return `/movies/${id}`;
};