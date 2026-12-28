const PRICES = { comun: 1200, premium: 1300 };
const MINIMUMS = { comun: 25000, premium: 30000 };
const TOTAL_MULTIPLIER = 0.88;
const GARAGE = "General Paz 431, San Isidro, Buenos Aires, Argentina";
const STEP_ORDER = [
  "step-route",
  "step-options",
  "step-result",
  "step-passenger",
];
const WHATSAPP_PHONE = "541126807156";

let lang = "es",
  currency = "ARS",
  usdRate = null;
let mapsOk = false,
  routeData = null,
  vehicle = null;
let acSessions = {},
  dirRenderer = null,
  lastTotalARS = 0,
  lastMinimumApplied = false,
  lastQuoteBreakdown = null;
const QUICK_LOCATIONS = [
  {
    code: "AEP",
    label: "Aeroparque Newbery",
    value: "Aeroparque Jorge Newbery, Buenos Aires",
  },
  {
    code: "EZE",
    label: "Aeropuerto Ezeiza",
    value: "Aeropuerto Internacional Ezeiza, Buenos Aires",
  },
  { label: "Buquebus", value: "Buquebus Puerto Madero, Buenos Aires" },
  {
    label: "Colonia Express",
    value: "Colonia Express Puerto Madero, Buenos Aires",
  },
];
const extrasSelected = new Set();

const T = {
  es: {
    brandName: "Traslados",
    brandTag: "Cotización",
    setupEye: "Configuración",
    setupTitle: "Activar Google Maps",
    setupSub:
      "Ingresá tu API key para habilitar el cálculo de rutas y el mapa interactivo.",
    apiKeyLabel: "Google Maps API Key",
    apiHint: "Requeridas: Maps JavaScript API · Directions API · Places API",
    btnContinue: "Continuar",
    loadingMaps: "Conectando con Google Maps...",
    step1: "Ruta",
    step2: "Vehículo",
    step3: "Datos",
    step4: "Extras",
    step5: "Cotización",
    btnDevFill: "Cargar demo",
    routeCardLabel: "Detalle del viaje",
    originLabel: "Punto de origen",
    destLabel: "Punto de destino",
    swapRouteBtn: "Intercambiar",
    originPH: "Ej: Nordelta, Tigre",
    destPH: "Ej: Aeropuerto Internacional Ezeiza",
    btnCalcRoute: "Calcular ruta",
    loadingRoute: "Calculando ruta...",
    vehicleCardLabel: "Seleccioná el vehículo",
    comunName: "Común",
    premiumName: "Premium",
    comunLuggage: "2 valijas de 23 kg<br>2 carry-on",
    premiumLuggage: "3 valijas de 23 kg<br>2 carry-on",
    scaleMsg: "Balanza a bordo",
    scaleNote:
      "No te preocupes antes de despachar — contamos con balanza a bordo para verificar el peso de tu equipaje sin inconvenientes.",
    paxCardLabel: "Pasajeros y equipaje",
    paxLabel: "Pasajeros",
    paxMax: "Máximo 4 personas",
    luggageLabel: "Valijas totales",
    luggageNote: "Cantidad de valijas",
    btnBack: "Volver",
    passengerCardLabel: "Datos del pasajero",
    firstNameLabel: "Nombre",
    firstNamePH: "Ej: Juan",
    lastNameLabel: "Apellido",
    lastNamePH: "Ej: García",
    emailLabel: "Email",
    emailPH: "Ej: juan@email.com",
    phoneLabel: "Teléfono",
    flightLabel: 'Número de vuelo <span class="optional-tag">(opcional)</span>',
    optional: "opcional",
    flightPH: "Ej: AR 1234",
    flightHint: "Ingresá tu número de vuelo para coordinar mejor la recogida.",
    scheduleCardLabel: "Horarios",
    tripDateLabel: "Fecha del viaje",
    tripDateHint: "Fecha en la que se realiza el traslado.",
    pickupTimeLabel:
      'Hora de recogida <span class="optional-tag">(opcional)</span>',
    pickupTimeHint:
      "Hora en que necesitás que el vehículo esté en el punto de origen.",
    arrivalTimeLabel:
      'Hora límite en destino <span class="optional-tag">(opcional)</span>',
    arrivalTimeHint: "Si tenés un horario límite para llegar, indicalo aquí.",
    btnViewQuote: "Ver cotización",
    extrasCardLabel: "Servicios adicionales",
    extrasNote:
      "Todos opcionales — con costo adicional (consultar aparte). Nos ayudan a preparar mejor tu viaje.",
    exAgua: "Agua mineral",
    exSnacks: "Snacks",
    exConv: "Conversación",
    convYes: "Sí, con gusto",
    convNo: "Prefiero silencio",
    exMusica: "Música",
    musicSoft: "Tranquila / ambiental",
    musicPop: "Pop / variado",
    musicNone: "Sin música",
    exTemp: "Temperatura",
    tempCold: "Frío (A/C)",
    tempNormal: "Normal",
    tempWarm: "Calefacción",
    exParada: "Parada en ruta",
    paradaPH: "Indicá dónde querés parar",
    exCargador: "Cargador",
    chargerUSBC: "USB-C",
    chargerIphone: "iPhone (Lightning)",
    chargerMicro: "Micro USB",
    exBebe: "Viaja con bebé / niño pequeño",
    exBebeNote:
      "Se coordina la sillita infantil con anticipación. Confirmaremos disponibilidad.",
    commentsLabel: "Comentarios adicionales",
    commentsPH: "Alguna indicación especial para el chofer...",
    metricDist: "Distancia",
    metricKm: "kilómetros",
    metricPax: "Pasajeros",
    metricPersons: "personas",
    metricLuggage: "Equipaje",
    metricSuitcases: "valijas",
    durationLabel: "Duración estimada",
    durationNote: "Sin tráfico · origen a destino",
    totalLabel: "Total estimado",
    minimumFareNote: "Tarifa mínima por viaje",
    fareBreakdownTitle: "Desglose del precio",
    farePickup: "Costo por recogida",
    fareTrip: "Costo del viaje",
    fareMinimumExtra: "Tarifa adicional por viaje mínimo",
    fareTotal: "Total",
    disclaimer:
      "<strong>Este precio es un estimado.</strong> No incluye peajes ni tiempo de espera — ambos se cotizan de forma separada con el operador. El precio final se confirma al momento de la reserva.",
    btnModify: "Modificar",
    btnSubmit: "Enviar solicitud al equipo de ventas",
    btnNewQuote: "Nueva cotización",
    errRequired: "Campo requerido",
    errEmail: "Email inválido",
    summaryPassenger: "Pasajero",
    summaryOrigin: "Origen",
    summaryDestination: "Destino",
    summaryEmail: "Email",
    summaryPhone: "Teléfono",
    summaryTripDate: "Fecha del viaje",
    summaryPickup: "Hora de recogida",
    summaryArrival: "Hora límite en destino",
    summaryFlight: "Número de vuelo",
    summaryExtras: "Servicios solicitados",
    summaryComments: "Comentarios",
    currencyARS: "Pesos argentinos · ARS",
    currencyUSD: "Dólares estadounidenses · USD",
    rateLabel: "Tipo de cambio (compra oficial)",
    confirmTitle: "¡Solicitud enviada!",
    confirmSub:
      "Recibimos tu solicitud. Te contactaremos para confirmar los detalles del traslado.",
    refLabel: "Número de referencia",
    apiMissing:
      "Falta configurar la API key de Google Maps para activar el cotizador.",
    mapsLoadError:
      "No se pudo cargar Google Maps. Verificá la key y que las APIs estén habilitadas.",
    mapsTimeoutError:
      "Tiempo de espera agotado. Verificá tu API key y las APIs habilitadas.",
    routePickupError: "Error en tramo desde la base",
    routeCalcError: "No se pudo calcular la ruta",
    formMissing: "Completá la ruta y el vehículo antes de enviar.",
    submitError: "No se pudo enviar el formulario. Intentá nuevamente.",
  },
  en: {
    brandName: "Transfers",
    brandTag: "Quote",
    setupEye: "Setup",
    setupTitle: "Activate Google Maps",
    setupSub:
      "Enter your API key to enable route calculation and the interactive map.",
    apiKeyLabel: "Google Maps API Key",
    apiHint: "Required: Maps JavaScript API · Directions API · Places API",
    btnContinue: "Continue",
    loadingMaps: "Connecting to Google Maps...",
    step1: "Route",
    step2: "Vehicle",
    step3: "Details",
    step4: "Extras",
    step5: "Quote",
    btnDevFill: "Load demo",
    routeCardLabel: "Trip details",
    originLabel: "Pickup location",
    destLabel: "Drop-off location",
    swapRouteBtn: "Swap",
    originPH: "E.g.: Nordelta, Tigre",
    destPH: "E.g.: Ezeiza International Airport",
    btnCalcRoute: "Calculate route",
    loadingRoute: "Calculating route...",
    vehicleCardLabel: "Select vehicle",
    comunName: "Standard",
    premiumName: "Premium",
    comunLuggage: "2 x 23 kg bags<br>2 carry-ons",
    premiumLuggage: "3 x 23 kg bags<br>2 carry-ons",
    scaleMsg: "Scale on board",
    scaleNote:
      "Don't worry before checking in — we have a scale on board to verify your luggage weight if needed.",
    paxCardLabel: "Passengers & luggage",
    paxLabel: "Passengers",
    paxMax: "Maximum 4 people",
    luggageLabel: "Total bags",
    luggageNote: "Number of bags",
    btnBack: "Back",
    passengerCardLabel: "Passenger details",
    firstNameLabel: "First name",
    firstNamePH: "E.g.: John",
    lastNameLabel: "Last name",
    lastNamePH: "E.g.: Smith",
    emailLabel: "Email",
    emailPH: "E.g.: john@email.com",
    phoneLabel: "Phone",
    flightLabel: 'Flight number <span class="optional-tag">(optional)</span>',
    optional: "optional",
    flightPH: "E.g.: AR 1234",
    flightHint: "Enter your flight number to better coordinate your pickup.",
    scheduleCardLabel: "Schedule",
    tripDateLabel: "Trip date",
    tripDateHint: "Date of the transfer.",
    pickupTimeLabel: 'Pickup time <span class="optional-tag">(optional)</span>',
    pickupTimeHint: "Time you need the vehicle to be at the pickup location.",
    arrivalTimeLabel:
      'Latest arrival time <span class="optional-tag">(optional)</span>',
    arrivalTimeHint:
      "If you have a deadline to arrive at your destination, enter it here.",
    btnViewQuote: "View quote",
    extrasCardLabel: "Additional services",
    extrasNote:
      "All optional — extra cost (ask separately). They help us prepare your trip better.",
    exAgua: "Mineral water",
    exSnacks: "Snacks",
    exConv: "Conversation",
    convYes: "Happy to chat",
    convNo: "Prefer silence",
    exMusica: "Music",
    musicSoft: "Soft / ambient",
    musicPop: "Pop / mixed",
    musicNone: "No music",
    exTemp: "Temperature",
    tempCold: "Cold (A/C)",
    tempNormal: "Normal",
    tempWarm: "Heating",
    exParada: "Stop en route",
    paradaPH: "Where would you like to stop?",
    exCargador: "Charger",
    chargerUSBC: "USB-C",
    chargerIphone: "iPhone (Lightning)",
    chargerMicro: "Micro USB",
    exBebe: "Travelling with a baby / toddler",
    exBebeNote:
      "We'll arrange a child seat in advance. We'll confirm availability.",
    commentsLabel: "Additional comments",
    commentsPH: "Any special instructions for the driver...",
    metricDist: "Distance",
    metricKm: "kilometers",
    metricPax: "Passengers",
    metricPersons: "people",
    metricLuggage: "Luggage",
    metricSuitcases: "bags",
    durationLabel: "Estimated duration",
    durationNote: "Without traffic · origin to destination",
    totalLabel: "Estimated total",
    minimumFareNote: "Minimum fare per trip",
    fareBreakdownTitle: "Price breakdown",
    farePickup: "Pickup cost",
    fareTrip: "Trip cost",
    fareMinimumExtra: "Additional minimum fare",
    fareTotal: "Total",
    disclaimer:
      "<strong>This price is an estimate.</strong> It does not include tolls or waiting time — both are quoted separately with the operator. The final price is confirmed at the time of booking.",
    btnModify: "Modify",
    btnSubmit: "Send request to sales team",
    btnNewQuote: "New quote",
    errRequired: "Required field",
    errEmail: "Invalid email",
    summaryPassenger: "Passenger",
    summaryOrigin: "Origin",
    summaryDestination: "Destination",
    summaryEmail: "Email",
    summaryPhone: "Phone",
    summaryTripDate: "Trip date",
    summaryPickup: "Pickup time",
    summaryArrival: "Latest arrival",
    summaryFlight: "Flight number",
    summaryExtras: "Requested services",
    summaryComments: "Comments",
    currencyARS: "Argentine pesos · ARS",
    currencyUSD: "US dollars · USD",
    rateLabel: "Exchange rate (official buy)",
    confirmTitle: "Request sent!",
    confirmSub:
      "We received your request. We will contact you to confirm your transfer details.",
    refLabel: "Reference number",
    apiMissing:
      "Google Maps API key is missing. Configure it to enable the quote form.",
    mapsLoadError:
      "Google Maps could not be loaded. Check the API key and enabled APIs.",
    mapsTimeoutError:
      "Timeout while loading Google Maps. Check the API key and enabled APIs.",
    routePickupError: "Base leg error",
    routeCalcError: "Route could not be calculated",
    formMissing: "Complete the route and vehicle selection before submitting.",
    submitError: "The form could not be sent. Please try again.",
  },
};

