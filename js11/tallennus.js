


const TEHTAVAT_AVAIN = "loppuprojekti-tehtavat";
const SUODATIN_AVAIN = "loppuprojekti-suodatin";

export function lataa() {
  try {
    const data = JSON.parse(localStorage.getItem(TEHTAVAT_AVAIN));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function tallenna(tehtavat) {
  localStorage.setItem(TEHTAVAT_AVAIN, JSON.stringify(tehtavat));
}

export function lataaSuodatin() {
  const tallennettu = localStorage.getItem(SUODATIN_AVAIN);
  if (tallennettu === "kesken" || tallennettu === "tehdyt") {
    return tallennettu;
  }
  return "kaikki";
}

export function tallennaSuodatin(suodatin) {
  localStorage.setItem(SUODATIN_AVAIN, suodatin);
}