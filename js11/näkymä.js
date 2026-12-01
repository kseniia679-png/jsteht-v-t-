


const PRIORITEETTI_JARJESTYS = ["korkea", "normaali", "matala"];

export function piirra(lista, tehtavat, malli) {
  lista.textContent = "";

  tehtavat.forEach((tehtava) => {
    const klooni = malli.content.cloneNode(true);
    const rivi = klooni.querySelector(".tehtava-rivi");
    const ruutu = klooni.querySelector(".tehtava-ruutu");
    const tekstiSpan = klooni.querySelector(".tehtava-teksti");
    const prioMerkki = klooni.querySelector(".prio-merkki");

    rivi.dataset.id = tehtava.id;
    rivi.classList.toggle("valmis", tehtava.tehty);

    ruutu.checked = tehtava.tehty;
    tekstiSpan.textContent = tehtava.teksti;

    prioMerkki.textContent = tehtava.prioriteetti;
    prioMerkki.classList.add(`prio-${tehtava.prioriteetti}`);

    lista.appendChild(klooni);
  });
}

export function piirraRyhmiteltyna(sailio, ryhmat) {
  sailio.textContent = "";

  const avaimet = [
    ...PRIORITEETTI_JARJESTYS.filter((k) => ryhmat[k]?.length),
    ...Object.keys(ryhmat).filter((k) => !PRIORITEETTI_JARJESTYS.includes(k)),
  ];

  if (avaimet.length === 0) {
    const tyhja = document.createElement("p");
    tyhja.textContent = "Ei näytettäviä tehtäviä.";
    sailio.appendChild(tyhja);
    return;
  }

  avaimet.forEach((prioriteetti) => {
    const kortti = document.createElement("section");
    kortti.className = "ryhma-kortti";

    const otsikko = document.createElement("h3");
    otsikko.textContent = `${prioriteetti} (${ryhmat[prioriteetti].length})`;

    const ul = document.createElement("ul");
    ryhmat[prioriteetti].forEach((tehtava) => {
      const li = document.createElement("li");
      li.textContent = `${tehtava.tehty ? "✓ " : ""}${tehtava.teksti}`;
      ul.appendChild(li);
    });

    kortti.append(otsikko, ul);
    sailio.appendChild(kortti);
  });
}

export function paivitaSuodatinNapit(napit, valittuSuodatin) {
  napit.forEach((nappi) => {
    nappi.classList.toggle("aktiivinen", nappi.dataset.suodatin === valittuSuodatin);
  });
}

export function paivitaMaara(elementti, maara, suodatin) {
  elementti.textContent = `Tehtäviä (${suodatin}): ${maara}`;
}