T.pt = {
  brandName: "Traslados",
  brandTag: "Orçamento",
  setupEye: "Configuração",
  setupTitle: "Ativar o Google Maps",
  setupSub: "Informe a chave para ativar o mapa.",
  apiKeyLabel: "Chave do Google Maps",
  apiHint: "APIs necessárias: Maps JavaScript, Directions e Places",
  btnContinue: "Continuar",
  loadingMaps: "Conectando ao Google Maps…",
  step1: "Rota",
  step2: "Veículo",
  step3: "Dados",
  step4: "Extras",
  step5: "Orçamento",
  btnDevFill: "Carregar exemplo",
  routeCardLabel: "Detalhes da viagem",
  originLabel: "Local de embarque",
  destLabel: "Destino",
  swapRouteBtn: "Inverter",
  originPH: "Ex.: Nordelta, Tigre",
  destPH: "Ex.: Aeroporto de Ezeiza",
  btnCalcRoute: "Calcular rota",
  loadingRoute: "Calculando rota…",
  vehicleCardLabel: "Escolha o veículo",
  comunName: "Padrão",
  premiumName: "Premium",
  comunLuggage: "2 malas de 23 kg<br>2 malas de mão",
  premiumLuggage: "3 malas de 23 kg<br>2 malas de mão",
  scaleMsg: "Balança a bordo",
  scaleNote: "Você pode pesar suas malas antes de chegar ao aeroporto.",
  paxCardLabel: "Passageiros e bagagem",
  paxLabel: "Passageiros",
  paxMax: "Até 4 pessoas",
  luggageLabel: "Total de malas",
  luggageNote: "Quantidade de malas",
  btnBack: "Voltar",
  passengerCardLabel: "Dados do passageiro",
  firstNameLabel: "Nome",
  firstNamePH: "Ex.: Ana",
  lastNameLabel: "Sobrenome",
  lastNamePH: "Ex.: Silva",
  emailLabel: "E-mail",
  emailPH: "Ex.: ana@example.com",
  phoneLabel: "Telefone",
  flightLabel: "Número do voo (opcional)",
  optional: "opcional",
  flightPH: "Ex.: AR 1234",
  flightHint: "Informe o voo para combinarmos o embarque.",
  scheduleCardLabel: "Horários",
  tripDateLabel: "Data da viagem",
  tripDateHint: "Dia em que você fará o traslado.",
  pickupTimeLabel: "Horário de embarque (opcional)",
  pickupTimeHint: "Horário em que deseja encontrar o motorista.",
  arrivalTimeLabel: "Horário limite de chegada (opcional)",
  arrivalTimeHint: "Informe até que horas precisa chegar.",
  btnViewQuote: "Ver orçamento",
  extrasCardLabel: "Serviços adicionais",
  extrasNote: "Opcionais e com custo adicional. Consulte os valores ao reservar.",
  exAgua: "Água mineral",
  exSnacks: "Lanches",
  exConv: "Conversa",
  convYes: "Gosto de conversar",
  convNo: "Prefiro silêncio",
  exMusica: "Música",
  musicSoft: "Suave / ambiente",
  musicPop: "Pop / variada",
  musicNone: "Sem música",
  exTemp: "Temperatura",
  tempCold: "Ar-condicionado",
  tempNormal: "Normal",
  tempWarm: "Aquecimento",
  exParada: "Parada no caminho",
  paradaPH: "Onde deseja parar?",
  exCargador: "Carregador",
  chargerUSBC: "USB-C",
  chargerIphone: "iPhone (Lightning)",
  chargerMicro: "Micro USB",
  exBebe: "Viagem com bebê ou criança pequena",
  exBebeNote: "Consulte a disponibilidade de cadeirinha antes da viagem.",
  commentsLabel: "Observações",
  commentsPH: "Alguma instrução para o motorista?",
  metricDist: "Distância",
  metricKm: "quilômetros",
  metricPax: "Passageiros",
  metricPersons: "pessoas",
  metricLuggage: "Bagagem",
  metricSuitcases: "malas",
  durationLabel: "Duração estimada",
  durationNote: "Sem trânsito · da origem ao destino",
  totalLabel: "Total estimado",
  minimumFareNote: "Tarifa mínima por viagem",
  fareBreakdownTitle: "Composição do preço",
  farePickup: "Custo de embarque",
  fareTrip: "Custo da viagem",
  fareMinimumExtra: "Ajuste à tarifa mínima",
  fareTotal: "Total",
  disclaimer: "<strong>O preço é uma estimativa.</strong> Pedágios e tempo de espera são cobrados à parte. Confirmamos o valor final na reserva.",
  btnModify: "Alterar",
  btnSubmit: "Enviar solicitação",
  btnNewQuote: "Novo orçamento",
  errRequired: "Campo obrigatório",
  errEmail: "E-mail inválido",
  summaryPassenger: "Passageiro",
  summaryOrigin: "Origem",
  summaryDestination: "Destino",
  summaryEmail: "E-mail",
  summaryPhone: "Telefone",
  summaryTripDate: "Data da viagem",
  summaryPickup: "Horário de embarque",
  summaryArrival: "Horário limite",
  summaryFlight: "Número do voo",
  summaryExtras: "Serviços solicitados",
  summaryComments: "Observações",
  currencyARS: "Pesos argentinos · ARS",
  currencyUSD: "Dólares americanos · USD",
  rateLabel: "Câmbio oficial de compra",
  confirmTitle: "Solicitação enviada!",
  confirmSub: "Recebemos sua solicitação. Entraremos em contato para confirmar os detalhes.",
  refLabel: "Número de referência",
  apiMissing: "Mapa indisponível. Você pode consultar pelo WhatsApp.",
  mapsLoadError: "Não foi possível carregar o mapa. Consulte pelo WhatsApp.",
  mapsTimeoutError: "O mapa demorou para carregar. Tente novamente ou consulte pelo WhatsApp.",
  routePickupError: "Não foi possível calcular o trajeto até o embarque",
  routeCalcError: "Não foi possível calcular a rota",
  formMissing: "Preencha a rota e escolha o veículo.",
  submitError: "Não foi possível enviar. Tente novamente.",
};

