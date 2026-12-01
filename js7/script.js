


const syote = document.querySelector("#uusi");
const lisaaNappi = document.querySelector("#lisaa");
const poistaTehdytNappi = document.querySelector("#poista-tehdyt");
const lista = document.querySelector("#tehtavat");
const tila = document.querySelector("#tila");
const malli = document.querySelector("#tehtava-malli");

let tehtavat = [];

function paivitaNakyma() {
  lista.innerHTML = "";

  if (tehtavat.length === 0) {
    tila.textContent = "Ei tehtäviä – lisää ensimmäinen!";
    poistaTehdytNappi.disabled = true;
    return;
  }

  for (const tehtava of tehtavat) {
    const rivi = luoRivi(tehtava);
    lista.appendChild(rivi);
  }

  const jaljella = tehtavat.filter((t) => !t.valmis).length;
  const valmiita = tehtavat.length - jaljella;
  tila.textContent = `Tehtäviä yhteensä: ${tehtavat.length} (valmiina: ${valmiita}, kesken: ${jaljella})`;
  poistaTehdytNappi.disabled = valmiita === 0;
}

function luoRivi(tehtava) {
  const klooni = malli.content.cloneNode(true);
  const li = klooni.querySelector(".tehtava");
  const checkbox = klooni.querySelector(".valmis-checkbox");
  const teksti = klooni.querySelector(".tehtava-teksti");
  const poistaNappi = klooni.querySelector(".poista-nappi");

  teksti.textContent = tehtava.teksti;
  checkbox.checked = tehtava.valmis;

  if (tehtava.valmis) {
    li.classList.add("valmis");
  }

  checkbox.addEventListener("change", () => {
    tehtava.valmis = checkbox.checked;
    paivitaNakyma();
  });

  poistaNappi.addEventListener("click", () => {
    tehtavat = tehtavat.filter((t) => t.id !== tehtava.id);
    paivitaNakyma();
  });

  return klooni;
}

function lisaaTehtava() {
  const teksti = syote.value.trim();
  if (!teksti) {
    syote.focus();
    return;
  }

  tehtavat.push({
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    teksti,
    valmis: false
  });

  syote.value = "";
  syote.focus();
  paivitaNakyma();
}

function poistaTehdyt() {
  tehtavat = tehtavat.filter((t) => !t.valmis);
  paivitaNakyma();
}

lisaaNappi.addEventListener("click", lisaaTehtava);

syote.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    lisaaTehtava();
  }
});

poistaTehdytNappi.addEventListener("click", poistaTehdyt);

paivitaNakyma();
