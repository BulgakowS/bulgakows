import type { Lang } from "./site";
type Link = `https://${string}`;
interface Project {
  id: string;
  name: string;
  description: Record<Lang, string>;
  status: "released" | "active";
  icon?: string;
  screenshots: string[];
  platforms: ("iOS" | "Android" | "Web")[];
  appStoreUrl?: Link;
  googlePlayUrl?: Link;
  websiteUrl?: Link;
  githubUrl?: Link;
  privacyPolicyUrl?: Record<Lang, Link>;
}
const released = (id: string) => ({
  id,
  status: "released" as const,
  icon: "/icons/" + id + ".jpg",
  screenshots: ["/projects/" + id + ".jpg"],
  platforms: ["iOS"] as Project["platforms"],
});
const active = { status: "active" as const, screenshots: [], platforms: [] };
const policy = (url: Link) => ({ en: url, uk: url });
export const projects: Project[] = [
  {
    ...released("starnight"),
    name: "StarNight: Night Camera",
    description: {
      en: "Advanced night photography for iPhone.",
      uk: "Нічна зйомка на iPhone з розширеними налаштуваннями.",
    },
    appStoreUrl:
      "https://apps.apple.com/us/app/starnight-night-camera/id6811049808",
    websiteUrl: "https://www.starnight.fun/",
    privacyPolicyUrl: policy("https://www.starnight.fun/privacy.html"),
  },
  {
    ...released("explego"),
    name: "ExplEgo",
    description: {
      en: "A modern word guessing party game.",
      uk: "Гра для компанії, де треба пояснювати й відгадувати слова.",
    },
    appStoreUrl:
      "https://apps.apple.com/us/app/explego-party-word-game/id6763238934",
    websiteUrl: "https://explego.fun/",
    privacyPolicyUrl: {
      en: "https://www.explego.fun/en/privacy",
      uk: "https://www.explego.fun/uk/privacy",
    },
  },
  {
    ...released("godefyx"),
    name: "GoDefyx: Random Challenges",
    description: {
      en: "Discover challenges and capture your achievements.",
      uk: "Беріть участь у випадкових викликах і фіксуйте досягнення.",
    },
    appStoreUrl:
      "https://apps.apple.com/us/app/godefyx-random-challenges/id6809438230",
    websiteUrl: "https://challengeit.fun/",
    privacyPolicyUrl: policy("https://www.challengeit.fun/privacy"),
  },
  {
    ...active,
    id: "powerpilot",
    name: "PowerPilot",
    description: {
      en: "Plan backup power for outages and camping trips.",
      uk: "Плануйте запас енергії на час відключень і для подорожей.",
    },
  },
  {
    ...active,
    id: "staircalc",
    name: "StairCalc",
    description: {
      en: "Design stairs in 3D and calculate dimensions as you go.",
      uk: "Проєктуйте сходи у 3D з миттєвим розрахунком розмірів.",
    },
  },
  {
    ...active,
    id: "sewmate",
    name: "SewMate",
    description: {
      en: "Draft sewing patterns from photos and measurements with AI.",
      uk: "Створюйте викрійки за фото й мірками за допомогою ШІ.",
    },
  },
  {
    ...active,
    id: "camppack",
    name: "CampPack",
    icon: "/icons/camppack.png",
    description: {
      en: "Organize group hikes and share packing lists.",
      uk: "Плануйте групові походи й розподіляйте спорядження.",
    },
  },
];
