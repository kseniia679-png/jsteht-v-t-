


// Tehtävä 1: Osallistujalista
const osallistujatLista = document.querySelector("#osallistujat");

function lisaaOsallistuja(tiedot) {
  const li = document.createElement("li");
  li.textContent = `${tiedot.nimi} (${tiedot.kurssi})`;
  osallistujatLista.appendChild(li);
}

// Tehtävä 2 & 5: Tarkemmat virheet ja lähetyspainikkeen tila
const lomake = document.querySelector("#lomake");
const lahetaNappi = lomake.querySelector('button[type="submit"]');
const ilmoitus = document.querySelector("#ilmoitus");

function haeVirheteksti(kentta) {
  const { validity } = kentta;
  if (validity.valid) return "";

  if (kentta.name === "nimi" && validity.valueMissing) {
    return "Nimi on pakollinen.";
  }

  if (kentta.name === "kurssi" && validity.valueMissing) {
    return "Kurssi on pakollinen.";
  }

  if (kentta.name === "email") {
    if (validity.valueMissing) {
      return "Sähköpostiosoite on pakollinen.";
    }
    if (validity.typeMismatch) {
      return "Sähköpostiosoite ei ole kelvollinen.";
    }
  }

  return "Tarkista kentän arvo.";
}

function naytaKentanVirhe(kentta) {
  const virhePaikka = lomake.querySelector(`[data-virhe="${kentta.name}"]`);
  if (virhePaikka) {
    virhePaikka.textContent = haeVirheteksti(kentta);
  }
}

function paivitaLahetysNappi() {
  lahetaNappi.disabled = !lomake.checkValidity();
}

lomake.addEventListener("input", (event) => {
  const kentta = event.target;
  if (kentta.matches("input, select, textarea")) {
    naytaKentanVirhe(kentta);
    paivitaLahetysNappi();
  }
});

lomake.addEventListener("blur", (event) => {
  const kentta = event.target;
  if (kentta.matches("input, select, textarea")) {
    naytaKentanVirhe(kentta);
  }
}, true);

lomake.addEventListener("submit", (event) => {
  event.preventDefault();

  const kentat = lomake.querySelectorAll("input, select, textarea");
  kentat.forEach((kentta) => naytaKentanVirhe(kentta));
  paivitaLahetysNappi();

  if (!lomake.checkValidity()) return;

  const nimi = lomake.elements.nimi.value.trim();
  const email = lomake.elements.email.value.trim();
  const kurssi = lomake.elements.kurssi.value.trim();

  lisaaOsallistuja({ nimi, kurssi });
  ilmoitus.textContent = `Ilmoittautuminen vastaanotettu: ${nimi} (${email}).`;

  lomake.reset();
  paivitaLahetysNappi();
});

// Tehtävä 3 & 4: Tehtävälista lomakkeeksi ja prioriteetti
const tehtavalomake = document.querySelector("#tehtavalomake");
const tehtavalista = document.querySelector("#tehtavalista");
const tehtavat = [];

function lisaaTehtavaRiville(tehtava) {
  const li = document.createElement("li");

  const tekstiSpan = document.createElement("span");
  tekstiSpan.textContent = tehtava.teksti;

  const prioSpan = document.createElement("span");
  prioSpan.className = `prio prio-${tehtava.prioriteetti}`;
  prioSpan.textContent = tehtava.prioriteetti;

  li.append(tekstiSpan, prioSpan);
  tehtavalista.appendChild(li);
}

tehtavalomake.addEventListener("submit", (event) => {
  event.preventDefault();

  const teksti = tehtavalomake.elements.tehtava.value.trim();
  const prioriteetti = tehtavalomake.elements.prioriteetti.value;
  if (!teksti) return;

  const uusiTehtava = { teksti, prioriteetti };
  tehtavat.push(uusiTehtava);
  lisaaTehtavaRiville(uusiTehtava);

  tehtavalomake.reset();
  tehtavalomake.elements.tehtava.focus();
});
