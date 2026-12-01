


const lista = document.querySelector("#kirjat");
const tila = document.querySelector("#tila");
const nappi = document.querySelector("#lataa");
const haku = document.querySelector("#haku");
const jarjestys = document.querySelector("#jarjestys");

// Kirjailijoiden syntymävuodet tehtävää 4 varten ilman erillistä JSON-tiedostoa
const kirjailijat = [
  { nimi: "Aleksis Kivi", syntymavuosi: 1834 },
  { nimi: "Väinö Linna", syntymavuosi: 1920 },
  { nimi: "Mika Waltari", syntymavuosi: 1908 },
  { nimi: "Tove Jansson", syntymavuosi: 1914 },
];

let kaikkiKirjat = [];

async function haeJson(osoite) {
  // Vaihda tilapäisesti "kirjaa.json" tehtävässä 1, jos haluat testata 404-virheen
  const vastaus = await fetch(osoite, { signal: AbortSignal.timeout(5000) });

  if (!vastaus.ok) {
    throw new Error(`Haku epäonnistui: ${vastaus.status}`);
  }

  return vastaus.json();
}

function laskeIka(kirja) {
  const tekija = kirjailijat.find((k) => k.nimi === kirja.kirjailija);
  if (!tekija) return null;
  return kirja.vuosi - tekija.syntymavuosi;
}

function naytaKirjat() {
  const hakusana = haku.value.trim().toLowerCase();
  const tapa = jarjestys.value;

  const suodatettu = kaikkiKirjat.filter((kirja) => {
    if (!hakusana) return true;
    return (
      kirja.nimi.toLowerCase().includes(hakusana) ||
      kirja.kirjailija.toLowerCase().includes(hakusana)
    );
  });

  const jarjestetty = suodatettu.toSorted((a, b) => {
    if (tapa === "vuosi") {
      return a.vuosi - b.vuosi;
    }
    return a.nimi.localeCompare(b.nimi, "fi");
  });

  lista.replaceChildren(
    ...jarjestetty.map((kirja) => {
      const li = document.createElement("li");
      const ika = laskeIka(kirja);
      const ikaTeksti = ika !== null ? `, kirjailija ${ika} v` : "";
      li.textContent = `${kirja.nimi} – ${kirja.kirjailija} (${kirja.vuosi}${ikaTeksti})`;
      return li;
    })
  );

  if (kaikkiKirjat.length > 0) {
    tila.textContent = `${jarjestetty.length} kirjaa`;
  }
}

async function lataaKirjat() {
  nappi.disabled = true;
  tila.textContent = "Ladataan…";

  try {
    const [kirjat] = await Promise.all([haeJson("kirjat.json")]);
    kaikkiKirjat = kirjat;
    naytaKirjat();
  } catch (virhe) {
    lista.replaceChildren();
    tila.textContent = "Kirjojen lataus epäonnistui.";
    console.error(virhe);
  } finally {
    nappi.disabled = false;
  }
}

nappi.addEventListener("click", lataaKirjat);
haku.addEventListener("input", naytaKirjat);
jarjestys.addEventListener("change", naytaKirjat);

// Tehtävä 5: lataa tiedot automaattisesti sivun avautuessa ylätason await-sanalla
await lataaKirjat();
