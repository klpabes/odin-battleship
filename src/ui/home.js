import { createElement } from "../common/helpers.js";
import { loadGameboard } from "./gameboard-ui.js";

export function loadHome(contentContainer) {
  // main containers
  const header = createElement("div", "class", "home-header");
  const main = createElement("div", "class", "home-main");
  const footer = createElement("div", "class", "home-footer");
  contentContainer.append(header, main, footer);

  // header container
  const headerText = createElement(
    "h1",
    "class",
    "home-header-text",
    "Battleship Game",
  );
  header.append(headerText);

  // main container
  const gameboardContainer = createElement("div", "class", "gameboard-main");
  // gameboard ui
  loadGameboard(gameboardContainer);

  main.append(gameboardContainer);

  // footer container
  const footerText = createElement(
    "h3",
    "class",
    "home-footer-text",
    "Made by klpabes :)",
  );
  footer.append(footerText);
}
