import { TranslationKeys } from "../i18n/en";

export function translateCropLabel(rawName: string, t: TranslationKeys): string {
  const key = rawName.trim().toLowerCase();
  if (key === "tomato") return t.cropTomato;
  if (key === "potato") return t.cropPotato;
  if (key === "corn" || key === "maize" || key === "corn / maize" || key === "corn (maize)") return t.cropCorn;
  if (key === "apple") return t.cropApple;
  if (key === "bell pepper" || key === "pepper") return t.cropBellPepper;
  if (key === "grape") return t.cropGrape;
  if (key === "cherry") return t.cropCherry;
  if (key === "peach") return t.cropPeach;
  if (key === "strawberry") return t.cropStrawberry;
  return rawName;
}
