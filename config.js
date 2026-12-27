/**
 * Configuration unique de la page de téléchargement Koop APK.
 * Modifiez ce fichier pour publier une nouvelle version sans toucher au HTML.
 */
window.KOOP_RELEASE = {
  // Identité de l'application
  appName: "Koop",
  version: "1.0.0",
  versionCode: 1,
  releaseDate: "Décembre 2026",
  minAndroid: "Android 7.0+",
  fileSize: "6,9 Mo",

  // URL HTTPS directe du fichier APK signé.
  downloadUrl: "https://github.com/esQmo/koop-releases/releases/download/v1.0.0/koop-v1.0.0.apk",

  // Nom du fichier affiché à l'utilisateur
  fileName: "koop-v1.0.0.apk",

  // Empreinte SHA-256 mise à jour automatiquement par CI (non affichée sur la page)
  sha256: "9e87698c61ae9b67ece7c07bf34237cf671fc0da48af6d4de1c2c0babf4cfd2b",

  // Contact / support pour les premiers testeurs (laissez vide pour masquer le bouton)
  supportEmail: "",
  whatsappUrl: "", // ex. "https://wa.me/243810000000?text=Bonjour%20Koop%2C%20j%27ai%20un%20retour%20sur%20l%27APK"

  // Notes de version affichées sur la page
  releaseNotes: [
    "Swipe : un fil plein écran en vidéo pour découvrir les articles comme sur TikTok, avec actions en un geste.",
    "Fil Explorer classé par proximité (Kinshasa, Lubumbashi, Goma et autres villes de RDC).",
    "Notifications en temps réel : messages, offres de prix, réservations, ventes, favoris et nouvelles annonces pour vos recherches.",
    "Messagerie intégrée : discutez avec le vendeur, négociez, réservez l'article et confirmez la remise.",
    "Boutiques vendeurs, annonces en vedette et recherche avancée par catégorie et localisation."
  ]
};
