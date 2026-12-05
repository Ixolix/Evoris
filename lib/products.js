// PRIX À CONFIRMER : prix de vente TTC en euros.
export const products = [
  { slug: "jyx-u70", price: 49.9, tone: "#4CC9F0",
    supplierUrl: "https://www.tiktok.com/", // lien TikTok Shop (interne, jamais affiché)
    name: { fr: "Le Microphone gaming JYX U70", en: "JYX U70 Gaming Microphone" },
    desc: {
      fr: "Le JYX U-70 est un microphone de bureau abordable conçu pour le streaming, les jeux vidéo et la création de contenu. Il se connecte en USB-C ou en XLR et est livré en kit avec un bras articulé réglable et un filtre anti-pop pour limiter au maximum les bruits parasites. Il dispose aussi d’un mode muet et d’un mode réverbération, compatibles avec tous les appareils (PS4/PS5, PC, Android, iOS, macOS).",
      en: "The JYX U-70 is an affordable desktop microphone designed for streaming, video gaming, and content creation. It supports both USB-C and XLR connections and comes as a kit that includes an adjustable boom arm and a pop filter to minimize background noise as much as possible. It also features a mute and reverb mode compatible with all devices (PS4/PS5, PC, Android, iOS, macOS).",
    } },
];
export const product = products[0];
export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const formatPrice = (p, lang) =>
  new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR" }).format(p);
