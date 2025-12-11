import { Actor } from "../models/actor.model.js";
import delay from "../utils/delay.js";

export default class ServicesActors {
  constructor() {
    this.actors = [];
  }
  addActor(actor) {
    this.actors.push(actor);
  }
  getAllActors() {
    return this.actors;
  }
  findActorById = async (id) => {
    await delay(1);
    const data = this.actors.find((el) => el.id == id);
    if (!data) {
      throw new Error("user not found");
    }
    return data;
  };
}

// let actor = new ServicesActors();
// console.log(await actor.findActorById(2).then(res=>res).catch(err=>err))
