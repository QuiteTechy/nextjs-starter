import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCreditsFromPriceId(priceId: string) {
  switch (priceId) {
    case "price_123":
      return 10;
    case "price_456":
      return 20;
    case "price_789":
      return 50;
    default:
      return 0;
  }
}
