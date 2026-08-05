import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import type { Lang } from "./i18n";

export const getInitialLang = createServerFn({ method: "GET" }).handler((): Lang => {
  return getCookie("plg-lang") === "fr" ? "fr" : "en";
});
