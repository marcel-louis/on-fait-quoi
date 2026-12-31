const DEFAUT = {
  ext: ["Balade en forêt","Tour à vélo","Pique-nique","Marché du coin","Séance de course à pied","Visiter un château","Pétanque","Jardinage"],
  int: ["Soirée jeux de société","Cinéma","Cuisiner une nouvelle recette","Visiter un musée","Lire au calme","Bowling","Appeler un ami","Ranger un tiroir","Dessiner"]
};
const $ = id => document.getElementById(id);
const boutons = document.querySelectorAll("[data-tirer]");
let listes = structuredClone(DEFAUT), dernier = "";

const lire = cle => { try { return JSON.parse(localStorage.getItem(cle)); } catch (e) { return null; } };
function sauver() {
  try { localStorage.setItem("listes", JSON.stringify(listes)); } catch (e) {}
}
const stocke = lire("listes"), ancien = lire("activites");
if (stocke && Array.isArray(stocke.ext) && Array.isArray(stocke.int)) listes = stocke;
else if (Array.isArray(ancien)) {
  // reprend les activités ajoutées dans la version à une seule liste
  const anciennes = ["Séance de sport","Balade en forêt","Tour à vélo","Pique-nique","Marché du coin","Visiter un château"];
  for (const a of ancien)
    if (!anciennes.includes(a) && !DEFAUT.ext.includes(a) && !DEFAUT.int.includes(a)) listes.int.push(a);
  sauver();
}

function afficher(k) {
  $("liste-" + k).replaceChildren(...listes[k].map((a, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    li.textContent = a;
    b.textContent = "Supprimer";
    b.onclick = () => { listes[k].splice(i, 1); sauver(); afficher(k); };
    li.append(b);
    return li;
  }));
}
const hasard = l => l[Math.floor(Math.random() * l.length)];

boutons.forEach(bouton => bouton.onclick = () => {
  const liste = [...listes[bouton.dataset.tirer]];
  if (!liste.length) { $("resultat").textContent = "Cette liste est vide : ajoute une activité."; return; }
  const autres = liste.filter(a => a !== dernier);
  const choix = hasard(autres.length ? autres : liste);
  boutons.forEach(b => b.disabled = true);
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 12;
  (function tourne() {
    if (n-- > 0) { $("resultat").textContent = hasard(liste); setTimeout(tourne, 80); return; }
    $("resultat").textContent = dernier = choix;
    boutons.forEach(b => b.disabled = false);
    navigator.vibrate?.(60);
  })();
});
document.querySelectorAll("[data-ajout]").forEach(f => f.onsubmit = e => {
  e.preventDefault();
  const k = f.dataset.ajout, champ = f.querySelector("input"), v = champ.value.trim();
  if (v) { listes[k].push(v); sauver(); afficher(k); }
  champ.value = "";
});
afficher("ext");
afficher("int");
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
