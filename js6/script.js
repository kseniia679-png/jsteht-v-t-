


// 1. Laskuri (ei alle 0)
const nappi = document.querySelector("#nappi");
const nappiMiinus = document.querySelector("#nappi-miinus");
const nappiNollaa = document.querySelector("#nappi-nollaa");
const laskuri = document.querySelector("#laskuri");
let klikkaukset = 0;

function paivitaLaskuri() {
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
}

nappi.addEventListener("click", () => {
  klikkaukset++;
  paivitaLaskuri();
});

nappiMiinus.addEventListener("click", () => {
  if (klikkaukset > 0) {
    klikkaukset--;
    paivitaLaskuri();
  }
});

nappiNollaa.addEventListener("click", () => {
  klikkaukset = 0;
  paivitaLaskuri();
});

// 2. Syöte, kaiku ja merkkilaskuri (max 50)
const syote = document.querySelector("#syote");
const kaiku = document.querySelector("#kaiku");
const merkkilaskuri = document.querySelector("#merkkilaskuri");
const maksimiMerkit = 50;

syote.addEventListener("input", () => {
  const teksti = syote.value;
  kaiku.textContent = teksti;
  merkkilaskuri.textContent = `${teksti.length} / ${maksimiMerkit} merkkiä`;
  merkkilaskuri.classList.toggle("yli-rajan", teksti.length > maksimiMerkit);
});

// 3. Teemanvaihto
const teemaNappi = document.querySelector("#teema-nappi");
teemaNappi.addEventListener("click", () => {
  document.body.classList.toggle("tumma");
});

// 4. Valittu hedelmä (vain yksi kerrallaan)
const lista = document.querySelector("#lista");
const valittuTeksti = document.querySelector("#valittu-teksti");

lista.addEventListener("click", (event) => {
  const kohde = event.target.closest("li");
  if (!kohde) return;

  lista.querySelectorAll("li").forEach((item) => item.classList.remove("valittu"));
  kohde.classList.add("valittu");
  valittuTeksti.textContent = `Valittu: ${kohde.textContent}`;
});

// 5. Pikanäppäimet otsikon fonttikoolle (+, -, 0)
const otsikko = document.querySelector("#otsikko");
const oletusKoko = 32;
let nykyinenKoko = oletusKoko;
otsikko.style.fontSize = `${nykyinenKoko}px`;

document.addEventListener("keydown", (event) => {
  if (document.activeElement === syote) return;

  if (event.key === "+") {
    nykyinenKoko += 2;
    otsikko.style.fontSize = `${nykyinenKoko}px`;
  } else if (event.key === "-" || event.key === "−") {
    if (nykyinenKoko > 12) {
      nykyinenKoko -= 2;
      otsikko.style.fontSize = `${nykyinenKoko}px`;
    }
  } else if (event.key === "0") {
    nykyinenKoko = oletusKoko;
    otsikko.style.fontSize = `${nykyinenKoko}px`;
  }
});
