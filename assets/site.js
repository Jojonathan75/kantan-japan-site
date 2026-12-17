// Mémorise la langue choisie ; sur l'accueil français, propose la version anglaise ou espagnole selon le navigateur.
(function () {
  var KEY = "kj-lang";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  document.querySelectorAll("[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () { set(a.getAttribute("data-lang")); });
  });
  var b = document.getElementById("lang-banner");
  if (!b || get()) return;
  var nav = (navigator.language || "").slice(0, 2).toLowerCase();
  if (nav !== "en" && nav !== "es") return;
  b.querySelectorAll("[data-for]").forEach(function (s) { s.hidden = s.getAttribute("data-for") !== nav; });
  b.hidden = false;
  b.querySelector("button").addEventListener("click", function () { b.hidden = true; set("fr"); });
})();
