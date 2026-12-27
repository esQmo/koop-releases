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
  channelLabel: "Accès anticipé · Avant le Play Store",

  // URL HTTPS directe du fichier APK signé.
  downloadUrl: "https://github.com/esQmo/koop-releases/releases/download/v1.0.0/koop-v1.0.0.apk",

  // Nom du fichier affiché à l'utilisateur
  fileName: "koop-v1.0.0.apk",

  // Empreinte SHA-256 optionnelle de l'APK signé (pour vérification d'authenticité)
  // Laissez vide ("") pour masquer le bloc SHA-256.
  sha256: "9e87698c61ae9b67ece7c07bf34237cf671fc0da48af6d4de1c2c0babf4cfd2b",

  // Statut Google Play affiché dans le bandeau et la FAQ
  playStoreStatus: "Validation en cours sur Google Play",

  // Contact / support pour les premiers testeurs (laissez vide pour masquer le bouton)
  supportEmail: "",
  whatsappUrl: "", // ex. "https://wa.me/243810000000?text=Bonjour%20Koop%2C%20j%27ai%20un%20retour%20sur%20l%27APK"

  // Notes de version affichées sur la page
  releaseNotes: [
    "Fil Explorer classé par proximité (Kinshasa, Lubumbashi, Goma et autres villes de RDC).",
    "Recherche avancée par catégorie, sous-catégorie, localisation et filtres dédiés.",
    "Chat direct avec offres de prix, réservation et confirmation de remise sécurisée.",
    "Boutiques vendeurs, annonces en vedette et fil Swipe vidéo pour découvrir les articles.",
    "Annonces officielles en temps réel et alertes push sur vos messages et réservations."
  ]
};
