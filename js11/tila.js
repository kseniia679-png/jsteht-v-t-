


// Puhdas tilamoduuli: ei käytä document-oliota lainkaan.

export const lisaa = (tehtavat, teksti, prioriteetti = "normaali") => {
  const siistiTeksti = String(teksti ?? "").trim();
  if (!siistiTeksti) {
    return tehtavat;
  }

  return [
    ...tehtavat,
    {
      id: crypto.randomUUID(),
      teksti: siistiTeksti,
      prioriteetti,
      tehty: false,
      luotu: Date.now(),
    },
  ];
};

export const vaihdaTehty = (tehtavat, id) =>
  tehtavat.map((t) => (t.id === id ? { ...t, tehty: !t.tehty } : t));

export const poista = (tehtavat, id) => tehtavat.filter((t) => t.id !== id);

export const poistaTehdyt = (tehtavat) => tehtavat.filter((t) => !t.tehty);

export const paivitaTeksti = (tehtavat, id, uusiTeksti) => {
  const siistiTeksti = String(uusiTeksti ?? "").trim();
  if (!siistiTeksti) {
    return tehtavat;
  }

  return tehtavat.map((t) => (t.id === id ? { ...t, teksti: siistiTeksti } : t));
};

export const suodata = (tehtavat, suodatin) => {
  if (suodatin === "kesken") return tehtavat.filter((t) => !t.tehty);
  if (suodatin === "tehdyt") return tehtavat.filter((t) => t.tehty);
  return tehtavat;
};

export const ryhmittelePrioriteeteittain = (tehtavat) =>
  Object.groupBy(tehtavat, (t) => t.prioriteetti || "normaali");
