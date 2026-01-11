const Ship = require("./ship");

class Gameboard {
  constructor(size = 8) {
    this.size = size;
  }
  #shipId = 0;

  #board = [];
  #hitRecord = [];
  #ships = [];

  placeShip(ship, xCoord, yCoord, horizontal = true) {
    const shipLength = ship.length;
    let endLength;

    if (horizontal) {
      for (let i = 0; i < shipLength; i++) {
        endLength = { x: xCoord + i, y: yCoord };
        this.#board.push({
          x: endLength.x,
          y: endLength.y,
          ship: true,
          hit: false,
          shipId: this.#shipId + 1,
        });
      }
    } else {
      for (let i = 0; i < shipLength; i++) {
        endLength = { x: xCoord, y: yCoord + i };
        this.#board.push({
          x: endLength.x,
          y: endLength.y,
          ship: true,
          hit: false,
          shipId: this.#shipId + 1,
        });
      }
    }
    this.#ships.push({ ship: ship, shipId: this.#shipId + 1 });

    console.log(`Ship placed at (${endLength.x}, ${endLength.y})`);

    return endLength;
  }

  recieveAttack(xCoord, yCoord) {
    // validation
    if (
      xCoord > this.size - 1 ||
      yCoord > this.size - 1 ||
      xCoord < 0 ||
      yCoord < 0
    ) {
      throw new Error("Invalid coordinates");
    }

    const attackedCell = this.#board.find(
      (cell) => cell.x === xCoord && cell.y === yCoord
    );

    if (attackedCell) {
      if (!attackedCell.hit) {
        const shipId = attackedCell.shipId;
        const currentShip = this.#ships.find((ship) => ship.shipId === shipId);

        attackedCell.hit = true;
        this.#hitRecord.shift({ hit: true });
        attackedCell.shipId;

        console.log("Direct ship hit!");

        currentShip.ship.hit();
        this.allShipsSunk();
        return attackedCell.hit;
      } else {
        this.#hitRecord.shift({ hit: false });
        console.log("Ship part already hit");
      }
    } else {
      this.#hitRecord.shift({ hit: false });
      console.log("Hit on empty sea");
    }
  }

  allShipsSunk() {
    const sunk = this.#ships.every((ship) => ship.ship.sunked);
    if (sunk) {
      console.log("All ships are sunked");
    }
  }
}

module.exports = Gameboard;
