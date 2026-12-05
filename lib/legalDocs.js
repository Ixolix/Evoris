import { legal as L, host as H } from "./legal";
import { SITE_NAME as B, SHIPPING_CENTS } from "./site";

const ship = (SHIPPING_CENTS / 100).toFixed(2).replace(".", ",");
const ident = `${B} est exploité par ${L.legalName}, ${L.status}, ${L.address}. SIRET : ${L.siret}. RCS : ${L.rcs}. TVA : ${L.vat}. E-mail : ${L.email}. Téléphone : ${L.phone}.`;

export const docSlugs = ["mentions-legales", "cgv", "confidentialite", "retours"];

export function getDoc(slug) {
  const d = {
    "mentions-legales": { title: "Mentions légales", s: [
      ["Éditeur du site", [ident, `Directeur de la publication : ${L.director}.`]],
      ["Hébergeur", [`${H.name}, ${H.address} — ${H.site}.`]],
      ["Propriété intellectuelle", [`Les textes, visuels, logos et la marque ${B} sont protégés. Toute reproduction sans autorisation est interdite.`]],
      ["Données personnelles", ["Le traitement de vos données est décrit dans la politique de confidentialité."]],
      ["Litiges", [`Consommateurs : vous pouvez recourir gratuitement au médiateur de la consommation : ${L.mediator}. Droit français applicable.`]],
    ] },
    cgv: { title: "Conditions générales de vente", s: [
      ["1. Objet", [`Les présentes conditions régissent les ventes à distance de ${B} (${L.legalName}) aux consommateurs. Toute commande implique leur acceptation. Dernière mise à jour : ${L.updated}.`]],
      ["2. Produit", ["Le produit vendu est le Microphone gaming JYX U70 (kit avec bras articulé et filtre anti-pop), décrit sur la page d’accueil."]],
      ["3. Prix", [`Les prix sont indiqués en euros, toutes taxes comprises (TVA : ${L.vat}). Les frais de livraison (${ship} € par commande) sont indiqués avant le paiement. Le prix applicable est celui affiché lors de la commande.`]],
      ["4. Commande", ["Le client ajoute le produit au panier, vérifie sa commande, accepte les présentes conditions, puis valide via le bouton « Commander avec obligation de paiement ». Un e-mail de confirmation est envoyé après le paiement. Nous pouvons refuser une commande pour motif légitime (litige antérieur, anomalie de prix manifeste, stock indisponible)."]],
      ["5. Paiement", ["Le paiement est exigible immédiatement par carte bancaire via Stripe, prestataire de paiement sécurisé. Nous n’avons pas accès à vos données de carte."]],
      ["6. Livraison", [`Livraison dans : France, Belgique, Luxembourg, Allemagne, Espagne, Italie, Pays-Bas. Délai indicatif : ${L.deliveryDays} à compter de la confirmation de commande, et au plus tard 30 jours, sauf accord contraire. En cas de retard, vous pouvez nous écrire (${L.email}) puis, à défaut de livraison dans un nouveau délai raisonnable, résoudre le contrat. À la livraison, vérifiez le colis et signalez toute anomalie sous 7 jours.`]],
      ["7. Droit de rétractation", ["Vous disposez de 14 jours à compter de la réception du produit pour vous rétracter sans motif, en nous le notifiant par e-mail ou via le formulaire type de la page « Retours et rétractation ». Nous remboursons toutes les sommes versées, y compris les frais de livraison initiaux (livraison standard), au plus tard 14 jours après avoir été informés de votre décision, et pouvons différer le remboursement jusqu’à récupération du produit ou preuve de son expédition. Vous renvoyez le produit sous 14 jours après notification ; les frais de retour sont à votre charge. Seule la dépréciation résultant de manipulations autres que celles nécessaires pour vérifier le produit peut engager votre responsabilité."]],
      ["8. Garanties légales", ["Nous répondons des défauts de conformité du produit dans les conditions des articles L.217-3 et suivants du Code de la consommation (garantie légale de conformité de 2 ans, sans frais), ainsi que des vices cachés (articles 1641 et suivants du Code civil). Vous pouvez choisir entre réparation et remplacement du bien non conforme."]],
      ["9. Service client", [`Pour toute question ou réclamation : ${L.email} / ${L.phone}.`]],
      ["10. Données personnelles", ["Voir la politique de confidentialité."]],
      ["11. Médiation et droit applicable", [`En cas de litige, vous pouvez recourir gratuitement au médiateur de la consommation : ${L.mediator}. Les présentes conditions sont soumises au droit français ; vous conservez le bénéfice des dispositions protectrices du pays où vous résidez.`]],
    ] },
    confidentialite: { title: "Politique de confidentialité", s: [
      ["Responsable du traitement", [`${L.legalName}, ${L.address} — ${L.email}.`]],
      ["Données collectées", ["Identité, adresse de livraison, e-mail, téléphone et contenu de la commande, saisis lors du paiement. Les données de carte sont traitées uniquement par Stripe."]],
      ["Finalités et bases légales", ["Exécuter et livrer votre commande (exécution du contrat) ; respecter nos obligations comptables et légales (obligation légale) ; gérer le service client et prévenir la fraude (intérêt légitime)."]],
      ["Destinataires", ["Stripe (paiement), Netlify (hébergement) et nos partenaires chargés de préparer et d’expédier la commande, qui reçoivent uniquement les données nécessaires (nom, adresse, téléphone). Certains sont situés hors de l’Union européenne ; les transferts sont encadrés par des garanties appropriées (clauses contractuelles types ou décision d’adéquation)."]],
      ["Durées de conservation", ["Données de commande : 5 ans après la fin de la relation contractuelle ; pièces comptables : 10 ans ; données de contact sans commande : 3 ans."]],
      ["Vos droits", [`Accès, rectification, effacement, limitation, opposition et portabilité : écrivez-nous à ${L.email}. Vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).`]],
      ["Cookies et stockage local", ["Le site n’utilise aucun traceur publicitaire ni outil de mesure d’audience. Le panier est conservé dans le stockage local de votre navigateur (strictement nécessaire). Stripe peut déposer des cookies techniques lors du paiement."]],
    ] },
    retours: { title: "Retours et rétractation", s: [
      ["Comment se rétracter", [`Vous avez 14 jours après réception pour vous rétracter. Écrivez à ${L.email} en indiquant votre numéro de commande, ou utilisez le formulaire ci-dessous. Nous vous communiquons ensuite l’adresse de retour.`]],
      ["Conditions de retour", ["Renvoyez le produit complet (micro, bras articulé, filtre anti-pop, accessoires et emballage si possible), sous 14 jours après votre notification. Les frais de retour sont à votre charge."]],
      ["Remboursement", ["Dans les 14 jours suivant votre notification, et après réception du produit ou preuve d’expédition, par le même moyen de paiement."]],
      ["Produit défectueux ou non conforme", [`Contactez-nous à ${L.email} avec des photos : nous organisons la réparation, le remplacement ou le remboursement au titre de la garantie légale (voir CGV, article 8).`]],
      ["Formulaire type de rétractation", [`À l’attention de ${L.legalName}, ${L.address}, ${L.email} : Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous. Commandé le / reçu le : ____ . Nom du consommateur : ____ . Adresse du consommateur : ____ . Date et signature (uniquement en cas de notification sur papier) : ____ .`]],
    ] },
  }[slug];
  return d ? { title: d.title, sections: d.s } : null;
}
