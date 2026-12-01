


import { lataa, tallenna, lataaSuodatin, tallennaSuodatin } from "./tallennus.js";
import * as tila from "./tila.js";
import {
  piirra,
  piirraRyhmiteltyna,
  paivitaSuodatinNapit,
  paivitaMaara,
} from "./nakyma.js";

const lista = document.querySelector("#tehtavat");
const ryhmiteltyNakyma = document.querySelector("#ryhmitelty-nakyma");
const malli = document.querySelector("#tehtava-malli");
const lomake = document.querySelector("#lomake");
const lomakeVirhe = document.querySelector("#lomake-virhe");
const maaraTeksti = document.querySelector("#maara-teksti");
const suodatinNapit = document.querySelectorAll(".suodatin-nappi");
const nakymavaihtoNappi = document.querySelector("#näkymäVaihto");
const poistaTehdytNappi = document.querySelector("#poistaTehdyt");
const dialogi = document.querySelector("#varmistus");
const vinkkiTeksti = document.querySelector("#vinkki-teksti");

let tehtavat = lataa();
let suodatin = lataaSuodatin();
let onRyhmitelty = false;

function paivita(uudet) {
  tehtavat = uudet;
  tallenna(tehtavat);
  renderoi();
}

function renderoi() {
  const suodatetut = tila.suodata(tehtavat, suodatin);
  paivitaSuodatinNapit(suodatinNapit, suodatin);
  paivitaMaara(maaraTeksti, suodatetut.length, suodatin);

  if (onRyhmitelty) {
    lista.classList.add("piilotettu");
    ryhmiteltyNakyma.classList.remove("piilotettu");
    piirraRyhmiteltyna(ryhmiteltyNakyma, tila.ryhmittelePrioriteeteittain(suodatetut));
  } else {
    ryhmiteltyNakyma.classList.add("piilotettu");
    lista.classList.remove("piilotettu");
    piirra(lista, suodatetut, malli);
  }
}

// Vaatimus 2: Lomake ja virheilmoitus
lomake.addEventListener("submit", (event) => {
  event.preventDefault();

  const { teksti, prioriteetti } = Object.fromEntries(new FormData(lomake));
  const siistiTeksti = String(teksti ?? "").trim();

  if (!siistiTeksti) {
    lomakeVirhe.textContent = "Kirjoita tehtävän kuvaus ennen lisäämistä.";
    lomake.elements.teksti.focus();
    return;
  }

  lomakeVirhe.textContent = "";
  paivita(tila.lisaa(tehtavat, siistiTeksti, prioriteetti));
  lomake.reset();
});

lomake.elements.teksti.addEventListener("input", () => {
  if (lomake.elements.teksti.value.trim()) {
    lomakeVirhe.textContent = "";
  }
});

// Vaatimus 3: Suodatus
suodatinNapit.forEach((nappi) => {
  nappi.addEventListener("click", () => {
    suodatin = nappi.dataset.suodatin;
    tallennaSuodatin(suodatin);
    renderoi();
  });
});

// Toiminnot listalla: poisto ja valmiiksi merkitseminen
lista.addEventListener("click", (event) => {
  const id = event.target.closest("li")?.dataset.id;
  if (!id) return;

  if (event.target.dataset.toiminto === "poista") {
    paivita(tila.poista(tehtavat, id));
  } else if (event.target.type === "checkbox") {
    paivita(tila.vaihdaTehty(tehtavat, id));
  }
});

// Lisätehtävä B: Muokkaus kaksoisklikkaamalla (Enter tallentaa, Escape peruu)
lista.addEventListener("dblclick", (event) => {
  const tekstiSpan = event.target.closest(".tehtava-teksti");
  const rivi = event.target.closest("li");
  if (!tekstiSpan || !rivi) return;

  const id = rivi.dataset.id;
  const vanhaTeksti = tekstiSpan.textContent;

  const syote = document.createElement("input");
  syote.type = "text";
  syote.className = "muokkaus-kentta";
  syote.value = vanhaTeksti;
  syote.maxLength = 80;

  let valmis = false;

  const peruuta = () => {
    if (valmis) return;
    valmis = true;
    syote.replaceWith(tekstiSpan);
  };

  const tallennaMuutos = () => {
    if (valmis) return;
    valmis = true;
    const uusi = syote.value.trim();
    if (uusi && uusi !== vanhaTeksti) {
      paivita(tila.paivitaTeksti(tehtavat, id, uusi));
    } else {
      syote.replaceWith(tekstiSpan);
    }
  };

  syote.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      tallennaMuutos();
    } else if (e.key === "Escape") {
      e.preventDefault();
      peruuta();
    }
  });

  syote.addEventListener("blur", tallennaMuutos);

  tekstiSpan.replaceWith(syote);
  syote.focus();
  syote.select();
});

// Vaatimus 5: Varmistusdialogi
poistaTehdytNappi.addEventListener("click", () => {
  dialogi.showModal();
});

dialogi.addEventListener("close", () => {
  if (dialogi.returnValue === "ok") {
    paivita(tila.poistaTehdyt(tehtavat));
  }
});

// Lisätehtävä C: Ryhmittely Object.groupBy()-metodilla
nakymavaihtoNappi.addEventListener("click", () => {
  onRyhmitelty = !onRyhmitelty;
  nakymavaihtoNappi.textContent = onRyhmitelty
    ? "Tavallinen listanäkymä"
    : "Ryhmittele prioriteetin mukaan";
  renderoi();
});

// Lisätehtävä A: Päivän vinkki tiedostosta vinkit.json
async function lataaPaivanVinkki() {
  vinkkiTeksti.textContent = "Ladataan vinkkiä...";
  try {
    const vastaus = await fetch("./vinkit.json");
    if (!vastaus.ok) {
      throw new Error(`HTTP ${vastaus.status}`);
    }
    const vinkit = await vastaus.json();
    if (!Array.isArray(vinkit) || vinkit.length === 0) {
      throw new Error("Tyhjä vinkkilista");
    }
    const indeksi = Math.floor(Math.random() * vinkit.length);
    vinkkiTeksti.textContent = vinkit[indeksi];
  } catch {
    vinkkiTeksti.textContent = "Vinkkiä ei saatu ladattua juuri nyt.";
  }
}

lataaPaivanVinkki();
renderoi();