T.it = {
  brandName: "Transfer",
  brandTag: "Preventivo",
  setupEye: "Configurazione",
  setupTitle: "Attiva Google Maps",
  setupSub: "Inserisci la chiave per attivare la mappa.",
  apiKeyLabel: "Chiave Google Maps",
  apiHint: "API richieste: Maps JavaScript, Directions e Places",
  btnContinue: "Continua",
  loadingMaps: "Connessione a Google Maps…",
  step1: "Percorso",
  step2: "Veicolo",
  step3: "Dati",
  step4: "Extra",
  step5: "Preventivo",
  btnDevFill: "Carica esempio",
  routeCardLabel: "Dettagli del viaggio",
  originLabel: "Luogo di partenza",
  destLabel: "Destinazione",
  swapRouteBtn: "Inverti",
  originPH: "Es.: Nordelta, Tigre",
  destPH: "Es.: aeroporto di Ezeiza",
  btnCalcRoute: "Calcola percorso",
  loadingRoute: "Calcolo del percorso…",
  vehicleCardLabel: "Scegli il veicolo",
  comunName: "Standard",
  premiumName: "Premium",
  comunLuggage: "2 valigie da 23 kg<br>2 bagagli a mano",
  premiumLuggage: "3 valigie da 23 kg<br>2 bagagli a mano",
  scaleMsg: "Bilancia a bordo",
  scaleNote: "Puoi pesare le valigie prima di arrivare in aeroporto.",
  paxCardLabel: "Passeggeri e bagagli",
  paxLabel: "Passeggeri",
  paxMax: "Fino a 4 persone",
  luggageLabel: "Totale bagagli",
  luggageNote: "Numero di bagagli",
  btnBack: "Indietro",
  passengerCardLabel: "Dati del passeggero",
  firstNameLabel: "Nome",
  firstNamePH: "Es.: Anna",
  lastNameLabel: "Cognome",
  lastNamePH: "Es.: Rossi",
  emailLabel: "Email",
  emailPH: "Es.: anna@example.com",
  phoneLabel: "Telefono",
  flightLabel: "Numero del volo (facoltativo)",
  optional: "facoltativo",
  flightPH: "Es.: AR 1234",
  flightHint: "Indica il volo per concordare il punto di incontro.",
  scheduleCardLabel: "Orari",
  tripDateLabel: "Data del viaggio",
  tripDateHint: "Giorno del transfer.",
  pickupTimeLabel: "Orario di partenza (facoltativo)",
  pickupTimeHint: "A che ora desideri incontrare il conducente?",
  arrivalTimeLabel: "Orario limite di arrivo (facoltativo)",
  arrivalTimeHint: "Indica entro quando devi arrivare.",
  btnViewQuote: "Vedi preventivo",
  extrasCardLabel: "Servizi aggiuntivi",
  extrasNote: "Facoltativi e a pagamento. Chiedi i prezzi alla prenotazione.",
  exAgua: "Acqua minerale",
  exSnacks: "Spuntini",
  exConv: "Conversazione",
  convYes: "Mi piace conversare",
  convNo: "Preferisco il silenzio",
  exMusica: "Musica",
  musicSoft: "Tranquilla / ambient",
  musicPop: "Pop / varia",
  musicNone: "Senza musica",
  exTemp: "Temperatura",
  tempCold: "Aria condizionata",
  tempNormal: "Normale",
  tempWarm: "Riscaldamento",
  exParada: "Sosta lungo il percorso",
  paradaPH: "Dove desideri fermarti?",
  exCargador: "Caricabatterie",
  chargerUSBC: "USB-C",
  chargerIphone: "iPhone (Lightning)",
  chargerMicro: "Micro USB",
  exBebe: "Viaggio con neonati o bambini piccoli",
  exBebeNote: "Chiedi in anticipo la disponibilità di un seggiolino.",
  commentsLabel: "Note aggiuntive",
  commentsPH: "Indicazioni per il conducente?",
  metricDist: "Distanza",
  metricKm: "chilometri",
  metricPax: "Passeggeri",
  metricPersons: "persone",
  metricLuggage: "Bagagli",
  metricSuitcases: "valigie",
  durationLabel: "Durata stimata",
  durationNote: "Senza traffico · dalla partenza alla destinazione",
  totalLabel: "Totale stimato",
  minimumFareNote: "Tariffa minima per corsa",
  fareBreakdownTitle: "Dettaglio del prezzo",
  farePickup: "Costo di prelievo",
  fareTrip: "Costo del viaggio",
  fareMinimumExtra: "Supplemento tariffa minima",
  fareTotal: "Totale",
  disclaimer: "<strong>Il prezzo è una stima.</strong> Pedaggi e attesa si calcolano a parte. Confermiamo il prezzo finale alla prenotazione.",
  btnModify: "Modifica",
  btnSubmit: "Invia richiesta",
  btnNewQuote: "Nuovo preventivo",
  errRequired: "Campo obbligatorio",
  errEmail: "Email non valida",
  summaryPassenger: "Passeggero",
  summaryOrigin: "Partenza",
  summaryDestination: "Destinazione",
  summaryEmail: "Email",
  summaryPhone: "Telefono",
  summaryTripDate: "Data del viaggio",
  summaryPickup: "Orario di partenza",
  summaryArrival: "Orario limite",
  summaryFlight: "Numero del volo",
  summaryExtras: "Servizi richiesti",
  summaryComments: "Note",
  currencyARS: "Pesos argentini · ARS",
  currencyUSD: "Dollari statunitensi · USD",
  rateLabel: "Cambio ufficiale di acquisto",
  confirmTitle: "Richiesta inviata!",
  confirmSub: "Abbiamo ricevuto la tua richiesta. Ti contatteremo per confermare i dettagli.",
  refLabel: "Numero di riferimento",
  apiMissing: "Mappa non disponibile. Puoi contattarci su WhatsApp.",
  mapsLoadError: "Impossibile caricare la mappa. Contattaci su WhatsApp.",
  mapsTimeoutError: "La mappa non risponde. Riprova o contattaci su WhatsApp.",
  routePickupError: "Impossibile calcolare il tragitto fino al punto di partenza",
  routeCalcError: "Impossibile calcolare il percorso",
  formMissing: "Inserisci il percorso e scegli un veicolo.",
  submitError: "Invio non riuscito. Riprova.",
};

T.de = {
  brandName: "Transfers",
  brandTag: "Angebot",
  setupEye: "Einrichtung",
  setupTitle: "Google Maps aktivieren",
  setupSub: "Schlüssel eingeben, um die Karte zu aktivieren.",
  apiKeyLabel: "Google-Maps-Schlüssel",
  apiHint: "Erforderliche APIs: Maps JavaScript, Directions und Places",
  btnContinue: "Weiter",
  loadingMaps: "Verbindung zu Google Maps …",
  step1: "Route",
  step2: "Fahrzeug",
  step3: "Angaben",
  step4: "Extras",
  step5: "Angebot",
  btnDevFill: "Beispiel laden",
  routeCardLabel: "Fahrtdetails",
  originLabel: "Abholort",
  destLabel: "Zielort",
  swapRouteBtn: "Tauschen",
  originPH: "Z. B. Nordelta, Tigre",
  destPH: "Z. B. Flughafen Ezeiza",
  btnCalcRoute: "Route berechnen",
  loadingRoute: "Route wird berechnet …",
  vehicleCardLabel: "Fahrzeug auswählen",
  comunName: "Standard",
  premiumName: "Premium",
  comunLuggage: "2 Koffer à 23 kg<br>2 Handgepäckstücke",
  premiumLuggage: "3 Koffer à 23 kg<br>2 Handgepäckstücke",
  scaleMsg: "Gepäckwaage an Bord",
  scaleNote: "Sie können Ihr Gepäck vor der Ankunft am Flughafen wiegen.",
  paxCardLabel: "Fahrgäste und Gepäck",
  paxLabel: "Fahrgäste",
  paxMax: "Bis zu 4 Personen",
  luggageLabel: "Gepäckstücke insgesamt",
  luggageNote: "Anzahl der Gepäckstücke",
  btnBack: "Zurück",
  passengerCardLabel: "Fahrgastdaten",
  firstNameLabel: "Vorname",
  firstNamePH: "Z. B. Anna",
  lastNameLabel: "Nachname",
  lastNamePH: "Z. B. Müller",
  emailLabel: "E-Mail",
  emailPH: "Z. B. anna@example.com",
  phoneLabel: "Telefon",
  flightLabel: "Flugnummer (optional)",
  optional: "optional",
  flightPH: "Z. B. AR 1234",
  flightHint: "Geben Sie Ihren Flug an, damit wir die Abholung abstimmen können.",
  scheduleCardLabel: "Zeiten",
  tripDateLabel: "Fahrtdatum",
  tripDateHint: "Tag des Transfers.",
  pickupTimeLabel: "Abholzeit (optional)",
  pickupTimeHint: "Wann möchten Sie abgeholt werden?",
  arrivalTimeLabel: "Späteste Ankunftszeit (optional)",
  arrivalTimeHint: "Bis wann müssen Sie am Ziel sein?",
  btnViewQuote: "Angebot ansehen",
  extrasCardLabel: "Zusatzleistungen",
  extrasNote: "Optional und gegen Aufpreis. Preise bitte bei der Buchung erfragen.",
  exAgua: "Mineralwasser",
  exSnacks: "Snacks",
  exConv: "Unterhaltung",
  convYes: "Ich unterhalte mich gern",
  convNo: "Ich bevorzuge Ruhe",
  exMusica: "Musik",
  musicSoft: "Ruhige Musik",
  musicPop: "Pop / gemischt",
  musicNone: "Keine Musik",
  exTemp: "Temperatur",
  tempCold: "Klimaanlage",
  tempNormal: "Normal",
  tempWarm: "Heizung",
  exParada: "Zwischenstopp",
  paradaPH: "Wo möchten Sie anhalten?",
  exCargador: "Ladegerät",
  chargerUSBC: "USB-C",
  chargerIphone: "iPhone (Lightning)",
  chargerMicro: "Micro USB",
  exBebe: "Reise mit Baby oder Kleinkind",
  exBebeNote: "Bitte fragen Sie vorab nach einem Kindersitz.",
  commentsLabel: "Anmerkungen",
  commentsPH: "Hinweise für den Fahrer?",
  metricDist: "Entfernung",
  metricKm: "Kilometer",
  metricPax: "Fahrgäste",
  metricPersons: "Personen",
  metricLuggage: "Gepäck",
  metricSuitcases: "Gepäckstücke",
  durationLabel: "Geschätzte Fahrzeit",
  durationNote: "Ohne Verkehr · vom Start bis zum Ziel",
  totalLabel: "Geschätzter Gesamtpreis",
  minimumFareNote: "Mindestpreis pro Fahrt",
  fareBreakdownTitle: "Preisübersicht",
  farePickup: "Abholkosten",
  fareTrip: "Fahrtkosten",
  fareMinimumExtra: "Zuschlag zum Mindestpreis",
  fareTotal: "Gesamt",
  disclaimer: "<strong>Dies ist ein Schätzpreis.</strong> Maut und Wartezeit werden separat berechnet. Den endgültigen Preis bestätigen wir bei der Buchung.",
  btnModify: "Ändern",
  btnSubmit: "Anfrage senden",
  btnNewQuote: "Neues Angebot",
  errRequired: "Pflichtfeld",
  errEmail: "Ungültige E-Mail-Adresse",
  summaryPassenger: "Fahrgast",
  summaryOrigin: "Start",
  summaryDestination: "Ziel",
  summaryEmail: "E-Mail",
  summaryPhone: "Telefon",
  summaryTripDate: "Fahrtdatum",
  summaryPickup: "Abholzeit",
  summaryArrival: "Späteste Ankunft",
  summaryFlight: "Flugnummer",
  summaryExtras: "Gewünschte Leistungen",
  summaryComments: "Anmerkungen",
  currencyARS: "Argentinische Pesos · ARS",
  currencyUSD: "US-Dollar · USD",
  rateLabel: "Offizieller Ankaufskurs",
  confirmTitle: "Anfrage gesendet!",
  confirmSub: "Wir haben Ihre Anfrage erhalten und melden uns zur Bestätigung der Details.",
  refLabel: "Referenznummer",
  apiMissing: "Karte nicht verfügbar. Fragen Sie uns per WhatsApp.",
  mapsLoadError: "Karte konnte nicht geladen werden. Fragen Sie uns per WhatsApp.",
  mapsTimeoutError: "Die Karte antwortet nicht. Versuchen Sie es erneut oder fragen Sie per WhatsApp an.",
  routePickupError: "Anfahrt zum Abholort konnte nicht berechnet werden",
  routeCalcError: "Route konnte nicht berechnet werden",
  formMissing: "Bitte Strecke und Fahrzeug auswählen.",
  submitError: "Anfrage konnte nicht gesendet werden. Bitte erneut versuchen.",
};

