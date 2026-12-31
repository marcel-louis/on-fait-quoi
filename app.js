const DEFAUT_INT = ["Soirée jeux de société","Cuisiner une nouvelle recette",
"Lire au calme","Appeler un ami",
"Ranger un tiroir","Dessiner"];
const DEFAUT_EXT = ["Balade en forêt","Cinéma",
"Tour à vélo","Visiter un musée","Pique-nique","Bowling",
"Marché du coin","Séance de sport","Visiter un château"];
const $ = id => document.getElementById(id);
let activites_int = DEFAUT_INT, dernier_int = "";
let activites_ext = DEFAUT_EXT, dernier_ext = "";
try {
  const s_int = JSON.parse(localStorage.getItem("activites_int"));
  if (Array.isArray(s_int)) activites_int = s_int;
} catch (e_int) {}
try {
  const s_ext = JSON.parse(localStorage.getItem("activites_ext"));
  if (Array.isArray(s_ext)) activites_ext = s_ext;
} catch (e_ext) {}

function sauver_int() {
  try { localStorage.setItem("activites_int", JSON.stringify(activites_int)); } catch (e_int) {}
}
function sauver_ext() {
  try { localStorage.setItem("activites_ext", JSON.stringify(activites_ext)); } catch (e_ext) {}
}
function afficher_int() {
  $("liste").replaceChildren(...activites_int.map((a, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    li.textContent = a;
    b.textContent = "Supprimer";
    b.onclick = () => { activites_int = activites_int.filter((_, j) => j !== i); sauver_int(); afficher_int(); };
    li.append(b);
    return li;
  }));
}
function afficher_ext() {
  $("liste").replaceChildren(...activites_ext.map((a, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    li.textContent = a;
    b.textContent = "Supprimer";
    b.onclick = () => { activites_ext = activites_ext.filter((_, j) => j !== i); sauver_ext(); afficher_ext(); };
    li.append(b);
    return li;
  }));
}
const hasard = l => l[Math.floor(Math.random() * l.length)];

$("tirer_int").onclick = () => {
  if (!activites_int.length) { $("resultat").textContent = "La liste est vide : ajoute une activité."; return; }
  // évite de retomber deux fois de suite sur la même
  const autres = activites_int.filter(a => a !== dernier_int);
  const choix = hasard(autres.length ? autres : activites_int);
  $("tirer_int").disabled = true;
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 12;
  (function tourne() {
    if (n-- > 0) { $("resultat").textContent = hasard(activites_int); setTimeout(tourne, 80); return; }
    $("resultat").textContent = dernier_int = choix;
    $("tirer_int").disabled = false;
    navigator.vibrate?.(60);
  })();
};
$("tirer_ext").onclick = () => {
  if (!activites_ext.length) { $("resultat").textContent = "La liste est vide : ajoute une activité."; return; }
  // évite de retomber deux fois de suite sur la même
  const autres = activites_ext.filter(a => a !== dernier_ext);
  const choix = hasard(autres.length ? autres : activites_ext);
  $("tirer_ext").disabled = true;
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 12;
  (function tourne() {
    if (n-- > 0) { $("resultat").textContent = hasard(activites_ext); setTimeout(tourne, 80); return; }
    $("resultat").textContent = dernier_ext = choix;
    $("tirer_ext").disabled = false;
    navigator.vibrate?.(60);
  })();
};
$("ajout_int").onsubmit = e => {
  e.preventDefault();
  const v = $("champ").value.trim();
  if (v) { activites_int = [...activites_int, v]; sauver_int(); afficher_int(); }
  $("champ").value = "";
};
$("ajout_ext").onsubmit = e => {
  e.preventDefault();
  const v = $("champ").value.trim();
  if (v) { activites_ext = [...activites_ext, v]; sauver_ext(); afficher_ext(); }
  $("champ").value = "";
};
afficher_int();
afficher_ext();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
