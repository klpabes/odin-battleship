const Ship = require("./ship");
const Gameboard = require("./gameboard");

test("Place Ship", () => {
  const newShip = new Ship(3, 0);
  const newGameboard = new Gameboard();
  const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});

  newGameboard.placeShip(newShip, 0, 0);

  expect(logSpy).toHaveBeenCalledWith("Ship placed at (0, 2)");

  logSpy.mockRestore();
});

test("End Length", () => {
  const newShip = new Ship(3, 0);
  const newGameboard = new Gameboard();

  expect(newGameboard.placeShip(newShip, 0, 0)).toStrictEqual({ x: 0, y: 2 });
});

test("recieve attack throw error", () => {
  const newGameboard = new Gameboard();
  expect(() => newGameboard.recieveAttack(9, 9).toThrow("Invalid coordinates"));
});

describe.only("recieve attack", () => {
  test("recieve attack", () => {
    const newShip = new Ship(3, 0);
    const newGameboard = new Gameboard();
    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    newGameboard.placeShip(newShip, 0, 0);

    logSpy.mockClear();

    expect(() =>
      newGameboard.recieveAttack(-1, 1).toThrow("Invalid coordinates")
    );

    newGameboard.recieveAttack(0, 1);
    expect(logSpy).toHaveBeenCalledWith("Hit on empty sea");
    logSpy.mockClear();

    newGameboard.recieveAttack(1, 0);
    expect(logSpy).toHaveBeenCalledWith("Direct ship hit!");
    logSpy.mockClear();

    newGameboard.recieveAttack(1, 0);
    expect(logSpy).toHaveBeenCalledWith("Ship part already hit");

    newGameboard.recieveAttack(0, 0);
    logSpy.mockClear();

    newGameboard.recieveAttack(2, 0);
    expect(logSpy).toHaveBeenNthCalledWith(3, "All ships are sunked");

    logSpy.mockRestore();
  });
});