const QUOTE_UX = {
  es: {
    stageRoute: "1 de 4 · Ruta",
    stageVehicle: "2 de 4 · Vehículo",
    stageEstimate: "3 de 4 · Estimado",
    stageRequest: "4 de 4 · Solicitud",
    btnSeeEstimate: "Ver precio estimado",
    btnRequest: "Enviar solicitud",
    btnRequestDetails: "Solicitar este traslado",
    optionalDetails: "Preferencias y servicios adicionales (opcionales)",
    scheduleOptionalHint: "Si todavía no sabés el horario o número de vuelo, dejá esos campos en blanco.",
    requestIntro: "Para solicitar el traslado, completá tus datos. Confirmaremos el precio final personalmente.",
    whatsappMessage: "Hola, quisiera cotizar un traslado.",
    whatsappOrigin: "Mi origen es",
    whatsappDestination: "mi destino es",
    whatsappDate: "la fecha es",
  },
  en: {
    stageRoute: "1 of 4 · Route", stageVehicle: "2 of 4 · Vehicle",
    stageEstimate: "3 of 4 · Estimate", stageRequest: "4 of 4 · Request",
    btnSeeEstimate: "See estimated price", btnRequest: "Send request",
    btnRequestDetails: "Request this transfer",
    optionalDetails: "Preferences and additional services (optional)",
    scheduleOptionalHint: "If you do not know the pickup time or flight number yet, leave those fields blank.",
    requestIntro: "To request this transfer, enter your details. We will confirm the final price personally.",
    whatsappMessage: "Hello, I would like a quote for a transfer.",
    whatsappOrigin: "My pickup is", whatsappDestination: "my destination is", whatsappDate: "the date is",
  },
  it: {
    stageRoute: "1 di 4 · Percorso", stageVehicle: "2 di 4 · Veicolo",
    stageEstimate: "3 di 4 · Stima", stageRequest: "4 di 4 · Richiesta",
    btnSeeEstimate: "Vedi prezzo stimato", btnRequest: "Invia richiesta",
    btnRequestDetails: "Richiedi questo transfer",
    optionalDetails: "Preferenze e servizi aggiuntivi (facoltativi)",
    scheduleOptionalHint: "Se non conosci ancora l'orario di partenza o il numero del volo, lascia vuoti questi campi.",
    requestIntro: "Per richiedere il transfer, inserisci i tuoi dati. Confermeremo personalmente il prezzo finale.",
    whatsappMessage: "Salve, vorrei un preventivo per un transfer.",
    whatsappOrigin: "La partenza è", whatsappDestination: "la destinazione è", whatsappDate: "la data è",
  },
  pt: {
    stageRoute: "1 de 4 · Rota", stageVehicle: "2 de 4 · Veículo",
    stageEstimate: "3 de 4 · Estimativa", stageRequest: "4 de 4 · Solicitação",
    btnSeeEstimate: "Ver preço estimado", btnRequest: "Enviar solicitação",
    btnRequestDetails: "Solicitar este traslado",
    optionalDetails: "Preferências e serviços adicionais (opcionais)",
    scheduleOptionalHint: "Se ainda não souber o horário de embarque ou o número do voo, deixe esses campos em branco.",
    requestIntro: "Para solicitar o traslado, informe seus dados. Confirmaremos o preço final pessoalmente.",
    whatsappMessage: "Olá, gostaria de solicitar um orçamento de traslado.",
    whatsappOrigin: "Minha origem é", whatsappDestination: "meu destino é", whatsappDate: "a data é",
  },
  de: {
    stageRoute: "1 von 4 · Route", stageVehicle: "2 von 4 · Fahrzeug",
    stageEstimate: "3 von 4 · Schätzung", stageRequest: "4 von 4 · Anfrage",
    btnSeeEstimate: "Geschätzten Preis ansehen", btnRequest: "Anfrage senden",
    btnRequestDetails: "Diesen Transfer anfragen",
    optionalDetails: "Wünsche und Zusatzleistungen (optional)",
    scheduleOptionalHint: "Wenn Sie die Abholzeit oder Flugnummer noch nicht kennen, lassen Sie diese Felder leer.",
    requestIntro: "Für eine Anfrage geben Sie bitte Ihre Daten ein. Den endgültigen Preis bestätigen wir persönlich.",
    whatsappMessage: "Hallo, ich möchte einen Transfer anfragen.",
    whatsappOrigin: "Mein Startpunkt ist", whatsappDestination: "mein Ziel ist", whatsappDate: "das Datum ist",
  },
};
Object.keys(QUOTE_UX).forEach((language) => Object.assign(T[language], QUOTE_UX[language]));
const PATH_BY_LANG = {
  es: "/",
  en: "/english.html",
  it: "/italiano.html",
  pt: "/portugues.html",
  de: "/german.html",
};

const LOCALE_BY_LANG = {
  es: "es-AR",
  en: "en-US",
  it: "it-IT",
  pt: "pt-BR",
  de: "de-DE",
};

function detectPathLang(pathname) {
  const normalized = (pathname || "").toLowerCase();
  if (normalized.includes("english")) return "en";
  if (normalized.includes("italiano")) return "it";
  if (normalized.includes("portugues")) return "pt";
  if (normalized.includes("german")) return "de";
  return "es";
}

function setLang(l) {
  const currentPathLang = detectPathLang(window.location.pathname || "");
  if (l !== currentPathLang) {
    const target = PATH_BY_LANG[l] || PATH_BY_LANG.es;
    window.location.href = `${target}${window.location.search || ""}`;
    return;
  }

  lang = T[l] ? l : "es";
  const esBtn = document.getElementById("lang-es");
  const enBtn = document.getElementById("lang-en");
  if (esBtn && enBtn) {
    esBtn.classList.toggle("active", l === "es");
    enBtn.classList.toggle("active", l === "en");
  }
  document.documentElement.lang = l;
  const langInput = document.getElementById("lang-input");
  if (langInput) langInput.value = l;
  applyTranslations();
}

function applyTranslations() {
  const t = T[lang];
  document.querySelectorAll("[data-t]").forEach((el) => {
    const k = el.getAttribute("data-t");
    if (t[k] !== undefined) el.innerHTML = t[k];
  });
  document.querySelectorAll("[data-t-placeholder]").forEach((el) => {
    const k = el.getAttribute("data-t-placeholder");
    if (t[k] !== undefined) el.placeholder = t[k];
  });
  document.querySelectorAll("[data-t-opt]").forEach((el) => {
    const k = el.getAttribute("data-t-opt");
    if (t[k] !== undefined) el.textContent = t[k];
  });
  if (routeData && lastTotalARS > 0) renderQuoteSummary();
  if (lastTotalARS > 0) renderTotal(lastTotalARS);
}

function isDevMode() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("dev") === "1") return true;
  const { protocol, hostname } = window.location;
  return (
    protocol === "file:" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]"
  );
}

function getNextDateISO(daysAhead = 1) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setFieldValue(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value;
}

function clearPassengerErrors() {
  ["p-nombre", "p-apellido", "p-email", "p-tel", "p-fecha"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("error");
  });
  ["err-nombre", "err-apellido", "err-email", "err-tel", "err-fecha"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.classList.remove("visible");
    },
  );
}

function clearExtrasSelection() {
  const ids = [
    "agua",
    "snacks",
    "conv",
    "musica",
    "temp",
    "parada",
    "cargador",
    "bebe",
  ];
  extrasSelected.clear();
  ids.forEach((id) => {
    const card = document.getElementById(`ex-${id}`);
    if (card) card.classList.remove("selected");
    const target = card?.classList.contains("has-sub") ? card.querySelector(".extra-top") : card;
    target?.setAttribute("aria-pressed", "false");
    if (id === "parada" && card) {
      const sub = card.querySelector(".extra-sub");
      if (sub) sub.style.display = "none";
    }
  });
}

function isPassengerDataComplete() {
  const checks = [
    (document.getElementById("p-nombre")?.value || "").trim().length > 0,
    (document.getElementById("p-apellido")?.value || "").trim().length > 0,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      (document.getElementById("p-email")?.value || "").trim(),
    ),
    (document.getElementById("p-tel")?.value || "").trim().length > 4,
    (document.getElementById("p-fecha")?.value || "").trim().length > 0,
  ];
  return checks.every(Boolean);
}

function getActiveStepId() {
  return document.querySelector(".step.active")?.id || STEP_ORDER[0];
}

