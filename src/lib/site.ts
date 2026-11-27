/** Shop facts — from the Instagram profile @diamoda_shop_ (bio, highlights «ДОСТАВКА», «ОБМІН»). */
export const site = {
  name: "DIAMODA",
  instagram: "diamoda_shop_",
  instagramUrl: "https://www.instagram.com/diamoda_shop_/",
  /** opens a Direct chat with the shop (the shop takes orders in Direct) */
  directUrl: "https://ig.me/m/diamoda_shop_",
  tiktokUrl: "https://www.tiktok.com/@diamoda_shop_",
  threadsUrl: "https://www.threads.com/@diamoda_shop_",
  followers: "6K",
  city: ["Вроцлав", "Wrocław"] as [string, string],
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3035",
};
