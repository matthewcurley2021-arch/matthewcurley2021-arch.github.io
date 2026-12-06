/* Tiny vanilla language switcher for yeyegogo.app — EN / ES / FR / AR / PT / DE (+ RTL). No dependencies. */
(function () {
  "use strict";
  var LANGS = ["en", "es", "fr", "ar", "pt", "de"];
  var KEY = "yygg-lang";
  var app = window.YYGG_APP || {};

  var T = {
    en: {
      navPricing: "Pricing", prTitle: "Simple, gentle pricing", prSub: "Start with 21 days of everything. The basics stay free forever; add YéYéGoGo+ whenever you’re ready.", freeName: "Free", freePrice: "$0", freePer: "forever", fb1: "Easy Start, My Routine and Goal Plans", fb2: "Browse and favorite all 867 outfits", bestValue: "Best value", yearName: "Yearly", yearPrice: "$29.99", yearPer: "per year", yearTrial: "7-day free trial for new subscribers", yearSave: "About $2.50 a month — save 58%", monthName: "Monthly", monthPrice: "$5.99", monthPer: "per month", monthNote: "Cancel anytime", plusIncl: "Build Your Own, wearing outfits and every world feature", lifetime: "Prefer to pay once? Lifetime is $59.99, or $44.99 at the founding price during the first 90 days after launch.", priceNote: "Prices shown in US dollars. Your local price appears in the App Store or Google Play before you confirm. Subscriptions renew automatically unless canceled at least 24 hours before the current period ends.", faqTitle: "Questions", q1: "What’s free?", a1: "Easy Start, My Routine and Goal Plans stay free forever, and you can browse and favorite all 867 outfits.", q2: "What does YéYéGoGo+ add?", a2: "Build Your Own and the weekly plan, wearing outfits, and the world features that come with them: passport stamps, city scenery, souvenirs, treasures, Grand Tours and postcards.", q3: "How do the 21 days and the free trial work?", a3: "Everyone gets 21 days with everything open, no payment details needed. If you then choose the yearly plan, new subscribers also get a 7-day free trial; cancel at least 24 hours before it ends and you won’t be charged.", q4: "Can I cancel?", a4: "Yes, anytime in your App Store or Google Play account settings. You keep YéYéGoGo+ until the end of the period you paid for, and everything you’ve collected stays yours.",
      title: "YéYéGoGo — a gentle walk-jog companion",
      desc: "Walk and jog at your own pace — zero speed, calorie, or streak guilt. A cozy, offline-first companion with 867 outfits from 155+ countries, storybook cities, souvenirs and a world map to explore.",
      navWorld: "World", navModes: "Modes", navWardrobe: "Wardrobe", navPrivacy: "Privacy",
      eyebrow: "Gentle walk-jog companion",
      h1a: "Walk and jog at your own pace", h1b: "zero speed, calorie, or streak guilt.", h1sep: " — ",
      sub: "A warm little buddy cheers you on for every session you show up for. No leaderboards, no pressure — just your pace, your day.",
      badgeApple: "App Store", badgeGoogle: "Google Play", badgeAppleSmall: "Download on the", badgeGoogleSmall: "Get it on", soon: "Coming Soon",
      modesTitle: "Four ways to start — all at your pace",
      modesSub: "Switch anytime. Nothing here locks you in.",
      mvTitle: "Walk, jog, or both", mvSub: "Pick how you like to move. Switch anytime, and your progress comes with you.", mvWalkT: "Walking", mvWalkB: "Brisk walks and hill, stairs, or treadmill-incline walks, building to 20, 30, and 45 minutes without stopping. No jogging needed, ever.", mvJogT: "Walk-jog", mvJogB: "Easy walking with short, gentle jogs that grow over time, toward a first 2K, 5K, or 10K.", mvMixT: "A bit of both", mvMixB: "The walk-jog plan, with a “Brisk walk instead” button for any jog, even mid-workout.",
      freeTag: "Free forever", plusTag: "In YéYéGoGo+",
      trial: "21 days with everything open", trialSep: " — ", trialSub: "all four modes, the Buddy Wardrobe and every world feature — no payment details needed.",
      wTitle: "A global buddy wardrobe — 867 outfits",
      wSub: "Dress up your buddy in cozy traditional looks from 155+ countries and cultures. Equip one for every walk.",
      wNote: "…and hundreds more, from every region of the world.",
      st1n: "867",
      st1l: "illustrated outfits",
      st2n: "155+",
      st2l: "countries & cultures",
      st3n: "155+",
      st3l: "cities & villages",
      st4n: "6",
      st4l: "Grand Tours",
      celTitle: "10 dressed-up celebration scenes",
      celBody: "Finish a walk and your buddy takes center stage in the outfit you picked, surrounded by cheering friends in one of 10 storybook celebration scenes. Share a 3×3 World Collage of your looks, too.",
      celAlt: "Four storybook celebration scenes with a buddy in a kimono, a Mexican dress, Ghanaian kente and a Moroccan caftan",
      worldTitle: "A whole world to walk through",
      worldSub: "Every walk can take you somewhere new. Wear an outfit and your buddy visits its country, with scenery, stamps and souvenirs to keep. No streaks, no pressure — nothing is ever taken away.",
      c1T: "Real cities & villages",
      c1B: "Walk past storybook landmarks in Kyoto, Chefchaouen, Hallstatt, Cusco and 150+ more cities and villages. A scenic postcard sits behind your buddy on every walk.",
      c2T: "World Map & Passport",
      c2B: "Countries light up on a cozy illustrated atlas as you visit them. Collect passport stamps, read cultural notes, Spin the Globe for a surprise look, and enjoy 20+ cultural holiday spotlights and a My Roots shelf.",
      c3T: "Souvenir Shelf",
      c3B: "Every country you visit adds a traditional keepsake to your shelf: a Kyoto Daruma doll, a Moroccan brass teapot, a Peruvian woven llama. Each one comes with a short story about what it is and where it comes from.",
      c4T: "Collector’s Room & Garden Patio",
      c4B: "Fill your shelf with 42 walks to unlock a storybook Living Room with seasonal window views for carpets, tapestries and lamps. At 85 walks a Sunlit Garden Patio opens for fountains, lanterns and more.",
      c5T: "6 themed Grand Tours",
      c5B: "Walk five-stop journeys at your own pace: The Silk Road, Mediterranean Sun, Pacific Islands, Flavors of the Americas, Alpine & Nordic Trails and Heart of Africa. Finish one to earn a vintage storybook poster.",
      c6T: "Walking Postcards",
      c6B: "Send a vintage airmail postcard from your walk to friends and family, with your dressed-up buddy, the city’s scenery, a postmark and a warm note. No pace or calorie bragging, ever.",
      c1Alt: "Storybook illustration of Kyoto with a pagoda, lanterns and cherry blossoms",
      c2Alt: "Illustrated world map with glowing heart pins and a dashed travel trail",
      c3Alt: "A wooden shelf of traditional souvenirs: a Daruma doll, brass teapot, woven llama, Delft windmill, evil-eye charm and Dala horse",
      c4Alt: "A cozy storybook living room with a carpet and lamps beside a sunlit garden patio with a mosaic fountain",
      c5Alt: "Three vintage storybook tour posters: Pacific Islands, Mediterranean Sun and The Silk Road",
      c6Alt: "A vintage airmail postcard from Kyoto with a dressed-up buddy, a stamp and a postmark",
      worldNote: "Everything is open during your 21 free days. After that you can still browse it all; wearing outfits and the world features that come with them are part of YéYéGoGo+, and everything you’ve already collected stays yours.",
      pTitle: "Our privacy-first promise",
      p1: "Offline-first", p1s: "Works without a connection; your data stays on your device.",
      p2: "No account required", p2s: "No sign-up, email, or password — ever.",
      p3: "No ads", p3s: "Zero advertising, zero distractions.",
      p4: "No tracking", p4s: "We never track you or sell your data.",
      pLink: "Read our full Privacy Policy",
      fPrivacy: "Privacy Policy", fTerms: "Terms of Use", fSupport: "Support", rights: "Made with care for gentle walkers & joggers.",
      invTitle: "A friend invited you to walk with YéYéGoGo",
      invDesc: "YéYéGoGo is a gentle app for walking or jogging at your own pace. Coming soon to the App Store and Google Play.",
      invEyebrow: "A friend thought you might like this",
      invH1: "Come walk with YéYéGoGo",
      invLead: "YéYéGoGo is a gentle app for walking or jogging at your own pace. No speed, calorie, or streak guilt. You can start as a beginner, walk with a buddy on one phone, and keep your data on your device.",
      invSoon: "The app is coming soon to the App Store and Google Play. You can start walking as soon as it is ready.",
      invMore: "Learn more about YéYéGoGo",
      invReply: "Text them back to say you're in!",
      invReplyNamed: "Text {name} back to say you're in!",
      invNamedH1: "{name} invited you to walk together",
      invNamedTitle: "{name} invited you to walk with YéYéGoGo",
      invNamedDesc: "{name} invited you to walk with YéYéGoGo, a gentle beginner app. Coming soon to the App Store and Google Play.",
    },
    es: {
      navPricing: "Precios", prTitle: "Precios sencillos y sin presión", prSub: "Empieza con 21 días con todo abierto. Lo básico es gratis para siempre; añade YéYéGoGo+ cuando quieras.", freeName: "Gratis", freePrice: "US$0", freePer: "para siempre", fb1: "Inicio suave, Mi rutina y Planes con meta", fb2: "Explora y guarda como favoritos los 867 atuendos", bestValue: "Mejor precio", yearName: "Anual", yearPrice: "US$29.99", yearPer: "al año", yearTrial: "7 días de prueba gratis para nuevos suscriptores", yearSave: "Unos US$2.50 al mes: ahorras un 58 %", monthName: "Mensual", monthPrice: "US$5.99", monthPer: "al mes", monthNote: "Cancela cuando quieras", plusIncl: "Crea el tuyo, ponerle atuendos a tu compañero y todas las funciones de viaje por el mundo", lifetime: "¿Prefieres pagar una sola vez? De por vida cuesta US$59.99, o US$44.99 con el precio para los primeros caminantes durante los 90 días siguientes al lanzamiento.", priceNote: "Precios en dólares estadounidenses. Tu precio local aparece en App Store o Google Play antes de confirmar. Las suscripciones se renuevan automáticamente salvo que las canceles al menos 24 horas antes de que termine el periodo actual.", faqTitle: "Preguntas frecuentes", q1: "¿Qué es gratis?", a1: "Inicio suave, Mi rutina y Planes con meta son gratis para siempre, y puedes explorar y guardar como favoritos los 867 atuendos.", q2: "¿Qué añade YéYéGoGo+?", a2: "Crea el tuyo y el plan semanal, ponerle atuendos a tu compañero y las funciones de viaje por el mundo que vienen con ellos: sellos del pasaporte, paisajes de ciudades, recuerdos, tesoros, Grandes Viajes y postales.", q3: "¿Cómo funcionan los 21 días y la prueba gratis?", a3: "Todo el mundo tiene 21 días con todo abierto, sin datos de pago. Si luego eliges el plan anual, los nuevos suscriptores tienen además 7 días de prueba gratis; cancela al menos 24 horas antes de que termine y no se te cobrará nada.", q4: "¿Puedo cancelar?", a4: "Sí, cuando quieras, en los ajustes de tu cuenta de App Store o Google Play. Conservas YéYéGoGo+ hasta el final del periodo pagado, y todo lo que reuniste sigue siendo tuyo.",
      title: "YéYéGoGo · Camina y trota a tu ritmo",
      desc: "Camina y trota a tu ritmo, sin culpas por la velocidad, las calorías o las rachas. Una app acogedora que funciona sin conexión, con 867 atuendos de más de 155 países, ciudades de cuento, recuerdos y un mapa del mundo por explorar.",
      navWorld: "Mundo", navModes: "Modos", navWardrobe: "Armario", navPrivacy: "Privacidad",
      eyebrow: "Tu compañero para caminar y trotar con calma",
      h1a: "Camina y trota a tu ritmo", h1b: "sin culpas por la velocidad, las calorías o las rachas.", h1sep: " — ",
      sub: "Un pequeño compañero te anima en cada sesión. Sin clasificaciones ni presión: tu ritmo, tu día.",
      badgeApple: "App Store", badgeGoogle: "Google Play", badgeAppleSmall: "Descárgala en", badgeGoogleSmall: "Disponible en", soon: "Próximamente",
      modesTitle: "Cuatro formas de empezar, todas a tu ritmo",
      modesSub: "Cambia cuando quieras. Nada te ata.",
      mvTitle: "Camina, trota o ambas cosas", mvSub: "Elige cómo te gusta moverte. Cámbialo cuando quieras sin perder tu progreso.", mvWalkT: "Caminar", mvWalkB: "Caminatas a paso ligero y en cuesta, escaleras o cinta inclinada, hasta 20, 30 y 45 minutos sin parar. Sin trotar nunca.", mvJogT: "Caminar y trotar", mvJogB: "Caminatas tranquilas con trotes cortos y suaves que van creciendo, hacia tus primeros 2K, 5K o 10K.", mvMixT: "Un poco de todo", mvMixB: "El plan de caminar y trotar, con un botón para cambiar cualquier trote por una caminata a paso ligero, incluso a mitad de la sesión.",
      freeTag: "Gratis para siempre", plusTag: "En YéYéGoGo+",
      trial: "21 días con todo abierto", trialSep: " — ", trialSub: "los cuatro modos, el Armario del compañero y todas las funciones de viaje por el mundo, sin datos de pago.",
      wTitle: "El armario de tu compañero: 867 atuendos de todo el mundo",
      wSub: "Viste a tu compañero con atuendos tradicionales de más de 155 países y culturas. Elige uno para cada caminata.",
      wNote: "…y cientos más, de todas las regiones del mundo.",
      st1n: "867",
      st1l: "atuendos ilustrados",
      st2n: "155+",
      st2l: "países y culturas",
      st3n: "155+",
      st3l: "ciudades y pueblos",
      st4n: "6",
      st4l: "Grandes Viajes",
      celTitle: "10 escenas de celebración con tu compañero bien vestido",
      celBody: "Al terminar una caminata, tu compañero luce el atuendo que elegiste en el centro de la escena, rodeado de amigos que lo animan, en una de 10 escenas de celebración de cuento. También puedes compartir un Collage del mundo de 3×3 con tus atuendos.",
      celAlt: "Cuatro escenas de celebración de cuento con un compañero en kimono, vestido mexicano, kente de Ghana y caftán marroquí",
      worldTitle: "Un mundo entero por recorrer",
      worldSub: "Cada caminata puede llevarte a un lugar nuevo. Ponle un atuendo a tu compañero y visitará su país, con paisajes, sellos y recuerdos para guardar. Sin rachas ni presión: nunca se te quita nada.",
      c1T: "Ciudades y pueblos reales",
      c1B: "Camina junto a monumentos de cuento en Kioto, Chefchaouen, Hallstatt, Cusco y más de 150 ciudades y pueblos. Una postal ilustrada acompaña a tu compañero en cada caminata.",
      c2T: "Mapa y pasaporte del mundo",
      c2B: "Los países se iluminan en un acogedor atlas ilustrado a medida que los visitas. Reúne sellos del pasaporte, lee notas culturales, gira el globo para un atuendo sorpresa y disfruta de más de 20 festividades culturales y de tu estante Mis raíces.",
      c3T: "Estante de recuerdos",
      c3B: "Cada país que visitas suma un recuerdo tradicional a tu estante: un muñeco Daruma de Kioto, una tetera de latón marroquí, una llama tejida peruana. Cada uno viene con una breve historia de qué es y de dónde viene.",
      c4T: "Sala del coleccionista y patio soleado",
      c4B: "Con 42 caminatas llenas tu estante y desbloqueas una sala de cuento, con vistas que cambian con las estaciones, para exponer alfombras, tapices y lámparas. Con 85 caminatas se abre un patio soleado para fuentes, faroles y mucho más.",
      c5T: "6 Grandes Viajes temáticos",
      c5B: "Recorre rutas de cinco paradas a tu ritmo: La Ruta de la Seda, Sol del Mediterráneo, Islas del Pacífico, Sabores de las Américas, Senderos alpinos y nórdicos y Corazón de África. Al terminar una, ganas un póster vintage de cuento.",
      c6T: "Postales de tus caminatas",
      c6B: "Envía a tus amistades y familia una postal aérea vintage de tu caminata, con tu compañero vestido, el paisaje de la ciudad, un matasellos y una nota cariñosa. Sin presumir de ritmo ni calorías.",
      c1Alt: "Ilustración de cuento de Kioto con una pagoda, faroles y cerezos en flor",
      c2Alt: "Mapa del mundo ilustrado con marcadores de corazón brillantes y una ruta de viaje punteada",
      c3Alt: "Un estante de madera con recuerdos tradicionales: un muñeco Daruma, una tetera de latón, una llama tejida, un molino de Delft, un amuleto contra el mal de ojo y un caballito Dala",
      c4Alt: "Una acogedora sala de cuento con alfombra y lámparas junto a un patio soleado con una fuente de mosaico",
      c5Alt: "Tres pósteres vintage de viajes de cuento: Islas del Pacífico, Sol del Mediterráneo y La Ruta de la Seda",
      c6Alt: "Una postal aérea vintage de Kioto con un compañero vestido, un sello y un matasellos",
      worldNote: "Todo está abierto durante tus 21 días gratis. Después puedes seguir explorándolo todo; ponerle atuendos a tu compañero, con las funciones de viaje que vienen con ellos, forma parte de YéYéGoGo+, y todo lo que ya reuniste sigue siendo tuyo.",
      pTitle: "Nuestra promesa de privacidad",
      p1: "Sin conexión", p1s: "Todo funciona sin internet; tus datos se quedan en tu dispositivo.",
      p2: "Sin cuenta", p2s: "Sin registro, correo ni contraseña, nunca.",
      p3: "Sin anuncios", p3s: "Cero publicidad, cero distracciones.",
      p4: "Sin rastreo", p4s: "Nunca te rastreamos ni vendemos tus datos.",
      pLink: "Lee nuestra Política de privacidad completa",
      fPrivacy: "Política de privacidad", fTerms: "Términos de uso", fSupport: "Soporte", rights: "Hecho con cariño para quienes caminan y trotan con calma.",
      invTitle: "Alguien te invitó a caminar con YéYéGoGo",
      invDesc: "YéYéGoGo es una app suave para caminar o trotar a tu ritmo. Próximamente en App Store y Google Play.",
      invEyebrow: "Alguien pensó que esto podría gustarte",
      invH1: "Ven a caminar con YéYéGoGo",
      invLead: "YéYéGoGo es una app suave para caminar o trotar a tu ritmo. Sin culpa por la velocidad, las calorías o las rachas. Puedes empezar desde cero, caminar en compañía con un solo teléfono, y guardar tus datos en tu dispositivo.",
      invSoon: "La app llegará pronto a App Store y Google Play. Puedes empezar a caminar en cuanto esté lista.",
      invMore: "Conocer más sobre YéYéGoGo",
      invReply: "¡Envíales un texto para decir que te apuntas!",
      invReplyNamed: "¡Envía un texto a {name} para decir que te apuntas!",
      invNamedH1: "{name} te invitó a caminar en compañía",
      invNamedTitle: "{name} te invitó a caminar con YéYéGoGo",
      invNamedDesc: "{name} te invitó a caminar con YéYéGoGo, una app suave para principiantes. Próximamente en App Store y Google Play.",
    },
    fr: {
      navPricing: "Tarifs", prTitle: "Des tarifs simples et tout doux", prSub: "Commence avec 21 jours où tout est ouvert. L’essentiel reste gratuit pour toujours ; ajoute YéYéGoGo+ quand tu veux.", freeName: "Gratuit", freePrice: "0 $ US", freePer: "pour toujours", fb1: "Départ en douceur, Ma routine et Objectifs", fb2: "Parcours les 867 tenues et mets-les en favoris", bestValue: "Meilleure offre", yearName: "Annuel", yearPrice: "29,99 $ US", yearPer: "par an", yearTrial: "7 jours d’essai gratuit pour les nouveaux abonnés", yearSave: "Environ 2,50 $ US par mois, soit 58 % d’économie", monthName: "Mensuel", monthPrice: "5,99 $ US", monthPer: "par mois", monthNote: "Annule quand tu veux", plusIncl: "À ma façon, les tenues à porter et tout le tour du monde", lifetime: "Tu préfères payer une seule fois ? L’achat à vie coûte 59,99 $ US, ou 44,99 $ US au tarif premiers marcheurs pendant les 90 jours qui suivent le lancement.", priceNote: "Prix indiqués en dollars américains. Ton prix local s’affiche dans l’App Store ou Google Play avant ta confirmation. Les abonnements se renouvellent automatiquement, sauf annulation au moins 24 heures avant la fin de la période en cours.", faqTitle: "Questions fréquentes", q1: "Qu’est-ce qui est gratuit ?", a1: "Départ en douceur, Ma routine et Objectifs restent gratuits pour toujours, et tu peux parcourir les 867 tenues et les mettre en favoris.", q2: "Qu’apporte YéYéGoGo+ ?", a2: "À ma façon et le planning de la semaine, les tenues à porter et tout le tour du monde qui va avec : tampons de passeport, décors de villes, souvenirs, trésors, Grands Voyages et cartes postales.", q3: "Comment fonctionnent les 21 jours et l’essai gratuit ?", a3: "Tout le monde profite de 21 jours où tout est ouvert, sans coordonnées de paiement. Si tu choisis ensuite l’abonnement annuel, les nouveaux abonnés ont en plus 7 jours d’essai gratuit ; annule au moins 24 heures avant la fin et rien ne te sera débité.", q4: "Je peux annuler ?", a4: "Oui, à tout moment, dans les réglages de ton compte App Store ou Google Play. Tu gardes YéYéGoGo+ jusqu’à la fin de la période payée, et tout ce que tu as collecté reste à toi.",
      title: "YéYéGoGo · La marche et le jogging, tout en douceur",
      desc: "Marche et cours à ton rythme, sans culpabiliser pour la vitesse, les calories ou les séries. Une appli douillette qui marche hors ligne, avec 867 tenues de plus de 155 pays, des villes de conte, des souvenirs et une carte du monde à explorer.",
      navWorld: "Monde", navModes: "Modes", navWardrobe: "Garde-robe", navPrivacy: "Confidentialité",
      eyebrow: "La marche et le jogging, tout en douceur",
      h1a: "Marche et cours à ton rythme", h1b: "sans culpabiliser pour la vitesse, les calories ou les séries.", h1sep: " — ",
      sub: "Un adorable copain t’encourage à chaque séance. Pas de classement, pas de pression : ton rythme, ta journée.",
      badgeApple: "App Store", badgeGoogle: "Google Play", badgeAppleSmall: "Télécharger dans l’", badgeGoogleSmall: "Disponible sur", soon: "Bientôt",
      modesTitle: "Quatre façons de commencer, toutes à ton rythme",
      modesSub: "Change quand tu veux. Rien ne t’engage.",
      mvTitle: "Marche, jogging ou les deux", mvSub: "Choisis ta façon de bouger. Change quand tu veux, sans rien perdre de tes progrès.", mvWalkT: "La marche", mvWalkB: "Marche soutenue, en côte, dans les escaliers ou sur tapis incliné, jusqu’à 20, 30 puis 45 minutes sans t’arrêter. Aucun jogging, jamais.", mvJogT: "Marche et jogging", mvJogB: "De la marche tranquille avec de courts joggings tout doux qui s’allongent peu à peu, vers tes premiers 2, 5 ou 10 km.", mvMixT: "Un peu des deux", mvMixB: "Le programme marche et jogging, avec un bouton pour remplacer n’importe quel jogging par une marche soutenue, même en pleine séance.",
      freeTag: "Gratuit pour toujours", plusTag: "Dans YéYéGoGo+",
      trial: "21 jours où tout est ouvert", trialSep: " — ", trialSub: "les quatre modes, la Garde-robe du copain et tout le tour du monde, sans coordonnées de paiement.",
      wTitle: "La garde-robe de ton copain : 867 tenues du monde entier",
      wSub: "Habille ton copain avec des tenues traditionnelles de plus de 155 pays et cultures. Choisis-en une pour chaque marche.",
      wNote: "…et des centaines d’autres, de toutes les régions du monde.",
      st1n: "867",
      st1l: "tenues illustrées",
      st2n: "155+",
      st2l: "pays et cultures",
      st3n: "155+",
      st3l: "villes et villages",
      st4n: "6",
      st4l: "Grands Voyages",
      celTitle: "10 scènes de fête en tenue",
      celBody: "À la fin d’une marche, ton copain prend la vedette dans la tenue que tu as choisie, entouré d’amis qui l’acclament, dans l’une des 10 scènes de fête façon livre d’images. Tu peux aussi partager un Collage du monde 3×3 de tes tenues.",
      celAlt: "Quatre scènes de fête façon livre d’images avec un copain en kimono, en robe mexicaine, en kente ghanéen et en caftan marocain",
      worldTitle: "Un monde entier à parcourir",
      worldSub: "Chaque marche peut t’emmener ailleurs. Enfile une tenue et ton copain visite son pays, avec décors, tampons et souvenirs à garder. Pas de série, pas de pression : rien n’est jamais retiré.",
      c1T: "De vraies villes et de vrais villages",
      c1B: "Passe devant des monuments de conte à Kyoto, Chefchaouen, Hallstatt, Cusco et plus de 150 autres villes et villages. Une carte postale illustrée accompagne ton copain à chaque marche.",
      c2T: "Carte et passeport du monde",
      c2B: "Les pays s’allument sur un atlas illustré au fil de tes visites. Collectionne les tampons du passeport, lis des notes culturelles, fais tourner le globe pour une tenue surprise, et profite de plus de 20 fêtes culturelles et d’une étagère Mes racines.",
      c3T: "Étagère à souvenirs",
      c3B: "Chaque pays visité ajoute un souvenir traditionnel à ton étagère : une poupée Daruma de Kyoto, une théière en laiton marocaine, un lama tissé péruvien. Chacun s’accompagne d’une courte histoire sur ce qu’il est et d’où il vient.",
      c4T: "Salon du collectionneur et patio ensoleillé",
      c4B: "Après 42 marches, ton étagère est pleine et tu débloques un salon de conte, avec vue sur les saisons, pour exposer tapis, tapisseries et lampes. À 85 marches, un patio ensoleillé s’ouvre pour accueillir fontaines, lanternes et bien plus.",
      c5T: "6 Grands Voyages thématiques",
      c5B: "Parcours des itinéraires de cinq étapes à ton rythme : La Route de la soie, Soleil de Méditerranée, Îles du Pacifique, Saveurs des Amériques, Sentiers alpins et nordiques et Cœur de l’Afrique. Termine-en un pour gagner une affiche vintage.",
      c6T: "Cartes postales de marche",
      c6B: "Envoie à tes proches une carte postale vintage de ta marche, avec ton copain habillé, le décor de la ville, un cachet de la poste et un mot chaleureux. Jamais de vantardise sur l’allure ou les calories.",
      c1Alt: "Illustration de conte de Kyoto avec une pagode, des lanternes et des cerisiers en fleurs",
      c2Alt: "Carte du monde illustrée avec des épingles en cœur lumineuses et un trajet en pointillés",
      c3Alt: "Une étagère en bois de souvenirs traditionnels : une poupée Daruma, une théière en laiton, un lama tissé, un moulin de Delft, un porte-bonheur contre le mauvais œil et un cheval Dala",
      c4Alt: "Un salon de conte douillet avec tapis et lampes à côté d’un patio ensoleillé avec une fontaine en mosaïque",
      c5Alt: "Trois affiches vintage de voyages : Îles du Pacifique, Soleil de Méditerranée et La Route de la soie",
      c6Alt: "Une carte postale vintage de Kyoto avec un copain habillé, un timbre et un cachet de la poste",
      worldNote: "Tout est ouvert pendant tes 21 jours gratuits. Ensuite, tu peux toujours tout parcourir ; porter les tenues, et tout le tour du monde qui va avec, fait partie de YéYéGoGo+. Et tout ce que tu as déjà collecté reste à toi.",
      pTitle: "Notre promesse de confidentialité",
      p1: "Hors ligne d’abord", p1s: "Fonctionne sans connexion ; tes données restent sur ton appareil.",
      p2: "Aucun compte requis", p2s: "Ni inscription, ni e-mail, ni mot de passe. Jamais.",
      p3: "Aucune publicité", p3s: "Zéro pub, zéro distraction.",
      p4: "Aucun suivi", p4s: "Nous ne te suivons pas et ne vendons jamais tes données.",
      pLink: "Lire notre Politique de confidentialité complète",
      fPrivacy: "Politique de confidentialité", fTerms: "Conditions d’utilisation", fSupport: "Assistance", rights: "Fait avec soin pour les marcheurs et joggeurs tout en douceur.",
      invTitle: "Quelqu’un t’invite à marcher avec YéYéGoGo",
      invDesc: "YéYéGoGo est une appli douce pour marcher ou trottiner à ton rythme. Bientôt sur l’App Store et Google Play.",
      invEyebrow: "Quelqu’un a pensé que ça pourrait te plaire",
      invH1: "Viens marcher avec YéYéGoGo",
      invLead: "YéYéGoGo est une appli douce pour marcher ou trottiner à ton rythme. Pas de culpabilité liée à la vitesse, aux calories ou aux séries. Tu peux commencer tout doucement, marcher à deux sur un seul téléphone, et garder tes données sur ton appareil.",
      invSoon: "L’appli arrive bientôt sur l’App Store et Google Play. Tu pourras commencer à marcher dès qu’elle sera prête.",
      invMore: "En savoir plus sur YéYéGoGo",
      invReply: "Envoie-leur un texto pour dire que ça te dit !",
      invReplyNamed: "Envoie un texto à {name} pour dire que ça te dit !",
      invNamedH1: "{name} t’invite à marcher à deux",
      invNamedTitle: "{name} t’invite à marcher avec YéYéGoGo",
      invNamedDesc: "{name} t’invite à marcher avec YéYéGoGo, une appli douce pour débuter. Bientôt sur l’App Store et Google Play.",
    },
    ar: {
      navPricing: "الأسعار", prTitle: "أسعار بسيطة ولطيفة", prSub: "ابدأ بـ21 يومًا وكل شيء متاح. تبقى الأساسيات مجانية إلى الأبد، وأضف ⁦YéYéGoGo+⁩ متى شئت.", freeName: "مجاني", freePrice: "⁦0 US$⁩", freePer: "إلى الأبد", fb1: "«بداية سهلة» و«روتيني» و«خطط بأهداف»", fb2: "تصفّح الأزياء الـ867 كلها وأضفها إلى المفضّلة", bestValue: "الأفضل قيمةً", yearName: "سنوي", yearPrice: "⁦29.99 US$⁩", yearPer: "سنويًا", yearTrial: "تجربة مجانية لمدة 7 أيام للمشتركين الجدد", yearSave: "نحو ⁦2.50 US$⁩ شهريًا، أي توفير 58%", monthName: "شهري", monthPrice: "⁦5.99 US$⁩", monthPer: "شهريًا", monthNote: "ألغِ في أي وقت", plusIncl: "«صمّم خطتك» وارتداء الأزياء وكل ميزات السفر حول العالم", lifetime: "تفضّل الدفع مرة واحدة؟ الشراء مدى الحياة بسعر ⁦59.99 US$⁩، أو ⁦44.99 US$⁩ بسعر الأعضاء الأوائل خلال أول 90 يومًا بعد الإطلاق.", priceNote: "الأسعار المعروضة بالدولار الأمريكي. يظهر سعرك المحلي في ⁦App Store⁩ أو ⁦Google Play⁩ قبل التأكيد. تتجدد الاشتراكات تلقائيًا ما لم تُلغَ قبل 24 ساعة على الأقل من نهاية الفترة الحالية.", faqTitle: "أسئلة شائعة", q1: "ما الذي يبقى مجانيًا؟", a1: "تبقى «بداية سهلة» و«روتيني» و«خطط بأهداف» مجانية إلى الأبد، ويمكنك تصفّح الأزياء الـ867 كلها وإضافتها إلى المفضّلة.", q2: "ماذا يضيف ⁦YéYéGoGo+⁩؟", a2: "وضع «صمّم خطتك» والخطة الأسبوعية، وارتداء الأزياء، وميزات السفر حول العالم المرتبطة بها: أختام جواز السفر ومشاهد المدن والتذكارات والكنوز والرحلات الكبرى والبطاقات البريدية.", q3: "كيف تعمل الأيام الـ21 والتجربة المجانية؟", a3: "يحصل الجميع على 21 يومًا وكل شيء متاح، دون الحاجة إلى بيانات دفع. وإذا اخترت بعدها الاشتراك السنوي، يحصل المشتركون الجدد أيضًا على تجربة مجانية لمدة 7 أيام؛ ألغِ الاشتراك قبل 24 ساعة على الأقل من نهايتها ولن يُخصم منك أي مبلغ.", q4: "هل يمكنني الإلغاء؟", a4: "نعم، في أي وقت من إعدادات حسابك في ⁦App Store⁩ أو ⁦Google Play⁩. يبقى ⁦YéYéGoGo+⁩ لديك حتى نهاية الفترة المدفوعة، وكل ما جمعته يبقى لك.",
      title: "YéYéGoGo · رفيقك اللطيف للمشي والهرولة",
      desc: "امشِ وهرول على راحتك، دون أن تشغلك السرعة أو السعرات أو الأيام المتتالية. رفيق دافئ يعمل دون إنترنت، مع 867 زيًّا من أكثر من 155 بلدًا، ومدن كأنها من الحكايات، وتذكارات، وخريطة للعالم تستكشفها.",
      navWorld: "العالم", navModes: "الأوضاع", navWardrobe: "الخزانة", navPrivacy: "الخصوصية",
      eyebrow: "رفيقك اللطيف للمشي والهرولة",
      h1a: "امشِ وهرول على راحتك", h1b: "دون أن تشغلك السرعة أو السعرات أو الأيام المتتالية.", h1sep: " — ",
      sub: "رفيق صغير دافئ يشجّعك في كل حصة. بلا قوائم ترتيب ولا ضغط: وتيرتك أنت، ويومك أنت.",
      badgeApple: "App Store", badgeGoogle: "Google Play", badgeAppleSmall: "حمّله من", badgeGoogleSmall: "احصل عليه من", soon: "قريبًا",
      modesTitle: "أربع طرق للبدء، كلها على راحتك",
      modesSub: "بدّل متى شئت. لا شيء هنا يقيّدك.",
      mvTitle: "امشِ أو هرول أو اجمع بينهما", mvSub: "اختر الطريقة التي تحب أن تتحرك بها، وغيّرها متى شئت دون أن تفقد تقدّمك.", mvWalkT: "المشي", mvWalkB: "مشي سريع ومشي صاعد على تلة أو درج أو جهاز مشي مائل، يتدرّج حتى 20 ثم 30 ثم 45 دقيقة دون توقف. بلا هرولة إطلاقًا.", mvJogT: "مشي وهرولة", mvJogB: "مشي هادئ مع فترات هرولة قصيرة ولطيفة تطول مع الوقت، نحو أول 2 أو 5 أو 10 كم.", mvMixT: "قليل من هذا وذاك", mvMixB: "خطة المشي والهرولة، مع زر يحوّل أي فترة هرولة إلى مشي سريع، حتى في منتصف الحصة.",
      freeTag: "مجاني للأبد", plusTag: "ضمن \u2066YéYéGoGo+\u2069",
      trial: "21 يومًا وكل شيء متاح", trialSep: " — ", trialSub: "الأوضاع الأربعة وخزانة رفيقك وكل ميزات السفر حول العالم، دون الحاجة إلى بيانات دفع.",
      wTitle: "خزانة رفيقك: 867 زيًّا من حول العالم",
      wSub: "ألبِس رفيقك أزياء تقليدية دافئة من أكثر من 155 بلدًا وثقافة. اختر زيًّا لكل جولة مشي.",
      wNote: "…والمئات غيرها من كل مناطق العالم.",
      st1n: "867",
      st1l: "زيًّا مرسومًا",
      st2n: "155+",
      st2l: "بلدًا وثقافة",
      st3n: "155+",
      st3l: "مدينة وقرية",
      st4n: "6",
      st4l: "رحلات كبرى",
      celTitle: "10 مشاهد احتفال بزيّ رفيقك",
      celBody: "عند انتهاء جولة المشي، يتصدّر رفيقك المشهد بالزيّ الذي اخترته، وحوله أصدقاء يهتفون له، في واحد من 10 مشاهد احتفال مرسومة. ويمكنك أيضًا مشاركة لوحة صور العالم 3×3 لأزيائك.",
      celAlt: "أربعة مشاهد احتفال مرسومة برفيق يرتدي كيمونو وثوبًا مكسيكيًا وكنتي غانيًا وقفطانًا مغربيًا",
      worldTitle: "عالم كامل لتمشي فيه",
      worldSub: "كل جولة مشي قد تأخذك إلى مكان جديد. ألبِس رفيقك زيًّا فيزور بلده، وتحصل على مناظر وأختام وتذكارات تحتفظ بها. بلا أيام متتالية ولا ضغط، ولا يُؤخذ منك شيء أبدًا.",
      c1T: "مدن وقرى حقيقية",
      c1B: "امشِ بجانب معالم كأنها من الحكايات في كيوتو وشفشاون وهالشتات وكوسكو وأكثر من 150 مدينة وقرية أخرى. بطاقة بريدية مرسومة تظهر خلف رفيقك في كل جولة مشي.",
      c2T: "خريطة العالم وجواز السفر",
      c2B: "تضيء البلدان على أطلس مرسوم دافئ كلما زرتها. اجمع أختام الجواز، واقرأ ملاحظات ثقافية، وأدِر الكرة الأرضية لزيّ مفاجئ، واستمتع بأكثر من 20 مناسبة ثقافية ورفّ «جذوري».",
      c3T: "رفّ التذكارات",
      c3B: "كل بلد تزوره يضيف تذكارًا تقليديًا إلى رفّك: دمية داروما من كيوتو، وإبريق نحاسي مغربي، ولاما منسوجة من بيرو. ومع كل تذكار حكاية قصيرة عن ماهيته وأصله.",
      c4T: "غرفة المقتنيات والفناء المشمس",
      c4B: "بعد 42 جولة مشي يمتلئ رفّك وتُفتح لك غرفة جلوس كأنها من الحكايات، بنافذة تتبدّل مناظرها مع الفصول، لتعرض فيها السجاد والمنسوجات والمصابيح. وعند 85 جولة مشي يُفتح فناء مشمس للنوافير والفوانيس وغيرها.",
      c5T: "6 رحلات كبرى بمواضيع مختلفة",
      c5B: "اقطع رحلات من خمس محطات بوتيرتك: طريق الحرير، وشمس المتوسط، وجزر المحيط الهادئ، ونكهات الأمريكتين، ودروب الألب والشمال، وقلب أفريقيا. وأنهِ رحلة لتنال ملصقًا عتيقًا مرسومًا.",
      c6T: "بطاقات المشي البريدية",
      c6B: "أرسل إلى أصدقائك وعائلتك بطاقة بريد جوي عتيقة من جولتك، فيها رفيقك بزيّه ومناظر المدينة وختم بريدي وكلمة دافئة. بلا تفاخر بالسرعة أو السعرات أبدًا.",
      c1Alt: "رسم من عالم الحكايات لمدينة كيوتو بمعبد وفوانيس وأزهار الكرز",
      c2Alt: "خريطة عالم مرسومة بدبابيس قلوب مضيئة ومسار سفر منقّط",
      c3Alt: "رفّ خشبي عليه تذكارات تقليدية: دمية داروما وإبريق نحاسي ولاما منسوجة وطاحونة دلفت وتميمة العين وحصان دالا",
      c4Alt: "غرفة جلوس دافئة كأنها من الحكايات بسجادة ومصابيح بجانب فناء مشمس بنافورة من الفسيفساء",
      c5Alt: "ثلاثة ملصقات رحلات عتيقة مرسومة: جزر المحيط الهادئ وشمس المتوسط وطريق الحرير",
      c6Alt: "بطاقة بريد جوي عتيقة من كيوتو عليها رفيق بزيّه وطابع وختم بريدي",
      worldNote: "كل شيء مفتوح خلال أيامك الـ21 المجانية. بعدها تستطيع تصفّح كل شيء؛ أما ارتداء الأزياء وميزات السفر المرتبطة بها فجزء من ⁦YéYéGoGo+⁩، وكل ما جمعته من قبل يبقى لك.",
      pTitle: "وعدنا لك بالخصوصية",
      p1: "يعمل دون اتصال", p1s: "يعمل بلا إنترنت، وبياناتك تبقى على جهازك.",
      p2: "بلا حساب", p2s: "بلا تسجيل أو بريد إلكتروني أو كلمة مرور، أبدًا.",
      p3: "بلا إعلانات", p3s: "لا إعلانات ولا مشتتات.",
      p4: "بلا تتبّع", p4s: "لا نتتبّعك ولا نبيع بياناتك أبدًا.",
      pLink: "اقرأ سياسة الخصوصية كاملة",
      fPrivacy: "سياسة الخصوصية", fTerms: "شروط الاستخدام", fSupport: "الدعم", rights: "صُنع بعناية للمشاة والمهرولين بهدوء.",
      invTitle: "دعوة للمشي مع YéYéGoGo",
      invDesc: "YéYéGoGo تطبيق هادئ للمشي أو الهرولة على مهلك. قريباً على App Store وGoogle Play.",
      invEyebrow: "شخص ما رأى أن هذا قد يعجبك",
      invH1: "هيا نمشي مع YéYéGoGo",
      invLead: "YéYéGoGo تطبيق هادئ للمشي أو الهرولة على مهلك. بلا شعور بالذنب بسبب السرعة أو السعرات أو السلاسل. يمكن البدء بسهولة، والمشي برفقة شخص على هاتف واحد، والاحتفاظ بالبيانات على جهازك.",
      invSoon: "التطبيق قادم قريباً إلى App Store وGoogle Play. يمكن بدء المشي فور أن يصبح جاهزاً.",
      invMore: "معرفة المزيد عن YéYéGoGo",
      invReply: "يمكنك الرد برسالة للتعبير عن رغبتك في المشاركة.",
      invReplyNamed: "رد على {name} برسالة للتعبير عن رغبتك في المشاركة.",
      invNamedH1: "دعوة من {name} للمشي معا",
      invNamedTitle: "دعوة من {name} للمشي مع YéYéGoGo",
      invNamedDesc: "دعوة من {name} للمشي مع YéYéGoGo، تطبيق هادئ للمبتدئين. قريباً على App Store وGoogle Play.",
    },
    pt: {
      navPricing: "Preços", prTitle: "Preços simples e sem pressão", prSub: "Comece com 21 dias com tudo liberado. O básico é grátis para sempre; adicione o YéYéGoGo+ quando quiser.", freeName: "Grátis", freePrice: "US$ 0", freePer: "para sempre", fb1: "Começo Leve, Minha Rotina e Planos com Meta", fb2: "Explore e favorite todos os 867 looks", bestValue: "Melhor custo-benefício", yearName: "Anual", yearPrice: "US$ 29,99", yearPer: "por ano", yearTrial: "7 dias de teste gratuito para novos assinantes", yearSave: "Cerca de US$ 2,50 por mês: economia de 58%", monthName: "Mensal", monthPrice: "US$ 5,99", monthPer: "por mês", monthNote: "Cancele quando quiser", plusIncl: "Monte o Seu, vestir looks no seu parceiro e todos os recursos de viagem pelo mundo", lifetime: "Prefere pagar uma vez só? O Vitalício custa US$ 59,99, ou US$ 44,99 no preço de lançamento durante os primeiros 90 dias.", priceNote: "Preços em dólares americanos. O preço na sua moeda aparece na App Store ou no Google Play antes de você confirmar. As assinaturas são renovadas automaticamente, a menos que sejam canceladas pelo menos 24 horas antes do fim do período atual.", faqTitle: "Perguntas frequentes", q1: "O que é grátis?", a1: "Começo Leve, Minha Rotina e Planos com Meta são grátis para sempre, e você pode explorar e favoritar todos os 867 looks.", q2: "O que o YéYéGoGo+ acrescenta?", a2: "Monte o Seu e o plano semanal, vestir looks no seu parceiro e os recursos de viagem pelo mundo que vêm junto: carimbos no passaporte, paisagens das cidades, suvenires, tesouros, Grandes Roteiros e cartões-postais.", q3: "Como funcionam os 21 dias e o teste gratuito?", a3: "Todo mundo ganha 21 dias com tudo liberado, sem precisar de dados de pagamento. Se depois você escolher o plano anual, novos assinantes ainda ganham 7 dias de teste gratuito; cancele pelo menos 24 horas antes do fim e nada será cobrado.", q4: "Posso cancelar?", a4: "Sim, quando quiser, nos ajustes da sua conta da App Store ou do Google Play. Você continua com o YéYéGoGo+ até o fim do período pago, e tudo o que você colecionou continua seu.",
      title: "YéYéGoGo · Caminhe e corra no seu ritmo",
      desc: "Caminhe e corra no seu ritmo, sem culpa por velocidade, calorias ou sequências. Um app aconchegante que funciona offline, com 867 looks de mais de 155 países, cidades de livro ilustrado, suvenires e um mapa-múndi para explorar.",
      navWorld: "Mundo", navModes: "Modos", navWardrobe: "Guarda-roupa", navPrivacy: "Privacidade",
      eyebrow: "Seu parceiro tranquilo de caminhada e corrida",
      h1a: "Caminhe e corra no seu ritmo", h1b: "sem culpa por velocidade, calorias ou sequências.", h1sep: ", ",
      sub: "Um parceirinho carinhoso torce por você em cada treino. Sem rankings, sem pressão: o seu ritmo, o seu dia.",
      badgeApple: "App Store", badgeGoogle: "Google Play", badgeAppleSmall: "Baixe na", badgeGoogleSmall: "Disponível no", soon: "Em breve",
      modesTitle: "Quatro jeitos de começar, todos no seu ritmo",
      modesSub: "Dá para trocar quando quiser. Nada aqui te prende.",
      mvTitle: "Caminhe, corra ou os dois", mvSub: "Escolha como você gosta de se mexer. Mude quando quiser sem perder o seu progresso.", mvWalkT: "Caminhada", mvWalkB: "Caminhada rápida e na subida, na escada ou na esteira inclinada, até 20, 30 e depois 45 minutos sem parar. Sem precisar correr, nunca.", mvJogT: "Caminhada e corrida", mvJogB: "Caminhadas tranquilas com corridinhas curtas e leves que vão aumentando, rumo aos seus primeiros 2K, 5K ou 10K.", mvMixT: "Um pouco de cada", mvMixB: "O plano de caminhada e corrida, com um botão para trocar qualquer corrida por uma caminhada rápida, até no meio do treino.",
      freeTag: "Grátis para sempre", plusTag: "No YéYéGoGo+",
      trial: "21 dias com tudo liberado", trialSep: ": ", trialSub: "os quatro modos, o Guarda-roupa do Parceiro e todos os recursos de viagem pelo mundo, sem precisar de dados de pagamento.",
      wTitle: "O guarda-roupa do seu parceiro: 867 looks do mundo todo",
      wSub: "Vista seu parceiro com looks tradicionais e aconchegantes de mais de 155 países e culturas. Escolha um para cada caminhada.",
      wNote: "…e centenas de outros, de todas as regiões do mundo.",
      st1n: "867",
      st1l: "looks ilustrados",
      st2n: "155+",
      st2l: "países e culturas",
      st3n: "155+",
      st3l: "cidades e vilarejos",
      st4n: "6",
      st4l: "Grandes Roteiros",
      celTitle: "10 cenas de comemoração com seu parceiro bem vestido",
      celBody: "Terminou a caminhada? Seu parceiro vira o centro da festa com o look que você escolheu, cercado de amigos torcendo, em uma de 10 cenas de comemoração de livro ilustrado. Dá também para compartilhar uma Colagem Mundial 3×3 com seus looks.",
      celAlt: "Quatro cenas de comemoração de livro ilustrado com um parceiro de quimono, vestido mexicano, kente de Gana e cafetã marroquino",
      worldTitle: "Um mundo inteiro para percorrer",
      worldSub: "Cada caminhada pode levar você a um lugar novo. Vista um look e seu parceiro visita o país dele, com paisagens, carimbos e suvenires para guardar. Sem sequências, sem pressão: nada é tirado de você.",
      c1T: "Cidades e vilarejos de verdade",
      c1B: "Passe por pontos turísticos de livro ilustrado em Kyoto, Chefchaouen, Hallstatt, Cusco e mais de 150 cidades e vilarejos. Um cartão-postal ilustrado aparece atrás do seu parceiro em cada caminhada.",
      c2T: "Mapa-Múndi e Passaporte",
      c2B: "Os países se acendem em um atlas ilustrado e aconchegante conforme você visita. Junte carimbos no passaporte, leia notas culturais, gire o globo para sortear um look surpresa e aproveite mais de 20 datas comemorativas do mundo e a prateleira Minhas Raízes.",
      c3T: "Prateleira de Suvenires",
      c3B: "Cada país que você visita coloca uma lembrança tradicional na sua prateleira: um boneco Daruma de Kyoto, um bule de latão marroquino, uma lhama tecida do Peru. Cada uma vem com uma historinha sobre o que é e de onde vem.",
      c4T: "Sala do Colecionador e Pátio do Jardim",
      c4B: "Complete sua prateleira com 42 caminhadas e desbloqueie uma sala de livro ilustrado, com vista da janela que muda com as estações, para tapetes, tapeçarias e luminárias. Com 85 caminhadas, abre um Pátio Ensolarado do Jardim para fontes, lanternas e muito mais.",
      c5T: "6 Grandes Roteiros temáticos",
      c5B: "Faça roteiros de cinco paradas no seu ritmo: A Rota da Seda, Sol do Mediterrâneo, Ilhas do Pacífico, Sabores das Américas, Trilhas Alpinas e Nórdicas e Coração da África. Ao terminar um, você ganha um pôster vintage de livro ilustrado.",
      c6T: "Cartões-postais das caminhadas",
      c6B: "Mande para amigos e família um cartão-postal vintage de correio aéreo da sua caminhada, com seu parceiro bem vestido, a paisagem da cidade, um carimbo postal e um recado carinhoso. Sem se gabar de ritmo ou calorias, nunca.",
      c1Alt: "Ilustração de livro infantil de Kyoto com um pagode, lanternas e cerejeiras em flor",
      c2Alt: "Mapa-múndi ilustrado com marcadores de coração brilhantes e uma trilha de viagem tracejada",
      c3Alt: "Uma prateleira de madeira com suvenires tradicionais: um boneco Daruma, um bule de latão, uma lhama tecida, um moinho de Delft, um amuleto de olho grego e um cavalinho de Dala",
      c4Alt: "Uma sala aconchegante de livro ilustrado com tapete e luminárias ao lado de um pátio ensolarado com uma fonte de mosaico",
      c5Alt: "Três pôsteres vintage de roteiros de livro ilustrado: Ilhas do Pacífico, Sol do Mediterrâneo e A Rota da Seda",
      c6Alt: "Um cartão-postal vintage de correio aéreo de Kyoto com um parceiro bem vestido, um selo e um carimbo postal",
      worldNote: "Tudo fica liberado durante seus 21 dias grátis. Depois, você continua podendo explorar tudo; vestir looks no seu parceiro, com os recursos de viagem que vêm junto, faz parte do YéYéGoGo+, e tudo o que você já colecionou continua seu.",
      pTitle: "Nossa promessa de privacidade",
      p1: "Funciona offline", p1s: "Funciona sem internet; seus dados ficam no seu aparelho.",
      p2: "Sem conta", p2s: "Sem cadastro, e-mail ou senha, nunca.",
      p3: "Sem anúncios", p3s: "Zero publicidade, zero distrações.",
      p4: "Sem rastreamento", p4s: "Nunca rastreamos você nem vendemos seus dados.",
      pLink: "Leia nossa Política de Privacidade completa",
      fPrivacy: "Política de Privacidade", fTerms: "Termos de Uso", fSupport: "Suporte", rights: "Feito com carinho para quem caminha e corre sem pressa.",
      invTitle: "Alguém te convidou para caminhar com o YéYéGoGo",
      invDesc: "YéYéGoGo é um app leve para caminhar ou trotar no seu ritmo. Em breve na App Store e no Google Play.",
      invEyebrow: "Alguém pensou que isso podia te agradar",
      invH1: "Venha caminhar com o YéYéGoGo",
      invLead: "YéYéGoGo é um app leve para caminhar ou trotar no seu ritmo. Sem culpa por velocidade, calorias ou sequências. Você pode começar do zero, caminhar em companhia com um só celular, e guardar seus dados no seu aparelho.",
      invSoon: "O app chega em breve na App Store e no Google Play. Você pode começar a caminhar assim que ele estiver pronto.",
      invMore: "Saiba mais sobre o YéYéGoGo",
      invReply: "Mande um texto para eles dizendo que você topa!",
      invReplyNamed: "Mande um texto para {name} dizendo que você topa!",
      invNamedH1: "{name} te convidou para caminhar em companhia",
      invNamedTitle: "{name} te convidou para caminhar com o YéYéGoGo",
      invNamedDesc: "{name} te convidou para caminhar com o YéYéGoGo, um app leve para iniciantes. Em breve na App Store e no Google Play.",
    },
    de: {
      navPricing: "Preise",
      prTitle: "Einfache, faire Preise",
      prSub: "Am Anfang hast du 21 Tage lang alles. Das Wichtigste bleibt für immer kostenlos, und YéYéGoGo+ kannst du dazunehmen, wann du magst.",
      freeName: "Kostenlos",
      freePrice: "0 €",
      freePer: "für immer",
      fb1: "Sanfter Start, Meine Routine und Zielpläne",
      fb2: "Alle 867 Outfits ansehen und merken",
      bestValue: "Am günstigsten",
      yearName: "Jährlich",
      yearPrice: "29,99 €",
      yearPer: "pro Jahr",
      yearTrial: "Beim ersten Abschluss 7 Tage kostenlos testen",
      yearSave: "Etwa 2,50 € im Monat, 58 % günstiger",
      monthName: "Monatlich",
      monthPrice: "5,99 €",
      monthPer: "pro Monat",
      monthNote: "Jederzeit kündbar",
      plusIncl: "Selbst bauen, Outfits anziehen und deine ganze Welt",
      lifetime: "Lieber einmal zahlen? Für immer kostet 59,99 €. In den ersten 90 Tagen nach dem Start gibt es dafür einen Einführungspreis.",
      priceNote: "Preise in Euro für Deutschland und Österreich, inklusive Mehrwertsteuer. In der Schweiz und anderswo siehst du deinen Preis im App Store oder bei Google Play, bevor du bestätigst. Abos verlängern sich automatisch, wenn du nicht spätestens 24 Stunden vor Ende des laufenden Zeitraums kündigst.",
      faqTitle: "Fragen",
      q1: "Was ist kostenlos?",
      a1: "Sanfter Start, Meine Routine und Zielpläne bleiben für immer kostenlos, und du kannst dir alle 867 Outfits ansehen und merken.",
      q2: "Was bringt YéYéGoGo+ dazu?",
      a2: "Selbst bauen und den Wochenplan, das Anziehen der Outfits und alles, was zu deiner Welt gehört: Passstempel, Städte im Hintergrund, Souvenirs, Schätze, Große Reisen und Postkarten.",
      q3: "Wie funktionieren die 21 Tage und der kostenlose Test?",
      a3: "Alle bekommen 21 Tage, in denen alles offen ist, ohne Zahlungsdaten. Wenn du danach das Jahresabo wählst und es zum ersten Mal abschließt, kannst du es noch 7 Tage kostenlos testen. Kündigst du spätestens 24 Stunden vor dem Ende, zahlst du nichts.",
      q4: "Kann ich kündigen?",
      a4: "Ja, jederzeit in den Kontoeinstellungen im App Store oder bei Google Play. YéYéGoGo+ bleibt bis zum Ende des bezahlten Zeitraums aktiv, und alles, was du gesammelt hast, bleibt deins.",
      title: "YéYéGoGo · Gehen und Joggen in deinem Tempo",
      desc: "Geh und jogge in deinem Tempo, ohne schlechtes Gewissen wegen Tempo, Kalorien oder Serien. Eine gemütliche App, die offline funktioniert, mit 867 Outfits aus über 155 Ländern, Städten wie im Bilderbuch, Souvenirs und einer Weltkarte.",
      navWorld: "Welt",
      navModes: "Modi",
      navWardrobe: "Kleiderschrank",
      navPrivacy: "Datenschutz",
      eyebrow: "Deine ruhige Begleitung beim Gehen und Joggen",
      h1a: "Geh und jogge in deinem Tempo",
      h1b: "ohne schlechtes Gewissen wegen Tempo, Kalorien oder Serien.",
      h1sep: ", ",
      sub: "Eine kleine, herzliche Begleitung freut sich über jede Runde, zu der du losgehst. Keine Ranglisten, kein Druck. Dein Tempo, dein Tag.",
      badgeApple: "App Store",
      badgeGoogle: "Google Play",
      badgeAppleSmall: "Laden im",
      badgeGoogleSmall: "Jetzt bei",
      soon: "Bald verfügbar",
      modesTitle: "Vier Wege zum Anfangen, alle in deinem Tempo",
      modesSub: "Du kannst jederzeit wechseln. Nichts hier legt dich fest.",
      mvTitle: "Gehen, joggen oder beides",
      mvSub: "Such dir aus, wie du dich bewegen magst. Du kannst jederzeit wechseln, und dein Fortschritt kommt mit.",
      mvWalkT: "Gehen",
      mvWalkB: "Zügig gehen, bergauf, auf Treppen oder auf dem Laufband mit Steigung, bis 20, 30 und 45 Minuten am Stück. Joggen musst du nie.",
      mvJogT: "Gehen und Joggen",
      mvJogB: "Lockeres Gehen mit kurzen, sanften Stücken zum Joggen, die mit der Zeit länger werden, bis zu deinen ersten 2 km, 5 km oder 10 km.",
      mvMixT: "Ein bisschen von beidem",
      mvMixB: "Der Plan mit Gehen und Joggen, und bei jedem Joggen ein Knopf „Lieber zügig gehen“, auch mitten in der Einheit.",
      freeTag: "Für immer kostenlos",
      plusTag: "In YéYéGoGo+",
      trial: "21 Tage, in denen alles offen ist",
      trialSep: ": ",
      trialSub: "alle vier Modi, der Kleiderschrank und die ganze Welt, ohne Zahlungsdaten.",
      wTitle: "Ein Kleiderschrank aus aller Welt: 867 Outfits",
      wSub: "Zieh deiner Begleitung gemütliche Trachten aus über 155 Ländern und Kulturen an. Für jede Runde ein Look.",
      wNote: "…und Hunderte mehr, aus allen Teilen der Welt.",
      st1n: "867",
      st1l: "gezeichnete Outfits",
      st2n: "155+",
      st2l: "Länder und Kulturen",
      st3n: "155+",
      st3l: "Städte und Dörfer",
      st4n: "6",
      st4l: "Große Reisen",
      celTitle: "10 festliche Szenen zum Feiern",
      celBody: "Nach jeder Runde steht deine Begleitung im ausgesuchten Outfit im Mittelpunkt, umringt von jubelnden Freunden, in einer von 10 Szenen wie aus dem Bilderbuch. Deine Looks kannst du auch als Weltcollage mit 3 × 3 Bildern teilen.",
      celAlt: "Vier festliche Bilderbuchszenen mit einer Begleitung im Kimono, im mexikanischen Kleid, in ghanaischem Kente und im marokkanischen Kaftan",
      worldTitle: "Eine ganze Welt zum Durchgehen",
      worldSub: "Jede Runde kann dich woandershin bringen. Zieh ein Outfit an, und deine Begleitung besucht das passende Land, mit Landschaften, Stempeln und Souvenirs zum Behalten. Keine Serien, kein Druck, und dir wird nie etwas weggenommen.",
      c1T: "Echte Städte und Dörfer",
      c1B: "Geh an Wahrzeichen wie aus dem Bilderbuch vorbei, in Kyoto, Chefchaouen, Hallstatt, Cusco und über 150 weiteren Städten und Dörfern. Bei jeder Runde steht eine Ansicht wie auf einer Postkarte hinter deiner Begleitung.",
      c2T: "Weltkarte und Weltpass",
      c2B: "Auf einem gemütlichen, gezeichneten Atlas leuchten die Länder auf, die du besuchst. Sammle Passstempel, lies kleine Notizen zur Kultur, dreh den Globus für einen Überraschungslook und freu dich über mehr als 20 Feste aus aller Welt und ein Regal „Meine Wurzeln“.",
      c3T: "Souvenirregal",
      c3B: "Jedes Land, das du besuchst, stellt ein traditionelles Andenken in dein Regal: eine Daruma-Puppe aus Kyoto, eine marokkanische Teekanne aus Messing, ein gewebtes Lama aus Peru. Zu jedem gibt es eine kurze Geschichte, was es ist und woher es kommt.",
      c4T: "Sammlerzimmer und Gartenterrasse",
      c4B: "Nach 42 Runden öffnet sich ein Wohnzimmer wie aus dem Bilderbuch, mit Blick nach draußen, der sich mit den Jahreszeiten ändert, für Teppiche, Wandbehänge und Lampen. Nach 85 Runden öffnet sich eine sonnige Gartenterrasse für Brunnen, Laternen und mehr.",
      c5T: "6 Große Reisen",
      c5B: "Reisen mit fünf Stationen, ganz in deinem Tempo: die Seidenstraße, Sonne am Mittelmeer, Inseln im Pazifik, Farben Amerikas, Alpen und Norden und das Herz Afrikas. Für jede fertige Reise gibt es ein Poster im Vintage-Stil.",
      c6T: "Postkarten von unterwegs",
      c6B: "Schick Freunden und Familie eine Postkarte wie früher per Luftpost, mit deiner Begleitung im Outfit, der Stadt im Hintergrund, einem Poststempel und ein paar lieben Zeilen. Angeben mit Tempo oder Kalorien gibt es hier nie.",
      c1Alt: "Gezeichnetes Kyoto mit Pagode, Laternen und Kirschblüten",
      c2Alt: "Gezeichnete Weltkarte mit leuchtenden Herzstecknadeln und einer gestrichelten Reiseroute",
      c3Alt: "Ein Holzregal mit traditionellen Souvenirs: Daruma-Puppe, Messing-Teekanne, gewebtes Lama, Windmühle aus Delft, Glücksbringer gegen den bösen Blick und Dalapferd",
      c4Alt: "Ein gemütliches Bilderbuch-Wohnzimmer mit Teppich und Lampen neben einer sonnigen Gartenterrasse mit Mosaikbrunnen",
      c5Alt: "Drei Reiseposter im Vintage-Stil: Inseln im Pazifik, Sonne am Mittelmeer und die Seidenstraße",
      c6Alt: "Eine Luftpost-Postkarte im Vintage-Stil aus Kyoto, mit einer Begleitung im Outfit, Briefmarke und Poststempel",
      worldNote: "In deinen 21 kostenlosen Tagen ist alles offen. Danach kannst du dir weiter alles ansehen. Outfits anziehen und die passenden Funktionen für deine Welt gehören zu YéYéGoGo+, und was du schon gesammelt hast, bleibt deins.",
      pTitle: "Unser Versprechen zum Datenschutz",
      p1: "Funktioniert offline",
      p1s: "Die App läuft ohne Verbindung, und deine Daten bleiben auf deinem Gerät.",
      p2: "Kein Konto nötig",
      p2s: "Keine Anmeldung, keine E-Mail, kein Passwort. Nie.",
      p3: "Keine Werbung",
      p3s: "Null Werbung, nichts, was dich ablenkt.",
      p4: "Keine Datensammelei",
      p4s: "Wir verfolgen dich nicht und verkaufen deine Daten nicht.",
      pLink: "Ganze Datenschutzerklärung lesen",
      fPrivacy: "Datenschutzerklärung",
      fTerms: "Nutzungsbedingungen",
      fSupport: "Kontakt",
      rights: "Mit Liebe gemacht für alle, die gern gemütlich gehen und joggen.",
      invTitle: "Du bist eingeladen, mit YéYéGoGo zu gehen",
      invDesc: "YéYéGoGo ist eine ruhige App zum Gehen oder Joggen in deinem Tempo. Bald im App Store und bei Google Play.",
      invEyebrow: "Jemand dachte, das gefällt dir",
      invH1: "Komm mit, mit YéYéGoGo",
      invLead: "YéYéGoGo ist eine ruhige App zum Gehen oder Joggen in deinem Tempo. Kein schlechtes Gewissen wegen Tempo, Kalorien oder Serien. Du kannst ganz von vorn anfangen, zu zweit mit einem Handy gehen, und deine Daten bleiben auf deinem Gerät.",
      invSoon: "Die App kommt bald in den App Store und zu Google Play. Sobald sie da ist, kannst du losgehen.",
      invMore: "Mehr über YéYéGoGo",
      invReply: "Schreib zurück, dass du dabei bist.",
      invReplyNamed: "Schreib {name} zurück, dass du dabei bist.",
      invNamedH1: "{name} lädt dich zum gemeinsamen Gehen ein",
      invNamedTitle: "{name} lädt dich ein, mit YéYéGoGo zu gehen",
      invNamedDesc: "{name} lädt dich ein, mit YéYéGoGo zu gehen, einer ruhigen App für den Anfang. Bald im App Store und bei Google Play.",
    }
  };

  // Invite landing: the inviter's name arrives in ?from=. Display it only via textContent,
  // after stripping bidi/control characters and capping the length. Never use innerHTML.
  var INVITE_FROM_MAX = 24;
  var INVITE_FROM_UNSAFE = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g;
  function sanitizeInviteFrom(raw) {
    if (typeof raw !== "string") return "";
    var cleaned = raw.replace(INVITE_FROM_UNSAFE, " ").replace(/\s+/g, " ").trim();
    return Array.from(cleaned).slice(0, INVITE_FROM_MAX).join("").trim();
  }
  function fillInviteName(tmpl, name) {
    return String(tmpl).replace(/\{name\}/g, "\u2068" + name + "\u2069");
  }

  function pickLang() {
    var q = /[?&]lang=(en|es|fr|ar|pt|de)\b/.exec(location.search);
    if (q) return q[1];
    var h = /^#(en|es|fr|ar|pt|de)$/.exec(location.hash);
    if (h) return h[1];
    try { var s = localStorage.getItem(KEY); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) > -1 ? n : "en";
  }

  function setText(el, v) { if (v != null) el.textContent = v; }

  function apply(lang) {
    var root = document.documentElement;
    var rtl = lang === "ar";
    root.lang = lang === "pt" ? "pt-BR" : lang; root.dir = rtl ? "rtl" : "ltr";
    var page = document.body.getAttribute("data-page");

    // landing page strings
    var dict = T[lang];
    var modes = (app.modes && app.modes[lang]) || {};
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      setText(el, dict[k] != null ? dict[k] : modes[k]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var a = dict[el.getAttribute("data-i18n-alt")];
      if (a != null) el.setAttribute("alt", a);
    });
    document.querySelectorAll("[data-country]").forEach(function (el) {
      var c = app.countries && app.countries[el.getAttribute("data-country")];
      if (c) { el.textContent = c[lang]; }
    });
    document.querySelectorAll("[data-outfit]").forEach(function (el) {
      var o = app.outfits && app.outfits[el.getAttribute("data-outfit")];
      if (!o) return;
      var name = (o.name && (o.name[lang] || o.name.en)) || "";
      var place = (o.place && (o.place[lang] || o.place.en)) || "";
      var b = el.querySelector("b");
      var span = el.querySelector("span");
      var img = el.querySelector("img");
      if (b && place) b.textContent = place;
      if (span && name) span.textContent = name;
      if (img && (place || name)) img.setAttribute("alt", place && name ? place + " · " + name : (name || place));
    });
    if (!page) { document.title = dict.title; var m = document.querySelector('meta[name="description"]'); if (m) m.content = dict.desc; }
    if (page === "invite") {
      var from = sanitizeInviteFrom(new URLSearchParams(location.search).get("from"));
      var im = document.querySelector('meta[name="description"]');
      var heading = document.getElementById("invite-heading");
      var reply = document.getElementById("invite-reply");
      if (from) {
        if (heading && dict.invNamedH1) heading.textContent = fillInviteName(dict.invNamedH1, from);
        if (reply && dict.invReplyNamed) reply.textContent = fillInviteName(dict.invReplyNamed, from);
        document.title = fillInviteName(dict.invNamedTitle || dict.invNamedH1, from);
        if (im && dict.invNamedDesc) im.content = fillInviteName(dict.invNamedDesc, from);
      } else {
        document.title = dict.invTitle || dict.title;
        if (im && dict.invDesc) im.content = dict.invDesc;
      }
    }

    // legal documents + shared nav/footer strings
    document.querySelectorAll(".legal-doc").forEach(function (d) { d.hidden = d.getAttribute("data-lang") !== lang; });
    var legalDoc = document.querySelector('.legal-doc[data-lang="' + lang + '"] h1');
    if (page && legalDoc) {
      document.title = legalDoc.textContent + " · YéYéGoGo";
    }
    var nav = window.YYGG_NAV && window.YYGG_NAV[lang];
    if (nav) document.querySelectorAll("[data-nav]").forEach(function (el) { setText(el, nav[el.getAttribute("data-nav")]); });

    // keep language when moving between pages
    document.querySelectorAll("a[data-keeplang]").forEach(function (a) {
      var base = a.getAttribute("href").split("?")[0];
      a.setAttribute("href", base + "?lang=" + lang);
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang-btn");
    if (!b) return;
    var nextLang = b.getAttribute("data-set-lang");
    apply(nextLang);
    if (history.replaceState) {
      var q = "?lang=" + nextLang;
      var keepFrom = sanitizeInviteFrom(new URLSearchParams(location.search).get("from"));
      if (keepFrom) q += "&from=" + encodeURIComponent(keepFrom);
      history.replaceState(null, "", location.pathname + q);
    }
  });
  apply(pickLang());
})();
