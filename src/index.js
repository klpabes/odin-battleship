import "./styles.css";

import Gameboard from "./gameboard.js";
import { loadHome } from "./ui/home.js";

export const gameboard = new Gameboard();

const contentContainer = document.querySelector("#content");

loadHome(contentContainer, gameboard);
