class Ship {
  constructor(length, hitTimes, sunked = false) {
    this.length = length;
    this.hitTimes = hitTimes;
    this.sunked = sunked;
  }

  hit() {
    this.hitTimes += 1;
    this.isSunk();
  }

  isSunk() {
    if (this.hitTimes >= this.length) {
      this.sunked = true;
      console.log("Ship is sunk");
    } else {
      console.log(
        `Not yet sunked, ship is hit ${this.hitTimes} and has length of ${this.length}`
      );
    }
  }
}

export default Ship;
