import { init, go, start } from "./game.js";
import { MenuScene } from "./scenes/menu.js";

init(document.getElementById("app"));
go(new MenuScene());
start();
