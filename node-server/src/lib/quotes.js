const quotes = [
  "No hay bugs, solo características no documentadas.",
  "El programador es un ser que convierte café en código.",
  "Cualquier tecnología suficientemente avanzada es indistinguible de la magia",
  "Un buen programador es alguien que siempre busca la forma de trabajar menos.",
];

function randomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

module.exports = { randomQuote };