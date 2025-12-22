const Ship = require("./ship");

test("isSunk", () => {
  const newShip = new Ship(3, 2);
  const newShip2 = new Ship(3, 3);
  const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});

  newShip.isSunk();

  expect(logSpy).toHaveBeenCalledWith(
    "Not yet sunked, ship is hit 2 and has length of 3"
  );

  newShip2.isSunk();

  expect(logSpy).toHaveBeenCalledWith("Ship is sunk");

  logSpy.mockRestore();
});
