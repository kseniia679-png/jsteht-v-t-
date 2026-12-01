


const TEHTAVAT_AVAIN = "osa9_tehtavat";
const TEEMA_AVAIN = "osa9_teema";
const LUONNOS_AVAIN = "osa9_tehtava_luonnos";

const tehtavalomake = document.querySelector("#tehtavalomake");
const tehtavaSyote = document.querySelector("#tehtava-syote");
const tehtavalista = document.querySelector("#tehtavalista");
const teemaNappi = document.querySelector("#teema-nappi");
const tilaViesti = document.querySelector("#tila-viesti");

let tehtavat = [];

// Tehtävä 1 & 3: Lataus localStoragesta turvallisesti try...catch-rakenteella
function lataaTehtavat() {
  const tallennettu = localStorage.getItem(TEHTAVAT_AVAIN);
  if (!tallennettu) {
    return [];
  }

  try {
    const purettu = JSON.parse(tallennettu);
    return Array.isArray(purettu) ? purettu : [];
  } catch (virhe) {
    console.error("Virhe ladattaessa tehtäviä localStoragesta:", virhe);
    tilaViesti.textContent = "Tallennettu tehtävädata oli virheellinen, aloitettiin puhtaalta pöydältä.";
    return [];
  }
}

function tallennaTehtavat() {
  localStorage.setItem(TEHTAVAT_AVAIN, JSON.stringify(tehtavat));
}

function renderoiLista() {
  tehtavalista.textContent = "";

  tehtavat.forEach((tehtava) => {
    const li = document.createElement("li");
    li.className = "tehtava-rivi";

    const tekstiSpan = document.createElement("span");
    tekstiSpan.textContent = tehtava.teksti;

    const prioSpan = document.createElement("span");
    prioSpan.className = `prio prio-${tehtava.prioriteetti}`;
    prioSpan.textContent = tehtava.prioriteetti;

    li.append(tekstiSpan, prioSpan);
    tehtavalista.appendChild(li);
  });
}

// Lomakkeen lähetys
tehtavalomake.addEventListener("submit", (event) => {
  event.preventDefault();

  const teksti = tehtavaSyote.value.trim();
  const prioriteetti = tehtavalomake.elements.prioriteetti.value;
  if (!teksti) return;

  tehtavat.push({ teksti, prioriteetti });
  tallennaTehtavat();
  renderoiLista();

  tehtavalomake.reset();
  sessionStorage.removeItem(LUONNOS_AVAIN);
  tehtavaSyote.focus();
});

// Tehtävä 2: Muistettu teema localStoragessa
function asetaTeema(onTumma) {
  document.body.classList.toggle("tumma", onTumma);
  localStorage.setItem(TEEMA_AVAIN, onTumma ? "tumma" : "vaalea");
}

const tallennettuTeema = localStorage.getItem(TEEMA_AVAIN);
if (tallennettuTeema === "tumma") {
  asetaTeema(true);
}

teemaNappi.addEventListener("click", () => {
  const onTummaNyt = !document.body.classList.contains("tumma");
  asetaTeema(onTummaNyt);
});

// Tehtävä 5: Keskeneräinen luonnos sessionStorageen
tehtavaSyote.value = sessionStorage.getItem(LUONNOS_AVAIN) ?? "";

tehtavaSyote.addEventListener("input", () => {
  sessionStorage.setItem(LUONNOS_AVAIN, tehtavaSyote.value);
});

// Tehtävä 4: Päivitys toiseen välilehteen storage-tapahtumalla
window.addEventListener("storage", (event) => {
  if (event.key === TEHTAVAT_AVAIN) {
    tehtavat = lataaTehtavat();
    renderoiLista();
  }

  if (event.key === TEEMA_AVAIN) {
    document.body.classList.toggle("tumma", event.newValue === "tumma");
  }
});

// Alustus sivun latautuessa
tehtavat = lataaTehtavat();
renderoiLista();