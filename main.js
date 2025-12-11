import Actor from "./models/actor.model.js";
import Movie from "./models/movies.model.js";
import actorService from "./services/actorService.js";
import movieService from "./services/movieService.js";

async function main() {
  let movieControl = new movieService();
  let actorControl = new actorService();

  let actor1 = new Actor(1, "Leanordio De Caprio", 30);
  let actor2 = new Actor(2, "Shoxruhxon", 70);
  let actor3 = new Actor(3, "Salmonxon", 40);

  actorControl.addActor(actor1);
  actorControl.addActor(actor2);
  actorControl.addActor(actor3);

  let movie1 = new Movie(1, "Uolstrit Bo'risi", 2013);
  let movie2 = new Movie(2, "Om Shanti Om", 2010);
  let movie3 = new Movie(3, "Otalar so'zi", 2013);

  movieControl.addMovie(movie1);
  movieControl.addMovie(movie2);

  try {
    movieControl.addActorToMovie(actor1);
    movieControl.addActorToMovie(actor1);
  } catch (error) {
    console.log(error.message);
  }

  console.log("Authors: ", actorControl.getAllActors());
  console.log("Movies: ", movieControl.getAllMovies());
}
