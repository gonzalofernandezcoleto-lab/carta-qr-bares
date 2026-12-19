// ====== EDITA SOLO ESTE ARCHIVO PARA CADA CLIENTE ======
const NEGOCIO = {
  nombre: "Bar El Rincón",
  lema: "Tapas caseras desde 1998",
  color: "#c0392b",        // color principal de la marca
  whatsapp: "34600000000", // número con prefijo, sin + ni espacios
  telefono: "600 000 000",
  direccion: "Calle Mayor 12, Madrid",
  mapa: "https://maps.google.com/?q=Calle+Mayor+12+Madrid",
  horario: "Mar–Dom · 12:00–16:00 y 20:00–00:00",
  instagram: "https://instagram.com/"
};

// Alérgenos (los 14 obligatorios en la UE)
const ALERGENOS = {
  gluten:"🌾", crustaceos:"🦐", huevo:"🥚", pescado:"🐟", cacahuete:"🥜", soja:"🫘", lacteos:"🥛",
  frutos_secos:"🌰", apio:"🥬", mostaza:"🟡", sesamo:"⚪", sulfitos:"🍷", altramuces:"🌼", moluscos:"🦑"
};

const CARTA = [
  { cat: "Tapas", cat_en: "Tapas", platos: [
    { n:"Patatas bravas", en:"Spicy potatoes", p:5.5, d:"Con nuestra salsa brava de la casa", d_en:"With our homemade spicy sauce", a:["huevo"], top:true },
    { n:"Croquetas de jamón (6 uds)", en:"Ham croquettes (6)", p:7.0, d:"Caseras, cremosas por dentro", d_en:"Homemade, creamy inside", a:["gluten","lacteos","huevo"], top:true },
    { n:"Tortilla de patata", en:"Spanish omelette", p:4.5, d:"Jugosa, con o sin cebolla", d_en:"Juicy, with or without onion", a:["huevo"] },
    { n:"Calamares a la andaluza", en:"Fried squid", p:9.5, d:"Con limón y alioli", d_en:"With lemon and aioli", a:["gluten","moluscos","huevo"] }
  ]},
  { cat: "Raciones", cat_en: "Sharing plates", platos: [
    { n:"Pulpo a la gallega", en:"Galician octopus", p:16.0, d:"Con pimentón y aceite de oliva", d_en:"With paprika and olive oil", a:["moluscos"] },
    { n:"Huevos rotos con jamón", en:"Fried eggs with ham and chips", p:11.0, d:"", d_en:"", a:["huevo"] },
    { n:"Ensalada de la casa", en:"House salad", p:8.5, d:"Tomate, ventresca y cebolla", d_en:"Tomato, tuna belly and onion", a:["pescado"], veg:false }
  ]},
  { cat: "Postres", cat_en: "Desserts", platos: [
    { n:"Tarta de queso", en:"Cheesecake", p:5.0, d:"Al horno, estilo cremoso", d_en:"Baked, creamy style", a:["lacteos","huevo","gluten"], top:true },
    { n:"Flan casero", en:"Homemade flan", p:4.0, d:"", d_en:"", a:["lacteos","huevo"] }
  ]},
  { cat: "Bebidas", cat_en: "Drinks", platos: [
    { n:"Caña", en:"Small beer", p:2.0, a:["gluten"] },
    { n:"Copa de vino de la casa", en:"Glass of house wine", p:2.8, a:["sulfitos"] },
    { n:"Refresco", en:"Soft drink", p:2.5, a:[] },
    { n:"Agua", en:"Water", p:1.8, a:[] }
  ]}
];