function getMaxReachableStepIndex() {
  if (!routeData) return 0;
  if (!vehicle) return 1;
  return 3;
}

function updateProgressNavigation() {
  const activeStepId = getActiveStepId();
  const activeIndex = STEP_ORDER.indexOf(activeStepId);
  const maxReachableIndex = Math.max(getMaxReachableStepIndex(), activeIndex);

  document.querySelectorAll(".prog-step").forEach((step) => {
    const targetStepId = step.dataset.targetStep;
    const targetIndex = STEP_ORDER.indexOf(targetStepId);
    const canJump = targetIndex !== -1 && targetIndex <= maxReachableIndex;
    const isCurrent = targetStepId === activeStepId;
    const isClickable = canJump && !isCurrent;

    step.classList.toggle("is-clickable", isClickable);
    step.setAttribute("tabindex", isClickable ? "0" : "-1");
    step.setAttribute("role", isClickable ? "button" : "presentation");
    step.setAttribute("aria-disabled", isClickable ? "false" : "true");
    if (isCurrent) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });
}

function navigateToStep(stepId) {
  const targetIndex = STEP_ORDER.indexOf(stepId);
  const activeIndex = STEP_ORDER.indexOf(getActiveStepId());
  const maxReachableIndex = Math.max(getMaxReachableStepIndex(), activeIndex);

  if (targetIndex === -1 || targetIndex > maxReachableIndex) return;
  if (stepId === "step-result") buildQuote();
  showStep(stepId);
}

function initProgressNavigation() {
  document.querySelectorAll(".step .progress-bar").forEach((bar) => {
    bar.querySelectorAll(".prog-step").forEach((step, index) => {
      step.dataset.targetStep = STEP_ORDER[index] || "";
      if (step.dataset.navBound === "1") return;
      step.dataset.navBound = "1";
      step.addEventListener("click", () => {
        navigateToStep(step.dataset.targetStep);
      });
      step.addEventListener("keydown", (evt) => {
        if (evt.key !== "Enter" && evt.key !== " ") return;
        evt.preventDefault();
        navigateToStep(step.dataset.targetStep);
      });
    });
  });
  updateProgressNavigation();
}

function showStep(stepId) {
  document
    .querySelectorAll(".step")
    .forEach((el) => el.classList.remove("active"));
  const step = document.getElementById(stepId);
  if (step) step.classList.add("active");
  updateProgressNavigation();
  scrollToFormStart();
}

