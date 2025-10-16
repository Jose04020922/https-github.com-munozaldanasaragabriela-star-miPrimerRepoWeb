const outfits = {
  "Lunes": "Jeans claros, blusa blanca y zapatillas cómodas.",
  "Martes": "Falda midi, camiseta básica y chaqueta de mezclilla.",
  "Miércoles": "Pantalón beige, top de color pastel y sandalias.",
  "Jueves": "Vestido floral con accesorios dorados y zapatos planos.",
  "Viernes": "Pantalón negro, crop top y chaqueta de cuero.",
  "Sábado": "Shorts de mezclilla, blusa suelta y tenis blancos.",
  "Domingo": "Vestido largo cómodo y sandalias veraniegas."
};

const dias = Object.keys(outfits);
let indice = 0;

const day = document.getElementById("day");
const outfit = document.getElementById("outfit");
const nextBtn = document.getElementById("next");

nextBtn.addEventListener("click", () => {
  indice = (indice + 1) % dias.length;
  const diaActual = dias[indice];
  day.textContent = diaActual;
  outfit.textContent = outfits[diaActual];
});
