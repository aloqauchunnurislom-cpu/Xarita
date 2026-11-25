/** Colour theme choice ("system" = follow the device). Plain module: used by the server layout and the toggle. */
export type ThemeChoice = "system" | "light" | "dark";

/** Where the choice is kept in this browser. */
export const THEME_KEY = "xarita:theme";

/** Inline script for <head>: applies a saved theme before the first paint (no flash of the wrong theme). */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
