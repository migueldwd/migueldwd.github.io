// Referencias DOM
const baloncestoCard = document.getElementById('baloncesto-card');
const futbolCard = document.getElementById('futbol-card');
const formSection = document.getElementById('form-section');
const formTitle = document.getElementById('form-title');
const sportForm = document.getElementById('sport-form');
const posicionSelect = document.getElementById('posicion');
const resultSection = document.getElementById('result-section');
const resultContent = document.getElementById('result-content');

let selectedSport = null;

const posiciones = {
  baloncesto: [
    'Base', 'Escolta', 'Alero', 'Ala-pívot', 'Pívot'
  ],
  futbol: [
    'Portero', 'Defensa Central', 'Lateral Derecho', 'Lateral Izquierdo',
    'Centrocampista Defensivo', 'Centrocampista Ofensivo', 'Extremo Derecho',
    'Extremo Izquierdo', 'Delantero Centro'
  ]
};

const zapatillasRecomendadas = {
  baloncesto: {
    marca: {
      Nike: 'Nike Air Zoom Freak 3',
      Adidas: 'Adidas Harden Vol. 5',
      UnderArmour: 'Under Armour Curry 8',
      default: 'Nike Air Zoom Freak 3'
    },
    imagenes: {
      'Nike Air Zoom Freak 3': 'https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/35a76087-2e4d-42f2-b87e-e0c565d60c99/air-zoom-freak-3-basketball-shoes-T3N9pW.png',
      'Adidas Harden Vol. 5': 'https://assets.adidas.com/images/h_840,f_auto,q_auto:sensitive,fl_lossy/4b54f70e7b5a4411b4e8ab7e011cc5f6_9366/Harden_Vol_5_Basketball_Shoes_White_FW6376_01_standard.jpg',
      'Under Armour Curry 8': 'https://underarmour.scene7.com/is/image/Underarmour/3024232-100_DEFAULT?qlt=80&wid=700&fmt=webp',
    }
  },
  futbol: {
    marca: {
      Nike: 'Nike Mercurial Vapor 15',
      Adidas: 'Adidas Predator Freak',
      Puma: 'Puma Future Z',
      default: 'Nike Mercurial Vapor 15'
    },
    imagenes: {
      'Nike Mercurial Vapor 15': 'https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/fd7a07ac-f0ee-44e2-90f8-2ef8b07f37f8/mercurial-vapor-15-elite-fg-futbol-boot-VxGzXr.png',
      'Adidas Predator Freak': 'https://assets.adidas.com/images/w_600,f_auto,q_auto/6f5c119594a04799b7e5ab380147a36c_9366/Predator_Freak_FG_Football_Boots_White_FW9273_01_standard.jpg',
      'Puma Future Z': 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/106370/01/sv01/fnd/PNA/fmt/png',
    }
  }
};

const ejercicios = {
  baloncesto: {
    conBalon: [
      'Dribbling entre conos: Mejora el control del balón y la agilidad.',
      'Tiros en suspensión desde diferentes posiciones: Desarrolla la precisión y el tiro en salto.',
      'Pases rápidos con compañero: Aumenta la velocidad y precisión en el pase.'
    ],
    gimnasio: [
      'Sentadillas con barra: Fortalece las piernas y mejora el salto.',
      'Press de banca: Aumenta la fuerza del tren superior para proteger el balón.',
      'Entrenamiento pliométrico: Incrementa la explosividad y potencia.'
    ]
  },
  futbol: {
    conBalon: [
      'Conducción de balón en zigzag: Mejora el control y la velocidad con el balón.',
      'Tiros a puerta desde varias distancias: Aumenta la potencia y precisión del disparo.',
      'Pases largos y cortos con compañero: Mejora la técnica y la visión de juego.'
    ],
    gimnasio: [
      'Sentadillas con salto: Potencia las piernas y mejora la explosividad.',
      'Peso muerto: Fortalece la cadena posterior y la estabilidad.',
      'Entrenamiento de resistencia cardiovascular: Mejora la capacidad aeróbica para partidos largos.'
    ]
  }
};

const dietas = {
  baloncesto: `
  <strong>Dieta Semanal para Baloncesto:</strong><br>
  <ul>
    <li><strong>Desayuno:</strong> Avena con frutas y nueces, fuente de energía sostenible para todo el día.</li>
    <li><strong>Almuerzo:</strong> Pollo a la plancha con arroz integral y verduras, ayuda a la recuperación muscular.</li>
    <li><strong>Merienda:</strong> Yogur griego con miel y almendras, para mantener niveles de energía.</li>
    <li><strong>Cena:</strong> Pescado azul con quinoa y espárragos, rico en omega-3 para reducir inflamación.</li>
  </ul>
  <p>La hidratación es clave, bebe al menos 2 litros de agua diarios y evita azúcares procesados.</p>
  `,
  futbol: `
  <strong>Dieta Semanal para Fútbol:</strong><br>
  <ul>
    <li><strong>Desayuno:</strong> Pan integral con aguacate y huevo, aporte de grasas saludables y proteínas.</li>
    <li><strong>Almuerzo:</strong> Pasta integral con salsa de tomate natural y carne magra, para energía y recuperación.</li>
    <li><strong>Merienda:</strong> Batido de frutas con proteína, ideal para la recuperación post-entrenamiento.</li>
    <li><strong>Cena:</strong> Ensalada variada con legumbres y aceite de oliva, para mantener la energía y fortalecer el sistema inmune.</li>
  </ul>
  <p>Evita alimentos procesados y mantente siempre bien hidratado durante el día.</p>
  `
};

