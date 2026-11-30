import { revalidatePath } from "next/cache";
import { LOCALES } from "./i18n";

/** revalidatePath for a URL like "/app/billing", in every language (routes live under /[lang]). */
export function revalidateAll(path: string, type?: "page" | "layout") {
  for (const l of LOCALES) revalidatePath(`/${l}${path === "/" ? "" : path}`, type);
}
