const Gameboard = require("./gameboard");

class Player {
  constructor(name = "Computer", gameboard = new Gameboard()) {
    this.name = name;
    this.gameboard = gameboard;
  }
}

module.exports = Player;