// Función para mostrar las posiciones según el deporte
function cargarPosiciones(sport) {
  posicionSelect.innerHTML = '';
  posiciones[sport].forEach(pos => {
    const option = document.createElement('option');
    option.value = pos;
    option.textContent = pos;
    posicionSelect.appendChild(option);
  });
}

// Función para mostrar el formulario cuando se elige un deporte
function mostrarFormulario(sport) {
  selectedSport = sport;
  formTitle.textContent = sport === 'baloncesto' ? 'Formulario Baloncesto' : 'Formulario Fútbol';
  cargarPosiciones(sport);
  formSection.classList.remove('hidden');
  resultSection.classList.add('hidden');
  resultContent.innerHTML = '';
  window.scrollTo({ top: formSection.offsetTop, behavior: 'smooth' });
}

// Función para crear la recomendación de zapatillas y entrenamiento
function crearRecomendacion(data) {
  const { edad, altura, peso, posicion, marcaZap } = data;

  // Zapatilla recomendada:
  const marcaUser = marcaZap.trim() || 'default';
  const zapatillaMarcaObj = zapatillasRecomendadas[selectedSport].marca;
  const zapatillaName = zapatillaMarcaObj[marcaUser] || zapatillaMarcaObj.default;
  const imgZapatilla = zapatillasRecomendadas[selectedSport].imagenes[zapatillaName];

  // Explicación de la zapatilla:
  let zapatillaExp = '';
  if (selectedSport === 'baloncesto') {
    zapatillaExp = `
      <p>Para un jugador de baloncesto que juega en la posición de <strong>${posicion}</strong>, la zapatilla <strong>${zapatillaName}</strong> es ideal por su gran amortiguación, soporte lateral y tracción en la cancha. 
      Esta zapatilla mejora la estabilidad en cambios rápidos de dirección y brinda comodidad en saltos frecuentes.</p>
    `;
  } else {
    zapatillaExp = `
      <p>En fútbol, la zapatilla <strong>${zapatillaName}</strong> recomendada para la posición <strong>${posicion}</strong> ofrece un ajuste excelente, buena tracción y ligereza para máxima velocidad y control del balón en el campo.</p>
    `;
  }

  // Qué mejorar:
  const mejoras = selectedSport === 'baloncesto'
    ? `<p>Basado en tus datos, te recomendamos trabajar la explosividad y la resistencia cardiovascular para mejorar tu rendimiento general. Además, cuidar tu alimentación potenciará tu recuperación.</p>`
    : `<p>Es importante mejorar la agilidad y la fuerza funcional, especialmente en piernas y core, para potenciar tus habilidades en la posición ${posicion}.</p>`;

  // Ejercicios:
  const ejerciciosConBalon = ejercicios[selectedSport].conBalon.map(ej => `<li>${ej}</li>`).join('');
  const ejerciciosGym = ejercicios[selectedSport].gimnasio.map(ej => `<li>${ej}</li>`).join('');

  // Dieta:
  const dieta = dietas[selectedSport];

  // Imagen jugador destacado:
  const imgJugador = selectedSport === 'baloncesto'
    ? 'https://upload.wikimedia.org/wikipedia/commons/7/7a/LeBron_James_Lakers.jpg'
    : 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg';

  // HTML resultado:
  return `
    <div>
      <img src="${imgJugador}" alt="${selectedSport === 'baloncesto' ? 'LeBron James' : 'Cristiano Ronaldo'}" class="result-img" />
      <h3>Recomendación de Zapatillas</h3>
      <p>Marca actual: <strong>${marcaZap.trim() || 'No especificada'}</strong></p>
      ${zapatillaExp}
      <img src="${imgZapatilla}" alt="${zapatillaName}" class="result-img" style="max-width:300px;"/>
      ${mejoras}
      <h3>Ejercicios con balón</h3>
      <ul>${ejerciciosConBalon}</ul>
      <h3>Ejercicios en gimnasio</h3>
      <ul>${ejerciciosGym}</ul>
      <h3>Plan de dieta semanal</h3>
      ${dieta}
    </div>
  `;
}

// Eventos
baloncestoCard.querySelector('button').addEventListener('click', () => mostrarFormulario('baloncesto'));
futbolCard.querySelector('button').addEventListener('click', () => mostrarFormulario('futbol'));

sportForm.addEventListener('submit', e => {
  e.preventDefault();
  const formData = {
    edad: sportForm.edad.value,
    altura: sportForm.altura.value,
    peso: sportForm.peso.value,
    posicion: sportForm.posicion.value,
    marcaZap: sportForm['marca-zap'].value
  };

  const recomendacionHTML = crearRecomendacion(formData);
  resultContent.innerHTML = recomendacionHTML;
  resultSection.classList.remove('hidden');
  window.scrollTo({ top: resultSection.offsetTop, behavior: 'smooth' });
});
