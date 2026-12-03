// =====================================================================
// SOLMÁFORO DREAMS - VERSIÓN CANDIDATA A PRODUCCIÓN (EN PRUEBA LOCAL)
// =====================================================================

const REGIONES = {
    1:  { name: "Arica y Parinacota", lat: -18.4783, lon: -70.3126, biomeLabel: "Morro de Arica" },
    2:  { name: "Iquique (Tarapacá)", lat: -20.2133, lon: -70.1503, biomeLabel: "Playa Cavancha y Torre del Reloj" },
    3:  { name: "Antofagasta",        lat: -23.6509, lon: -70.3975, biomeLabel: "La Portada" },
    4:  { name: "Atacama",            lat: -27.3668, lon: -70.3323, biomeLabel: "Desierto Florido" },
    5:  { name: "Coquimbo",           lat: -29.9027, lon: -71.2519, biomeLabel: "Valle del Elqui" },
    6:  { name: "Valparaíso",         lat: -33.0472, lon: -71.6127, biomeLabel: "Cerros y Bahía" },
    7:  { name: "Región Metropolitana",lat: -33.4489, lon: -70.6693, biomeLabel: "Cordillera y Santiago" },
    8:  { name: "Mostazal (O'Higgins)",lat: -33.9833, lon: -70.7167, biomeLabel: "San Francisco de Mostazal y Viñedos" },
    9:  { name: "Talca (Maule)",      lat: -35.4264, lon: -71.6554, biomeLabel: "Talca · Río Claro y Cordillera" },
    10: { name: "Ñuble",              lat: -36.6063, lon: -72.1023, biomeLabel: "Nevados de Chillán" },
    11: { name: "Biobío",             lat: -36.8201, lon: -73.0444, biomeLabel: "Saltos del Laja" },
    12: { name: "Temuco (Araucanía)", lat: -38.7359, lon: -72.5904, biomeLabel: "Temuco · Cerro Ñielol y Araucarias" },
    13: { name: "Valdivia (Los Ríos)",lat: -39.8142, lon: -73.2459, biomeLabel: "Valdivia · Río Calle-Calle y Torreón" },
    14: { name: "Puerto Varas (Los Lagos)", lat: -41.3195, lon: -72.9854, biomeLabel: "Puerto Varas · Volcán Osorno y Lago" },
    15: { name: "Coyhaique (Aysén)",  lat: -45.5752, lon: -72.0662, biomeLabel: "Coyhaique · La Piedra del Indio" },
    16: { name: "Punta Arenas (Magallanes)", lat: -53.1638, lon: -70.9171, biomeLabel: "Punta Arenas · Estrecho de Magallanes" }
};

let lottieInstance = null;

// ==================== 1. MODAL DE REGIÓN (COMO EN PRODUCCIÓN) ====================
const regionModal = document.getElementById('regionModal');
const regionSelector = document.getElementById('regionSelector');
const confirmRegionBtn = document.getElementById('confirmRegion');
const btnChangeRegion = document.getElementById('btnChangeRegion');

function getSavedRegion() {
    const saved = parseInt(localStorage.getItem("userRegion"), 10);
    return REGIONES[saved] ? saved : null;
}

let currentRegionId = getSavedRegion() || 7;

if (!getSavedRegion()) {
    // Primera visita: abrir modal automáticamente
    regionModal.classList.remove('hidden');
}

btnChangeRegion.addEventListener('click', () => {
    regionSelector.value = String(currentRegionId);
    regionModal.classList.remove('hidden');
});

confirmRegionBtn.addEventListener('click', () => {
    currentRegionId = parseInt(regionSelector.value, 10) || 7;
    localStorage.setItem("userRegion", String(currentRegionId));
    localStorage.setItem("userRegionName", REGIONES[currentRegionId].name);
    regionModal.classList.add('hidden');
    obtenerDatosSolares();
});

// ==================== 2. RELOJ Y AUTO-REFRESCO CADA 15 MIN ====================
let lastApiCallTime = Date.now();
const apiCallInterval = 15 * 60 * 1000;

function updateClock() {
    const now = new Date();
    document.getElementById('horas').textContent = String(now.getHours()).padStart(2, '0');
    document.getElementById('minutos').textContent = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('segundos').textContent = String(now.getSeconds()).padStart(2, '0');

    if (Date.now() - lastApiCallTime >= apiCallInterval) {
        obtenerDatosSolares();
        lastApiCallTime = Date.now();
    }
}
setInterval(updateClock, 1000);
updateClock();

