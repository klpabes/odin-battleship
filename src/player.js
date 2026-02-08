import Gameboard from "./gameboard";

class Player {
  constructor(name = "Computer", gameboard = new Gameboard()) {
    this.name = name;
    this.gameboard = gameboard;
  }
}

export default Player;
