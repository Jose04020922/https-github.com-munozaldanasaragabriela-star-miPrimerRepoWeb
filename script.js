const outfits = {
  "Lunes": "Jeans claros, blusa blanca y zapatillas cómodas.",
  "Martes": "pantalon skinny, camiseta básica y chaqueta de mezclilla.",
  "Miércoles": "Pantalón beige, top de color pastel y sandalias.",
  "Jueves": "Pantalon floral con accesorios dorados y zapatos planos.",
  "Viernes": "Pantalón negro, camiseta y chaqueta de cuero.",
  "Sábado": "Shorts de mezclilla, camisa suelta y tenis blancos.",
  "Domingo": "Jean azul, Camisa y tenis blancos."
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
