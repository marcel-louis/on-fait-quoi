const DEFAUT = ["Balade en forêt","Soirée jeux de société","Cinéma","Cuisiner une nouvelle recette",
"Tour à vélo","Visiter un musée","Pique-nique","Lire au calme","Bowling","Appeler un ami",
"Ranger un tiroir","Marché du coin","Dessiner","Séance de sport","Visiter un château"];
const $ = id => document.getElementById(id);
let activites = DEFAUT, dernier = "";
try {
  const s = JSON.parse(localStorage.getItem("activites"));
  if (Array.isArray(s)) activites = s;
} catch (e) {}

function sauver() {
  try { localStorage.setItem("activites", JSON.stringify(activites)); } catch (e) {}
}
function afficher() {
  $("liste").replaceChildren(...activites.map((a, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    li.textContent = a;
    b.textContent = "Supprimer";
    b.onclick = () => { activites = activites.filter((_, j) => j !== i); sauver(); afficher(); };
    li.append(b);
    return li;
  }));
}
const hasard = l => l[Math.floor(Math.random() * l.length)];

$("tirer_int").onclick = () => {
  if (!activites.length) { $("resultat").textContent = "La liste est vide : ajoute une activité."; return; }
  // évite de retomber deux fois de suite sur la même
  const autres = activites.filter(a => a !== dernier);
  const choix = hasard(autres.length ? autres : activites);
  $("tirer_int").disabled = true;
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 12;
  (function tourne() {
    if (n-- > 0) { $("resultat").textContent = hasard(activites); setTimeout(tourne, 80); return; }
    $("resultat").textContent = dernier = choix;
    $("tirer_int").disabled = false;
    navigator.vibrate?.(60);
  })();
};
$("tirer_ext").onclick = () => {
  if (!activites.length) { $("resultat").textContent = "La liste est vide : ajoute une activité."; return; }
  // évite de retomber deux fois de suite sur la même
  const autres = activites.filter(a => a !== dernier);
  const choix = hasard(autres.length ? autres : activites);
  $("tirer_ext").disabled = true;
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 12;
  (function tourne() {
    if (n-- > 0) { $("resultat").textContent = hasard(activites); setTimeout(tourne, 80); return; }
    $("resultat").textContent = dernier = choix;
    $("tirer_ext").disabled = false;
    navigator.vibrate?.(60);
  })();
};
$("ajout").onsubmit = e => {
  e.preventDefault();
  const v = $("champ").value.trim();
  if (v) { activites = [...activites, v]; sauver(); afficher(); }
  $("champ").value = "";
};
afficher();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