// ==================== 3. 16 PAISAJES ÚNICOS DE CHILE ====================
function renderLandscape(regionId) {
    const container = document.getElementById('landscape-layer');
    const svgs = {
        1: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <rect x="0" y="255" width="1440" height="85" fill="#0284c7" opacity="0.8"/>
            <path fill="#92400e" d="M0,265 L0,115 L290,105 L460,265 Z"/>
            <path fill="#b45309" d="M0,115 L290,105 L245,265 L0,265 Z" opacity="0.7"/>
            <rect x="235" y="45" width="4" height="62" fill="#e2e8f0"/>
            <rect x="239" y="45" width="38" height="12" fill="#1d4ed8"/>
            <rect x="255" y="45" width="22" height="12" fill="#f8fafc"/>
            <rect x="239" y="57" width="38" height="12" fill="#dc2626"/>
            <path fill="#fde68a" d="M350,285 Q750,260 1440,285 L1440,340 L350,340 Z"/>
            <g fill="#166534">
                <path d="M1180,295 Q1195,225 1210,195" stroke="#78350f" stroke-width="8" fill="none"/>
                <path d="M1210,195 Q1170,180 1150,205 M1210,195 Q1195,160 1230,170 M1210,195 Q1250,185 1265,212 M1210,195 Q1225,215 1245,235" stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"/>
            </g>
        </svg>`,
        2: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <!-- Duna Cerro Dragón de fondo -->
            <path fill="#d97706" opacity="0.72" d="M0,255 Q240,120 520,225 T1120,165 L1440,235 L1440,340 L0,340 Z"/>
            <!-- Mar de Playa Cavancha -->
            <rect x="0" y="268" width="1440" height="72" fill="#0284c7" opacity="0.82"/>
            <path fill="#fde68a" d="M0,295 Q480,265 980,295 L1440,285 L1440,340 L0,340 Z"/>
            <!-- Torre del Reloj de Iquique (Plaza Arturo Prat) -->
            <g fill="#f8fafc">
                <rect x="175" y="145" width="38" height="145"/>
                <rect x="169" y="138" width="50" height="12" fill="#cbd5e1"/>
                <polygon points="173,138 194,95 215,138" fill="#b91c1c"/>
                <circle cx="194" cy="168" r="10" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
            </g>
            <!-- Palmeras de Cavancha -->
            <g>
                <path d="M1210,298 Q1225,230 1238,200" stroke="#78350f" stroke-width="7" fill="none"/>
                <path d="M1238,200 Q1200,185 1182,210 M1238,200 Q1225,165 1258,175 M1238,200 Q1278,190 1290,215" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
            </g>
        </svg>`,
        3: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <rect x="0" y="245" width="1440" height="95" fill="#0369a1" opacity="0.85"/>
            <path fill="#78350f" opacity="0.65" d="M980,255 L1120,165 L1300,155 L1440,180 L1440,255 Z"/>
            <path fill="#92400e" d="M510,270 L535,135 L625,105 L825,110 L895,145 L915,270 L815,270 C810,195 765,165 710,165 C655,165 615,195 610,270 Z"/>
            <path fill="#b45309" opacity="0.6" d="M625,105 L730,108 L720,165 C665,165 620,195 610,270 L575,270 L585,155 Z"/>
            <path stroke="#e0f2fe" stroke-width="3" fill="none" opacity="0.65" d="M470,272 Q710,262 950,272"/>
        </svg>`,
        4: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#c2410c" opacity="0.55" d="M0,210 L260,120 L540,195 L860,105 L1180,185 L1440,130 L1440,340 L0,340 Z"/>
            <path fill="#d97706" d="M0,245 Q380,190 780,240 T1440,225 L1440,340 L0,340 Z"/>
            <path fill="#b45309" d="M0,285 Q420,255 960,285 T1440,275 L1440,340 L0,340 Z"/>
            <g>
                <circle cx="150" cy="295" r="5" fill="#e879f9"/><circle cx="195" cy="308" r="4" fill="#facc15"/>
                <circle cx="260" cy="288" r="6" fill="#d946ef"/><circle cx="330" cy="310" r="5" fill="#f472b6"/>
                <circle cx="420" cy="296" r="4" fill="#facc15"/><circle cx="540" cy="312" r="5" fill="#e879f9"/>
                <circle cx="890" cy="302" r="5" fill="#d946ef"/><circle cx="980" cy="290" r="6" fill="#facc15"/>
                <circle cx="1090" cy="310" r="5" fill="#f472b6"/><circle cx="1220" cy="292" r="6" fill="#e879f9"/>
                <circle cx="1320" cy="308" r="4" fill="#facc15"/>
            </g>
        </svg>`,
        5: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#475569" opacity="0.6" d="M0,245 L250,115 L520,205 L820,95 L1120,195 L1440,120 L1440,340 L0,340 Z"/>
            <g fill="#f8fafc">
                <rect x="800" y="72" width="44" height="26"/>
                <path d="M800,72 A22,22 0 0,1 844,72 Z"/>
                <rect x="234" y="96" width="32" height="20"/>
                <path d="M234,96 A16,16 0 0,1 266,96 Z"/>
            </g>
            <g fill="#e2e8f0" opacity="0.9">
                <rect x="115" y="135" width="10" height="80"/>
                <rect x="95" y="152" width="50" height="9"/>
            </g>
            <path fill="#15803d" opacity="0.8" d="M0,265 Q420,215 880,260 T1440,245 L1440,340 L0,340 Z"/>
        </svg>`,
        6: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <rect x="0" y="270" width="1440" height="70" fill="#0369a1" opacity="0.85"/>
            <path fill="#334155" d="M0,275 L0,145 Q220,100 440,175 Q680,95 960,170 Q1200,115 1440,165 L1440,275 Z"/>
            <g>
                <rect x="90" y="160" width="36" height="28" fill="#ef4444"/><rect x="132" y="150" width="42" height="34" fill="#facc15"/>
                <rect x="180" y="165" width="34" height="26" fill="#3b82f6"/><rect x="230" y="145" width="40" height="36" fill="#22c55e"/>
                <rect x="280" y="170" width="38" height="28" fill="#f97316"/><rect x="330" y="158" width="36" height="32" fill="#a855f7"/>
                <rect x="1080" y="155" width="40" height="32" fill="#eab308"/><rect x="1130" y="145" width="38" height="36" fill="#ef4444"/>
                <rect x="1180" y="160" width="42" height="30" fill="#06b6d4"/><rect x="1235" y="152" width="36" height="34" fill="#ec4899"/>
            </g>
            <line x1="205" y1="270" x2="290" y2="145" stroke="#e2e8f0" stroke-width="4"/>
            <rect x="236" y="195" width="22" height="18" fill="#f59e0b" rx="2"/>
        </svg>`,
        7: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#334155" d="M0,255 L170,105 L340,195 L540,65 L750,175 L960,55 L1180,170 L1340,95 L1440,180 L1440,340 L0,340 Z"/>
            <path fill="#f8fafc" opacity="0.92" d="M170,105 L122,145 L165,135 L205,152 Z M540,65 L470,122 L530,108 L585,132 Z M960,55 L885,115 L950,98 L1015,122 Z M1340,95 L1290,136 L1340,125 L1380,140 Z"/>
            <g fill="#0f172a" opacity="0.88">
                <rect x="180" y="220" width="45" height="120"/><rect x="240" y="195" width="55" height="145"/>
                <rect x="1040" y="210" width="48" height="130"/>
                <polygon points="1120,340 1134,85 1168,85 1182,340"/>
                <rect x="1149" y="65" width="4" height="22"/>
                <rect x="1200" y="200" width="52" height="140"/><rect x="1265" y="225" width="45" height="115"/>
            </g>
        </svg>`,
        8: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#475569" d="M0,250 L280,100 L600,210 L960,115 L1440,210 L1440,340 L0,340 Z"/>
            <g>
                <rect x="210" y="135" width="38" height="24" fill="#ef4444"/><rect x="255" y="125" width="40" height="26" fill="#facc15"/>
                <rect x="190" y="162" width="42" height="24" fill="#3b82f6"/><rect x="240" y="155" width="45" height="26" fill="#22c55e"/>
                <rect x="292" y="148" width="38" height="25" fill="#f97316"/>
            </g>
            <path fill="#15803d" d="M0,260 Q450,215 950,260 T1440,245 L1440,340 L0,340 Z"/>
            <g stroke="#14532d" stroke-width="4">
                <line x1="650" y1="290" x2="1350" y2="290"/><line x1="700" y1="312" x2="1380" y2="312"/>
            </g>
        </svg>`,
        9: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#334155" opacity="0.65" d="M0,235 L320,125 L680,195 L1080,115 L1440,185 L1440,340 L0,340 Z"/>
            <!-- Río Claro -->
            <rect x="0" y="265" width="1440" height="75" fill="#0284c7" opacity="0.78"/>
            <!-- Catedral de Talca (silueta icónica en Plaza de Armas) -->
            <g fill="#f8fafc">
                <rect x="170" y="175" width="95" height="90"/>
                <rect x="200" y="125" width="35" height="55"/>
                <polygon points="196,125 217,92 239,125" fill="#b45309"/>
                <rect x="215" y="78" width="4" height="15" fill="#facc15"/>
            </g>
            <path fill="#15803d" d="M0,285 Q340,245 720,285 T1440,275 L1440,340 L0,340 Z"/>
        </svg>`,
        10: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#334155" d="M120,280 L470,70 L720,190 L940,85 L1290,280 Z"/>
            <path fill="#f8fafc" d="M470,70 L375,135 L445,120 L485,142 L530,118 Z M940,85 L865,142 L925,130 L965,148 L1005,128 Z"/>
            <ellipse cx="475" cy="52" rx="34" ry="12" fill="#e2e8f0" opacity="0.55"/>
            <path fill="#064e3b" d="M0,285 L40,225 L80,285 L120,215 L160,285 L220,235 L270,285 L1170,285 L1220,225 L1270,285 L1330,210 L1380,285 L1440,235 L1440,340 L0,340 Z"/>
        </svg>`,
        11: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#334155" d="M0,175 L1440,175 L1440,340 L0,340 Z"/>
            <rect x="260" y="175" width="165" height="105" fill="#7dd3fc" opacity="0.88"/>
            <rect x="520" y="175" width="240" height="105" fill="#bae6fd" opacity="0.9"/>
            <rect x="860" y="175" width="180" height="105" fill="#7dd3fc" opacity="0.88"/>
            <ellipse cx="342" cy="280" rx="110" ry="18" fill="#f0f9ff" opacity="0.8"/>
            <ellipse cx="640" cy="280" rx="150" ry="22" fill="#f0f9ff" opacity="0.85"/>
            <ellipse cx="950" cy="280" rx="120" ry="18" fill="#f0f9ff" opacity="0.8"/>
            <rect x="0" y="282" width="1440" height="58" fill="#0284c7" opacity="0.85"/>
            <path fill="#14532d" d="M0,220 Q120,155 240,220 L0,275 Z M1100,220 Q1270,150 1440,220 L1440,275 L1100,275 Z"/>
        </svg>`,
        12: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <!-- Volcán Llaima / Villarrica -->
            <path fill="#1e293b" d="M440,285 L740,70 L1040,285 Z"/>
            <path fill="#f8fafc" d="M740,70 L660,125 L715,112 L748,132 L785,115 L818,125 Z"/>
            <!-- Cerro Ñielol (Temuco) -->
            <path fill="#065f46" d="M0,265 Q240,175 490,265 Q960,225 1440,255 L1440,340 L0,340 Z"/>
            <!-- Araucarias milenarias -->
            <g stroke="#14532d" fill="#14532d">
                <rect x="140" y="155" width="10" height="135"/><ellipse cx="145" cy="150" rx="52" ry="14"/><ellipse cx="145" cy="170" rx="38" ry="10"/>
                <rect x="260" y="190" width="8" height="100"/><ellipse cx="264" cy="185" rx="40" ry="11"/>
                <rect x="1220" y="150" width="11" height="140"/><ellipse cx="1225" cy="145" rx="56" ry="15"/><ellipse cx="1225" cy="168" rx="40" ry="11"/>
            </g>
        </svg>`,
        13: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#064e3b" d="M0,250 Q350,180 720,235 T1440,210 L1440,340 L0,340 Z"/>
            <rect x="0" y="255" width="1440" height="85" fill="#0369a1" opacity="0.82"/>
            <g fill="#e2e8f0">
                <rect x="180" y="145" width="46" height="110"/>
                <polygon points="174,145 203,115 232,145" fill="#b91c1c"/>
            </g>
            <path stroke="#cbd5e1" stroke-width="5" fill="none" d="M450,255 Q720,215 990,255"/>
            <line x1="450" y1="255" x2="990" y2="255" stroke="#94a3b8" stroke-width="4"/>
        </svg>`,
        14: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <!-- Volcán Osorno -->
            <path fill="#1e293b" d="M480,245 L760,55 L1040,245 Z"/>
            <path fill="#f8fafc" d="M760,55 L685,108 L735,98 L765,115 L798,100 L832,108 Z"/>
            <!-- Lago Llanquihue -->
            <rect x="0" y="245" width="1440" height="95" fill="#0284c7" opacity="0.82"/>
            <!-- Iglesia del Sagrado Corazón de Jesús (Puerto Varas) -->
            <g>
                <rect x="140" y="185" width="110" height="65" fill="#f8fafc"/>
                <polygon points="135,185 195,145 255,185" fill="#b91c1c"/>
                <!-- Torre principal con techo rojo -->
                <rect x="177" y="115" width="36" height="75" fill="#f8fafc"/>
                <polygon points="173,115 195,72 217,115" fill="#b91c1c"/>
                <rect x="193" y="58" width="4" height="15" fill="#facc15"/>
            </g>
        </svg>`,
        15: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <!-- Cerros lejanos y bosque patagónico a la izquierda -->
            <path fill="#1e293b" opacity="0.45" d="M0,255 L260,155 L540,235 L820,175 L1080,250 L1080,340 L0,340 Z"/>
            <path fill="#14532d" d="M0,285 L35,220 L70,285 L105,205 L140,285 L180,225 L220,285 L260,210 L300,285 L350,235 L400,285 L440,245 L490,285 L490,340 L0,340 Z"/>
            <!-- Río Simpson abajo -->
            <rect x="0" y="280" width="1440" height="60" fill="#0284c7" opacity="0.82"/>
            <!-- LA PIEDRA DEL INDIO (fiel a la foto: gran farallón a la derecha con perfil mirando a la izquierda) -->
            <path fill="#475569" d="
                M1440,340
                L1440,35
                L1320,35 L1305,65 L1270,70
                L1260,48 L1195,48 L1185,78
                L1140,85 L1120,76
                C1098,74 1085,84 1088,96
                L1094,106
                L1068,125
                L1086,134
                L1078,144
                L1084,154
                L1076,164
                C1082,188 1106,204 1138,210
                L1118,228
                L1112,260
                L1125,310
                L1125,340 Z"/>
            <!-- Grietas y volumen rocoso del farallón -->
            <path fill="#334155" opacity="0.72" d="
                M1440,340
                L1440,82
                L1240,86
                L1165,105
                L1135,145
                L1145,210
                L1165,340 Z"/>
            <line x1="1120" y1="240" x2="1440" y2="236" stroke="#1e293b" stroke-width="2" opacity="0.55"/>
            <!-- Vegetación verde en la base del farallón -->
            <path fill="#15803d" d="M1040,340 Q1140,260 1260,295 T1440,265 L1440,340 Z"/>
        </svg>`,
        16: `<svg viewBox="0 0 1440 340" preserveAspectRatio="none">
            <!-- Torres del Paine / Monte Sarmiento de fondo -->
            <path fill="#1e293b" opacity="0.7" d="M0,255 L200,165 L350,220 L480,85 L530,175 L590,65 L645,170 L710,95 L780,210 L1020,140 L1250,210 L1440,145 L1440,340 L0,340 Z"/>
            <path fill="#bae6fd" opacity="0.85" d="M480,85 L455,135 L505,128 Z M590,65 L562,130 L618,122 Z M710,95 L685,145 L738,135 Z"/>
            <!-- Estrecho de Magallanes -->
            <rect x="0" y="255" width="1440" height="85" fill="#0369a1" opacity="0.85"/>
            <!-- Muelle Loreto (Punta Arenas) con sus pilotes icónicos -->
            <g stroke="#78350f" fill="#92400e">
                <rect x="1120" y="242" width="260" height="8"/>
                <line x1="1140" y1="250" x2="1140" y2="298" stroke-width="6"/><line x1="1190" y1="250" x2="1190" y2="298" stroke-width="6"/>
                <line x1="1240" y1="250" x2="1240" y2="298" stroke-width="6"/><line x1="1290" y1="250" x2="1290" y2="298" stroke-width="6"/>
                <line x1="1340" y1="250" x2="1340" y2="298" stroke-width="6"/>
            </g>
            <!-- Monumento a Hernando de Magallanes (silueta) -->
            <g fill="#0f172a" opacity="0.9">
                <rect x="200" y="205" width="46" height="55" rx="2"/>
                <rect x="215" y="160" width="16" height="45"/>
                <circle cx="223" cy="152" r="9"/>
            </g>
        </svg>`
    };
    container.innerHTML = svgs[regionId] || svgs[7];
}

// ==================== 4. PARTÍCULAS CLIMÁTICAS ====================
const wCanvas = document.getElementById('weather-canvas');
const wCtx = wCanvas.getContext('2d');
let particles = [];
let activeParticleType = 'none';

function resizeWeatherCanvas() {
    wCanvas.width = window.innerWidth;
    wCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeWeatherCanvas);
resizeWeatherCanvas();

function initParticles(type) {
    activeParticleType = type;
    particles = [];
    if (type === 'none') return;

    const count = type === 'snow' ? 95 : 150;
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * wCanvas.width,
            y: Math.random() * wCanvas.height,
            speedY: type === 'snow' ? (1 + Math.random() * 2) : (10 + Math.random() * 8),
            speedX: type === 'snow' ? (Math.random() - 0.5) * 1.2 : -1.5,
            size: type === 'snow' ? (2 + Math.random() * 3.5) : (12 + Math.random() * 14),
            opacity: 0.4 + Math.random() * 0.5
        });
    }
}

function animateWeather() {
    wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);

    if (activeParticleType === 'rain' || activeParticleType === 'storm') {
        wCtx.strokeStyle = 'rgba(186, 230, 253, 0.58)';
        wCtx.lineWidth = 1.5;
        particles.forEach(p => {
            wCtx.beginPath();
            wCtx.moveTo(p.x, p.y);
            wCtx.lineTo(p.x + p.speedX, p.y + p.size);
            wCtx.stroke();
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.y > wCanvas.height) {
                p.y = -20;
                p.x = Math.random() * wCanvas.width;
            }
        });
        if (activeParticleType === 'storm' && Math.random() < 0.009) {
            wCtx.fillStyle = 'rgba(255, 255, 255, 0.28)';
            wCtx.fillRect(0, 0, wCanvas.width, wCanvas.height);
        }
    } else if (activeParticleType === 'snow') {
        particles.forEach(p => {
            wCtx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            wCtx.beginPath();
            wCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            wCtx.fill();
            p.x += p.speedX + Math.sin(p.y * 0.02) * 0.4;
            p.y += p.speedY;
            if (p.y > wCanvas.height) {
                p.y = -10;
                p.x = Math.random() * wCanvas.width;
            }
        });
    }

    requestAnimationFrame(animateWeather);
}
animateWeather();

(function buildStars() {
    const layer = document.getElementById('stars-layer');
    for (let i = 0; i < 75; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = (Math.random() * 2.2 + 1) + 'px';
        star.style.width = size;
        star.style.height = size;
        star.style.top = Math.random() * 62 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.animationDelay = (Math.random() * 3) + 's';
        layer.appendChild(star);
    }
})();

function renderClouds(cloudCover) {
    const layer = document.getElementById('clouds-layer');
    layer.innerHTML = '';
    const numClouds = Math.round((cloudCover / 100) * 7);
    for (let i = 0; i < numClouds; i++) {
        const c = document.createElement('div');
        c.className = 'cloud';
        const width = 120 + Math.random() * 130;
        c.style.width = width + 'px';
        c.style.height = (width * 0.34) + 'px';
        c.style.top = (5 + Math.random() * 32) + '%';
        c.style.animationDuration = (28 + Math.random() * 30) + 's';
        c.style.animationDelay = (-Math.random() * 30) + 's';
        layer.appendChild(c);
    }
}

function decodeWMO(code) {
    if (code === 0) return { label: 'Despejado', type: 'clear' };
    if (code <= 3) return { label: 'Parcialmente nublado', type: 'cloudy' };
    if (code <= 48) return { label: 'Neblina / Niebla', type: 'cloudy' };
    if (code <= 67 || (code >= 80 && code <= 82)) return { label: 'Lluvia', type: 'rain' };
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: 'Nieve', type: 'snow' };
    if (code >= 95) return { label: 'Tormenta eléctrica', type: 'storm' };
    return { label: 'Nublado', type: 'cloudy' };
}

// ==================== 5. ACTUALIZACIÓN DE INTERFAZ ====================
function applyStateToUI(state) {
    const reg = REGIONES[currentRegionId];

    renderLandscape(currentRegionId);
    document.getElementById('region-biome-label').textContent = reg.name;
    document.getElementById('plaque-title').textContent = reg.biomeLabel;
    document.getElementById('plaque-subtitle').textContent = reg.name;

    const wmo = decodeWMO(state.wmoCode);
    const body = document.body;
    body.classList.remove('sky-clear-day', 'sky-cloudy', 'sky-rain', 'sky-snow', 'sky-storm', 'sky-night');

    const celestial = document.getElementById('celestial-body');
    celestial.className = 'celestial-body ' + (state.isDay ? 'sun' : 'moon');

    if (!state.isDay) {
        body.classList.add('sky-night');
    } else if (wmo.type === 'storm') {
        body.classList.add('sky-storm');
        celestial.classList.add('hidden-celestial');
    } else if (wmo.type === 'rain') {
        body.classList.add('sky-rain');
        celestial.classList.add('hidden-celestial');
    } else if (wmo.type === 'snow') {
        body.classList.add('sky-snow');
        celestial.classList.add('hidden-celestial');
    } else if (wmo.type === 'cloudy' || state.clouds > 45) {
        body.classList.add('sky-cloudy');
    } else {
        body.classList.add('sky-clear-day');
    }

    renderClouds(state.clouds);
    initParticles(wmo.type === 'rain' || wmo.type === 'snow' || wmo.type === 'storm' ? wmo.type : 'none');

    if (state.temp !== null) {
        document.getElementById('temp-value').textContent = `${Math.round(state.temp)}°C`;
        document.getElementById('weather-icon-text').textContent = wmo.label;
        document.getElementById('humidity-value').textContent = `${Math.round(state.humidity)}%`;
        document.getElementById('wind-value').textContent = `${Math.round(state.wind)} km/h`;
    } else {
        document.getElementById('temp-value').textContent = '--°C';
        document.getElementById('weather-icon-text').textContent = 'Modo respaldo';
        document.getElementById('humidity-value').textContent = '--%';
        document.getElementById('wind-value').textContent = '-- km/h';
    }

    // Validación astronómica nocturna consistente
    const ahora = new Date();
    const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60;
    const esDeNoche = !state.isDay || horaDecimal >= 20.75 || horaDecimal < 6.5;

    const uvVal = esDeNoche ? 0 : Math.round(state.uv);

    // Mensajes chilenos completos del original
    const mensajesChilenos = {
        'Noche': '🌙 Es de noche. En este momento no hay radiación solar. ¡Que tengas un buen descanso! ✨',
        'Bajo': 'El índice UV es bajo hoy. Puedes permanecer al aire libre sin riesgo, pero es importante que te protejas si tu piel es muy sensible. ☀️😎',
        'Moderado': 'Hoy el índice UV es moderado. Recuerda usar protector solar y mantenerte a la sombra entre las 11:00 y las 16:00 horas. Viste ropa de manga larga, pantalón largo, zapatos cerrados, sombrero o casco de ala ancha y gafas con filtro UV-A y UV-B. Utiliza un bloqueador solar de amplio espectro (UVA-A - UV-B FP 30) para proteger tu piel. ☀️🧴🕶️',
        'Alto': 'El índice UV es alto hoy. Protégete del sol y evita permanecer al aire libre entre las 11:00 y las 16:00 horas. Es imprescindible usar ropa de manga larga con tela de trama cerrada, pantalón largo, zapatos, casco o sombrero de ala ancha y pañuelo legionario. Además, utiliza gafas con filtro UV-A y UV-B, y bloqueador solar de amplio espectro (UVA-A - UV-B FP 30). ☀️🧴🕶️👒',
        'Muy Alto': 'Hoy la radiación UV es muy alta. No olvides usar protector solar y buscar sombra. Evita la exposición prolongada al sol, especialmente entre las 10:00 y las 16:00 horas. Viste ropa de manga larga, pantalones largos, un sombrero de ala ancha y gafas de sol con filtro UV-A y UV-B. Aplica generosamente bloqueador solar de amplio espectro (UVA-A - UV-B FP 30) en todas las áreas expuestas de tu piel y no olvides proteger tus labios con un bálsamo labial con protector solar. ☀️🧴🕶️👒👄',
        'Extremo': '⚠️ ⚠️ ¡Cuidado! El índice UV es extremo hoy. Evita la exposición al sol sin protección. Es peligroso estar al aire libre en este nivel de radiación ultravioleta. Permanece en interiores si es posible. Si debes salir, usa ropa de manga larga, pantalón largo, un sombrero de ala ancha y gafas de sol con filtro UV-A y UV-B. Aplica una cantidad abundante de bloqueador solar de amplio espectro (UVA-A - UV-B FP 50 o superior) en todas las áreas expuestas de tu piel y reaplica cada pocas horas. Busca sombra y evita la exposición directa al sol. Mantente hidratado bebiendo agua regularmente. ☀️🚫🕶️👒💧'
    };

    let level = 'Bajo';
    let color = '#2EEA1D';
    let textOnColor = '#0f172a';
    let glow = 'rgba(46, 234, 29, 0.55)';
    let msg = mensajesChilenos['Bajo'];

    if (esDeNoche && uvVal === 0) {
        level = 'Noche';
        color = '#2EEA1D';
        textOnColor = '#0f172a';
        glow = 'rgba(46, 234, 29, 0.45)';
        msg = mensajesChilenos['Noche'];
    } else if (uvVal >= 3 && uvVal < 6) {
        level = 'Moderado';
        color = '#FFD600';
        textOnColor = '#0f172a';
        glow = 'rgba(255, 214, 0, 0.55)';
        msg = mensajesChilenos['Moderado'];
    } else if (uvVal >= 6 && uvVal < 8) {
        level = 'Alto';
        color = '#EF6C00';
        textOnColor = '#ffffff';
        glow = 'rgba(239, 108, 0, 0.6)';
        msg = mensajesChilenos['Alto'];
    } else if (uvVal >= 8 && uvVal < 11) {
        level = 'Muy Alto';
        color = '#B71C1C';
        textOnColor = '#ffffff';
        glow = 'rgba(183, 28, 28, 0.65)';
        msg = mensajesChilenos['Muy Alto'];
    } else if (uvVal >= 11) {
        level = 'Extremo';
        color = '#6A1B9A';
        textOnColor = '#ffffff';
        glow = 'rgba(106, 27, 154, 0.7)';
        msg = mensajesChilenos['Extremo'];
    }

    document.documentElement.style.setProperty('--uv-color', color);
    document.documentElement.style.setProperty('--uv-text-on-color', textOnColor);
    document.documentElement.style.setProperty('--uv-glow', glow);
    document.getElementById('uv-index').textContent = uvVal;
    document.getElementById('uv-level-badge').textContent = level;
    document.getElementById('uv-message').textContent = msg;

    const horaStr = ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    document.getElementById('ultimallamada').textContent = `Actualizado ${horaStr} (UV máx. hoy: ${Math.round(state.maxUv)})`;

    const lottieContainer = document.getElementById('lottieContainer');
    const lottieIdx = Math.min(11, Math.max(0, uvVal));
    if (lottieInstance) lottieInstance.destroy();
    lottieInstance = lottie.loadAnimation({
        container: lottieContainer,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: `assets/uv${lottieIdx}.json`
    });
}

// ==================== 6. MOTOR EN VIVO CON FALLBACK EN CASCADA ====================
async function obtenerDatosSolares() {
    const reg = REGIONES[currentRegionId];

    // Intento 1: Open-Meteo Weather
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${reg.lat}&longitude=${reg.lon}&current=uv_index,temperature_2m,relative_humidity_2m,is_day,weather_code,cloud_cover,wind_speed_10m&daily=uv_index_max&timezone=America%2FSantiago`;
        const res = await fetch(url);
        if (res.ok) {
            const data = await res.json();
            const c = data.current;
            applyStateToUI({
                uv: c.uv_index,
                maxUv: data.daily.uv_index_max[0],
                temp: c.temperature_2m,
                humidity: c.relative_humidity_2m,
                wind: c.wind_speed_10m,
                clouds: c.cloud_cover,
                isDay: c.is_day === 1,
                wmoCode: c.weather_code
            });
            return;
        }
    } catch (e) {
        console.warn("Open-Meteo falló, activando fallback...", e);
    }

    // Intento 2 (Fallback): indiceuv.cl vía /api/tomauv
    try {
        const res2 = await fetch(`api/tomauv?region=${currentRegionId}`);
        if (res2.ok) {
            const data2 = await res2.json();
            if (data2 && data2.data && data2.data[0] && data2.data[0].max_diaria !== undefined) {
                const val = parseFloat(data2.data[0].max_diaria);
                const h = new Date().getHours();
                applyStateToUI({
                    uv: val,
                    maxUv: val,
                    temp: null,
                    humidity: null,
                    wind: null,
                    clouds: 0,
                    isDay: h >= 6 && h < 21,
                    wmoCode: 0
                });
                return;
            }
        }
    } catch (e2) {
        console.warn("indiceuv.cl no disponible, intentando respaldo secundario...", e2);
    }

    // Intento 3 (Respaldo final): Open-Meteo Air Quality
    try {
        const url3 = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${reg.lat}&longitude=${reg.lon}&current=uv_index&hourly=uv_index&timezone=America%2FSantiago`;
        const res3 = await fetch(url3);
        if (res3.ok) {
            const data3 = await res3.json();
            const h = new Date().getHours();
            const cur = parseFloat(data3.current.uv_index);
            const max = data3.hourly && data3.hourly.uv_index ? Math.max(...data3.hourly.uv_index.slice(0, 24)) : cur;
            applyStateToUI({
                uv: cur,
                maxUv: max,
                temp: null,
                humidity: null,
                wind: null,
                clouds: 0,
                isDay: h >= 6 && h < 21,
                wmoCode: 0
            });
            return;
        }
    } catch (e3) {
        console.error("Todas las fuentes fallaron:", e3);
    }
}

obtenerDatosSolares();