function scrollToFormStart() {
  const anchor =
    document.getElementById("cotizar") ||
    document.getElementById("quote-form") ||
    document.querySelector(".row-form");
  if (!anchor) return;
  const top = Math.max(0, window.scrollY + anchor.getBoundingClientRect().top - 12);
  window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function setCurrency(c) {
  currency = c;
  const arsBtn = document.getElementById("cur-ars");
  const usdBtn = document.getElementById("cur-usd");
  if (arsBtn && usdBtn) {
    arsBtn.classList.toggle("active", c === "ARS");
    usdBtn.classList.toggle("active", c === "USD");
  }
  const currencyInput = document.getElementById("currency-input");
  if (currencyInput) currencyInput.value = c;
  if (c === "USD" && !usdRate) fetchRate();
  if (lastTotalARS > 0) renderTotal(lastTotalARS);
}

async function fetchRate() {
  try {
    const res = await fetch("https://dolarapi.com/v1/dolares/oficial");
    const d = await res.json();
    if (d && d.compra) {
      usdRate = d.compra;
      renderTotal(lastTotalARS);
      return;
    }
  } catch (_) {}
  try {
    const res2 = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const d2 = await res2.json();
    if (d2 && d2.rates && d2.rates.ARS) {
      usdRate = d2.rates.ARS;
      renderTotal(lastTotalARS);
    }
  } catch (_) {}
}

function renderTotal(totalARS) {
  lastTotalARS = totalARS;
  updateEstimateWhatsAppLink(totalARS);
  const t = T[lang];
  const rateEl = document.getElementById("total-rate");
  const valEl = document.getElementById("total-value");
  const curEl = document.getElementById("total-currency");
  const minimumNoteEl = document.getElementById("total-minimum-note");
  const totalArsInput = document.getElementById("total-ars-input");
  const totalUsdInput = document.getElementById("total-usd-input");
  if (totalArsInput) totalArsInput.value = totalARS;
  if (currency === "USD" && usdRate) {
    const usd = (totalARS / usdRate).toFixed(2);
    if (valEl)
      valEl.textContent =
        "U$D " +
        Number(usd).toLocaleString("en-US", { minimumFractionDigits: 2 });
    if (curEl) curEl.textContent = t.currencyUSD;
    if (rateEl) {
      rateEl.style.display = "block";
      rateEl.textContent = `${t.rateLabel}: $${usdRate.toLocaleString("es-AR")}`;
    }
    if (totalUsdInput) totalUsdInput.value = usd;
  } else if (currency === "USD" && !usdRate) {
    if (valEl) valEl.textContent = "...";
    if (curEl) curEl.textContent = t.currencyUSD;
    if (rateEl) {
      rateEl.style.display = "block";
      rateEl.textContent = "Obteniendo tipo de cambio...";
    }
    if (totalUsdInput) totalUsdInput.value = "";
  } else {
    if (valEl) valEl.textContent = "$" + totalARS.toLocaleString("es-AR");
    if (curEl) curEl.textContent = t.currencyARS;
    if (rateEl) rateEl.style.display = "none";
    if (totalUsdInput) totalUsdInput.value = "";
  }
  if (minimumNoteEl) {
    if (lastMinimumApplied) {
      minimumNoteEl.textContent = t.minimumFareNote;
      minimumNoteEl.style.display = "block";
    } else {
      minimumNoteEl.style.display = "none";
    }
  }
}

function loadMaps(key) {
  const t = T[lang];
  if (!key || key.includes("REEMPLAZAR")) {
    showErr("route-error", t.apiMissing);
    return;
  }
  if (window.google && window.google.maps) {
    mapsOk = true;
    bindAutocomplete();
    return;
  }
  window.__mapsReady = function () {
    mapsOk = true;
    bindAutocomplete();
  };
  const s = document.createElement("script");
  s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places&callback=__mapsReady&loading=async`;
  s.onerror = () => {
    showErr("route-error", t.mapsLoadError);
  };
  document.head.appendChild(s);
  setTimeout(() => {
    if (!mapsOk) showErr("route-error", t.mapsTimeoutError);
  }, 12000);
}

function bindAutocomplete() {
  const originInput = document.getElementById("origin-input");
  const destInput = document.getElementById("dest-input");
  if (!originInput || !destInput) {
    return;
  }
  originInput.addEventListener("input", () => {
    resetRouteCalculation();
    doAC("origin");
    checkReady();
  });
  destInput.addEventListener("input", () => {
    resetRouteCalculation();
    doAC("dest");
    checkReady();
  });
  checkReady();
}

function applyQuickLocation(field, value) {
  const input = document.getElementById(`${field}-input`);
  if (!input) return;
  input.value = value;
  const list = document.getElementById(`${field}-list`);
  if (list) list.style.display = "none";
  acSessions[field] = null;
  resetRouteCalculation();
  checkReady();
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

function initQuickLocationChips() {
  ["origin", "dest"].forEach((field) => {
    const input = document.getElementById(`${field}-input`);
    if (!input) return;
    const fieldGroup = input.closest(".field-group");
    if (!fieldGroup || fieldGroup.querySelector(".quick-locations")) return;
    const wrap = document.createElement("div");
    wrap.className = "quick-locations";
    QUICK_LOCATIONS.forEach((location) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "quick-location-chip";
      chip.textContent = location.label;
      chip.addEventListener("click", () =>
        applyQuickLocation(field, location.value),
      );
      wrap.appendChild(chip);
    });
    fieldGroup.appendChild(wrap);
  });
}

function doAC(field) {
  const input = document.getElementById(`${field}-input`);
  const list = document.getElementById(`${field}-list`);
  if (!input || !list || !window.google) {
    return;
  }
  const val = input.value.trim();
  if (val.length < 3) {
    list.style.display = "none";
    return;
  }
  if (!acSessions[field])
    acSessions[field] = new google.maps.places.AutocompleteSessionToken();
  new google.maps.places.AutocompleteService().getPlacePredictions(
    {
      input: val,
      sessionToken: acSessions[field],
      componentRestrictions: { country: ["ar", "uy"] },
    },
    (preds, status) => {
      if (status !== "OK" || !preds) {
        list.style.display = "none";
        return;
      }
      list.innerHTML = "";
      preds.slice(0, 4).forEach((p) => {
        const el = document.createElement("div");
        el.className = "pac-item";
        el.tabIndex = 0;
        el.setAttribute("role", "button");
        const dot = document.createElement("span");
        dot.className = "pac-dot";
        dot.setAttribute("aria-hidden", "true");
        el.append(dot, document.createTextNode(p.description));
        const choosePrediction = () => {
          input.value = p.description;
          list.style.display = "none";
          acSessions[field] = null;
          checkReady();
          updateWhatsAppLinks();
        };
        el.addEventListener("click", choosePrediction);
        el.addEventListener("keydown", (event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          choosePrediction();
        });
        list.appendChild(el);
      });
      list.style.display = "block";
    },
  );
}

function checkReady() {
  const o = document.getElementById("origin-input");
  const d = document.getElementById("dest-input");
  const btn = document.getElementById("btn-route");
  if (!o || !d || !btn) {
    return;
  }
  btn.disabled = !(o.value.trim().length > 3 && d.value.trim().length > 3);
}

function resetRouteCalculation() {
  routeData = null;
  updateEstimateWhatsAppLink(0);
  const err = document.getElementById("route-error");
  if (err) err.style.display = "none";
  updateProgressNavigation();
}

function swapRouteInputs() {
  const originInput = document.getElementById("origin-input");
  const destInput = document.getElementById("dest-input");
  if (!originInput || !destInput) return;

  const originValue = originInput.value;
  originInput.value = destInput.value;
  destInput.value = originValue;

  ["origin-list", "dest-list"].forEach((id) => {
    const list = document.getElementById(id);
    if (list) list.style.display = "none";
  });
  acSessions.origin = null;
  acSessions.dest = null;
  resetRouteCalculation();
  checkReady();
}

function calcRoute() {
  if (!mapsOk) {
    return;
  }
  const t = T[lang];
  const origin = (document.getElementById("origin-input") || {}).value?.trim();
  const dest = (document.getElementById("dest-input") || {}).value?.trim();
  const loading = document.getElementById("route-loading");
  const err = document.getElementById("route-error");
  const btn = document.getElementById("btn-route");
  if (loading) loading.classList.add("visible");
  if (err) err.style.display = "none";
  if (btn) btn.disabled = true;
  const svc = new google.maps.DirectionsService();
  let legBaseToOrigin = null,
    legTrip = null,
    legBaseToDest = null,
    resultTrip = null,
    done = 0,
    errored = false;
  function finish() {
    if (loading) loading.classList.remove("visible");
    if (btn) btn.disabled = false;
    const kmBaseToOrigin = +(legBaseToOrigin.distance.value / 1000).toFixed(2);
    const kmBaseToDest = +(legBaseToDest.distance.value / 1000).toFixed(2);
    routeData = {
      result: resultTrip,
      kmDead: Math.max(kmBaseToOrigin, kmBaseToDest),
      kmTrip: +(legTrip.distance.value / 1000).toFixed(2),
      durationTrip: legTrip.duration.text,
      kmBaseOrigin: kmBaseToOrigin,
      kmBaseDest: kmBaseToDest,
      baseLocation:
        typeof legBaseToOrigin.start_location?.toJSON === "function"
          ? legBaseToOrigin.start_location.toJSON()
          : null,
      originRaw: origin,
      destRaw: dest,
    };
    goTo("step-route", "step-options");
  }
  svc.route(
    {
      origin: GARAGE,
      destination: origin,
      travelMode: google.maps.TravelMode.DRIVING,
    },
    (r, s) => {
      if (errored) return;
      if (s !== "OK") {
        errored = true;
        if (loading) loading.classList.remove("visible");
        if (btn) btn.disabled = false;
        showErr("route-error", `${t.routePickupError} (${s}).`);
        return;
      }
      legBaseToOrigin = r.routes[0].legs[0];
      done++;
      if (done === 3) finish();
    },
  );
  svc.route(
    { origin, destination: dest, travelMode: google.maps.TravelMode.DRIVING },
    (r, s) => {
      if (errored) return;
      if (s !== "OK") {
        errored = true;
        if (loading) loading.classList.remove("visible");
        if (btn) btn.disabled = false;
        showErr("route-error", `${t.routeCalcError} (${s}).`);
        return;
      }
      legTrip = r.routes[0].legs[0];
      resultTrip = r;
      done++;
      if (done === 3) finish();
    },
  );
  svc.route(
    {
      origin: GARAGE,
      destination: dest,
      travelMode: google.maps.TravelMode.DRIVING,
    },
    (r, s) => {
      if (errored) return;
      if (s !== "OK") {
        errored = true;
        if (loading) loading.classList.remove("visible");
        if (btn) btn.disabled = false;
        showErr("route-error", `${t.routePickupError} (${s}).`);
        return;
      }
      legBaseToDest = r.routes[0].legs[0];
      done++;
      if (done === 3) finish();
    },
  );
}

function selectVehicle(type) {
  vehicle = type;
  const comun = document.getElementById("vc-comun");
  const prem = document.getElementById("vc-premium");
  const btn = document.getElementById("btn-quote");
  if (comun) comun.classList.toggle("selected", type === "comun");
  if (prem) prem.classList.toggle("selected", type === "premium");
  if (comun) comun.setAttribute("aria-pressed", String(type === "comun"));
  if (prem) prem.setAttribute("aria-pressed", String(type === "premium"));
  if (btn) btn.disabled = false;
  const vehicleInput = document.getElementById("vehicle-input");
  if (vehicleInput) vehicleInput.value = type;
  updateProgressNavigation();
}

function toggleExtra(id) {
  const card = document.getElementById(`ex-${id}`);
  const isOn = extrasSelected.has(id);
  if (isOn) {
    extrasSelected.delete(id);
    if (card) card.classList.remove("selected");
  } else {
    extrasSelected.add(id);
    if (card) card.classList.add("selected");
  }
  if (id === "parada" && card) {
    const sub = card.querySelector(".extra-sub");
    if (sub) sub.style.display = extrasSelected.has(id) ? "block" : "none";
  }
  const target = card?.classList.contains("has-sub") ? card.querySelector(".extra-top") : card;
  target?.setAttribute("aria-pressed", String(extrasSelected.has(id)));
}

function validatePassengerFields() {
  const t = T[lang];
  const fields = [
    { id: "p-nombre", err: "err-nombre", check: (v) => v.length > 0 },
    { id: "p-apellido", err: "err-apellido", check: (v) => v.length > 0 },
    {
      id: "p-email",
      err: "err-email",
      check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    },
    { id: "p-tel", err: "err-tel", check: (v) => v.length > 4 },
    { id: "p-fecha", err: "err-fecha", check: (v) => v.length > 0 },
  ];
  let valid = true;
  fields.forEach((f) => {
    const el = document.getElementById(f.id);
    const errEl = document.getElementById(f.err);
    if (!el || !errEl) {
      return;
    }
    const ok = f.check(el.value.trim());
    el.classList.toggle("error", !ok);
    errEl.textContent = f.id === "p-email" ? t.errEmail : t.errRequired;
    errEl.classList.toggle("visible", !ok);
    if (!ok) valid = false;
  });
  return valid;
}

function submitPassenger() {
  if (!validatePassengerFields()) return;
  submitQuote();
}

function getExtrasSummary() {
  const t = T[lang];
  if (extrasSelected.size === 0) return "";
  const extraMap = {
    agua: t.exAgua,
    snacks: t.exSnacks,
    conv: `${t.exConv}: ${getSelectText("sel-conv")}`,
    musica: `${t.exMusica}: ${getSelectText("sel-musica")}`,
    temp: `${t.exTemp}: ${getSelectText("sel-temp")}`,
    parada: `${t.exParada}: ${document.getElementById("txt-parada")?.value || "—"}`,
    cargador: `${t.exCargador}: ${getSelectText("sel-cargador")}`,
    bebe: t.exBebe,
  };
  return [...extrasSelected].map((k) => extraMap[k] || k).join(" · ");
}

function getSelectText(id) {
  const el = document.getElementById(id);
  if (!el) return "";
  return el.options[el.selectedIndex]?.text || "";
}

function formatTripDateForDisplay(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  const locale = LOCALE_BY_LANG[lang] || "en-US";
  return d.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function formatTripDateForRef(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return "";
  const y = parts[0];
  const m = parseInt(parts[1], 10) - 1;
  const d = parts[2];
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  if (m < 0 || m > 11) return "";
  return `${d}${months[m]}${y.slice(-2)}`;
}

function roundUpToNext500(value) {
  return Math.ceil(value / 500) * 500;
}

function formatARSAmount(value) {
  const locale = LOCALE_BY_LANG[lang] || "en-US";
  return "$" + Math.round(value).toLocaleString(locale);
}

function calculateQuoteBreakdown() {
  if (!vehicle || !routeData) {
    lastMinimumApplied = false;
    lastQuoteBreakdown = null;
    return null;
  }
  const rate = PRICES[vehicle];
  const minimum = MINIMUMS[vehicle] || 0;
  const { kmDead, kmTrip } = routeData;
  const pickupCost = Math.round((kmDead * rate) / 4);
  const tripCost = Math.round(kmTrip * rate);
  const baseTotal = tripCost + pickupCost;
  const adjustedTotal = Math.round(baseTotal * TOTAL_MULTIPLIER);
  const minimumExtra = Math.max(0, minimum - adjustedTotal);
  const total = roundUpToNext500(Math.max(adjustedTotal, minimum));
  lastMinimumApplied = adjustedTotal < minimum;
  lastQuoteBreakdown = {
    pickupCost,
    tripCost,
    minimumExtra,
    total,
  };
  return lastQuoteBreakdown;
}

function calculateQuoteTotalARS() {
  const breakdown = calculateQuoteBreakdown();
  return breakdown ? breakdown.total : 0;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function renderQuoteSummary() {
  if (!routeData) return;
  const t = T[lang];
  const pax = parseInt(document.getElementById("pax-input")?.value, 10) || 1;
  const luggage =
    parseInt(document.getElementById("luggage-input")?.value, 10) || 0;
  const { kmTrip, durationTrip } = routeData;

  const rKm = document.getElementById("r-km");
  const rTime = document.getElementById("r-time");
  const rPax = document.getElementById("r-pax");
  const rLuggage = document.getElementById("r-luggage");
  if (rKm) rKm.textContent = kmTrip.toFixed(1);
  if (rTime) rTime.textContent = durationTrip;
  if (rPax) rPax.textContent = pax;
  if (rLuggage) rLuggage.textContent = luggage;

  const nombre = document.getElementById("p-nombre")?.value.trim() || "";
  const apellido = document.getElementById("p-apellido")?.value.trim() || "";
  const email = document.getElementById("p-email")?.value.trim() || "";
  const tel = document.getElementById("p-tel")?.value.trim() || "";
  const vuelo = document.getElementById("p-vuelo")?.value.trim() || "";
  const fecha = document.getElementById("p-fecha")?.value || "";
  const recogida = document.getElementById("p-hora-recogida")?.value || "";
  const destino = document.getElementById("p-hora-destino")?.value || "";
  const origenViaje = routeData.originRaw || "";
  const destinoViaje = routeData.destRaw || "";

  let rows = `
    <div class="result-detail-row"><span class="result-detail-label">${t.summaryOrigin}</span><span class="result-detail-value">${escapeHTML(origenViaje)}</span></div>
    <div class="result-detail-row"><span class="result-detail-label">${t.summaryDestination}</span><span class="result-detail-value">${escapeHTML(destinoViaje)}</span></div>`;
  if (nombre || apellido) rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryPassenger}</span><span class="result-detail-value">${escapeHTML(`${nombre} ${apellido}`.trim())}</span></div>`;
  if (email) rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryEmail}</span><span class="result-detail-value">${escapeHTML(email)}</span></div>`;
  if (tel) rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryPhone}</span><span class="result-detail-value">${escapeHTML(tel)}</span></div>`;
  if (fecha) rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryTripDate}</span><span class="result-detail-value">${escapeHTML(formatTripDateForDisplay(fecha))}</span></div>`;
  if (recogida) rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryPickup}</span><span class="result-detail-value">${escapeHTML(recogida)}</span></div>`;
  if (destino)
    rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryArrival}</span><span class="result-detail-value">${escapeHTML(destino)}</span></div>`;
  if (vuelo)
    rows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryFlight}</span><span class="result-detail-value">${escapeHTML(vuelo)}</span></div>`;
  const passengerSummary = document.getElementById("passenger-summary");
  if (passengerSummary) passengerSummary.innerHTML = rows;

  const extrasEl = document.getElementById("extras-summary");
  const extrasSummary = getExtrasSummary();
  const comments = document.getElementById("txt-comments")?.value.trim() || "";
  if (extrasSummary || comments) {
    let erows = "";
    if (extrasSummary) {
      erows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryExtras}</span><span class="result-detail-value" style="font-size:12px;">${escapeHTML(extrasSummary)}</span></div>`;
    }
    if (comments) {
      erows += `<div class="result-detail-row"><span class="result-detail-label">${t.summaryComments}</span><span class="result-detail-value" style="font-size:12px;">${escapeHTML(comments)}</span></div>`;
    }
    if (extrasEl) {
      extrasEl.innerHTML = erows;
      extrasEl.style.display = "block";
    }
  } else if (extrasEl) {
    extrasEl.style.display = "none";
  }

  const fareEl = document.getElementById("fare-breakdown-summary");
  const breakdown = lastQuoteBreakdown || calculateQuoteBreakdown();
  if (fareEl && breakdown) {
    fareEl.innerHTML = `
      <div class="result-detail-row"><span class="result-detail-label">${t.farePickup}</span><span class="result-detail-value">${formatARSAmount(breakdown.pickupCost)}</span></div>
      <div class="result-detail-row"><span class="result-detail-label">${t.fareTrip}</span><span class="result-detail-value">${formatARSAmount(breakdown.tripCost)}</span></div>
      ${
        breakdown.minimumExtra > 0
          ? `<div class="result-detail-row"><span class="result-detail-label">${t.fareMinimumExtra}</span><span class="result-detail-value">${formatARSAmount(breakdown.minimumExtra)}</span></div>`
          : ""
      }
      <div class="result-detail-row"><span class="result-detail-label">${t.fareTotal}</span><span class="result-detail-value">${formatARSAmount(breakdown.total)}</span></div>
    `;
  }
}

function buildQuote() {
  if (!vehicle || !routeData) return;
  const { kmTrip, durationTrip } = routeData;
  const totalARS = calculateQuoteTotalARS();

  renderQuoteSummary();

  if (currency === "USD" && !usdRate) fetchRate();
  renderTotal(totalARS);

  const distanceInput = document.getElementById("distance-input");
  const durationInput = document.getElementById("duration-input");
  if (distanceInput) distanceInput.value = kmTrip.toFixed(1);
  if (durationInput) durationInput.value = durationTrip;

  setTimeout(() => {
    const mapEl = document.getElementById("map");
    if (!mapEl || !window.google) return;
    const gmap = new google.maps.Map(mapEl, {
      zoom: 10,
      center: { lat: -34.48, lng: -58.72 },
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        { featureType: "poi", stylers: [{ visibility: "off" }] },
        { featureType: "transit", stylers: [{ visibility: "off" }] },
      ],
    });
    dirRenderer = new google.maps.DirectionsRenderer({
      polylineOptions: {
        strokeColor: "#1A3A5C",
        strokeWeight: 5,
        strokeOpacity: 0.88,
      },
    });
    dirRenderer.setMap(gmap);
    if (routeData.result) dirRenderer.setDirections(routeData.result);

    if (routeData.baseLocation?.lat && routeData.baseLocation?.lng) {
      new google.maps.Marker({
        map: gmap,
        position: routeData.baseLocation,
        title: "Rufo Transfers Base",
        icon: {
          url: "/public/imgs/logo.jpeg",
          scaledSize: new google.maps.Size(44, 44),
        },
      });
    }
  }, 120);
}

function loadDevDemo() {
  if (!isDevMode()) return;
  const demo = {
    origin: "Sofitel Cardales, Buenos Aires",
    destination: "Aeropuerto Ezeiza, Buenos Aires",
    kmDead: 14.8,
    kmBaseOrigin: 14.8,
    kmBaseDest: 44.2,
    kmTrip: 52.4,
    durationTrip: lang === "es" ? "1 h 05 min" : "1 hr 05 min",
    firstName: "Juan",
    lastName: "Pérez",
    email: "juan@example.com",
    phone: "+54 11 1234-5678",
    flight: "AR 1234",
    tripDate: getNextDateISO(1),
    pickupTime: "08:30",
    arrivalTime: "09:45",
    pax: "2",
    luggage: "2",
    comments:
      lang === "es"
        ? "Dato de prueba para revisar la experiencia completa del cotizador."
        : "Sample data to review the full quote experience.",
  };

  setFieldValue("origin-input", demo.origin);
  setFieldValue("dest-input", demo.destination);
  routeData = {
    result: null,
    kmDead: demo.kmDead,
    kmBaseOrigin: demo.kmBaseOrigin,
    kmBaseDest: demo.kmBaseDest,
    baseLocation: { lat: -34.4743, lng: -58.5138 },
    kmTrip: demo.kmTrip,
    durationTrip: demo.durationTrip,
    originRaw: demo.origin,
    destRaw: demo.destination,
  };

  selectVehicle("comun");
  setFieldValue("pax-input", demo.pax);
  setFieldValue("luggage-input", demo.luggage);
  setFieldValue("p-nombre", demo.firstName);
  setFieldValue("p-apellido", demo.lastName);
  setFieldValue("p-email", demo.email);
  setFieldValue("p-tel", demo.phone);
  setFieldValue("p-vuelo", demo.flight);
  setFieldValue("p-fecha", demo.tripDate);
  setFieldValue("p-hora-recogida", demo.pickupTime);
  setFieldValue("p-hora-destino", demo.arrivalTime);
  setFieldValue("txt-comments", demo.comments);
  clearPassengerErrors();
  clearExtrasSelection();
  checkReady();
  buildQuote();
  showStep("step-result");
}

async function submitQuote(evt) {
  const extrasInput = document.getElementById("extras-input");
  if (extrasInput) extrasInput.value = getExtrasSummary();

  if (evt) evt.preventDefault();

  if (!validatePassengerFields()) {
    goTo("step-result", "step-passenger");
    return;
  }

  if (!routeData || !vehicle) {
    showErr("route-error", T[lang].formMissing);
    goTo("step-result", "step-route");
    return;
  }

  const apellido = (document.getElementById("p-apellido")?.value || "")
    .trim()
    .toUpperCase();
  const origin =
    (routeData && routeData.originRaw) ||
    document.getElementById("origin-input")?.value ||
    "";
  const dest =
    (routeData && routeData.destRaw) ||
    document.getElementById("dest-input")?.value ||
    "";
  const ori3 = origin
    .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, "")
    .substring(0, 3)
    .toUpperCase();
  const dst3 = dest
    .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, "")
    .substring(0, 3)
    .toUpperCase();
  const fecha = document.getElementById("p-fecha")?.value || "";
  const dateStr =
    formatTripDateForRef(fecha) ||
    (() => {
      const now = new Date();
      const months = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP",
        "OCT",
        "NOV",
        "DEC",
      ];
      return (
        String(now.getDate()).padStart(2, "0") +
        months[now.getMonth()] +
        String(now.getFullYear()).slice(2)
      );
    })();
  const ref = `${apellido}-${ori3}${dst3}-${dateStr}`;
  const refInput = document.getElementById("ref-input");
  if (refInput) refInput.value = ref;
  const refLabel = document.getElementById("ref-number");
  if (refLabel) refLabel.textContent = ref;

  const form =
    evt && evt.target ? evt.target : document.getElementById("cotizador-form");
  if (!form) {
    goTo("step-result", "step-confirm");
    return;
  }
  ensureFormStartedAt(form);
  try {
    const action = form.getAttribute("action") || "/";
    const payload = new URLSearchParams(new FormData(form));
    if (window.rufoContact) payload.set("web_reference", window.rufoContact.reference);
    const res = await fetch(action, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: payload.toString(),
    });
    const raw = await res.text();
    let serverMessage = "";
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.message === "string") {
          serverMessage = parsed.message.trim();
        } else {
          serverMessage = raw.trim();
        }
      } catch (_) {
        serverMessage = raw.trim();
      }
    }
    if (!res.ok) {
      const fallback = T[lang].submitError;
      const detail = serverMessage || `HTTP ${res.status}`;
      throw new Error(`${fallback} (${detail})`);
    }
    window.dataLayer?.push({
      event: "transfer_request_sent",
      contact_id: window.rufoContact?.reference,
      language: lang,
      vehicle,
      pickup_time_provided: Boolean(payload.get("pickup_time")?.trim()),
      flight_number_provided: Boolean(payload.get("flight_number")?.trim()),
    });
    goTo("step-passenger", "step-confirm");
  } catch (err) {
    const msg = err && err.message ? err.message : T[lang].submitError;
    showErr("submit-error", msg);
  }
}

function goTo(from, to) {
  const fromEl = document.getElementById(from);
  const toEl = document.getElementById(to);
  if (fromEl) fromEl.classList.remove("active");
  if (toEl) toEl.classList.add("active");
  if (to === "step-result") {
    buildQuote();
    if (from === "step-options" && lastTotalARS > 0) {
      window.dataLayer?.push({ event: "transfer_estimate_view", language: lang, vehicle });
    }
  }
  updateProgressNavigation();
  scrollToFormStart();
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
}

function ensureFormStartedAt(form) {
  if (!form) return;
  const field = form.querySelector("#form-started-at");
  if (!field) return;
  if (!field.value) field.value = String(Date.now());
}

document.addEventListener("click", (e) => {
  ["origin-list", "dest-list"].forEach((id) => {
    const el = document.getElementById(id);
    const inp = id === "origin-list" ? "origin-input" : "dest-input";
    if (el && !el.contains(e.target) && e.target.id !== inp)
      el.style.display = "none";
  });
});

const ESTIMATE_WHATSAPP_COPY = {
  es: ["Consultar este traslado por WhatsApp", "Común", "Estimado online (no final)", "¿Me confirmás disponibilidad y precio final?"],
  en: ["Ask about this transfer on WhatsApp", "Standard", "Online estimate (not final)", "Could you confirm availability and the final price?"],
  it: ["Chiedi su WhatsApp per questo transfer", "Standard", "Stima online (non definitiva)", "Puoi confermare disponibilità e prezzo finale?"],
  pt: ["Consultar este traslado pelo WhatsApp", "Padrão", "Estimativa online (não definitiva)", "Pode confirmar disponibilidade e preço final?"],
  de: ["Transfer per WhatsApp anfragen", "Standard", "Online-Schätzung (nicht endgültig)", "Können Sie Verfügbarkeit und Endpreis bestätigen?"],
};

function buildEstimateWhatsAppURL(totalARS) {
  if (!routeData?.originRaw || !routeData?.destRaw || !PRICES[vehicle] ||
      !Number.isFinite(totalARS) || totalARS <= 0 ||
      (currency === "USD" && (!Number.isFinite(usdRate) || usdRate <= 0))) return "";
  const [, standard, estimate, confirmation] = ESTIMATE_WHATSAPP_COPY[lang] || ESTIMATE_WHATSAPP_COPY.es;
  const total = currency === "USD" ? totalARS / usdRate : totalARS;
  const amount = new Intl.NumberFormat(LOCALE_BY_LANG[lang], {
    style: "currency", currency, currencyDisplay: "code",
    maximumFractionDigits: currency === "USD" ? 2 : 0,
  }).format(total);
  const message = [
    T[lang].whatsappMessage,
    `${routeData.originRaw} → ${routeData.destRaw}`,
    vehicle === "premium" ? "Premium" : standard,
    `${estimate}: ${amount}`,
    confirmation,
  ].join("\n");
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

function updateEstimateWhatsAppLink(totalARS) {
  const link = document.getElementById("estimate-whatsapp-link");
  if (!link) return;
  const url = buildEstimateWhatsAppURL(totalARS);
  link.textContent = (ESTIMATE_WHATSAPP_COPY[lang] || ESTIMATE_WHATSAPP_COPY.es)[0];
  if (url) link.href = window.rufoContact?.whatsappUrl(url) || url;
  else link.removeAttribute("href");
  link.style.display = url ? "" : "none";
}

function buildWhatsAppURL() {
  const t = T[lang];
  const origin = document.getElementById("origin-input")?.value.trim();
  const destination = document.getElementById("dest-input")?.value.trim();
  const date = document.getElementById("p-fecha")?.value;
  const details = [
    origin && `${t.whatsappOrigin} ${origin}`,
    destination && `${t.whatsappDestination} ${destination}`,
    date && `${t.whatsappDate} ${date}`,
  ].filter(Boolean);
  const message = `${t.whatsappMessage}${details.length ? ` ${details.join(", ")}.` : ""}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

function updateWhatsAppLinks() {
  const messageUrl = buildWhatsAppURL();
  const href = window.rufoContact?.whatsappUrl(messageUrl) || messageUrl;
  document.querySelectorAll("[data-whatsapp-quote]").forEach((link) => {
    link.href = href;
  });
}

function simplifyQuoteFlow() {
  const passenger = document.getElementById("step-passenger");
  const extras = document.getElementById("step-extras");
  const result = document.getElementById("step-result");
  const options = document.getElementById("step-options");
  if (!passenger || !extras || !result || !options) return;

  const details = document.createElement("details");
  details.className = "quote-optional";
  const summary = document.createElement("summary");
  summary.dataset.t = "optionalDetails";
  details.appendChild(summary);
  // Travel timing and flight information belong with the trip date, not extras.
  const dateGroup = document.getElementById("p-fecha")?.closest(".field-group");
  const scheduleCard = dateGroup?.closest(".card");
  if (scheduleCard) {
    const hint = document.createElement("p");
    hint.className = "field-hint";
    hint.dataset.t = "scheduleOptionalHint";
    dateGroup.after(hint);
    let previous = hint;
    ["p-hora-recogida", "p-vuelo", "p-hora-destino"].forEach((id) => {
      const group = document.getElementById(id)?.closest(".field-group");
      if (group) {
        previous.after(group);
        previous = group;
      }
    });
  }
  passenger.querySelectorAll(".card .sep").forEach((separator) => separator.remove());
  const extrasCard = extras.querySelector(".card");
  if (extrasCard) details.appendChild(extrasCard);
  const passengerButtons = passenger.querySelector(".btn-row");
  passengerButtons.before(details);
  extras.remove();

  const recaptcha = result.querySelector(".recaptcha-wrap");
  if (recaptcha) passengerButtons.before(recaptcha);
  const requestIntro = document.createElement("p");
  requestIntro.className = "quote-request-intro";
  requestIntro.dataset.t = "requestIntro";
  passenger.querySelector(".card")?.before(requestIntro);
  const submitError = document.createElement("div");
  submitError.id = "submit-error";
  submitError.className = "alert alert-error";
  submitError.style.display = "none";
  submitError.setAttribute("role", "alert");
  passengerButtons.before(submitError);

  const estimateButton = options.querySelector(".btn-row .btn-primary");
  estimateButton?.setAttribute("onclick", "goTo('step-options','step-result')");
  if (estimateButton) estimateButton.dataset.t = "btnSeeEstimate";
  const passengerBack = passenger.querySelector(".btn-row .btn-outline");
  passengerBack?.setAttribute("onclick", "goTo('step-passenger','step-result')");
  const passengerSubmit = passenger.querySelector(".btn-row .btn-primary");
  if (passengerSubmit) {
    passengerSubmit.type = "submit";
    passengerSubmit.removeAttribute("onclick");
    passengerSubmit.dataset.t = "btnRequest";
  }
  const resultBack = result.querySelector(".btn-row .btn-outline");
  resultBack?.setAttribute("onclick", "goTo('step-result','step-options')");
  const resultNext = result.querySelector(".btn-row .btn-submit");
  if (resultNext) {
    resultNext.type = "button";
    resultNext.setAttribute("onclick", "goTo('step-result','step-passenger')");
    resultNext.dataset.t = "btnRequestDetails";
  }

  const contactLink = document.createElement("a");
  contactLink.id = "estimate-whatsapp-link";
  contactLink.className = "btn btn-outline";
  contactLink.target = "_blank";
  contactLink.rel = "noopener noreferrer";
  contactLink.style.display = "none";
  result.querySelector(".btn-row")?.after(contactLink);

  const map = result.querySelector("#map");
  const total = result.querySelector(".total-card");
  const disclaimer = result.querySelector(".disclaimer");
  result.querySelector("#fare-breakdown-summary")?.closest(".result-detail")?.remove();
  if (map && total && disclaimer) {
    map.before(total, disclaimer);
    const note = result.querySelector(".booking-next");
    const actions = result.querySelector(".btn-row");
    if (note && actions) map.before(note, actions, contactLink);
  }

  document.querySelectorAll("#cotizador-form .field-group").forEach((group) => {
    const label = group.querySelector("label.field-label");
    const field = group.querySelector("input, textarea, select");
    if (label && field?.id) label.htmlFor = field.id;
  });

  const stages = {
    "step-route": "stageRoute", "step-options": "stageVehicle",
    "step-result": "stageEstimate", "step-passenger": "stageRequest",
  };
  Object.entries(stages).forEach(([id, key]) => {
    const bar = document.querySelector(`#${id} .progress-bar`);
    if (!bar) return;
    const label = document.createElement("p");
    label.className = "quote-stage";
    label.dataset.t = key;
    bar.replaceWith(label);
  });

  ["vc-comun", "vc-premium"].forEach((id) => {
    const card = document.getElementById(id);
    if (!card) return;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      card.click();
    });
  });
  document.querySelectorAll(".extra-card").forEach((card) => {
    const target = card.classList.contains("has-sub") ? card.querySelector(".extra-top") : card;
    if (!target) return;
    target.tabIndex = 0;
    target.setAttribute("role", "button");
    target.setAttribute("aria-pressed", "false");
    target.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      target.click();
    });
  });
}

