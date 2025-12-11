import { Movie } from "../models/movies.js";
import Delay from "../utils/delay.js";

export default class ServicesMovie extends Movie {
  constructor() {
    super(), (this.movies = []);
  }
  addMovie(movie) {
    this.movies.push(movie);
  }
  getAllMovies() {
    return this.movies;
  }
  async findMovieById(id) {
    await Delay(1);
    return new Promise((res, rej) => {
      const data = this.movies.find((el) => el.id == id);
      if (data != -1) {
        return res(data);
      } else {
        return rej("actor not found");
      }
    });
  }
  addActorToMovie(movieId, actorId) {
    return new Promise((res, rej) => {
      const mIndex = this.movies.findIndex((el) => el.id == movieId);
      if (mIndex == -1) {
        return rej("bunday id li kino mavjud emas");
      }
      const movie = this.movies[mIndex];
      const actorExists = movie.actors.includes(actorId);
      if (actorExists) {
        return rej("actor alla qachon bor");
      }
      movie.actors.push(actorId);
      return res("actor qoshildi");
    });
  }

  getMovieWithActors = async (movieId, actorService) => {
    return new Promise((res, rej) => {
      const mIndex = this.movies.find((el) => el.id == movieId);
      if (!mIndex) {
        return rej("bunday id li kino mavjud emas");
      }
      try {
        
      } catch (error) {
        
      }
    });
  };
}
