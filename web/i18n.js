const english = new Map([
  ["Lignes de constellation", "Constellation lines"],
  ["Annotations astrométriques", "Astrometric annotations"],
  ["Résolution astrométrique requise", "Astrometric solution required"],
  ["Amas d’Hercule", "Hercules Cluster"],
  ["Ascension droite", "Right ascension"],
  ["Déclinaison", "Declination"],
  ["Position du catalogue. L’objet peut être trop faible pour être visible sur la photo.", "Catalogue position. The object can be too faint to see in the photo."],
  ["Objet céleste", "Sky object"],
  ["Région H II", "H II region"],
  ["Association stellaire", "Stellar association"],
  ["Nuage stellaire", "Star cloud"],
  ["Nébuleuse par réflexion", "Reflection nebula"],
  ["Nébuleuse bipolaire", "Bipolar nebula"],
  ["Nébuleuse en émission", "Emission nebula"],
  ["Amas", "Star cluster"],
  ["Activer le mode Meta Quest","Enter Meta Quest mode"], ["Activer le mode Google Cardboard","Enter Google Cardboard mode"],
  ["Quitter Cardboard","Exit Cardboard"],
  ["Ouvre l’atlas en HTTPS sur un téléphone avec capteur de mouvement. Autorise le mouvement dans le navigateur.","Open the atlas over HTTPS on a phone with a motion sensor. Allow motion access in the browser."],
  ["Astrométrie","Astrometry"], ["Annotations indisponibles.","Annotations unavailable."],
  ["Aide","Help"], ["À propos","About"],
  ["Auteur","Author"], ["Année","Year"],
  ["Logiciel original : GPL-3.0-only.","Original software: GPL-3.0-only."],
  ["Photographies du Seestar : Steve Prud’Homme conserve ses droits.","Seestar photos: Steve Prud’Homme retains the rights."],
  ["Panorama : Axel Mellinger, distribué avec Stellarium. Étoiles : Hipparcos–Gaia et Stellarium.","Panorama: Axel Mellinger, distributed with Stellarium. Stars: Hipparcos–Gaia and Stellarium."],
  ["Cartes DSS2 : STScI/NASA, traitement CDS, diffusion ESA.","DSS2 maps: STScI/NASA, processed by CDS and served by ESA."],
  ["Lire la licence du logiciel","Read the software licence"], ["Sources et conditions des données","Data sources and terms"],
  ["Afficher la suite","Show more"], ["Catalogue indisponible","Catalogue unavailable"], ["objets","objects"], ["Objet du catalogue","Catalogue object"],
  [" au total · "," total · "], [" par pose"," per exposure"],
  ["Manuel","Handbook"],
  ["Dans le navigateur Meta Quest, ouvrez cette page et choisissez l’icône du casque Meta Quest.","Open this page in Meta Quest Browser and select the Meta Quest headset icon."],
  ["Calques","Layers"],
  ["Calques célestes","Sky layers"],
  ["Fond de référence","Reference sky"],
  ["Bleu-gris · Axel Mellinger / Stellarium · étoiles Hipparcos–Gaia","Blue-grey · Axel Mellinger / Stellarium · Hipparcos–Gaia stars"],
  ["Photographies HD DSS2 en ligne","Online high-resolution DSS2 images"],
  ["DSS2 au zoom","Zoom in to see DSS2"],
  ["Digitized Sky Survey · STScI/NASA · traitement CDS","Digitized Sky Survey · STScI/NASA · processed by CDS"],
  ["Cadres turquoise · photos du Seestar S50","Turquoise outlines · Seestar S50 photos"],
  ["Méridiens · toutes les 1 h d’AD","Meridians · every hour of right ascension"],
  ["Parallèles · tous les 10° de déclinaison","Parallels · every 10° of declination"],
  ["Repérer Polaris","Find Polaris"],
  ["Méridiens","Meridians"],
  ["Parallèles","Parallels"],
  ["Méridiens d’ascension droite, espacés de 1 h","Meridians at intervals of one hour of right ascension"],
  ["Parallèles de déclinaison, espacés de 10°","Parallels at intervals of 10° of declination"],
  ["Mode VR","VR mode"],
  ["Catalogue","Catalogue"],
  ["Mes observations","My observations"],
  ["Messier · 110 objets","Messier · 110 objects"],
  ["Chargement…","Loading…"],
  ["Rechercher une cible","Search for a target"],
  ["Rechercher une cible…","Search for a target…"],
  ["Cibles photographiées","Photographed targets"],
  ["Opacité des photos S50","S50 photo opacity"],
  ["Rapport d’importation","Import report"],
  ["Voûte céleste interactive","Interactive sky"],
  ["CHAMP OBSERVÉ","FIELD OF VIEW"],
  ["Voûte céleste","Sky dome"],
  ["Suivre les mouvements","Track motion"],
  ["Autorisez les mouvements ou faites glisser le ciel avec le doigt.","Allow motion access or drag the sky with one finger."],
  ["Recentrer","Centre on target"],
  ["Élargir le champ","Zoom out"],
  ["Resserrer le champ","Zoom in"],
  ["Laval · horizon local","Laval · local horizon"],
  ["Fermer","Close"],
  ["Le fond de référence est indisponible.","The reference sky is unavailable."],
  ["Aucune observation de Polaris dans cet atlas.","This atlas has no observation of Polaris."],
  ["Une photographie est illisible.","A photo could not be read."],
  ["Choisir une observation","Choose an observation"],
  ["Date inconnue","Unknown date"],
  [" · Cercle or : position Hipparcos"," · Gold circle marks the Hipparcos position"],
  [" prises"," exposures"],
  [" prise"," exposure"],
  ["Aucune cible correspondante.","No matching targets."],
  ["Ouvrir dans le casque","Open in the headset"],
  ["Branche le Meta Quest en USB en mode développeur et autorise le débogage dans le casque.","Enable developer mode on the Meta Quest, connect it by USB and allow debugging in the headset."],
  ["Sur le PC, lance Connecter-Quest.cmd, puis ouvre http://localhost:8765 dans Meta Quest Browser. Choisis une cible et choisis l’icône du casque Meta Quest.","On the PC, run Connecter-Quest.cmd. Open http://localhost:8765 in Meta Quest Browser, choose a target and select the Meta Quest headset icon."],
  ["Mode VR indisponible","VR mode unavailable"],
  ["Plaques DSS2 au zoom (champ de 40° ou moins)","Zoom to a field of 40° or less to see DSS2 plates"],
  ["Fond local","Local sky background"],
  ["DSS2 indisponible · fond local actif","DSS2 unavailable · showing the local sky"],
  ["DSS2 · plaques photographiques","DSS2 · photographic plates"],
  ["Chargement des plaques DSS2…","Loading DSS2 plates…"],
  ["Tuile incomplète","Incomplete tile"],
  [" prise S50"," S50 exposure"],
  [" prises S50"," S50 exposures"],
  ["Repère du catalogue","Catalogue marker"],
  [" · Repère du catalogue"," · Catalogue marker"],
  ["Aucun objet Messier correspondant.","No matching Messier objects."],
  ["WebGL est indisponible. Active l’accélération graphique dans le navigateur.","WebGL is unavailable. Enable graphics acceleration in your browser."],
  ["Lance Lancer.cmd pour importer les photos.","Run Lancer.cmd to import photos."],
  [" cibles · "," targets · "],
  [" prises écartées après le filtrage des dossiers."," exposures excluded after folder filtering."],
  [" prises admises sans projection."," eligible exposures without a projection."],
  ["Catalogue Messier indisponible.","Messier catalogue unavailable."],
  ["Objets du catalogue Messier","Messier catalogue objects"],
  ["Catalogue Messier","Messier catalogue"],
  ["110 objets · M 1 à M 110","110 objects · M 1 to M 110"],
  ["Aucune photographie admissible avec une solution WCS.","No eligible photos with a WCS solution."],
  ["Nuage stellaire","Star cloud"],
  ["Nébuleuse planétaire","Planetary nebula"],
  ["Amas ouvert","Open cluster"],
  ["Amas globulaire","Globular cluster"],
  ["Nébuleuse","Nebula"],
  ["Rémanent de supernova","Supernova remnant"],
  ["Amas et nébuleuse","Cluster and nebula"],
  ["Étoile","Star"],
  ["Étoile triple","Triple star"],
  ["Galaxie","Galaxy"],
  ["Étoile double","Double star"],
  ["Astérisme","Asterism"],
  ["Nébuleuse obscure","Dark nebula"],
  ["WCS incomplet","Incomplete WCS"],
  ["Échelle WCS absente","Missing WCS scale"],
  ["WCS céleste absent","Missing celestial WCS"],
  ["Projection WCS invalide","Invalid WCS projection"],
  ["Dimensions JPEG et WCS incompatibles","JPEG and WCS dimensions do not match"],
  ["Solution WCS absente","Missing WCS solution"]
]);

const languageKey = "rebuild-the-sky-language";
const picker = document.getElementById("language");
const pageUrl = new URL(location.href);
const requestedLanguage = pageUrl.searchParams.get("lang");
const language = ["fr", "en"].includes(requestedLanguage)
  ? requestedLanguage
  : (localStorage.getItem(languageKey) === "en" ? "en" : "fr");
export function t(value) {
  return language === "en" ? english.get(value) ?? value : value;
}

document.documentElement.lang = language === "en" ? "en-CA" : "fr-CA";
document.getElementById("manual-link").href = "manual/" + language + ".html";
picker.value = language;
picker.addEventListener("change", () => {
  localStorage.setItem(languageKey, picker.value);
  if (pageUrl.searchParams.has("lang")) {
    pageUrl.searchParams.set("lang", picker.value);
    history.replaceState(null, "", pageUrl);
  }
  location.reload();
});
if (language === "en") {
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    const label = node.data.trim();
    if (english.has(label)) node.data = node.data.replace(label, t(label));
  }
  for (const attribute of ["title", "aria-label", "placeholder"]) {
    for (const element of document.querySelectorAll("[" + attribute + "]")) {
      element.setAttribute(attribute, t(element.getAttribute(attribute)));
    }
  }
}