function initCotizador() {
  const root = document.querySelector(".cotizador");
  if (!root) return;
  const form = document.getElementById("cotizador-form");
  simplifyQuoteFlow();
  if (form) {
    ensureFormStartedAt(form);
    form.addEventListener("submit", submitQuote);
    form.addEventListener("input", updateProgressNavigation);
    form.addEventListener("change", updateProgressNavigation);
    form.addEventListener("input", updateWhatsAppLinks);
    form.addEventListener("change", updateWhatsAppLinks);
  }
  document.querySelectorAll("[data-whatsapp-quote]").forEach((link) => {
    link.addEventListener("click", () => {
      updateWhatsAppLinks();
    });
  });
  initProgressNavigation();
  const langInput = document.getElementById("lang-input");
  const initialLang =
    langInput && T[langInput.value] ? langInput.value : detectPathLang(window.location.pathname || "");
  setLang(initialLang);
  updateWhatsAppLinks();
  setCurrency("ARS");
  const params = new URLSearchParams(window.location.search);
  const devBtn = document.getElementById("btn-dev-fill");
  if (devBtn && isDevMode() && (params.get("dev") === "1" || params.get("demo") === "1")) {
    devBtn.style.display = "";
  }
  initQuickLocationChips();
  for (const [parameter, field] of [["desde", "origin"], ["hasta", "dest"]]) {
    const code = params.get(parameter);
    const airport = code && QUICK_LOCATIONS.find((place) => place.code === code);
    if (airport) applyQuickLocation(field, airport.value);
  }
  const mapsKey = root.dataset.mapsKey || "";
  loadMaps(mapsKey);
  if (isDevMode() && params.get("demo") === "1") loadDevDemo();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCotizador);
} else {
  initCotizador();
}

window.setLang = setLang;
window.setCurrency = setCurrency;
window.calcRoute = calcRoute;
window.swapRouteInputs = swapRouteInputs;
window.loadDevDemo = loadDevDemo;
window.selectVehicle = selectVehicle;
window.submitPassenger = submitPassenger;
window.toggleExtra = toggleExtra;
window.buildQuote = buildQuote;
window.goTo = goTo;
