import { gameboard } from "../index.js";
import { createElement } from "../common/helpers.js";

export function loadGameboard(gameboardContainer) {
  const boardUi = createElement("div", "class", "board-ui");

  gameboardContainer.append(boardUi);

  for (let i = 0; i < gameboard.size ** 2; i++) {
    const el = createElement("div", "class", "board-cell");
    boardUi.append(el);
  }
}
