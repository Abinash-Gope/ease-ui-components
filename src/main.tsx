import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/Store.tsx";
import { setTheme, type ThemeMode } from "./features/ThemeSlice.tsx";

const saved = localStorage.getItem("theme");
const initialTheme: ThemeMode =
  saved === "dark" || saved === "light"
    ? saved
    : window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

store.dispatch(setTheme(initialTheme));

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>
);
