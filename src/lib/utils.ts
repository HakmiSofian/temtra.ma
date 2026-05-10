import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Temtra",
  phone: "+212 5 22 00 00 00",
  phoneE164: "+212522000000",
  whatsapp: "+212600000000",
  whatsappE164: "212600000000",
  email: "contact@temtra.ma",
  address: "Casablanca, Maroc",
  hours: {
    fr: "Lun – Sam : 8h00 – 19h00",
    ar: "الإثنين – السبت: 08:00 – 19:00",
    en: "Mon – Sat: 8:00 AM – 7:00 PM",
  },
};
