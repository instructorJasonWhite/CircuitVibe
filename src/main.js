import "./sw-register.js";
import "./styles.css";
import { initApp } from "./app/app.js";

const app = document.getElementById("app");
if (app) {
  initApp(app);
}
