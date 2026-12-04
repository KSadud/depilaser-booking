'use strict';
{
/* ---------- language ---------- */
// English text is the key; ES holds the Spanish. Spanish is the default.
const ES = {
  'Home': 'Inicio', 'Treatments': 'Tratamientos', 'Offers': 'Ofertas', 'Treatments & offers': 'Tratamientos y ofertas', 'Current promotion': 'Promoción vigente',
  'Treatments in this category show the promotion tag and package note. Renaming it here renames the category on every treatment in it. Leave it empty when there’s no promotion.': 'Los tratamientos de esta categoría muestran la etiqueta de la promoción y la nota del paquete. Si le cambias el nombre aquí, se cambia en todos sus tratamientos. Déjalo vacío cuando no haya promoción.',
  'Promotion': 'Promoción',
  "Note (optional)": "Nota (opcional)",
  "Required for the front desk. It stays on record with your name, and the admin can see every block and who removed it.": "Obligatoria para recepción. Queda registrada con tu nombre, y la administración ve cada bloqueo y quién lo quitó.",
  "Removed by {n}": "Quitado por {n}",
  "Block history (who blocked and unblocked)": "Historial de bloqueos (quién bloqueó y desbloqueó)",
  "No blocks in the last 30 days.": "No hubo bloqueos en los últimos 30 días.",
  "Only the admin can remove a block made by someone else.": "Solo la administración puede quitar un bloqueo hecho por otra persona.",
  "Pick today or a later date.": "Elige hoy o una fecha posterior.",
  "The front desk blocks one day at a time.": "Recepción bloquea un día a la vez.",

  "Staff absent": "Falta de personal",
  "Equipment fault": "Equipo con falla",
  "Maintenance": "Mantenimiento",
  "Training": "Capacitación",
  "Lunch or break": "Almuerzo o descanso",
  "Holiday or closure": "Feriado o cierre",
  "Other": "Otro",
  "Cabin {n}": "Cabina {n}",
  "All cabins": "Todas las cabinas",
  "Cabins {l}": "Cabinas {l}",
  "By {n}": "Por {n}",
  "Cabins to block": "Cabinas a bloquear",
  "Reason": "Motivo",
  "Note (required)": "Nota (obligatoria)",
  "e.g. Andrea is off sick; the laser in cabin 2 shows error E4, technician coming Thursday": "p. ej. Andrea faltó por enfermedad; el láser de la cabina 2 marca error E4, el técnico viene el jueves",
  "Only staff see this. It stays on record with your name.": "Solo la ve el personal. Queda registrada con tu nombre.",
  "Choose which cabins to block.": "Elige qué cabinas bloquear.",
  "Choose the reason for the block.": "Elige el motivo del bloqueo.",
  "Write a note explaining the block. It’s required.": "Escribe una nota que explique el bloqueo. Es obligatoria.",
  "Heads up: these bookings no longer have a free cabin, move them or let the clients know: {l}.": "Atención: estas reservas ya no tienen cabina libre, reprográmalas o avisa a los clientes: {l}.",
  "Unblock {c} from {t}": "Desbloquear {c} desde las {t}",
  "Block cabins from {t}": "Bloquear cabinas desde las {t}",
  "Block cabins on this day": "Bloquear cabinas este día",
  "For a staff member who didn’t come in, equipment that isn’t working, or a break. Bookings already made stay; the site stops offering the blocked cabins.": "Para cuando falta alguien del personal, un equipo no funciona o hay un descanso. Las reservas ya hechas se mantienen; el sitio deja de ofrecer las cabinas bloqueadas.",
  "Block cabins": "Bloquear cabinas",
  "Close one or more cabins, or all of them, for part of a day, a whole day or several days in a row.": "Cierra una o varias cabinas, o todas, por parte de un día, un día entero o varios días seguidos.",
  "Remove block: {c}, {d}": "Quitar bloqueo: {c}, {d}",
  "Block form set to start at {t}. Choose the cabins, the reason and a note.": "Formulario de bloqueo desde las {t}. Elige las cabinas, el motivo y una nota.",

  'Depilaser logo': 'Logo de Depilaser',
  "Confirm booking · included in your package": "Confirmar reserva · incluida en tu paquete",
  "Included in your package": "Incluida en tu paquete",

  "Session {n} of {t}": "Sesión {n} de {t}",
  "included in your package": "incluida en tu paquete",
  "package of {t} sessions; this is session 1": "paquete de {t} sesiones; esta es la sesión 1",
  "My packages": "Mis paquetes",
  "{u} of {t} sessions used": "{u} de {t} sesiones usadas",
  "{n} session booked": "{n} sesión reservada",
  "{n} sessions booked": "{n} sesiones reservadas",
  "{n} session left to book": "Te queda {n} sesión por reservar",
  "{n} sessions left to book": "Te quedan {n} sesiones por reservar",
  "All sessions are booked": "Todas las sesiones están reservadas",
  "Book my next session": "Reservar mi próxima sesión",
  "Completed": "Completado",
  "You have this package: {n} sessions left to book.": "Tienes este paquete: te quedan {n} sesiones por reservar.",
  "Sessions updated.": "Sesiones actualizadas.",
  "Package cancelled.": "Paquete anulado.",
  "Choose a package.": "Elige un paquete.",
  "Package added.": "Paquete agregado.",
  "Packages": "Paquetes",
  "One session fewer for {x}": "Una sesión menos en {x}",
  "One session more for {x}": "Una sesión más en {x}",
  "Cancel package": "Anular paquete",
  "No packages yet. They’re created when the client books a package, or add one sold at the clinic:": "Aún no tiene paquetes. Se crean cuando el cliente reserva un paquete, o agrega uno vendido en el local:",
  "Add a package sold at the clinic": "Agregar un paquete vendido en el local",
  "Package": "Paquete",
  "Choose…": "Elige…",
  "Sessions already used": "Sesiones ya usadas",
  "Add package": "Agregar paquete",
  "Sessions included": "Sesiones incluidas",
  "“Sessions included”: 1 for a single session; 8 for a package of 8. A package is charged on its first visit and each later visit uses one session.": "“Sesiones incluidas”: 1 para una sesión suelta; 8 para un paquete de 8. El paquete se cobra en la primera visita y cada visita siguiente usa una sesión.",
  "Choose a package treatment.": "Elige un tratamiento de paquete.",
  "That package no longer exists.": "Ese paquete ya no existe.",
  "Enter the sessions used.": "Escribe las sesiones usadas.",
  "Add a mobile number or an email for this client first.": "Primero agrega un celular o un email para este cliente.",
  "Another account already signs in with this phone number.": "Otra cuenta ya inicia sesión con este número.",

  "Show password": "Mostrar contraseña",
  "Show": "Mostrar",
  "Hide": "Ocultar",
  "Mobile (WhatsApp)": "Celular (WhatsApp)",
  "You’ll sign in with this number. We use it for your appointment confirmations.": "Con este número inicias sesión. Lo usamos para confirmar tus citas.",
  "Email (optional)": "Email (opcional)",
  "Another way to sign in and to recover your account.": "Otra forma de iniciar sesión y de recuperar tu cuenta.",
  "Send me my appointment confirmations on WhatsApp": "Quiero recibir la confirmación de mis citas por WhatsApp",
  "We keep your name, phone and visit history to manage your appointments. You can change your details any time in My account.": "Guardamos tu nombre, teléfono e historial de visitas para gestionar tus citas. Puedes cambiar tus datos cuando quieras en Mi cuenta.",
  "Reset your password": "Restablecer tu contraseña",
  "Ask us at the front desk, or message us on WhatsApp at {p}, and we’ll give you a temporary password.": "Pídelo en recepción o escríbenos por WhatsApp al {p} y te daremos una contraseña temporal.",
  "We’ll send a 6-digit code to the WhatsApp of your account.": "Te enviaremos un código de 6 dígitos al WhatsApp de tu cuenta.",
  "Send me a code": "Enviarme un código",
  "If {p} has an account, a code is on its way by WhatsApp. It works for 15 minutes.": "Si {p} tiene una cuenta, el código va en camino por WhatsApp. Sirve por 15 minutos.",
  "Demo: this is the WhatsApp message the client receives.": "Demo: este es el mensaje de WhatsApp que recibe el cliente.",
  "Code": "Código",
  "New password, 8 or more characters": "Nueva contraseña, 8 caracteres o más",
  "Save new password": "Guardar nueva contraseña",
  "Send a new code": "Enviar un código nuevo",
  "Back to sign in": "Volver a iniciar sesión",
  "Mobile or email": "Celular o email",
  "Clients: your mobile number. Staff: your email.": "Clientes: tu número de celular. Personal: tu email.",
  "Forgot your password?": "¿Olvidaste tu contraseña?",
  "Create your account": "Crea tu cuenta",
  "You sign in with this number.": "Con este número inicias sesión.",
  "Enter your full name.": "Escribe tu nombre completo.",
  "Enter your mobile number.": "Escribe tu número de celular.",
  "Choose a password of 8 or more characters.": "Elige una contraseña de 8 caracteres o más.",
  "Password changed. You’re signed in.": "Contraseña cambiada. Ya iniciaste sesión.",
  "{n} was already a client with that phone, so the visit is booked under their record.": "{n} ya era cliente con ese teléfono, así que la visita quedó a su nombre.",
  "Enter a valid mobile number, e.g. 7123 4567.": "Escribe un celular válido, p. ej. 7123 4567.",
  "Too many new accounts from this connection. Try again later or ask us at the front desk.": "Demasiadas cuentas nuevas desde esta conexión. Intenta más tarde o pídelo en recepción.",
  "There’s already an account with this phone number. Sign in, or use “Forgot your password?”.": "Ya existe una cuenta con este número. Inicia sesión o usa “¿Olvidaste tu contraseña?”.",
  "We already have a client record with this phone from an earlier visit. To protect your details, ask us at the front desk or on WhatsApp to activate your access.": "Ya tenemos una ficha de cliente con este número de una visita anterior. Para proteger tus datos, pide en recepción o por WhatsApp que activemos tu acceso.",
  "That phone or email and password don’t match.": "El celular o email y la contraseña no coinciden.",
  "Another account already uses that phone number.": "Otra cuenta ya usa ese número.",
  "Another account already uses that email.": "Otra cuenta ya usa ese email.",
  "Staff accounts need an email to sign in.": "Las cuentas del personal necesitan un email para iniciar sesión.",
  "Too many codes requested. Wait an hour or ask us at the front desk.": "Pediste demasiados códigos. Espera una hora o pídelo en recepción.",
  "That code has expired. Ask for a new one.": "Ese código venció. Pide uno nuevo.",
  "We just sent a code to this number. Wait a minute before asking for another.": "Acabamos de enviar un código a este número. Espera un minuto antes de pedir otro.",
  "Start again: fill in the form to get a code.": "Vuelve a empezar: completa el formulario para recibir un código.",
  "That code isn’t right. Check the WhatsApp message and try again.": "Ese código no es correcto. Revisa el mensaje de WhatsApp e intenta de nuevo.",
  "Password reset code": "Código para cambiar contraseña",
  "Test mode: the hello_world sample can’t carry a code. Set WA_TEMPLATES=custom once the codigo_acceso template is approved.": "Modo de prueba: el ejemplo hello_world no puede llevar un código. Usa WA_TEMPLATES=custom cuando Meta apruebe la plantilla codigo_acceso.",

  "Last day": "Último día",
  "Ends tomorrow": "Termina mañana",
  "Ends in {n} days": "Termina en {n} días",
  "Until {d}": "Hasta el {d}",
  "Running": "En curso",
  "Scheduled": "Programada",
  "Ended": "Terminada",
  "{a} to {b}": "Del {a} al {b}",
  "From {a}": "Desde el {a}",
  "No dates: always on": "Sin fechas: siempre visible",
  "New promotion": "Nueva promoción",
  "Edit promotion": "Editar promoción",
  "e.g. Christmas": "p. ej. Navidad",
  "Starts": "Empieza",
  "Ends (last day)": "Termina (último día)",
  "Its treatments appear on the website from the start date and disappear after the end date, on their own. Leave a date empty for no limit. Bookings already made are kept.": "Sus tratamientos aparecen en el sitio desde la fecha de inicio y desaparecen después de la fecha de fin, solos. Deja una fecha vacía para no poner límite. Las reservas ya hechas se mantienen.",
  "Renaming it moves its {n} treatments with it.": "Si le cambias el nombre, sus {n} tratamientos se mueven con ella.",
  "Then add treatments and choose this promotion as their category.": "Después agrega tratamientos y elige esta promoción como su categoría.",
  "Save promotion": "Guardar promoción",
  "Promotions": "Promociones",
  "+ Schedule a promotion": "+ Programar una promoción",
  "Give each promotion its dates: it switches on and off by itself. Schedule the next one ahead of time.": "Ponle fechas a cada promoción: se activa y se apaga sola. Programa la siguiente con anticipación.",
  "Edit {x}": "Editar {x}",
  "Edit": "Editar",
  "No promotions yet.": "Aún no hay promociones.",
  "Part of the promotion “{p}”: {r}.": "Parte de la promoción “{p}”: {r}.",
  "Promotion deleted.": "Promoción eliminada.",
  "Promotion saved.": "Promoción guardada.",
  "Name the promotion.": "Ponle un nombre a la promoción.",
  "There’s already a promotion with that name.": "Ya existe una promoción con ese nombre.",
  "Pick valid dates.": "Elige fechas válidas.",
  "The end date is before the start date.": "La fecha de fin es anterior a la de inicio.",
  "That promotion no longer exists.": "Esa promoción ya no existe.",
  "Move or delete this promotion’s treatments first.": "Primero mueve o elimina los tratamientos de esta promoción.",

  "Alerts via CallMeBot": "Avisos por CallMeBot",
  "Booking alerts go to {p} through CallMeBot. Client confirmations need Meta’s WhatsApp API (see the README, “WhatsApp”).": "Los avisos de reserva llegan a {p} por CallMeBot. Las confirmaciones a clientes necesitan la API de WhatsApp de Meta (ver README, “WhatsApp”).",
  "Send it for real to your WhatsApp": "Enviarlo de verdad a tu WhatsApp",
  "Free alerts with CallMeBot": "Avisos gratis con CallMeBot",
  "Free for personal use. It can only message the phone that signs up, so it’s for the booking alert to the business, not for clients.": "Gratis para uso personal. Solo puede escribir al teléfono que se registra, así que sirve para el aviso de reserva a la empresa, no para clientes.",
  "On the phone that should get the alerts, open": "En el teléfono que recibirá los avisos, abre",
  "CallMeBot’s WhatsApp page": "la página de WhatsApp de CallMeBot",
  "and save the bot’s number it shows as a contact.": "y guarda como contacto el número del bot que aparece ahí.",
  "Send it on WhatsApp:": "Envíale por WhatsApp:",
  "Within about 2 minutes it replies with your API key. Enter the phone and the key here.": "En unos 2 minutos te responde con tu clave (API key). Escribe aquí el teléfono y la clave.",
  "Phone that receives the alerts": "Teléfono que recibe los avisos",
  "CallMeBot API key": "Clave de CallMeBot (API key)",
  "Saved (ends in {k}). Leave empty to keep it.": "Guardada (termina en {k}). Déjalo vacío para mantenerla.",
  "Save": "Guardar",
  "Send test alert": "Enviar aviso de prueba",
  "Through Meta’s WhatsApp API. A phone saved for CallMeBot above gets its alert from CallMeBot instead.": "Por la API de WhatsApp de Meta. Si un teléfono está guardado arriba para CallMeBot, su aviso llega por CallMeBot.",
  "Test alert added to the list. Tap “Send it for real” to get it on WhatsApp.": "Aviso de prueba agregado a la lista. Toca “Enviarlo de verdad” para recibirlo en WhatsApp.",
  "CallMeBot saved. Booking alerts now go to that phone.": "CallMeBot guardado. Los avisos de reserva ahora llegan a ese teléfono.",
  "CallMeBot removed.": "CallMeBot quitado.",
  "Save a CallMeBot phone and key first.": "Primero guarda un teléfono y una clave de CallMeBot.",
  "Enter the API key CallMeBot sent to that phone.": "Escribe la clave que CallMeBot envió a ese teléfono.",
  "Client confirmations need Meta’s WhatsApp API (WA_TOKEN / WA_PHONE_ID). CallMeBot can only message phones registered with it.": "Las confirmaciones a clientes necesitan la API de WhatsApp de Meta (WA_TOKEN / WA_PHONE_ID). CallMeBot solo puede escribir a teléfonos registrados en él.",
  "Meta’s WhatsApp API is not connected yet (WA_TOKEN / WA_PHONE_ID)": "La API de WhatsApp de Meta aún no está conectada (WA_TOKEN / WA_PHONE_ID)",
  "No valid phone number": "Sin un teléfono válido",

  "Send me the confirmation on WhatsApp ({p})": "Enviarme la confirmación por WhatsApp ({p})",
  "Send me the confirmation on WhatsApp (add your phone in My account)": "Enviarme la confirmación por WhatsApp (agrega tu teléfono en Mi cuenta)",
  "We sent your confirmation by WhatsApp. Reply to that message to chat with us.": "Te enviamos la confirmación por WhatsApp. Responde a ese mensaje para escribirnos.",
  "WhatsApp preview (demo)": "Vista previa de WhatsApp (demo)",
  "The demo sends nothing. These are the messages the live site sends at this moment:": "La demo no envía nada. Estos son los mensajes que el sitio real envía en este momento:",
  "Send WhatsApp confirmation to the client": "Enviar confirmación por WhatsApp al cliente",
  "Booking alert to the business": "Aviso de reserva a la empresa",
  "Confirmation to the client": "Confirmación al cliente",
  "Cancellation alert": "Aviso de cancelación",
  "Client’s reply": "Respuesta del cliente",
  "Simulated": "Simulado",
  "Sending": "Enviando",
  "Sent": "Enviado",
  "Delivered": "Entregado",
  "Read": "Leído",
  "Failed": "Falló",
  "Not sent": "No enviado",
  "Received": "Recibido",
  "from {p}": "de {p}",
  "to {p}": "para {p}",
  "Demo": "Demo",
  "This demo builds the exact messages but sends nothing. The live site sends them through Meta’s WhatsApp Cloud API once it’s connected.": "Esta demo arma los mensajes exactos pero no envía nada. El sitio real los envía por la API de WhatsApp de Meta una vez conectada.",
  "Connected": "Conectado",
  "Test mode: every message goes out as Meta’s “hello_world” sample, to check the connection. Switch to your own templates once Meta approves them.": "Modo de prueba: cada mensaje sale como el ejemplo “hello_world” de Meta, para comprobar la conexión. Cambia a tus propias plantillas cuando Meta las apruebe.",
  "Sending your approved templates ({a}, {c}, {x}).": "Enviando tus plantillas aprobadas ({a}, {c}, {x}).",
  "Sending number ID ending in {n}.": "ID del número que envía: termina en {n}.",
  "Delivery receipts and replies are on.": "Las confirmaciones de entrega y las respuestas están activas.",
  "Delivery receipts and replies are off until the webhook is set up.": "Las confirmaciones de entrega y las respuestas se activan al configurar el webhook.",
  "Not connected": "Sin conectar",
  "Bookings work normally; messages are logged as “Not sent”. To connect, add WA_TOKEN and WA_PHONE_ID to the server settings (see the README, “WhatsApp”).": "Las reservas funcionan normalmente; los mensajes quedan registrados como “No enviado”. Para conectar, agrega WA_TOKEN y WA_PHONE_ID a la configuración del servidor (ver README, “WhatsApp”).",
  "WhatsApp messages": "Mensajes de WhatsApp",
  "Recent messages": "Mensajes recientes",
  "Refresh": "Actualizar",
  "Simulate the client replying": "Simular respuesta del cliente",
  "No messages yet. Make a booking to see the alert and the confirmation here.": "Aún no hay mensajes. Haz una reserva para ver aquí el aviso y la confirmación.",
  "Booking alerts go to": "Los avisos de reserva van a",
  "Phone numbers (up to 5, separated by commas)": "Teléfonos (hasta 5, separados por comas)",
  "The owner’s or front desk’s own WhatsApp. It must be a different number from the one that sends the messages: a WhatsApp number can’t message itself.": "El WhatsApp del dueño o de recepción. Debe ser un número distinto al que envía los mensajes: un número de WhatsApp no puede escribirse a sí mismo.",
  "Save numbers": "Guardar números",
  "Send a test": "Enviar una prueba",
  "Phone number": "Teléfono",
  "With Meta’s free test number, only phones you’ve verified in the Meta dashboard (up to 5) can receive messages.": "Con el número de prueba gratuito de Meta, solo reciben mensajes los teléfonos verificados en el panel de Meta (hasta 5).",
  "Send test message": "Enviar mensaje de prueba",
  "Message texts": "Textos de los mensajes",
  "These go into WhatsApp Manager as “Utility” templates for Meta to approve. {v} are filled in for each booking.": "Se cargan en WhatsApp Manager como plantillas de “Utilidad” para que Meta las apruebe. {v} se completan en cada reserva.",
  "Updated.": "Actualizado.",
  "Reply added (simulated).": "Respuesta agregada (simulada).",
  "Alert numbers saved.": "Números de aviso guardados.",
  "Test message simulated. See it in the list.": "Mensaje de prueba simulado. Míralo en la lista.",
  "Test sent. Check the phone and the list.": "Prueba enviada. Revisa el teléfono y la lista.",
  "Use up to 5 phone numbers.": "Usa hasta 5 teléfonos.",
  "Add a phone number to send the test to.": "Agrega un teléfono para enviar la prueba.",
  "Message not found.": "No se encontró el mensaje.",
 'Promotion name in English': 'Nombre de la promoción en inglés',
  'English version (shown when visitors switch to EN)': 'Versión en inglés (se muestra cuando el visitante cambia a EN)', 'Name in English': 'Nombre en inglés', 'Category in English': 'Categoría en inglés', 'Description in English': 'Descripción en inglés', 'Leave empty to show the Spanish text in English too.': 'Si lo dejas vacío, en inglés se mostrará el texto en español.', 'See offers': 'Ver ofertas', 'Price on request': 'Precio a consultar', 'per session': 'por sesión', 'Package price': 'Precio del paquete',
  'Laser hair removal packages and single zones. Add one or more to your visit; times shown are per session.': 'Paquetes y zonas de depilación láser. Agrega uno o varios a tu visita; los tiempos indicados son por sesión.',
  'Prices are for the full package. Booking reserves your first session; we schedule the rest with you.': 'El precio es por el paquete completo. Tu reserva aparta la primera sesión; las demás las agendamos contigo.',
  'Each zone is priced after a short assessment. Ask us on WhatsApp or at your visit.': 'Cada zona se cotiza tras una breve evaluación. Consúltanos por WhatsApp o en tu visita.', 'Admin': 'Administración', 'My account': 'Mi cuenta', 'Sign in': 'Iniciar sesión', 'Book now': 'Reservar', 'Menu': 'Menú',
  'Book an appointment': 'Reservar una cita', 'See treatments': 'Ver tratamientos',
  'Choose one treatment or combine several into a single visit. We schedule them back to back.': 'Elige un tratamiento o combina varios en una sola visita. Los programamos uno tras otro.',
  '{n} treatment': '{n} tratamiento', '{n} treatments': '{n} tratamientos', 'from {p}': 'desde {p}', ' and more': ' y más', 'View {c}': 'Ver {c}',
  'How booking works': 'Cómo reservar', 'Choose treatments': 'Elige tus tratamientos', 'Add one or more treatments to your visit from the treatments page.': 'Agrega uno o más tratamientos a tu visita desde la página de tratamientos.',
  'Pick a time': 'Elige un horario', 'See real availability in 15-minute steps. Times that are full never show.': 'Ve la disponibilidad real cada 15 minutos. Los horarios llenos no aparecen.',
  'Confirm': 'Confirma', 'Sign in or create an account in seconds. Manage or cancel your visit from your account.': 'Inicia sesión o crea una cuenta en segundos. Gestiona o cancela tu visita desde tu cuenta.',
  'About us': 'Sobre nosotros', 'Opening hours': 'Horarios', 'Closed': 'Cerrado', 'Visit us': 'Visítanos', 'Phone': 'Teléfono', 'Email': 'Correo',
  'Contact details appear here once they’re added in Admin → Settings.': 'Los datos de contacto aparecen aquí cuando se agregan en Administración → Sitio web.',
  'Add as many treatments as you like to one visit. Times shown are hands-on treatment time.': 'Agrega a tu visita todos los tratamientos que quieras. Los tiempos indicados son de tratamiento.',
  'All': 'Todos', 'Filter by category': 'Filtrar por categoría', 'Add to booking': 'Agregar a la reserva', 'Added · Remove': 'Agregado · Quitar', 'Treatments will be listed here soon.': 'Pronto verás aquí nuestros tratamientos.',
  'Choose a time': 'Elegir horario', 'Book a visit': 'Reserva tu visita', 'Start by choosing one or more treatments.': 'Empieza eligiendo uno o más tratamientos.',
  'Book your visit': 'Reserva tu visita', 'Your visit': 'Tu visita', 'Move {x} earlier': 'Mover {x} antes', 'Move {x} later': 'Mover {x} después', 'Remove {x}': 'Quitar {x}',
  '{d} of treatments': '{d} de tratamientos', '+ Add another treatment': '+ Agregar otro tratamiento', 'Pick a day': 'Elige un día', '{n} times': '{n} horarios', 'Full': 'Lleno',
  'No free times in the next three weeks for this combination. Try fewer treatments or call us.': 'No hay horarios libres en las próximas tres semanas para esta combinación. Prueba con menos tratamientos o llámanos.',
  'Morning': 'Mañana', 'Afternoon': 'Tarde', 'Evening': 'Noche', 'No times left on this day.': 'No quedan horarios este día.',
  'Arrive by {t}': 'Llega a las {t}', 'Pick a day and time to continue.': 'Elige un día y un horario para continuar.',
  'Anything we should know? (optional)': '¿Algo que debamos saber? (opcional)', 'Skin sensitivities, first visit, preferences…': 'Sensibilidad de la piel, primera visita, preferencias…',
  'Booking as': 'Reservando como', 'Confirm booking · {p}': 'Confirmar reserva · {p}', 'Sign in to confirm': 'Inicia sesión para confirmar',
  'Free cancellation online up to {h} hours before your visit. Payment is taken at the clinic.': 'Cancelación gratuita en línea hasta {h} horas antes de tu visita. El pago se realiza en el local.',
  'You’re booked': '¡Reserva confirmada!', 'We look forward to seeing you, {n}.': 'Te esperamos, {n}.', 'Total': 'Total',
  'You can cancel online up to {h} hours before. Please arrive 5 minutes early.': 'Puedes cancelar en línea hasta {h} horas antes. Por favor llega 5 minutos antes.',
  'My bookings': 'Mis reservas', 'Back to home': 'Volver al inicio', 'Your account': 'Tu cuenta', 'Choose a new password': 'Elige una nueva contraseña',
  'You signed in with a temporary password. Set your own to continue.': 'Iniciaste sesión con una contraseña temporal. Crea la tuya para continuar.',
  'Hello, {n}': 'Hola, {n}', 'Upcoming visits': 'Próximas visitas', 'Book again': 'Reservar otra vez', 'Tap again to cancel': 'Toca otra vez para cancelar', 'Cancel': 'Cancelar',
  'Within {h} h: call to change': 'Faltan menos de {h} h: llama para cambiarla', 'No upcoming visits.': 'No tienes visitas próximas.', 'Past visits': 'Visitas anteriores',
  'Your details': 'Tus datos', 'Name': 'Nombre', 'Signed in as {e}': 'Sesión iniciada como {e}', 'Save details': 'Guardar datos', 'Change password': 'Cambiar contraseña',
  'Open admin': 'Abrir administración', 'Sign out': 'Cerrar sesión', 'Temporary password': 'Contraseña temporal', 'Current password': 'Contraseña actual', 'New password': 'Nueva contraseña',
  'Sign in or create account': 'Iniciar sesión o crear cuenta', 'Create account': 'Crear cuenta', 'Full name': 'Nombre completo', 'Password, 8 or more characters': 'Contraseña, 8 caracteres o más', 'Password': 'Contraseña',
  'Forgot your password? Call or message us and we’ll reset it.': '¿Olvidaste tu contraseña? Llámanos o escríbenos y la restablecemos.',
  // statuses
  'Booked': 'Reservada', 'Done': 'Realizada', 'No-show': 'No asistió', 'Cancelled': 'Cancelada', 'Undo': 'Deshacer',
  // admin
  'Schedule': 'Agenda', 'Clients': 'Clientes', 'Hours & blocks': 'Horarios y bloqueos', 'Website': 'Sitio web',
  'Previous day': 'Día anterior', 'Today': 'Hoy', 'Next day': 'Día siguiente', 'Go to date': 'Ir a la fecha',
  'Closed on {d}. Change opening days under': 'Cerrado los {d}. Cambia los días de atención en', 'bookings': 'reservas', 'booth time booked': 'tiempo de cabinas reservado', 'booths': 'cabinas',
  'blocked or reduced slots': 'franjas bloqueadas o reducidas', 'booked value': 'valor reservado', 'Booth use': 'Uso de cabinas', 'booked / available booths, every 15 min': 'reservadas / disponibles, cada 15 min',
  '{n} booth open': '{n} cabina abierta', '{n} booths open': '{n} cabinas abiertas', 'blocked': 'bloqueado', 'until {t}': 'hasta las {t}', 'Unblock': 'Desbloquear', 'Block': 'Bloquear',
  'Block time on this day': 'Bloquear horario este día', 'From': 'Desde', 'To': 'Hasta', 'Booths open': 'Cabinas abiertas', '{i} of {n}': '{i} de {n}', 'None (blocked)': 'Ninguna (bloqueado)',
  'Reason (staff only)': 'Motivo (solo personal)', 'Lunch, maintenance, staff training…': 'Almuerzo, mantenimiento, capacitación…', 'Block this time': 'Bloquear este horario',
  'Bookings': 'Reservas', 'No bookings on this day.': 'No hay reservas este día.', 'New booking': 'Nueva reserva', 'Add a client on the': 'Primero agrega un cliente en la pestaña', 'tab first.': '.',
  'Client': 'Cliente', 'Choose a client…': 'Elige un cliente…', 'Treatments, in order': 'Tratamientos, en orden', 'hidden': 'oculto', 'Allow overbooking (ignore booth limits)': 'Permitir sobrecupo (ignorar límite de cabinas)',
  'Notes': 'Notas', 'Start time': 'Hora de inicio', 'No free times for this combination on this day.': 'No hay horarios libres para esta combinación este día.', 'Tick treatments to see free times.': 'Marca tratamientos para ver horarios libres.',
  'Online account': 'Cuenta en línea', 'No login': 'Sin acceso', 'Close': 'Cerrar', 'Visits': 'Visitas', '{n} completed': '{n} realizadas', '{n} no-shows': '{n} inasistencias', '{n} no-show': '{n} inasistencia', 'Spent': 'Gastado',
  'Login email': 'Correo de acceso', 'Staff notes (skin type, patch test, consent…) · clients never see these': 'Notas del personal (tipo de piel, prueba de parche, consentimiento…) · el cliente no las ve',
  'Save changes': 'Guardar cambios', 'Login information': 'Información de acceso', 'Account': 'Cuenta', 'Stored securely (bcrypt hash)': 'Guardada de forma segura (hash bcrypt)', 'Not set': 'Sin definir',
  'Joined': 'Registro', 'Last sign-in': 'Último acceso', 'Give it to {n} privately. They must change it at first sign-in. It won’t be shown again.': 'Entrégasela a {n} en privado. Deberá cambiarla al iniciar sesión. No se volverá a mostrar.',
  'Reset password': 'Restablecer contraseña', 'Create login': 'Crear acceso', 'Tap again to delete': 'Toca otra vez para eliminar', 'Delete client': 'Eliminar cliente', 'None yet.': 'Ninguna todavía.',
  'Add a client': 'Agregar cliente', 'For phone or walk-in clients. Add an email and use “Create login” to give them online access.': 'Para clientes por teléfono o sin cita. Agrega un correo y usa “Crear acceso” para darles acceso en línea.',
  'Staff notes': 'Notas del personal', 'Add client': 'Agregar cliente', 'Search by name, email or phone': 'Buscar por nombre, correo o teléfono', 'Next visit': 'Próxima visita', 'Login': 'Acceso',
  'No clients match.': 'Ningún cliente coincide.', 'No clients yet. They appear when someone creates an account.': 'Aún no hay clientes. Aparecen cuando alguien crea una cuenta.',
  'New treatment': 'Nuevo tratamiento', 'Edit treatment': 'Editar tratamiento', 'Category': 'Categoría', 'Description': 'Descripción', 'Treatment time (min)': 'Tiempo de tratamiento (min)',
  'Clean-up / prep (min)': 'Limpieza / preparación (min)', 'The booth is held for {d} (rounded up to 15 min). Clients see the treatment time only.': 'La cabina se reserva {d} (redondeado a 15 min). El cliente solo ve el tiempo de tratamiento.',
  'Price': 'Precio', 'Max at once (0 = no limit)': 'Máximo a la vez (0 = sin límite)', 'Order': 'Orden',
  '“Max at once” limits how many of this treatment run at the same time, e.g. 2 if you own two laser machines.': '“Máximo a la vez” limita cuántos de este tratamiento se hacen al mismo tiempo, p. ej. 2 si tienes dos equipos láser.',
  'Show on the website': 'Mostrar en el sitio web', 'Save treatment': 'Guardar tratamiento', 'Delete': 'Eliminar',
  'Pick a treatment to change its time, clean-up time, price or machine limit, or add a new one.': 'Elige un tratamiento para cambiar su tiempo, limpieza, precio o límite de equipos, o agrega uno nuevo.',
  'Add a treatment': 'Agregar tratamiento', 'Treatment': 'Tratamiento', 'Time': 'Tiempo', 'Booth held': 'Cabina ocupada', 'Max at once': 'Máx. a la vez', 'Status': 'Estado', 'On website': 'En el sitio', 'Hidden': 'Oculto', '+ New': '+ Nuevo',
  'Hours & booths': 'Horarios y cabinas', 'Treatment booths': 'Cabinas de tratamiento',
  'How many clients can be in treatment at the same moment. Each booked treatment occupies one booth for its time plus clean-up.': 'Cuántos clientes pueden estar en tratamiento al mismo tiempo. Cada tratamiento ocupa una cabina durante su tiempo más la limpieza.',
  'Weekly opening hours': 'Horario semanal', '{d} opens': '{d} abre', '{d} closes': '{d} cierra', 'Booking rules': 'Reglas de reserva', 'Online cancel up to (hours before)': 'Cancelación en línea hasta (horas antes)',
  'Minimum notice (hours)': 'Anticipación mínima (horas)', 'Book up to (days ahead)': 'Reservar hasta (días antes)', 'Save hours & rules': 'Guardar horarios y reglas', 'Block time': 'Bloquear horario',
  'Close the spa or reduce booths for part of a day, a whole day, or several days in a row (holidays, maintenance, training).': 'Cierra el spa o reduce cabinas por parte de un día, un día completo o varios días seguidos (feriados, mantenimiento, capacitación).',
  'Date': 'Fecha', 'All day': 'Todo el día', 'Repeat for (days)': 'Repetir durante (días)', 'Holiday, machine service…': 'Feriado, mantenimiento del equipo…', 'Add block': 'Agregar bloqueo',
  'Upcoming blocks': 'Próximos bloqueos', 'Blocked': 'Bloqueado', 'Remove': 'Quitar', 'No blocks coming up.': 'No hay bloqueos próximos.', 'Website details': 'Datos del sitio web', 'Business name': 'Nombre del negocio',
  'Currency': 'Moneda', 'Tagline': 'Frase principal', 'About': 'Sobre nosotros', 'Address': 'Dirección', 'Save website details': 'Guardar datos del sitio',
  // messages
  'Your visit is cancelled.': 'Tu visita fue cancelada.', 'Booking cancelled; the time is free again.': 'Reserva cancelada; el horario quedó libre.', 'Booking updated.': 'Reserva actualizada.',
  'Blocked {t}.': 'Bloqueado {t}.', 'Block removed.': 'Bloqueo eliminado.', 'Choose a client first.': 'Primero elige un cliente.', 'Booked for {t}.': 'Reservado para las {t}.',
  'Client deleted.': 'Cliente eliminado.', 'Treatment deleted.': 'Tratamiento eliminado.', 'Welcome! Your account is ready.': '¡Te damos la bienvenida! Tu cuenta está lista.', 'Password changed.': 'Contraseña cambiada.',
  'Details saved.': 'Datos guardados.', 'The end time must be after the start.': 'La hora final debe ser posterior a la inicial.', 'Blocked {a} – {b}.': 'Bloqueado de {a} a {b}.', 'Pick a date.': 'Elige una fecha.',
  'Time blocked.': 'Horario bloqueado.', 'Hours and rules saved.': 'Horarios y reglas guardados.', 'Website details saved.': 'Datos del sitio guardados.', 'Client added.': 'Cliente agregado.', 'Client saved.': 'Cliente guardado.', 'Treatment saved.': 'Tratamiento guardado.',
  'That area is for staff only.': 'Esa sección es solo para el personal.', 'Sign in with a staff account to open admin.': 'Inicia sesión con una cuenta del personal para abrir la administración.',
  'We couldn’t reach the booking system. Please refresh the page.': 'No pudimos conectar con el sistema de reservas. Actualiza la página.', 'Something went wrong. Please try again.': 'Algo salió mal. Inténtalo de nuevo.',
  'A calm treatment room with warm light through an arched window': 'Una cabina tranquila con luz cálida entrando por una ventana en arco', 'midnight': '24:00', 'Skip to main content': 'Saltar al contenido principal', 'Main menu': 'Menú principal', 'Booths in use': 'Cabinas ocupadas', 'Starting': 'Comienzan', 'Actions': 'Acciones',
  '{u} of {c} booths in use': '{u} de {c} cabinas ocupadas', '{x} added to your booking': '{x} agregado a tu reserva', '{x} removed from your booking': '{x} quitado de tu reserva', 'Selected {t}. Confirm your booking to finish.': 'Seleccionaste las {t}. Confirma tu reserva para terminar.', 'Staff login': 'Acceso del personal',
  'Switch to light mode': 'Cambiar a modo claro', 'Switch to dark mode': 'Cambiar a modo oscuro', 'Front desk': 'Recepción', 'Open front desk': 'Abrir recepción', 'Team': 'Equipo', 'Role': 'Rol',
  'New walk-in': 'Cliente sin cita', 'Existing client': 'Cliente registrado', 'No clients yet. Use New walk-in.': 'Aún no hay clientes. Usa “Cliente sin cita”.',
  'Enter the walk-in client’s name and phone.': 'Ingresa el nombre y teléfono del cliente sin cita.', 'Front desk account removed.': 'Cuenta de recepción eliminada.', 'Tap again to remove': 'Toca otra vez para quitar',
  'Front desk accounts can see the schedule and booth availability, book appointments for walk-ins and existing clients, and block cabins with a required note (they can only remove their own blocks). They can’t see client history, notes or emails, change bookings or edit settings.': 'Las cuentas de recepción ven la agenda y la disponibilidad de cabinas, reservan citas para clientes sin cita y existentes, y bloquean cabinas con una nota obligatoria (solo pueden quitar sus propios bloqueos). No ven el historial, las notas ni los emails de los clientes, ni cambian reservas o la configuración.',
  'Temporary password for {n}': 'Contraseña temporal de {n}', 'Share it privately. They sign in at My account and must choose their own password first. It won’t be shown again.': 'Compártela en privado. Inician sesión en Mi cuenta y primero deben elegir su propia contraseña. No se volverá a mostrar.',
  'Add front desk login': 'Agregar acceso de recepción', 'Reception': 'Recepción', 'You’ll get a temporary password to hand over. Each person at the desk can have their own login, so you can remove access when someone leaves.': 'Recibirás una contraseña temporal para entregar. Cada persona de recepción puede tener su propio acceso, así puedes quitarlo cuando alguien deje el equipo.',
  'Add a phone number for the walk-in client.': 'Agrega un teléfono para el cliente sin cita.', 'Enter a name and a valid email.': 'Ingresa un nombre y un correo válido.', 'That email is already in use.': 'Ese correo ya está en uso.',
  'That front desk account no longer exists.': 'Esa cuenta de recepción ya no existe.', 'Staff accounts book from the schedule.': 'Las cuentas del personal reservan desde la agenda.',
  // server messages
  'Send JSON.': 'Solicitud no válida.', 'Please sign in.': 'Inicia sesión.', 'Staff only.': 'Solo para el personal.', 'Something went wrong.': 'Algo salió mal.',
  'Choose between 1 and 8 treatments.': 'Elige entre 1 y 8 tratamientos.', 'A chosen treatment is no longer offered.': 'Uno de los tratamientos elegidos ya no está disponible.',
  'That time was just taken. Please pick another.': 'Ese horario acaba de ocuparse. Elige otro, por favor.', 'Enter your name and a valid email.': 'Ingresa tu nombre y un correo válido.',
  'Add a phone number so we can reach you about your visit.': 'Agrega un teléfono para poder contactarte sobre tu visita.', 'Use 8 or more characters for your password.': 'Usa 8 caracteres o más para tu contraseña.',
  'An account with that email already exists. Sign in instead, or ask us to set up your login.': 'Ya existe una cuenta con ese correo. Inicia sesión o pídenos que configuremos tu acceso.',
  'Too many tries. Wait a few minutes and try again.': 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.', 'That email and password don’t match.': 'El correo y la contraseña no coinciden.',
  'That booking can’t be cancelled.': 'Esa reserva no se puede cancelar.', 'Enter your name.': 'Ingresa tu nombre.', 'Your current password is wrong.': 'Tu contraseña actual es incorrecta.',
  'Use 8 or more characters.': 'Usa 8 caracteres o más.', 'Pick a valid date.': 'Elige una fecha válida.', 'Choose a client.': 'Elige un cliente.', 'Pick a valid time.': 'Elige un horario válido.',
  'Unknown status.': 'Estado desconocido.', 'Enter a name.': 'Ingresa un nombre.', 'That email doesn’t look right.': 'Ese correo no parece válido.', 'A client with that email already exists.': 'Ya existe un cliente con ese correo.',
  'Another client uses that email.': 'Otro cliente usa ese correo.', 'Add an email for this client first.': 'Primero agrega un correo para este cliente.', 'Name the treatment.': 'Ponle nombre al tratamiento.',
  'Treatment time must be 5 to 480 minutes, clean-up up to 120.': 'El tiempo de tratamiento debe ser de 5 a 480 minutos y la limpieza de hasta 120.',
  'Opening hours must be on the quarter hour, and closing after opening.': 'Los horarios deben ser en cuartos de hora y el cierre posterior a la apertura.',
  'Pick a start and end time on the quarter hour.': 'Elige hora de inicio y fin en cuartos de hora.',
  // rewards
  "Gold": "Oro",
  "Platinum": "Platino",
  "Diamond": "Diamante",
  "{n} point": "{n} punto",
  "{n} points": "{n} puntos",
  "points": "puntos",
  "Points": "Puntos",
  "Rewards": "Recompensas",
  "Visit: {x}": "Visita: {x}",
  "Package bought: {x}": "Paquete comprado: {x}",
  "Redeemed: {x}": "Canjeado: {x}",
  "Redemption undone: {x}": "Canje anulado: {x}",
  "Points taken back: {x}": "Puntos descontados: {x}",
  "Adjustment": "Ajuste",
  "Points added": "Puntos agregados",
  "Points taken off": "Puntos descontados",
  "earns {m}× points": "gana {m}× puntos",
  "Progress to {c}": "Avance hacia {c}",
  "Spend {m} more in 12 months to reach {c}.": "Gasta {m} más en 12 meses para llegar a {c}.",
  "{m} more in 12 months to reach {c}.": "{m} más en 12 meses para llegar a {c}.",
  "Top class reached.": "Llegaste a la clase más alta.",
  "Spent in the last 12 months: {m}": "Gastado en los últimos 12 meses: {m}",
  "My points": "Mis puntos",
  "You earn {n} point for every {m} you pay, on packages and visits. Points are added when your visit is completed.": "Ganas {n} punto por cada {m} que pagas, en paquetes y visitas. Los puntos se suman cuando se completa tu visita.",
  "Rewards you can get": "Recompensas que puedes obtener",
  "{n} to go": "te faltan {n}",
  "Ask at the front desk": "Pídela en recepción",
  "Points history": "Historial de puntos",
  "Choose a client": "Elige un cliente",
  "Search by name or phone, then pick the client to see their points and redeem a reward.": "Busca por nombre o teléfono y elige al cliente para ver sus puntos y canjear una recompensa.",
  "Redeem a reward": "Canjear una recompensa",
  "Reward": "Recompensa",
  "needs {n} more": "le faltan {n}",
  "e.g. extra session booked for Saturday at 10:00": "p. ej. sesión extra reservada para el sábado a las 10:00",
  "Take {p} from {n} for “{r}”? Press the button again to confirm.": "¿Descontar {p} a {n} por «{r}»? Presiona el botón otra vez para confirmar.",
  "Confirm: take {p}": "Confirmar: descontar {p}",
  "Redeem": "Canjear",
  "The points come off the balance at once and the redemption stays on record with your name.": "Los puntos se descuentan al instante y el canje queda registrado con tu nombre.",
  "There are no rewards in the catalogue yet.": "Aún no hay recompensas en el catálogo.",
  "Add or take off points by hand": "Sumar o descontar puntos a mano",
  "Points (use a minus sign to take off)": "Puntos (usa un signo menos para descontar)",
  "e.g. birthday bonus; correction for visit on 12 Nov": "p. ej. bono de cumpleaños; corrección por la visita del 12 nov",
  "Save change": "Guardar cambio",
  "History": "Historial",
  "Undone": "Anulado",
  "Tap again to undo": "Toca otra vez para anular",
  "No points yet. They’re added when a visit is marked done or a package is sold.": "Aún no tiene puntos. Se suman cuando una visita se marca como realizada o se vende un paquete.",
  "Search by name or phone": "Buscar por nombre o teléfono",
  "Class": "Clase",
  "New reward": "Nueva recompensa",
  "Edit reward": "Editar recompensa",
  "Name (Spanish)": "Nombre (español)",
  "Name (English)": "Nombre (inglés)",
  "Description (Spanish, optional)": "Descripción (español, opcional)",
  "Description (English, optional)": "Descripción (inglés, opcional)",
  "Points needed": "Puntos necesarios",
  "Offered to clients": "Se ofrece a los clientes",
  "Save reward": "Guardar recompensa",
  "Stop offering": "Dejar de ofrecer",
  "Delete reward": "Eliminar recompensa",
  "Redeemed {n} times. It stays in clients’ history, so it can be switched off but not deleted.": "Canjeada {n} veces. Sigue en el historial de los clientes, así que se puede desactivar pero no eliminar.",
  "Rewards catalogue": "Catálogo de recompensas",
  "Add reward": "Agregar recompensa",
  "Redeemed": "Canjes",
  "Offered": "Se ofrece",
  "Not offered": "No se ofrece",
  "Latest point movements": "Últimos movimientos de puntos",
  "No movements yet.": "Aún no hay movimientos.",
  "How points are earned": "Cómo se ganan los puntos",
  "Points for every {m} paid": "Puntos por cada {m} pagados",
  "Points are added when a visit is marked done, on what was charged at that visit, and when a package is sold at the clinic.": "Los puntos se suman cuando una visita se marca como realizada, sobre lo cobrado en esa visita, y cuando se vende un paquete en la clínica.",
  "Classes": "Clases",
  "Set by what the client spent in the last 12 months. Higher classes earn more points.": "Se definen por lo que el cliente gastó en los últimos 12 meses. Las clases más altas ganan más puntos.",
  "From (spent in 12 months)": "Desde (gastado en 12 meses)",
  "Points ×": "Puntos ×",
  "Spend for {c}": "Gasto para {c}",
  "Multiplier for {c}": "Multiplicador de {c}",
  "Save rules": "Guardar reglas",
  "Redemption undone. The points are back.": "Canje anulado. Los puntos volvieron.",
  "Reward switched off. It stays in clients’ history.": "Recompensa desactivada. Sigue en el historial de los clientes.",
  "Reward deleted.": "Recompensa eliminada.",
  "Choose a reward.": "Elige una recompensa.",
  "Redeemed “{r}”. {n} now has {p}.": "Se canjeó «{r}». {n} ahora tiene {p}.",
  "Enter the points to add or take off.": "Ingresa los puntos a sumar o descontar.",
  "Write a note explaining the change. It’s required.": "Escribe una nota que explique el cambio. Es obligatoria.",
  "Points updated.": "Puntos actualizados.",
  "Rules saved.": "Reglas guardadas.",
  "Reward saved.": "Recompensa guardada.",
  "See points and redeem": "Ver puntos y canjear",
  "That redemption no longer exists.": "Ese canje ya no existe.",
  "That redemption was already undone.": "Ese canje ya fue anulado.",
  "The front desk can only undo its own redemptions, on the same day. Ask the admin.": "Recepción solo puede anular sus propios canjes, el mismo día. Pídeselo al administrador.",
  "That would leave the client with fewer than 0 points.": "El cliente quedaría con menos de 0 puntos.",
  "Name the reward.": "Ponle nombre a la recompensa.",
  "A reward costs between 1 and 100000 points.": "Una recompensa cuesta entre 1 y 100000 puntos.",
  "Points per Bs 10 must be between 0 and 100.": "Los puntos por Bs 10 deben estar entre 0 y 100.",
  "Fill in every class.": "Completa todas las clases.",
  "Each class needs a spend of 0 or more and a multiplier from 1 to 5.": "Cada clase necesita un gasto de 0 o más y un multiplicador de 1 a 5.",
  "Each class must need more spend than the one before.": "Cada clase debe pedir más gasto que la anterior.",
  "Visit marked as not done": "Visita marcada como no realizada",
  "Package cancelled": "Paquete cancelado",
  "Redemption undone": "Canje anulado",
  // Club Depilaser page
  "See my points": "Ver mis puntos",
  "Join now, it’s free": "Únete gratis",
  "Sign up with your mobile number. It’s free and takes a minute.": "Regístrate con tu número de celular. Es gratis y toma un minuto.",
  "Earn points": "Gana puntos",
  "You get {n} point for every {m} you pay, on packages and single visits. Points are added when your visit is completed.": "Recibes {n} punto por cada {m} que pagas, en paquetes y visitas sueltas. Los puntos se suman cuando se completa tu visita.",
  "Swap them for rewards": "Cámbialos por recompensas",
  "Choose a reward from the table below and ask for it at the front desk. The points come off your balance.": "Elige una recompensa de la tabla de abajo y pídela en recepción. Los puntos se descuentan de tu saldo.",
  "Rewards program": "Programa de recompensas",
  "Every visit counts. Earn points on everything you pay and swap them for extra sessions, skin checks and more.": "Cada visita cuenta. Gana puntos con todo lo que pagas y cámbialos por sesiones extra, controles de piel y más.",
  "See the rewards": "Ver las recompensas",
  "Earn {n} point per {m}": "Gana {n} punto por cada {m}",
  "How it works": "Cómo funciona",
  "For example, a {m} package earns {p}. A second one and you can already swap {q} for “{r}”.": "Por ejemplo, un paquete de {m} te da {p}. Con uno más ya puedes cambiar {q} por «{r}».",
  "Your class depends on what you spent at Depilaser in the last 12 months. The higher your class, the faster you earn points.": "Tu clase depende de lo que gastaste en Depilaser en los últimos 12 meses. Cuanto más alta tu clase, más rápido ganas puntos.",
  "Spent in the last 12 months": "Gastado en los últimos 12 meses",
  "Points you earn": "Puntos que ganas",
  "From {m}": "Desde {m}",
  "From your first visit": "Desde tu primera visita",
  "{n} per {m}": "{n} por cada {m}",
  "Rewards are given at the front desk. Sessions are booked in a free slot. Rewards may change; the table above is always up to date.": "Las recompensas se entregan en recepción. Las sesiones se agendan en un horario libre. Las recompensas pueden cambiar; la tabla de arriba siempre está al día.",
  "Rewards will be announced soon.": "Pronto anunciaremos las recompensas.",
  "You’re already in the club": "Ya eres parte del club",
  "Every visit you complete adds points to your account. See your balance and history in My account.": "Cada visita que completas suma puntos a tu cuenta. Revisa tu saldo e historial en Mi cuenta.",
  "Join Club Depilaser": "Únete a Club Depilaser",
  "Create your free account and start earning points from your next visit.": "Crea tu cuenta gratis y empieza a ganar puntos desde tu próxima visita.",
  // home page slideshow
  "Not shown": "No se muestra",
  "carousel": "carrusel",
  "Featured": "Destacados",
  "slide": "diapositiva",
  "Play slideshow": "Reanudar el carrusel",
  "Pause slideshow": "Pausar el carrusel",
  "Previous slide": "Diapositiva anterior",
  "Next slide": "Diapositiva siguiente",
  "Slide {i}: {x}": "Diapositiva {i}: {x}",
  "Slideshow": "Carrusel",
  "No link": "Sin enlace",
  "My account / sign up": "Mi cuenta / registro",
  "Gold sparkles (offers)": "Destellos dorados (ofertas)",
  "Member card (club)": "Tarjeta de miembro (club)",
  "Calendar (booking)": "Calendario (reservas)",
  "On the home page": "En la página de inicio",
  "New slide": "Nueva diapositiva",
  "Edit slide": "Editar diapositiva",
  "Preview. On phones the text shows under the picture.": "Vista previa. En celulares el texto aparece debajo de la imagen.",
  "Picture": "Imagen",
  "Replace with a picture from your device": "Reemplazar con una imagen de tu dispositivo",
  "Upload a picture": "Subir una imagen",
  "JPG, PNG or WebP. A wide picture works best, at least 1600 × 700 pixels. It’s shrunk before uploading, so phone photos are fine.": "JPG, PNG o WebP. Funciona mejor una imagen ancha, de al menos 1600 × 700 píxeles. Se reduce antes de subirla, así que sirven fotos del celular.",
  "This picture is only {w} pixels wide and may look blurry on large screens.": "Esta imagen mide solo {w} píxeles de ancho y puede verse borrosa en pantallas grandes.",
  "Or use a built-in banner": "O usa un banner incluido",
  "Describe the picture (Spanish)": "Describe la imagen (español)",
  "Describe the picture (English)": "Describe la imagen (inglés)",
  "A few words for people who can’t see it, for example “Gold banner with sparkles”. Required.": "Unas palabras para quien no puede verla, por ejemplo «Banner dorado con destellos». Obligatorio.",
  "Keep this part visible when the picture is cropped": "Mantener visible esta parte cuando la imagen se recorta",
  "Left side": "Lado izquierdo",
  "Centre": "Centro",
  "Right side": "Lado derecho",
  "Text": "Texto",
  "Show a title, text and button over the picture": "Mostrar título, texto y botón sobre la imagen",
  "Turn this off if the picture already has its own text, such as a designed promotion banner. Then the whole picture is the link.": "Desactívalo si la imagen ya tiene su propio texto, como un banner de promoción diseñado. Así, toda la imagen funciona como enlace.",
  "Title (Spanish)": "Título (español)",
  "Title (English)": "Título (inglés)",
  "Text (Spanish)": "Texto (español)",
  "Text (English)": "Texto (inglés)",
  "Button (Spanish)": "Botón (español)",
  "Button (English)": "Botón (inglés)",
  "e.g. See offers": "p. ej. Ver ofertas",
  "Link and dates": "Enlace y fechas",
  "Where it goes": "A dónde lleva",
  "Another web address": "Otra dirección web",
  "Web address": "Dirección web",
  "The slide appears from the start date and disappears after the end date, on its own. Leave a date empty for no limit.": "La diapositiva aparece desde la fecha de inicio y desaparece después de la fecha de fin, sola. Deja una fecha vacía para no poner límite.",
  "Show on the home page": "Mostrar en la página de inicio",
  "Save slide": "Guardar diapositiva",
  "Delete slide": "Eliminar diapositiva",
  "How the slideshow works": "Cómo funciona el carrusel",
  "Slides rotate at the top of the home page every 6 seconds, in the order on the left. Visitors can pause them or move between them, and they stop moving while someone is reading them.": "Las diapositivas rotan arriba de la página de inicio cada 6 segundos, en el orden de la izquierda. Los visitantes pueden pausarlas o pasar de una a otra, y se detienen mientras alguien las está leyendo.",
  "Use it for promotions, Club Depilaser, news or seasonal messages. Give a slide dates and it appears and disappears on its own.": "Úsalo para promociones, Club Depilaser, novedades o mensajes de temporada. Si le pones fechas, la diapositiva aparece y desaparece sola.",
  "Add slide": "Agregar diapositiva",
  "{n} on the home page": "{n} en la página de inicio",
  "from {d}": "desde el {d}",
  "until {d}": "hasta el {d}",
  "Move up: {x}": "Subir: {x}",
  "Move down: {x}": "Bajar: {x}",
  "No slides yet. The home page shows no slideshow until you add one.": "Aún no hay diapositivas. La página de inicio no muestra el carrusel hasta que agregues una.",
  "Upload a JPG, PNG or WebP image.": "Sube una imagen JPG, PNG o WebP.",
  "Picture ready. Save the slide to publish it.": "Imagen lista. Guarda la diapositiva para publicarla.",
  "Choose a picture for the slide.": "Elige una imagen para la diapositiva.",
  "Slide saved.": "Diapositiva guardada.",
  "Slide deleted.": "Diapositiva eliminada.",
  "Choose an image for the slide.": "Elige una imagen para la diapositiva.",
  "The link must be a page of the site or a web address starting with https://.": "El enlace debe ser una página del sitio o una dirección web que empiece con https://.",
  "Describe the picture in a few words. People who can’t see it hear this description.": "Describe la imagen en pocas palabras. Las personas que no pueden verla escuchan esta descripción.",
  "Describe the image in a few words. People who can’t see it hear this description.": "Describe la imagen en pocas palabras. Las personas que no pueden verla escuchan esta descripción.",
  "The end date must be on or after the start date.": "La fecha de fin debe ser igual o posterior a la de inicio.",
  "Choose where the button goes, or leave the button text empty.": "Elige a dónde lleva el botón, o deja vacío el texto del botón.",
  "The image is too large. Use one under 5 MB.": "La imagen es demasiado grande. Usa una de menos de 5 MB.",
  "That slide no longer exists.": "Esa diapositiva ya no existe.",
  // class perks
  "Pearl": "Perla",
  "Gold+": "Oro+",
  "Gold+ (Gold, Platinum and Diamond)": "Oro+ (Oro, Platino y Diamante)",
  "Platinum+": "Platino+",
  "Platinum+ (Platinum and Diamond)": "Platino+ (Platino y Diamante)",
  "Confirm: give it": "Confirmar: entregar",
  "Diamond only": "Solo Diamante",
  "Platinum and Diamond": "Platino y Diamante",
  "Free": "Gratis",
  "once a year": "una vez al año",
  "{n} times a year": "{n} veces al año",
  "Already used this year": "Ya usada este año",
  "You keep {c} until {d}. Spend {m} more in 12 months by then to stay {c}.": "Mantienes {c} hasta el {d}. Gasta {m} más en 12 meses antes de esa fecha para seguir en {c}.",
  "Keeps {c} until {d} (spending fell below {m}).": "Mantiene {c} hasta el {d} (su gasto bajó de {m}).",
  "Unlocks at {c}": "Se desbloquea en {c}",
  "Your class depends on what you spent at Depilaser in the last 12 months. Higher classes earn points faster and unlock their own rewards. If your spending drops, you keep your class for {n} more months.": "Tu clase depende de lo que gastaste en Depilaser en los últimos 12 meses. Las clases más altas ganan puntos más rápido y desbloquean sus propias recompensas. Si tu gasto baja, mantienes tu clase {n} meses más.",
  "Also unlocks": "También desbloquea",
  "All everyday rewards": "Todas las recompensas generales",
  "Everything in {c}": "Todo lo de {c}",
  "Who can redeem it": "Quién puede canjearla",
  "Everyone": "Todos",
  "Times per client in 12 months": "Veces por cliente en 12 meses",
  "0 means no limit. A free reward (0 points) needs a limit, for example a free skin check once a year.": "0 significa sin límite. Una recompensa gratis (0 puntos) necesita un límite, por ejemplo un control de piel gratis una vez al año.",
  "Give “{r}” to {n}? Press the button again to confirm.": "¿Entregar «{r}» a {n}? Presiona el botón otra vez para confirmar.",
  "This reward is for the Diamond class.": "Esta recompensa es para la clase Diamante.",
  "This reward is for the Platinum and Diamond class.": "Esta recompensa es para las clases Platino y Diamante.",
  "A reward costs between 0 and 100000 points.": "Una recompensa cuesta entre 0 y 100000 puntos.",
  "A free reward needs a limit of times per year.": "Una recompensa gratis necesita un límite de veces por año.",
  // payment before the visit
  "{h} h {m} min": "{h} h {m} min", "{m} min": "{m} min",
  "Payment pending": "Pendiente de pago",
  "Confirmed · paid": "Confirmada · pagada",
  "Hello, here is the payment receipt for my visit on {d} at {t}.": "Hola, envío el comprobante de pago de mi cita del {d} a las {t}.",
  "Payment": "Pago", "Total to pay": "Total a pagar",
  "Paid in full before the visit. Pay by {d} to confirm it; otherwise the time is released.": "Se paga completo antes de la cita. Paga hasta el {d} para confirmarla; si no, el horario se libera.",
  "Book · pay {p}": "Reservar · pagar {p}",
  "Your time is held": "Tu horario está apartado",
  "Pay to confirm your visit.": "Paga para confirmar tu cita.",
  "Pay by": "Paga hasta el",
  "Depilaser payment QR (example)": "QR de cobro de Depilaser (ejemplo)",
  "Depilaser’s payment QR (example). Scan it with your bank app and enter the exact amount.": "QR de cobro de Depilaser (ejemplo). Escanéalo con la app de tu banco e ingresa el monto exacto.",
  "Send the receipt by WhatsApp": "Enviar comprobante por WhatsApp",
  "We confirm your visit once we see the payment in our account, and let you know by WhatsApp.": "Confirmamos tu cita cuando veamos el pago en nuestra cuenta, y te avisamos por WhatsApp.",
  "Pay {p} by {d}": "Paga {p} hasta el {d}",
  "How to pay": "Cómo pagar",
  "Paid {p}": "Pagado {p}",
  "Released (unpaid)": "Liberada (sin pago)",
  "Payments": "Pagos",
  "Payments pending": "Pagos pendientes",
  "Nothing pending right now.": "Nada pendiente por ahora.",
  "Booking received · payment pending": "Reserva recibida · pendiente de pago",
  "Visit confirmed · paid": "Cita confirmada · pagada",
  "Payment recorded (team alert)": "Pago registrado (aviso al equipo)",
  "Booking released (team alert)": "Reserva liberada (aviso al equipo)",
  "Sorted by deadline. When the deadline passes, the booking is released automatically.": "Ordenados por vencimiento. Al vencer el plazo, la reserva se libera sola.",
  "Due {d}": "Vence en {d}",
  "No payments pending. New online bookings appear here until they’re paid.": "No hay pagos pendientes. Las reservas en línea aparecen aquí hasta que se pagan.",
  "Paid": "Pagado", "To pay": "Por pagar",
  "Record payment": "Registrar pago",
  "Amount received ({c})": "Monto recibido ({c})",
  "Payment method": "Medio de pago", "QR / transfer": "QR / transferencia", "Cash": "Efectivo", "Card": "Tarjeta",
  "Bank transaction no.": "N.º de operación del banco",
  "I saw it credited in the bank app.": "Lo vi acreditado en la app del banco.",
  "A photo of the receipt doesn’t confirm a payment.": "Una foto del comprobante no confirma un pago.",
  "Record and confirm visit": "Registrar y confirmar cita",
  "We save who recorded it and when. The client gets “Your visit is confirmed” by WhatsApp.": "Se guarda quién lo registró y cuándo. Llega «¡Tu cita está confirmada!» por WhatsApp.",
  "Check the payment in the bank app first, then tick the box.": "Primero revisa el pago en la app del banco y marca la casilla.",
  "Payment recorded. The visit is confirmed.": "Pago registrado. La cita está confirmada.",
  "The amount must be the full total of the visit.": "El monto debe ser el total de la visita.",
  "That booking has no payment pending.": "Esa reserva no tiene un pago pendiente.",
  // phone check at sign-up
  "Verify your number": "Verifica tu número",
  "Verification code": "Código de verificación",
  "We sent a 4-digit code by WhatsApp to {p}. It works for {m} minutes.": "Te enviamos un código de 4 dígitos por WhatsApp al {p}. Vale por {m} minutos.",
  "Demo: this is the WhatsApp message the client receives. The code is always {c}.": "Demo: este es el mensaje de WhatsApp que recibe la persona. El código siempre es {c}.",
  "Your account is created once the number is verified.": "Tu cuenta se crea cuando verificamos el número.",
  "Verify and create account": "Verificar y crear cuenta",
  "Change number": "Cambiar número",
  "Enter the 4-digit code.": "Escribe el código de 4 dígitos.",
  "We sent you a new code.": "Te enviamos un código nuevo.",
  "You’ll sign in with this number. We’ll send a code to it by WhatsApp to check it’s yours.": "Iniciarás sesión con este número. Te enviaremos un código por WhatsApp para confirmar que es tuyo.",
  "Your visit in progress is saved: {x}.": "Tu reserva en curso está guardada: {x}.",
  "Continue booking": "Continuar reserva",
  // welcome + tour
  "Welcome, {n}": "Te damos la bienvenida, {n}",
  "You’re in Club Depilaser": "Ya eres parte del Club Depilaser",
  "Your class is {c}. You earn {n} point for every {m} you pay.": "Tu clase es {c}. Ganas {n} punto por cada {m} que pagas.",
  "Spend {m} in 12 months to reach {c}.": "Gasta {m} en 12 meses para llegar a {c}.",
  "Show me around": "Ver cómo funciona",
  "Not now": "Ahora no",
  "You can take the tour again any time from My account.": "Puedes ver el recorrido cuando quieras desde Mi cuenta.",
  "Book here": "Reserva aquí",
  "Choose your treatments, then the day and time that suit you. You can book several areas in one visit.": "Elige tus tratamientos y luego el día y la hora que te convengan. Puedes reservar varias zonas en una sola visita.",
  "Prices, packages and this month’s offers. Add what you like and book it all together.": "Precios, paquetes y las ofertas del mes. Agrega lo que te guste y resérvalo todo junto.",
  "See how to earn points and which rewards you can get.": "Mira cómo ganar puntos y qué recompensas puedes obtener.",
  "Here you’ll find your appointments, your points and your card.": "Aquí ves tus citas, tus puntos y tu tarjeta.",
  "Your member card": "Tu tarjeta de miembro",
  "Show it at the front desk and they’ll see your points straight away. Save it as a picture to keep it on your phone.": "Muéstrala en recepción y verán tus puntos al instante. Guárdala como imagen para tenerla en tu celular.",
  "Points and class": "Puntos y clase",
  "Your points and your class.": "Tus puntos y tu clase.",
  "Your rewards": "Tus recompensas",
  "Open this list to see which rewards you can ask for now, and how many points the others need.": "Abre esta lista para ver qué recompensas puedes pedir ya y cuántos puntos necesitan las demás.",
  "Your visits": "Tus citas",
  "Your next appointments appear here. You can cancel up to {h} hours before; after that it’s no longer possible, because we prepare your treatment in advance.": "Aquí aparecen tus próximas citas. Puedes cancelarlas hasta {h} horas antes; después ya no es posible, porque preparamos tu tratamiento con anticipación.",
  "Appointments can only be cancelled up to {h} hours before, because we prepare everything for your treatment in advance.": "Las citas solo se pueden cancelar hasta {h} horas antes, porque preparamos todo para tu tratamiento con anticipación.",
  "This visit is less than {h} hours away. Once booked, it can’t be cancelled.": "Esta cita es dentro de menos de {h} horas. Una vez reservada, no se podrá cancelar.",
  "Payment is taken at the clinic.": "El pago se realiza en el local.",
  "Please arrive 5 minutes early.": "Por favor llega 5 minutos antes.",
  "This appointment can no longer be cancelled: there are less than {h} hours left before it.": "Esta cita ya no se puede cancelar: faltan menos de {h} horas.",
  "Questions? Write to us on WhatsApp": "¿Dudas? Escríbenos por WhatsApp",
  "Light or dark, Spanish or English": "Modo claro u oscuro, español o inglés",
  "Change how the page looks and its language from these two buttons.": "Cambia el aspecto de la página y el idioma con estos dos botones.",
  "You’re all set!": "¡Todo listo!",
  "Book your first visit whenever you like. Every visit earns points.": "Reserva tu primera visita cuando quieras. Cada visita suma puntos.",
  "Close the tour": "Cerrar el recorrido",
  "Back": "Atrás",
  "Next": "Siguiente",
  "Finish": "Terminar",
  "Step {i} of {n}": "Paso {i} de {n}",
  "Take the tour": "Ver recorrido",
  // club card
  "Club Depilaser card QR code for {n}": "Código QR de la tarjeta Club Depilaser de {n}",
  "No. {c}": "Nº {c}",
  "Show this code at the front desk.": "Muestra este código en recepción.",
  "{c} class on {d}": "Clase {c} al {d}",
  "Card saved as a picture.": "Tarjeta guardada como imagen.",
  "This browser can’t use the camera. Type the card number instead.": "Este navegador no puede usar la cámara. Escribe el número de tarjeta.",
  "Point the camera at the client’s QR code.": "Apunta la cámara al código QR de la tarjeta.",
  "The camera is blocked. Allow it in the browser, or type the card number instead.": "La cámara está bloqueada. Permítela en el navegador o escribe el número de tarjeta.",
  "No camera found. Type the card number instead.": "No se encontró una cámara. Escribe el número de tarjeta.",
  "Card read: {n}.": "Tarjeta leída: {n}.",
  "Show this card at the front desk to see your points, class and packages straight away. You can save it as a picture, like a bank QR.": "Muestra esta tarjeta en recepción para que vean tus puntos, tu clase y tus paquetes al instante. Puedes guardarla como imagen, como un QR del banco.",
  "Save card as a picture": "Guardar tarjeta como imagen",
  "Tap again: the old card stops working": "Toca otra vez: la tarjeta anterior deja de servir",
  "Get a new card number": "Pedir un número nuevo",
  "Get a new number if you lost your phone or shared the picture. The old one stops working at once.": "Pide un número nuevo si perdiste tu celular o compartiste la imagen. El anterior deja de servir al instante.",
  "Card {c}": "Tarjeta {c}",
  "Club card": "Tarjeta del club",
  "Scan or type the card number": "Escanea o escribe el número de tarjeta",
  "Find": "Buscar",
  "Close camera": "Cerrar la cámara",
  "Use the camera": "Usar la cámara",
  "A USB QR reader types into this box by itself.": "Un lector QR USB escribe en esta casilla solo.",
  "Starting the camera…": "Encendiendo la cámara…",
  "New card number ready. Save the new picture; the old one no longer works.": "Número nuevo listo. Guarda la imagen nueva; la anterior ya no sirve.",
  "That isn’t a Club Depilaser card number. It has 8 letters and numbers, like 7Q4M-K2XP.": "Eso no es un número de tarjeta Club Depilaser. Tiene 8 letras y números, como 7Q4M-K2XP.",
  "No client has that card. They may have replaced it: ask them to open the card in their account.": "Esa tarjeta no corresponde a ninguna cuenta. Puede que el número se haya cambiado: pide que abran la tarjeta en su cuenta.",
  "Only clients have a club card.": "Solo los clientes tienen tarjeta del club."
};
const SERVER_PATTERNS = [
  [/^This reward is for the (Gold|Platinum|Diamond) class and up\.$/, c => `Esta recompensa es para la clase ${{ Gold: 'Oro', Platinum: 'Platino', Diamond: 'Diamante' }[c]} o superior.`],
  [/^The client already used this reward (once|\d+ times) in the last 12 months\.$/, a => `El cliente ya usó esta recompensa ${a === 'once' ? 'una vez' : a.replace(' times', ' veces')} en los últimos 12 meses.`],
  [/^Not enough points: this reward needs (\d+) and the client has (-?\d+)\.$/, (a, b) => `No alcanzan los puntos: esta recompensa necesita ${a} y el cliente tiene ${b}.`],
  [/^“(.+)” doesn’t look like a phone number\.$/, x => `“${x}” no parece un número de teléfono.`],
  [/^Appointments can only be cancelled at least (\d+) hours before\.$/, h => `Las citas solo se pueden cancelar con al menos ${h} horas de anticipación.`],
  [/^\w+ must be between (\d+) and (\d+)\.$/, (a, b) => `El valor debe estar entre ${a} y ${b}.`],
];
let THEME = (() => { try { return localStorage.getItem('spa-theme'); } catch { return null; } })(); // 'light' | 'dark' | null = follow device
// Our own choice lives in data-mode: the claude.ai viewer (and some hosts) set data-theme on <html> themselves.
const effTheme = () => THEME || (['light', 'dark'].includes(document.documentElement.dataset.theme) ? document.documentElement.dataset.theme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const applyTheme = () => { if (THEME) document.documentElement.dataset.mode = THEME; else delete document.documentElement.dataset.mode; };
const SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
let LANG = (() => { try { return localStorage.getItem('spa-lang') || 'es'; } catch { return 'es'; } })();
const t = (s, v = {}) => (LANG === 'es' ? (ES[s] ?? s) : s).replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const tServer = m => { if (LANG !== 'es') return m; if (ES[m]) return ES[m]; for (const [re, f] of SERVER_PATTERNS) { const x = m.match(re); if (x) return f(...x.slice(1)); } return m; };
const LOC = () => LANG === 'es' ? 'es-BO' : 'en-US';
const plural = (n, one, many) => t(n === 1 ? one : many, { n });

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dateOf = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = dateOf(k); d.setDate(d.getDate() + n); return keyOf(d); };
const TODAY = keyOf(new Date());
const mm = x => { const [h, m] = String(x).split(':').map(Number); return h * 60 + (m || 0); };
const tl = n => {
  if (n >= 1440) return t('midnight');
  let h = Math.floor(n / 60); const m = n % 60;
  if (LANG === 'es') return h + ':' + pad(m);
  const ap = h < 12 ? 'am' : 'pm'; h = h % 12 || 12; return h + ':' + pad(m) + ' ' + ap;
};
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const dl = (k, o = { weekday: 'short', day: 'numeric', month: 'short' }) => cap1(dateOf(k).toLocaleDateString(LOC(), o));
const dlong = k => dl(k, { weekday: 'long', day: 'numeric', month: 'long' });
const dayName = i => cap1(new Date(2024, 0, 7 + i).toLocaleDateString(LOC(), { weekday: 'long' })); // 2024-01-07 is a Sunday
const dur = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
const ceil15 = n => Math.ceil(n / 15) * 15;
const until = (day, start) => (dateOf(day) - new Date()) / 6e4 + start;
// The clinic's WhatsApp, for questions about a visit that can no longer be cancelled online.
const waClinic = () => { const n = String(cfg().phone || '').replace(/\D/g, ''); return n.length >= 8 ? 'https://wa.me/' + n : null; };
// Payment before the visit (shown when the server turns it on; the demo does). Full payment only for now.
const payOn = () => !!cfg().payments;
const atMin = d => d.getHours() * 60 + d.getMinutes();
const dueText = ms => { const d = new Date(ms); return `${d.toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' })}, ${tl(atMin(d))}`; };
const leftText = ms => { const m = Math.max(0, Math.round((ms - Date.now()) / 6e4)); return m >= 60 ? t('{h} h {m} min', { h: Math.floor(m / 60), m: m % 60 }) : t('{m} min', { m }); };
const payDueGuess = (day, start) => { const now = Date.now(), visit = dateOf(day).getTime() + start * 6e4, cut = visit - 48 * 36e5; return cut - now < 2 * 36e5 ? now + 2 * 36e5 : Math.min(now + 24 * 36e5, cut); };
const payChip = b => b.pay_status === 'pending' ? `<span class="chip paypend">${t('Payment pending')}</span>` : b.pay_status === 'paid' ? `<span class="chip paydone">${t('Confirmed · paid')}</span>` : '';
const receiptLink = b => waClinic() ? `${waClinic()}?text=${encodeURIComponent(t('Hello, here is the payment receipt for my visit on {d} at {t}.', { d: dl(b.day, { weekday: 'long', day: 'numeric', month: 'long' }), t: tl(b.start) }))}` : null;
const cancelRule = h => `<p class="policy">${t('Appointments can only be cancelled up to {h} hours before, because we prepare everything for your treatment in advance.', { h })}</p>`;
const when = x => x ? new Date(x).toLocaleString(LOC(), { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';
const stName = s => t({ booked: 'Booked', done: 'Done', 'no-show': 'No-show', cancelled: 'Cancelled' }[s] || s);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };

const S = {
  user: null, cfg: {}, treats: [], cart: store.get('dl-cart', []), route: 'home', msg: null, working: false, cat: 'All', menu: false,
  bk: { day: null, start: null, tab: 'login' }, cal: {}, slots: [], my: [], last: null,
  adm: { day: TODAY, data: null, clients: [], treatments: [], settings: null, blocks: [], sel: null, q: '', editT: null, temp: null, confirm: null, nb: { items: [], client: '', force: false, slots: [] } },
};
const cfg = () => S.cfg;
const money = p => { const c = cfg().cur || '$', n = (+p).toFixed(+p % 1 ? 2 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, LANG === 'es' ? '.' : ','); return (/[A-Za-z]$/.test(c) ? c + ' ' : c) + n; };
const priceLabel = p => +p ? money(p) : t('Price on request');
const tById = id => S.treats.find(x => x.id === +id) || (S.pkgTreats || []).find(x => x.id === +id) || S.adm.treatments.find(x => x.id === +id);
const cartTreats = () => S.cart.map(tById).filter(Boolean);
const isAdmin = () => S.user?.role === 'admin';
const isDesk = () => S.user?.role === 'desk';
const isStaff = () => isAdmin() || isDesk();
const saveCart = () => { S.cart = S.cart.filter(id => S.treats.some(x => x.id === id) || (S.pkgTreats || []).some(x => x.id === id)); store.set('dl-cart', S.cart); };

async function api(path, method = 'GET', body) {
  const send = method !== 'GET'; // every change is sent as JSON, which the server requires (protection against cross-site requests)
  const r = await fetch('/api/' + path, { method, headers: send ? { 'Content-Type': 'application/json' } : {}, body: send ? JSON.stringify(body || {}) : undefined, credentials: 'same-origin' });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(j.error ? tServer(j.error) : t('Something went wrong. Please try again.'));
  return j;
}

/* ---------- loaders ---------- */
async function loadConfig() { const c = await api('config'); S.cfg = c.settings; S.slides = c.slides || []; S.treatsRaw = c.treatments; locTreats(); saveCart(); }
// Show each treatment in the visitor's language: English fields when chosen and filled in, Spanish otherwise.
// Promotions currently running (the server only sends active ones), shown under the visitor's language.
const promoLabel = p => (LANG === 'en' && p.name_en) || p.name;
const promoOf = cat => (cfg().promos || []).find(p => p.name === cat || promoLabel(p) === cat);
function locTreats() {
  const en = LANG === 'en';
  S.treats = (S.treatsRaw || []).map(x => { const p = promoOf(x.category); return !en ? x : { ...x, name: x.name_en || x.name, description: x.description_en || x.description, category: p ? promoLabel(p) : x.category_en || x.category }; });
}
// "Ends today / tomorrow / in 3 days / until 29 Nov" for a promotion's end date.
function endsLabel(p) {
  if (!p?.ends) return '';
  const n = Math.round((new Date(p.ends + 'T12:00') - new Date((cfg().today || TODAY) + 'T12:00')) / 864e5);
  return n <= 0 ? t('Last day') : n === 1 ? t('Ends tomorrow') : n <= 7 ? t('Ends in {n} days', { n }) : t('Until {d}', { d: dl(p.ends, { day: 'numeric', month: 'long' }) });
}
const iName = i => S.treats?.find(x => x.id === i.treatment_id)?.name || i.name;
async function loadCal() {
  if (!S.cart.length) { S.cal = {}; S.slots = []; return; }
  S.cal = (await api('calendar?items=' + S.cart.join(','))).counts;
  if (!S.bk.day || !S.cal[S.bk.day]) S.bk.day = Object.keys(S.cal).find(k => S.cal[k] > 0) || null;
  await loadSlots();
}
async function loadSlots() {
  S.slots = S.bk.day && S.cart.length ? (await api(`availability?day=${S.bk.day}&items=${S.cart.join(',')}`)).slots : [];
  if (!S.slots.includes(S.bk.start)) S.bk.start = null;
}
async function loadMy() { S.my = S.user ? (await api('my/bookings')).bookings : []; S.pkgs = S.user?.role === 'client' ? (await api('my/packages')).packages : []; S.pts = S.user?.role === 'client' ? await api('my/points') : null; if (S.pts) await loadScript('vendor/qrcode.js').catch(() => {}); locPkgs(); }
// The client's packages, and their treatments (bookable even after the promotion that sold them has ended).
function locPkgs() {
  const en = LANG === 'en';
  S.pkgTreats = (S.pkgs || []).filter(p => p.status === 'active' && p.treatment).map(p => { const x = p.treatment; return en ? { ...x, name: x.name_en || x.name, description: x.description_en || x.description } : x; });
}
// Session the next booking of treatment x would use: from an open package, or the first of a new one.
function pkgFor(x) {
  if (!x || !(x.sessions > 1)) return null;
  const p = (S.pkgs || []).find(p => p.status === 'active' && p.treatment_id === x.id && p.used + p.pending < p.total);
  return p ? { included: true, n: p.used + p.pending + 1, total: p.total, left: p.total - p.used - p.pending } : { included: false, n: 1, total: x.sessions };
}
const sessLabel = (n, total) => t('Session {n} of {t}', { n, t: total });
async function loadAdminBasics() {
  if (!S.adm.treatments.length) S.adm.treatments = (await api('admin/treatments')).treatments;
  S.adm.clients = (await api(isDesk() ? 'desk/clients' : 'admin/clients')).clients;
  if (!S.adm.nb.mode) S.adm.nb.mode = isDesk() ? 'new' : 'existing';
}
async function loadDay() { S.adm.data = await api('admin/day?day=' + S.adm.day); await loadNb(); }
async function loadNb() {
  const nb = S.adm.nb, h = S.adm.data?.hours;
  if (!nb.items.length || !h) { nb.slots = []; return; }
  if (nb.force) { const len = nb.items.map(tById).reduce((a, x) => a + ceil15(x.mins + x.buffer), 0); nb.slots = []; for (let n = h[0]; n + len <= h[1]; n += 15) nb.slots.push(n); }
  else nb.slots = (await api(`availability?day=${S.adm.day}&items=${nb.items.join(',')}`)).slots;
}
async function loadPts() { S.adm.pts = S.adm.psel ? await api('staff/points/' + S.adm.psel) : null; }
async function loadRw() { S.adm.rw = await api('admin/rewards'); S.adm.plog = (await api('admin/points/log')).log; }
const reloadClients = async () => { S.adm.clients = (await api(isDesk() ? 'desk/clients' : 'admin/clients')).clients; };
async function loadSettings() { const r = await api('admin/settings'); S.adm.settings = r.settings; S.adm.blocks = r.blocks; }

/* ---------- shared pieces ---------- */
const msgBox = () => S.msg ? `<div class="msg${S.msg.err ? ' err' : S.msg.warn ? ' warn' : ''}" id="msg" tabindex="-1">${esc(S.msg.t)}</div>` : '';
// one persistent live region, so screen readers hear every update even though the page is re-rendered
const announce = text => { const l = document.getElementById('live'); if (!l || !text) return; l.textContent = ''; setTimeout(() => { l.textContent = text; }, 60); };
// Sign in / create account / forgot password. Clients sign in with their phone (or email); staff with their email.
const pwField = (id, label, ac) => `<label for="${id}">${label}</label><div class="pw"><input id="${id}" type="password" minlength="8" required autocomplete="${ac}"><button type="button" class="sm" data-act="pwshow" data-for="${id}" aria-pressed="false" aria-label="${t('Show password')}">${t('Show')}</button></div>`;
function authForms(where) {
  const tab = S.bk.tab || 'login', c = cfg();
  if (tab === 'register' && !S.regShown) S.regShown = Date.now();
  const tabs = `<div class="tabs" role="group" aria-label="${t('Sign in or create account')}"><button class="sm" data-act="tab" data-t="login" aria-pressed="${tab === 'login'}">${t('Sign in')}</button><button class="sm" data-act="tab" data-t="register" aria-pressed="${tab === 'register'}">${t('Create account')}</button></div>`;
  if (tab === 'register' && S.ver) { const V = S.ver; return `<form data-form="verify" data-where="${where}" novalidate>
    <h2 class="sub">${t('Verify your number')}</h2>
    <p>${t('We sent a 4-digit code by WhatsApp to {p}. It works for {m} minutes.', { p: `<b class="nw">${esc(V.to)}</b>`, m: V.minutes || 10 })}</p>
    ${V.preview?.length ? `<div class="wa-demo"><p class="note">${t('Demo: this is the WhatsApp message the client receives. The code is always {c}.', { c: `<b>${esc(V.demo)}</b>` })}</p>${V.preview.map(waBubble).join('')}</div>` : ''}
    <label for="v-c">${t('Code')}</label><input id="v-c" class="codein" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]*" required aria-describedby="v-c-h"><p class="note" id="v-c-h">${t('Your account is created once the number is verified.')}</p>
    <button class="pri" style="width:100%;margin-top:16px">${t('Verify and create account')}</button>
    <p class="linkrow"><button type="button" class="linkbtn" data-act="vresend">${t('Send a new code')}</button><button type="button" class="linkbtn" data-act="vback">${t('Change number')}</button></p></form>`; }
  if (tab === 'register') return `${tabs}<form data-form="reg" data-where="${where}" novalidate>
    <label for="r-n">${t('Full name')}</label><input id="r-n" required autocomplete="name" value="${esc(S.regVals?.n || '')}">
    <label for="r-p">${t('Mobile (WhatsApp)')}</label><input id="r-p" type="tel" required autocomplete="tel" inputmode="tel" placeholder="7123 4567" aria-describedby="r-p-h" value="${esc(S.regVals?.p || '')}"><p class="note" id="r-p-h">${t('You’ll sign in with this number. We’ll send a code to it by WhatsApp to check it’s yours.')}</p>
    <label for="r-e">${t('Email (optional)')}</label><input id="r-e" type="email" autocomplete="email" aria-describedby="r-e-h"><p class="note" id="r-e-h">${t('Another way to sign in and to recover your account.')}</p>
    ${pwField('r-w', t('Password, 8 or more characters'), 'new-password')}
    <div class="hp" aria-hidden="true"><label for="r-web">Website</label><input id="r-web" tabindex="-1" autocomplete="off"></div>
    <label class="check"><input type="checkbox" id="r-wa" checked> ${t('Send me my appointment confirmations on WhatsApp')}</label>
    <button class="pri" style="width:100%;margin-top:16px">${t('Create account')}</button>
    <p class="note" style="margin-top:10px">${t('We keep your name, phone and visit history to manage your appointments. You can change your details any time in My account.')}</p></form>`;
  if (tab === 'forgot') {
    const F = S.fp || {};
    const off = !c.wa || c.wa === 'off';
    return `${tabs}<h2 class="sub">${t('Reset your password')}</h2>${off ? `<p>${t('Ask us at the front desk, or message us on WhatsApp at {p}, and we’ll give you a temporary password.', { p: esc(c.phone || '') })}</p>`
      : !F.sent ? `<form data-form="forgot"><p class="note">${t('We’ll send a 6-digit code to the WhatsApp of your account.')}</p><label for="f-p">${t('Mobile (WhatsApp)')}</label><input id="f-p" type="tel" required autocomplete="tel" inputmode="tel" value="${esc(F.phone || '')}"><button class="pri" style="width:100%;margin-top:16px">${t('Send me a code')}</button></form>`
      : `<form data-form="reset"><p class="note">${t('If {p} has an account, a code is on its way by WhatsApp. It works for 15 minutes.', { p: esc(F.phone) })}</p>${F.preview?.length ? `<div class="wa-demo"><p class="note">${t('Demo: this is the WhatsApp message the client receives.')}</p>${F.preview.map(waBubble).join('')}</div>` : ''}
        <label for="f-c">${t('Code')}</label><input id="f-c" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required>${pwField('f-w', t('New password, 8 or more characters'), 'new-password')}
        <button class="pri" style="width:100%;margin-top:16px">${t('Save new password')}</button><button type="button" class="linkbtn" style="margin-top:10px" data-act="fpagain">${t('Send a new code')}</button></form>`}
      <p style="margin-top:12px"><button class="linkbtn" data-act="tab" data-t="login">${t('Back to sign in')}</button></p>`;
  }
  return `${tabs}<form data-form="login" data-where="${where}"><label for="l-e">${t('Mobile or email')}</label><input id="l-e" required autocomplete="username" aria-describedby="l-e-h"><p class="note" id="l-e-h">${t('Clients: your mobile number. Staff: your email.')}</p>${pwField('l-w', t('Password'), 'current-password')}<button class="pri" style="width:100%;margin-top:16px">${t('Sign in')}</button></form>
    <p style="margin-top:10px"><button class="linkbtn" data-act="tab" data-t="forgot">${t('Forgot your password?')}</button></p>`;
}
const itemsList = b => b.items.map(i => `${esc(iName(i))}${i.session_no ? ` <span class="chip sess">${i.session_no}/${i.pkg_total}</span>` : ''} <span class="note">${tl(i.start)}</span>`).join('<br>');

/* ---------- public pages ---------- */
/* ---------- rewards ---------- */
const CLASSES = { pearl: 'Pearl', gold: 'Gold', platinum: 'Platinum', diamond: 'Diamond' };
const clsName = k => t(CLASSES[k] || k);
const clsChip = k => `<span class="chip cls ${esc(k)}">${esc(clsName(k))}</span>`;
const ptsN = n => (+n).toLocaleString(LOC());
const ptsLabel = n => t(Math.abs(n) === 1 ? '{n} point' : '{n} points', { n: ptsN(n) });
const rwName = r => (LANG === 'en' && r.name_en) || r.name;
const rwDesc = r => (LANG === 'en' && r.description_en) || r.description;
const rwLabel = l => { const r = [...(S.pts?.rewards || []), ...(S.adm.pts?.rewards || []), ...(S.adm.rw?.rewards || [])].find(x => x.name === l); return r ? rwName(r) : l; };
// One line of the points history, in the reader's language.
function ptsWhat(h) {
  const l = h.label || '';
  switch (h.kind) {
    case 'visit': return t('Visit: {x}', { x: l });
    case 'package': return t('Package bought: {x}', { x: l });
    case 'redeem': return t('Redeemed: {x}', { x: rwLabel(l) });
    case 'reversal': return h.reward_id ? t('Redemption undone: {x}', { x: rwLabel(l) }) : t('Points taken back: {x}', { x: l });
    case 'adjust': return t(l || 'Adjustment');
    default: return l;
  }
}
// Which classes a reward is for, as a small badge (nothing for rewards open to everyone).
/* ---------- Club Depilaser card (QR) ---------- */
const fmtCard = c => c ? c.slice(0, 4) + '-' + c.slice(4) : '';
const CARD_QR = c => 'DEPILASER-CLUB:' + c; // what the QR holds: only the member code
const loaded = {};
// Load a script from this site once (the QR maker and reader are only needed on a few screens).
const loadScript = src => loaded[src] || (loaded[src] = new Promise((ok, no) => { const el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = () => { delete loaded[src]; no(new Error(t('Something went wrong. Please try again.'))); }; document.head.append(el); }));
// The QR's dark squares as one SVG path, from the bundled qrcode-generator.
function qrModules(text) { const q = window.qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(), m = []; for (let y = 0; y < n; y++) { m.push([]); for (let x = 0; x < n; x++) m[y].push(q.isDark(y, x)); } return m; }
function qrSvg(text, label, color = '#16202b') {
  const m = qrModules(text), n = m.length; let d = '';
  m.forEach((row, y) => { for (let x = 0; x < n; x++) if (row[x]) { let e = x; while (e < n && row[e]) e++; d += `M${x} ${y}h${e - x}v1h-${e - x}z`; x = e - 1; } });
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="${color}"/></svg>`;
}
// Club card logo: the Depilaser symbol without its white disc, painted in each class's colours (ring, figure, sparkle, watermark).
const MARK = { vb: [37.28, 61.41, 562.18], ring: 'M59.16 409.43 L56.94 400.17 L55.03 390.83 L53.45 381.43 L52.18 371.98 L51.24 362.50 L50.63 353.00 L50.34 343.48 L50.38 333.96 L50.75 324.45 L51.44 314.96 L52.46 305.51 L53.80 296.10 L55.47 286.75 L57.45 277.46 L59.75 268.26 L62.37 259.14 L65.30 250.13 L68.54 241.23 L72.08 232.45 L75.92 223.81 L80.06 215.31 L84.48 206.97 L89.20 198.79 L94.19 190.79 L99.45 182.97 L104.99 175.35 L110.78 167.93 L116.82 160.72 L123.11 153.73 L129.64 146.98 L136.40 140.46 L143.38 134.19 L150.57 128.17 L157.97 122.41 L165.56 116.92 L173.34 111.71 L181.29 106.78 L189.42 102.13 L197.70 97.78 L206.12 93.73 L214.69 89.97 L223.38 86.53 L232.18 83.40 L241.09 80.58 L250.10 78.09 L259.19 75.91 L268.35 74.06 L277.57 72.54 L286.84 71.34 L296.15 70.48 L305.48 69.95 L314.83 69.75 L324.19 69.88 L333.54 70.34 L342.87 71.14 L352.17 72.27 L361.43 73.72 L370.64 75.51 L379.78 77.61 L388.85 80.05 L397.83 82.80 L406.72 85.86 L415.50 89.24 L424.16 92.93 L432.69 96.93 L441.08 101.22 L449.32 105.80 L457.41 110.68 L465.32 115.83 L473.05 121.27 L480.60 126.97 L487.95 132.93 L495.09 139.15 L502.02 145.62 L508.72 152.33 L515.19 159.27 L521.42 166.43 L527.40 173.81 L533.13 181.39 L538.60 189.17 L543.80 197.14 L548.72 205.28 L553.37 213.59 L557.72 222.06 L561.79 230.67 L565.56 239.42 L569.03 248.30 L572.19 257.29 L575.04 266.38 L577.58 275.57 L579.81 284.84 L581.72 294.18 L583.30 303.58 L584.56 313.02 L585.50 322.50 L586.11 332.01 L586.40 341.53 L586.36 351.05 L586.00 360.56 L585.30 370.04 L584.29 379.50 L582.94 388.91 L581.28 398.26 L579.30 407.54 L576.99 416.75 L574.38 425.86 L571.45 434.87 L568.21 443.77 L564.67 452.55 L560.83 461.19 L556.69 469.69 L552.26 478.04 L547.55 486.21 L542.56 494.22 L537.29 502.04 L531.76 509.66 L525.97 517.08 L519.93 524.29 L513.64 531.27 L507.11 538.03 L500.35 544.55 L493.37 550.82 L486.18 556.84 L478.78 562.59 L471.19 568.08 L463.41 573.30 L455.45 578.23 L447.33 582.87 L439.05 587.23 L430.62 591.28 L422.06 595.03 L413.37 598.48 L404.56 601.61 L395.65 604.42 L386.65 606.92 L377.56 609.09 L368.40 610.94 L359.18 612.47 L349.91 613.66 L340.60 614.53 L331.26 615.06 L321.91 615.26 L312.56 615.13 L303.21 614.66 L293.88 613.87 L284.58 612.74 L275.32 611.28 L266.11 609.50 L256.97 607.39 L247.90 604.96 L238.91 602.21 L230.03 599.14 L221.25 595.76 L212.59 592.07 L204.06 588.08 L195.67 583.79 L187.42 579.20 L179.34 574.33 L171.43 569.17 L163.69 563.74 L156.15 558.04 L148.80 552.07 L141.66 545.85 L134.73 539.38 L128.03 532.68 L121.56 525.74 L115.33 518.57 L109.34 511.20 L103.61 503.61 L98.15 495.83 L92.95 487.87 L88.02 479.73 L83.38 471.41 L79.02 462.95 L74.96 454.33 L71.19 445.58 L67.72 436.71 L64.56 427.72 L61.70 418.62 L59.16 409.43Z M66.42 407.56 L68.90 416.49 L71.67 425.34 L74.75 434.08 L78.12 442.72 L81.78 451.23 L85.74 459.60 L89.97 467.84 L94.49 475.92 L99.27 483.84 L104.33 491.59 L109.64 499.15 L115.21 506.53 L121.03 513.70 L127.09 520.67 L133.38 527.42 L139.90 533.95 L146.63 540.24 L153.57 546.29 L160.72 552.09 L168.05 557.64 L175.57 562.92 L183.26 567.94 L191.12 572.68 L199.13 577.14 L207.29 581.31 L215.58 585.20 L224.00 588.79 L232.53 592.07 L241.17 595.06 L249.90 597.73 L258.72 600.10 L267.61 602.15 L276.56 603.89 L285.56 605.30 L294.60 606.40 L303.67 607.18 L312.76 607.63 L321.85 607.76 L330.94 607.56 L340.01 607.05 L349.06 606.21 L358.07 605.05 L367.04 603.57 L375.94 601.77 L384.77 599.66 L393.53 597.23 L402.19 594.49 L410.75 591.45 L419.19 588.10 L427.52 584.45 L435.71 580.51 L443.75 576.28 L451.65 571.76 L459.38 566.97 L466.94 561.90 L474.32 556.56 L481.51 550.97 L488.50 545.11 L495.28 539.02 L501.85 532.68 L508.20 526.11 L514.31 519.32 L520.18 512.31 L525.81 505.09 L531.19 497.68 L536.31 490.08 L541.16 482.29 L545.74 474.34 L550.04 466.23 L554.06 457.96 L557.79 449.56 L561.23 441.02 L564.38 432.37 L567.23 423.60 L569.77 414.74 L572.00 405.79 L573.93 396.76 L575.55 387.67 L576.85 378.52 L577.84 369.32 L578.51 360.10 L578.86 350.85 L578.90 341.59 L578.62 332.33 L578.02 323.09 L577.11 313.87 L575.88 304.68 L574.34 295.54 L572.49 286.46 L570.32 277.45 L567.85 268.51 L565.08 259.67 L562.00 250.92 L558.63 242.29 L554.96 233.78 L551.01 225.40 L546.77 217.17 L542.26 209.09 L537.47 201.17 L532.42 193.42 L527.10 185.85 L521.53 178.48 L515.72 171.30 L509.66 164.33 L503.37 157.59 L496.85 151.06 L490.12 144.77 L483.17 138.72 L476.03 132.92 L468.70 127.37 L461.18 122.09 L453.48 117.07 L445.63 112.33 L437.61 107.87 L429.46 103.69 L421.16 99.81 L412.75 96.22 L404.21 92.93 L395.57 89.95 L386.84 87.27 L378.03 84.91 L369.14 82.85 L360.19 81.12 L351.19 79.70 L342.15 78.61 L333.08 77.83 L323.99 77.38 L314.90 77.25 L305.81 77.44 L296.73 77.96 L287.68 78.80 L278.67 79.96 L269.71 81.44 L260.81 83.23 L251.97 85.35 L243.22 87.78 L234.56 90.51 L226.00 93.56 L217.55 96.90 L209.23 100.55 L201.04 104.49 L192.99 108.73 L185.10 113.24 L177.37 118.04 L169.81 123.11 L162.43 128.44 L155.24 134.04 L148.25 139.89 L141.46 145.99 L134.89 152.33 L128.55 158.90 L122.44 165.69 L116.56 172.70 L110.93 179.92 L105.56 187.33 L100.44 194.93 L95.59 202.71 L91.01 210.67 L86.71 218.78 L82.69 227.04 L78.95 235.45 L75.51 243.98 L72.37 252.64 L69.52 261.40 L66.98 270.27 L64.74 279.22 L62.81 288.25 L61.20 297.34 L59.90 306.49 L58.91 315.68 L58.24 324.91 L57.88 334.16 L57.84 343.42 L58.12 352.67 L58.72 361.92 L59.64 371.14 L60.86 380.32 L62.41 389.46 L64.26 398.55 L66.42 407.56Z', fig: 'M336.52 406.00C335.41 405.88 331.32 404.84 329.93 404.31C328.85 403.91 326.67 402.71 325.06 401.65C320.50 398.63 316.69 392.36 314.93 385.00C314.35 382.61 313.98 379.65 313.62 374.69C313.45 372.25 313.53 361.10 313.72 360.25C313.80 359.94 313.92 358.98 313.99 358.12C314.07 357.26 314.27 355.32 314.44 353.81C314.60 352.30 314.80 350.33 314.87 349.44C315.06 347.19 315.44 344.28 315.93 341.25C316.17 339.84 316.45 337.76 316.56 336.62C316.67 335.49 316.87 333.94 317.00 333.19C317.13 332.43 317.30 331.22 317.38 330.50C317.45 329.78 317.65 328.26 317.81 327.12C317.98 325.99 318.17 324.33 318.25 323.44C318.51 320.56 318.99 316.38 319.37 313.88C319.57 312.53 319.80 310.71 319.88 309.81C319.96 308.92 320.10 307.59 320.20 306.86C320.30 306.13 320.44 304.75 320.51 303.79C320.58 302.84 320.74 300.97 320.88 299.62C321.01 298.28 321.18 296.34 321.25 295.31C321.33 294.28 321.46 292.79 321.56 292.00C321.66 291.21 321.77 289.83 321.81 288.94C321.98 285.48 322.48 280.17 322.76 279.01C322.94 278.23 323.31 277.56 323.92 276.91C324.42 276.36 325.02 275.95 329.32 273.19C330.39 272.50 331.95 271.48 332.79 270.93C333.63 270.37 334.82 269.66 335.44 269.34C336.06 269.02 336.98 268.41 337.48 268.00C338.44 267.21 339.43 266.60 340.96 265.83C341.90 265.36 344.20 263.94 345.44 263.07C346.32 262.44 351.39 259.55 352.38 259.10C352.75 258.93 353.45 258.50 353.91 258.14C355.73 256.74 356.76 256.66 357.73 257.83C358.26 258.47 358.46 259.18 358.76 261.44C358.90 262.47 359.20 264.13 359.44 265.12C359.67 266.12 359.92 267.42 360.00 268.00C360.08 268.58 360.33 270.30 360.57 271.81C360.80 273.32 361.10 275.41 361.24 276.44C361.38 277.47 361.63 278.77 361.80 279.34C362.16 280.55 362.21 280.87 362.38 283.25C362.50 285.05 363.19 290.85 363.55 293.12C363.65 293.78 363.80 295.13 363.87 296.12C363.95 297.12 364.03 298.16 364.07 298.44C364.10 298.71 364.27 300.68 364.44 302.81C364.60 304.94 364.91 308.68 365.11 311.12C365.77 318.94 365.95 330.53 365.75 350.94C365.64 361.67 365.58 363.09 365.06 367.33C364.89 368.72 364.69 370.55 364.62 371.40C364.26 375.68 362.76 382.75 361.29 387.12C358.71 394.77 353.81 401.61 349.42 403.69C348.19 404.27 344.87 405.50 343.81 405.77C342.67 406.06 338.38 406.19 336.52 406.00Z M339.44 392.44C341.31 391.93 343.42 390.58 345.38 388.63C346.67 387.34 346.73 387.26 347.71 385.31C349.48 381.80 350.08 380.40 350.57 378.56C352.01 373.14 351.99 373.26 352.19 371.00C352.29 369.80 352.49 368.00 352.62 367.00C352.75 366.00 352.92 364.48 352.99 363.62C353.07 362.77 353.23 361.47 353.35 360.75C353.54 359.57 353.56 358.23 353.56 347.19C353.56 329.97 353.43 321.77 353.12 319.75C352.99 318.89 352.82 317.09 352.75 315.75C352.39 309.15 352.24 306.71 352.19 306.63C352.16 306.58 352.04 305.42 351.93 304.05C351.83 302.68 351.60 300.52 351.42 299.25C351.25 297.98 351.03 296.29 350.94 295.50C350.85 294.71 350.68 293.44 350.58 292.69C350.48 291.93 350.33 290.58 350.25 289.69C349.94 286.07 348.64 281.19 348.13 281.70C347.65 282.17 347.59 283.46 347.50 295.50C347.41 306.72 347.36 308.46 346.94 313.19C346.84 314.36 346.70 316.16 346.62 317.19C346.55 318.22 346.44 319.37 346.37 319.75C346.31 320.13 346.11 321.71 345.94 323.25C345.46 327.55 344.78 332.07 344.44 333.19C344.27 333.74 344.07 334.61 344.00 335.12C343.61 337.74 343.46 338.58 342.94 340.73C342.64 342.01 342.27 343.74 342.13 344.58C342.00 345.41 341.72 346.55 341.51 347.12C341.31 347.68 340.99 348.80 340.82 349.61C340.42 351.40 340.20 352.10 338.82 355.94C338.22 357.59 337.46 359.84 337.12 360.94C336.21 363.86 335.68 365.26 334.88 366.88C332.57 371.51 330.45 378.17 329.75 382.97C329.51 384.62 329.64 387.24 330.03 388.31C330.87 390.67 332.16 392.01 334.14 392.56C335.04 392.81 338.35 392.74 339.44 392.44Z M242.94 390.36C242.32 390.30 240.41 390.20 238.69 390.14C235.90 390.03 231.14 389.57 229.44 389.25C226.18 388.64 221.77 387.55 219.31 386.76C218.28 386.43 217.05 386.03 216.57 385.88C213.13 384.81 207.54 381.36 204.98 378.73C200.91 374.56 199.35 369.17 200.17 362.06C200.67 357.69 202.01 353.78 204.37 349.81C204.70 349.26 205.29 348.24 205.68 347.53C206.55 345.96 208.06 343.66 209.48 341.75C212.31 337.93 213.04 336.99 213.78 336.18C214.21 335.70 214.90 334.92 215.31 334.44C217.46 331.87 221.56 327.64 224.43 325.02C225.39 324.15 226.88 322.76 227.74 321.94C228.61 321.11 229.76 320.05 230.31 319.57C230.86 319.09 231.90 318.16 232.62 317.50C234.54 315.75 235.36 315.07 237.38 313.52C238.37 312.75 239.78 311.64 240.50 311.06C241.22 310.47 242.66 309.41 243.70 308.70C244.73 307.99 246.14 306.99 246.82 306.49C248.75 305.04 255.48 300.47 259.69 297.75C260.99 296.91 262.85 295.69 263.81 295.06C265.40 294.00 267.37 292.92 268.10 292.69C268.25 292.65 268.96 292.17 269.66 291.65C271.68 290.13 275.42 287.75 278.18 286.21C278.79 285.87 279.81 285.25 280.44 284.83C281.67 284.01 281.91 283.86 289.33 279.44C292.02 277.83 294.52 276.37 294.89 276.18C295.26 276.00 296.07 275.52 296.69 275.13C298.24 274.14 300.45 272.85 302.81 271.53C304.74 270.46 305.99 269.74 308.16 268.46C310.14 267.28 312.96 265.70 314.76 264.75C315.76 264.23 316.84 263.61 317.17 263.39C318.02 262.80 320.50 261.39 322.76 260.19C323.84 259.62 325.27 258.81 325.95 258.38C327.75 257.24 329.80 256.12 331.99 255.05C333.05 254.54 334.45 253.82 335.11 253.45C335.77 253.07 336.99 252.51 337.81 252.18C338.64 251.86 339.60 251.43 339.95 251.23C340.30 251.04 341.22 250.65 342.01 250.37C342.80 250.09 344.47 249.41 345.72 248.86C346.98 248.31 348.61 247.65 349.35 247.38C350.08 247.12 351.19 246.67 351.81 246.38C352.43 246.09 353.31 245.72 353.77 245.56C354.23 245.40 355.22 245.02 355.96 244.70C356.70 244.39 358.49 243.68 359.94 243.12C361.38 242.56 363.14 241.80 363.84 241.43C364.54 241.05 365.61 240.59 366.22 240.39C367.23 240.06 368.82 239.43 373.06 237.69C373.96 237.32 375.02 236.92 375.44 236.81C375.85 236.69 376.72 236.35 377.38 236.06C378.03 235.77 378.87 235.42 379.25 235.28C379.63 235.14 380.42 234.82 381.00 234.56C382.09 234.09 384.43 233.19 387.31 232.13C388.21 231.80 389.32 231.35 389.79 231.13C390.26 230.92 391.16 230.55 391.79 230.32C392.42 230.09 393.30 229.74 393.75 229.53C394.20 229.33 394.96 229.04 395.44 228.88C395.92 228.72 397.13 228.27 398.12 227.87C400.38 226.98 400.87 226.84 401.09 227.02C401.35 227.24 401.28 227.90 400.89 228.83C400.70 229.31 400.36 230.26 400.14 230.94C399.66 232.49 399.71 232.43 398.85 232.67C398.47 232.78 397.76 233.05 397.29 233.26C396.82 233.47 396.10 233.76 395.70 233.89C395.04 234.11 382.03 240.54 379.06 242.10C378.44 242.43 377.46 242.92 376.88 243.19C375.72 243.74 369.17 247.19 367.58 248.09C367.05 248.39 366.15 248.88 365.58 249.18C360.57 251.82 358.56 252.93 356.75 254.06C356.51 254.21 355.53 254.77 354.57 255.31C353.62 255.84 352.32 256.62 351.70 257.03C351.07 257.44 350.28 257.92 349.94 258.09C349.59 258.27 348.92 258.67 348.44 259.00C347.65 259.52 346.69 260.08 343.31 261.97C342.76 262.28 341.44 263.11 340.38 263.82C339.31 264.52 337.68 265.52 336.76 266.04C335.84 266.55 334.38 267.46 333.51 268.06C332.65 268.65 329.88 270.50 327.38 272.15C324.87 273.81 321.15 276.26 319.12 277.60C317.10 278.94 314.93 280.45 314.31 280.94C313.69 281.44 312.65 282.20 312.00 282.65C309.03 284.66 307.82 285.53 306.19 286.80C304.47 288.14 303.92 288.58 301.15 290.78C300.40 291.39 299.18 292.27 298.46 292.75C297.73 293.23 296.44 294.25 295.60 295.01C294.75 295.78 293.30 297.03 292.38 297.79C291.45 298.55 290.21 299.60 289.64 300.12C289.06 300.64 287.68 301.85 286.57 302.81C281.51 307.20 276.98 311.58 273.63 315.31C272.71 316.34 271.27 317.89 270.42 318.75C269.58 319.61 268.37 320.97 267.73 321.76C267.09 322.56 265.72 324.22 264.69 325.45C262.00 328.65 256.65 336.70 254.98 340.04C254.63 340.74 254.08 341.79 253.74 342.38C253.41 342.96 252.85 344.11 252.52 344.94C252.18 345.76 251.75 346.79 251.57 347.22C251.39 347.65 251.13 348.53 250.99 349.16C250.85 349.79 250.55 351.04 250.32 351.94C249.62 354.63 249.56 355.13 249.56 358.94C249.56 362.93 249.63 363.39 250.69 366.10C251.59 368.40 252.40 369.74 254.24 372.00C255.58 373.64 256.02 374.05 257.64 375.20C261.81 378.14 263.86 379.31 266.72 380.39C267.42 380.65 268.52 381.09 269.15 381.37C269.96 381.71 270.84 381.96 272.05 382.18C273.01 382.36 274.61 382.69 275.61 382.93C279.98 383.97 281.46 384.06 294.44 384.06C304.67 384.06 305.49 384.08 306.19 384.29C307.10 384.56 307.27 384.71 306.95 384.94C306.51 385.27 302.78 385.99 299.25 386.44C298.39 386.54 297.12 386.74 296.44 386.88C293.50 387.45 289.45 387.91 286.06 388.06C284.77 388.12 283.92 388.23 282.81 388.50C281.99 388.69 280.81 388.89 280.19 388.93C279.57 388.98 278.22 389.09 277.19 389.19C276.16 389.29 274.16 389.46 272.74 389.56C271.33 389.66 269.87 389.81 269.49 389.88C268.70 390.03 267.63 390.07 259.07 390.32C252.28 390.51 244.78 390.53 242.94 390.36Z M324.96 255.82C324.35 255.60 324.04 255.32 323.89 254.83C323.82 254.61 323.74 251.29 323.70 247.25C323.56 231.63 323.21 224.09 322.38 218.79C322.18 217.50 321.95 215.76 321.88 214.94C321.80 214.11 321.66 212.88 321.56 212.19C321.46 211.50 321.29 210.23 321.19 209.38C321.08 208.52 320.77 206.60 320.50 205.12C320.23 203.65 319.91 201.82 319.80 201.07C319.69 200.32 319.44 199.19 319.25 198.55C319.05 197.92 318.77 196.73 318.63 195.92C318.24 193.77 317.82 191.98 317.38 190.60C317.17 189.93 316.80 188.55 316.57 187.53C316.34 186.51 316.00 185.31 315.82 184.87C315.64 184.42 315.32 183.39 315.11 182.56C314.67 180.83 312.24 173.34 311.19 170.50C310.80 169.43 310.09 167.49 309.63 166.19C309.17 164.88 308.27 162.45 307.64 160.78C307.01 159.11 306.33 157.26 306.13 156.66C305.94 156.05 305.55 155.06 305.28 154.44C305.01 153.82 304.71 153.09 304.63 152.81C304.27 151.67 302.68 147.44 302.00 145.81C301.60 144.85 301.24 143.92 301.19 143.75C300.85 142.59 298.10 136.08 297.13 134.12C296.58 133.04 295.07 129.38 295.14 129.32C295.17 129.29 295.64 129.23 296.19 129.18C297.19 129.10 297.19 129.10 297.70 129.52C298.34 130.05 299.79 131.69 301.00 133.25C301.51 133.90 302.32 134.92 302.81 135.50C303.29 136.08 304.47 137.57 305.43 138.81C306.39 140.05 307.45 141.37 307.78 141.75C308.11 142.12 308.93 143.21 309.60 144.17C310.27 145.12 311.43 146.76 312.19 147.81C314.79 151.42 318.73 157.33 319.94 159.43C320.28 160.03 321.19 161.49 321.96 162.69C324.46 166.59 325.48 168.37 328.57 174.25C330.86 178.60 333.39 183.56 333.71 184.31C333.89 184.72 334.69 186.41 335.51 188.06C336.85 190.78 337.74 192.79 339.12 196.25C339.39 196.90 339.78 197.83 340.00 198.31C340.22 198.79 340.58 199.69 340.81 200.31C341.04 200.93 341.42 201.89 341.67 202.44C342.44 204.19 344.45 209.61 345.52 212.81C345.73 213.43 346.09 214.50 346.33 215.19C347.60 218.83 348.79 222.45 349.07 223.52C349.24 224.19 349.55 225.20 349.76 225.77C349.97 226.34 350.34 227.52 350.58 228.38C350.82 229.23 351.33 230.89 351.71 232.06C352.09 233.23 352.62 235.09 352.88 236.19C353.15 237.29 353.48 238.58 353.62 239.06C354.32 241.48 353.81 242.34 350.82 243.80C349.92 244.24 347.58 245.38 345.62 246.33C343.67 247.28 341.58 248.34 341.00 248.68C340.42 249.02 339.35 249.56 338.62 249.88C336.93 250.64 331.48 253.34 330.19 254.06C328.76 254.86 326.52 255.84 325.94 255.92C325.66 255.96 325.23 255.91 324.96 255.82Z', sparks: ['M417.60 220.28 L383.00 185.00 L413.70 223.72Z', 'M410.94 223.30 L449.00 197.00 L408.23 218.87Z', 'M408.90 216.13 L431.00 274.00 L414.61 214.27Z', 'M429.34 216.70 L420.44 219.91 L428.30 225.18 L418.99 223.51 L423.16 232.00 L415.93 225.90 L415.30 235.34 L412.09 226.44 L406.82 234.30 L408.49 224.99 L400.00 229.16 L406.10 221.93 L396.66 221.30 L405.56 218.09 L397.70 212.82 L407.01 214.49 L402.84 206.00 L410.07 212.10 L410.70 202.66 L413.91 211.56 L419.18 203.70 L417.51 213.01 L426.00 208.84 L419.90 216.07Z'].map(String), figT: [318.37, 342.5, 1.18, -324.18, -267.64] };
const MARK_TONE = { pearl: ['#b8913a', '#8a7d6b', '#c9a24a', '#7a6a52'], gold: ['#f1d48a', '#f6e7c1', '#ffe9a8', '#f6dc7c'], platinum: ['#e6ebef', '#cfd6dc', '#ffffff', '#e6ebef'], diamond: ['#9cc3e4', '#c9dcec', '#e8f3ff', '#9cc3e4'] };
function markSvg(k, cls, wm) {
  const T = MARK_TONE[k] || MARK_TONE.pearl, c = wm ? [T[3], T[3], T[3]] : T, [x, y, s] = MARK.vb, f = MARK.figT;
  return `<svg class="${cls}" viewBox="${x} ${y} ${s} ${s}" aria-hidden="true" focusable="false"><path d="${MARK.ring}" fill="${c[0]}" fill-rule="evenodd"/><g transform="translate(${f[0]} ${f[1]}) scale(${f[2]}) translate(${f[3]} ${f[4]})"><path d="${MARK.fig}" fill="${c[1]}" fill-rule="evenodd"/>${MARK.sparks.map(d => `<path d="${d}" fill="${c[2]}"/>`).join('')}</g></svg>`;
}
// Draw the same symbol on a canvas at (X, Y) with side `size`.
function markDraw(g, k, X, Y, size, wm) {
  const T = MARK_TONE[k] || MARK_TONE.pearl, c = wm ? [T[3], T[3], T[3]] : T, [x, y, s] = MARK.vb, f = MARK.figT, sc = size / s;
  g.save(); g.translate(X, Y); g.scale(sc, sc); g.translate(-x, -y);
  g.fillStyle = c[0]; g.fill(new Path2D(MARK.ring), 'evenodd');
  g.translate(f[0], f[1]); g.scale(f[2], f[2]); g.translate(f[3], f[4]);
  g.fillStyle = c[1]; g.fill(new Path2D(MARK.fig), 'evenodd'); g.fillStyle = c[2]; MARK.sparks.forEach(d => g.fill(new Path2D(d)));
  g.restore();
}
const CARD_LOOK = { pearl: ['#fbf9f5', '#ece6dc', '#d9d0c2', '#3d362d'], gold: ['#2b2218', '#6b5022', '#b8913a', '#ffffff'], platinum: ['#2c3136', '#59626b', '#a3acb4', '#ffffff'], diamond: ['#16202b', '#24405c', '#4f7fa8', '#ffffff'] };
function memberCard(P, name) {
  const k = P.class.key, L = CARD_LOOK[k] || CARD_LOOK.pearl;
  return `<div class="mcard ${esc(k)}" style="background:linear-gradient(140deg,${L[0]} 0%,${L[1]} 55%,${L[2]} 100%);color:${L[3]}">
    ${markSvg(k, 'mc-wm', true)}
    <div class="mc-top"><span class="mc-brandrow">${markSvg(k, 'mc-mark')}<span class="mc-brand">CLUB DEPILASER</span></span><span class="mc-cls">${esc(clsName(k).toUpperCase())}</span></div>
    <div class="mc-qr">${qrSvg(CARD_QR(P.card), t('Club Depilaser card QR code for {n}', { n: name }), k === 'pearl' ? '#3d362d' : L[0])}</div>
    <div class="mc-bottom"><div><div class="mc-name">${esc(name)}</div><div class="mc-code">${t('No. {c}', { c: esc(fmtCard(P.card)) })}</div></div><div class="mc-pts"><b>${ptsN(P.balance)}</b><span>${t('points')}</span></div></div></div>`;
}
// The card as a picture (1080 × 1350, like a bank QR image) to save in the phone's gallery or share.
async function cardImage(P, name) {
  await loadScript('vendor/qrcode.js'); try { await Promise.all(['600 40px Cinzel', '600 40px "Cormorant Garamond"'].map(f => document.fonts.load(f))); } catch (e) {}
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), k = P.class.key, L = CARD_LOOK[k] || CARD_LOOK.pearl;
  const grad = g.createLinearGradient(0, 0, W, H); grad.addColorStop(0, L[0]); grad.addColorStop(0.55, L[1]); grad.addColorStop(1, L[2]); g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.12; markDraw(g, k, -190, H - 640, 860, true); g.globalAlpha = 1; markDraw(g, k, 72, 74, 92);
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  g.fillStyle = L[3]; g.textBaseline = 'alphabetic';
  g.font = '600 44px Cinzel, Georgia, serif'; g.textAlign = 'left'; g.fillText('CLUB DEPILASER', 186, 136);
  const cls = clsName(k).toUpperCase(); g.font = '600 32px Inter, Arial, sans-serif'; const cw = g.measureText(cls).width + 64;
  g.globalAlpha = 0.18; rr(W - 80 - cw, 92, cw, 64, 32); g.fill(); g.globalAlpha = 1; g.strokeStyle = L[3]; g.lineWidth = 2; g.globalAlpha = 0.45; rr(W - 80 - cw, 92, cw, 64, 32); g.stroke(); g.globalAlpha = 1;
  g.textAlign = 'center'; g.fillText(cls, W - 80 - cw / 2, 136);
  const S = 620, X = (W - S) / 2, Y = 230; g.fillStyle = '#ffffff'; rr(X - 40, Y - 40, S + 80, S + 80, 40); g.fill();
  const m = qrModules(CARD_QR(P.card)), n = m.length, u = S / n; g.fillStyle = k === 'pearl' ? '#3d362d' : L[0];
  m.forEach((row, y) => row.forEach((on, x) => { if (on) g.fillRect(Math.floor(X + x * u), Math.floor(Y + y * u), Math.ceil(u), Math.ceil(u)); }));
  g.fillStyle = L[3]; g.textAlign = 'center';
  g.font = '600 64px "Cormorant Garamond", Georgia, serif'; g.fillText(name, W / 2, 1010, W - 160);
  g.font = '500 40px Inter, Arial, sans-serif'; g.fillText(t('No. {c}', { c: fmtCard(P.card) }), W / 2, 1075);
  g.font = '400 30px Inter, Arial, sans-serif'; g.globalAlpha = 0.85;
  g.fillText(t('Show this code at the front desk.'), W / 2, 1180); g.fillText(t('{c} class on {d}', { c: clsName(k), d: dl(keyOf(new Date()), { day: 'numeric', month: 'long', year: 'numeric' }) }), W / 2, 1225);
  g.globalAlpha = 1; g.font = '600 30px Cinzel, Georgia, serif'; g.fillText('DEPILASER', W / 2, 1290);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function saveCard() {
  const P = S.pts, name = S.user.name, blob = await cardImage(P, name), file = new File([blob], `club-depilaser-${fmtCard(P.card)}.png`, { type: 'image/png' });
  // On phones, the share sheet lets people save the picture to their gallery; elsewhere it downloads.
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Club Depilaser' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  say(t('Card saved as a picture.'));
}
/* staff: find a client by card, typed, with a USB scanner, or with the camera */
let scan = null;
function scanStop() { if (!scan) return; scan.stop = true; scan.stream?.getTracks().forEach(tr => tr.stop()); scan = null; }
async function scanStart() {
  const v = $('#scan-v'), st = $('#scan-st'); if (!v) return;
  if (!navigator.mediaDevices?.getUserMedia) { st.textContent = t('This browser can’t use the camera. Type the card number instead.'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); scan = { stream }; v.srcObject = stream; await v.play();
    st.textContent = t('Point the camera at the client’s QR code.');
    let det = null; try { if ('BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) det = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) {}
    if (!det) await loadScript('vendor/jsQR.min.js');
    const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true }), me = scan;
    const tick = async () => {
      if (me.stop || !v.isConnected) return;
      let text = null;
      if (v.readyState >= 2) {
        if (det) { const r = await det.detect(v).catch(() => []); text = r[0]?.rawValue; }
        else { cv.width = v.videoWidth; cv.height = v.videoHeight; cx.drawImage(v, 0, 0); text = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'dontInvert' })?.data; }
      }
      if (text) { scanStop(); return findCard(text); }
      setTimeout(tick, 200);
    };
    tick();
  } catch (e) { scanStop(); st.textContent = e.name === 'NotAllowedError' ? t('The camera is blocked. Allow it in the browser, or type the card number instead.') : t('No camera found. Type the card number instead.'); }
}
async function findCard(raw) {
  const A = S.adm;
  return run(async () => { const r = await api('staff/card/' + encodeURIComponent(raw)); A.scanOn = false; A.psel = r.client.id; A.confirm = null; A.rdPick = null; await loadPts(); A.pq = ''; S.msg = { t: t('Card read: {n}.', { n: r.client.name }) }; });
}
const tierText = k => k === 'diamond' ? t('Diamond') : k === 'platinum' ? t('Platinum+') : k === 'gold' ? t('Gold+') : '';
const tierBadge = k => k && k !== 'pearl' ? `<span class="chip cls ${esc(k)} tier">${esc(tierText(k))}</span>` : '';
const rwCost = r => r.points ? ptsLabel(r.points) : t('Free');
const perYear = n => n === 1 ? t('once a year') : t('{n} times a year', { n });
// Why a client can't take a reward right now, or '' if they can.
const rwBlock = (r, bal) => r.unlocked === false ? tierText(r.min_class) : r.left === 0 ? t('Already used this year') : r.points > bal ? t('needs {n} more', { n: ptsN(r.points - bal) }) : '';
const ptsDelta = d => `<b class="pts ${d < 0 ? 'neg' : 'pos'}">${d > 0 ? '+' : '−'}${ptsN(Math.abs(d))}</b>`;
// Balance, class and progress to the next class.
function ptsCard(p, who) {
  const nx = p.next, prev = p.class.min, pct = nx ? Math.min(100, Math.round((p.spend - prev) / (nx.min - prev) * 100)) : 100;
  return `<div class="ptscard"><div class="ptsbal"><b>${ptsN(p.balance)}</b><span>${t('points')}</span></div><div class="ptscls">${clsChip(p.class.key)}${p.class.mult > 1 ? ` <span class="note">${t('earns {m}× points', { m: String(p.class.mult).replace('.', LANG === 'es' ? ',' : '.') })}</span>` : ''}
    ${p.keptUntil ? `<p class="note kept">${who === 'me' ? t('You keep {c} until {d}. Spend {m} more in 12 months by then to stay {c}.', { c: clsName(p.class.key), d: dl(p.keptUntil, { day: 'numeric', month: 'long' }), m: money(Math.max(0, p.class.min - p.spend)) }) : t('Keeps {c} until {d} (spending fell below {m}).', { c: clsName(p.class.key), d: dl(p.keptUntil, { day: 'numeric', month: 'long' }), m: money(p.class.min) })}</p>` : nx ? `<progress max="100" value="${pct}" aria-label=""${esc(t('Progress to {c}', { c: clsName(nx.key) }))}"></progress><p class="note">${who === 'me' ? t('Spend {m} more in 12 months to reach {c}.', { m: money(nx.remaining), c: clsName(nx.key) }) : t('{m} more in 12 months to reach {c}.', { m: money(nx.remaining), c: clsName(nx.key) })}</p>` : `<p class="note">${t('Top class reached.')}</p>`}
    <p class="note">${t('Spent in the last 12 months: {m}', { m: money(p.spend) })}</p></div></div>`;
}
/* ---------- home page slideshow ---------- */
// Pick the Spanish or English text of a slide (English falls back to Spanish when left empty).
const sx = (s, k) => (LANG === 'en' && s[k + '_en']) || s[k] || '';
const isExt = l => /^https:/.test(l || '');
const linkAttrs = l => `href="${esc(l)}"${isExt(l) ? ' target="_blank" rel="noopener"' : ''}`;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
// One slide's picture and text. Also used, scaled down, as the admin preview.
function slideInner(s, i) {
  const img = `<img src="${esc(s.image)}" alt="${esc(sx(s, 'alt'))}" style="object-position:${s.focus || 'center'} center"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`;
  if (!s.overlay) return s.link ? `<a class="slide-img" ${linkAttrs(s.link)}>${img}</a>` : `<div class="slide-img">${img}</div>`;
  const tt = sx(s, 'title'), tx = sx(s, 'text'), bt = sx(s, 'button');
  return `<div class="slide-img">${img}</div>${tt || tx || bt ? `<div class="slide-txt"><div class="slide-box">${tt ? `<h2>${esc(tt)}</h2>` : ''}${tx ? `<p>${esc(tx)}</p>` : ''}${bt && s.link ? `<a class="btn pri" ${linkAttrs(s.link)}>${esc(bt)}</a>` : ''}</div></div>` : ''}`;
}
function slideshow() {
  const L = S.slides || [], n = L.length; if (!n) return '';
  const cur = (S.si || 0) % n, paused = S.spaused ?? reduceMotion();
  return `<section class="slides" aria-roledescription="${t('carousel')}" aria-label="${t('Featured')}">
    <div class="slides-track" id="slides-track" aria-live="off">${L.map((s, i) => `<div class="slide${i === cur ? ' on' : ''}" role="group" aria-roledescription="${t('slide')}" aria-label="${t('{i} of {n}', { i: i + 1, n })}"${i === cur ? '' : ' aria-hidden="true" inert'}>${slideInner(s, i)}</div>`).join('')}</div>
    ${n > 1 ? `<div class="slide-ctl"><button class="icon" data-act="splay" aria-label="${paused ? t('Play slideshow') : t('Pause slideshow')}">${paused ? PLAY : PAUSE}</button><button class="icon" data-act="sprev" aria-label="${t('Previous slide')}">‹</button>
      <div class="dots">${L.map((s, i) => `<button data-act="sgo" data-i="${i}" aria-label="${esc(t('Slide {i}: {x}', { i: i + 1, x: sx(s, 'title') || sx(s, 'alt') }))}" aria-current="${i === cur}"></button>`).join('')}</div>
      <button class="icon" data-act="snext" aria-label="${t('Next slide')}">›</button></div>` : ''}</section>`;
}
let carTimer = null;
function slideTo(i, byUser) {
  const els = [...document.querySelectorAll('.slide')], n = els.length; if (!n) return;
  S.si = ((i % n) + n) % n;
  els.forEach((e, k) => { const on = k === S.si; e.classList.toggle('on', on); e.toggleAttribute('inert', !on); on ? e.removeAttribute('aria-hidden') : e.setAttribute('aria-hidden', 'true'); });
  document.querySelectorAll('.slides .dots button').forEach((b, k) => b.setAttribute('aria-current', String(k === S.si)));
  $('#slides-track')?.setAttribute('aria-live', byUser ? 'polite' : 'off');
}
const carStop = () => { clearInterval(carTimer); carTimer = null; };
// Moves on every 6 seconds. Stops while the pointer or keyboard focus is on it, when the tab is hidden,
// when paused, and by default for people who asked their device for reduced motion.
function carStart() {
  carStop(); const el = $('.slides'); if (!el || (S.slides || []).length < 2 || (S.spaused ?? reduceMotion())) return;
  carTimer = setInterval(() => { if (!document.hidden && !el.matches(':hover, :focus-within')) slideTo((S.si || 0) + 1); }, 6000);
}
function carWire() {
  const el = $('.slides'); if (!el) return carStop();
  let x0 = null; el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) { slideTo((S.si || 0) + (dx < 0 ? 1 : -1), true); carStart(); } });
  carStart();
}
function vHome() {
  const c = cfg(), cats = [...new Set(S.treats.map(x => x.category))];
  return `${slideshow()}<section class="hero"><div class="wrap"><div><h1 class="brand">${esc(c.name)}</h1><p class="lead">${esc(c.tagline)}</p>
    <div class="acts"><a class="btn light" href="#treatments">${t('Book an appointment')}</a><a class="btn ghost" href="#treatments">${t('See offers')}</a></div></div><div class="hero-logo"><img src="img/logo.svg" alt="${t('Depilaser logo')}" width="440" height="440"></div></div></section>
  <section class="band"><div class="wrap"><h2>${t('Offers')}</h2><p class="note" style="max-width:40em">${t('Choose one treatment or combine several into a single visit. We schedule them back to back.')}</p>
    <div class="cards" style="margin-top:20px">${cats.map(cat => { const ts = S.treats.filter(x => x.category === cat); return `<div class="card"><h3>${esc(cat)}</h3><p class="note">${ts.slice(0, 4).map(x => esc(x.name)).join(' · ')}${ts.length > 4 ? t(' and more') : ''}</p><div class="meta"><span>${plural(ts.length, '{n} treatment', '{n} treatments')}</span><b>${ts.some(x => +x.price) ? t('from {p}', { p: esc(money(Math.min(...ts.filter(x => +x.price).map(x => x.price)))) }) : t('Price on request')}</b></div><button data-act="cat" data-c="${esc(cat)}">${t('View {c}', { c: esc(cat.toLowerCase()) })}</button></div>`; }).join('')}</div></div></section>
  <section class="band alt"><div class="wrap"><h2>${t('How booking works')}</h2><div class="steps" style="margin-top:20px">
    <div><b>${t('Choose treatments')}</b><p>${t('Add one or more treatments to your visit from the treatments page.')}</p></div>
    <div><b>${t('Pick a time')}</b><p>${t('See real availability in 15-minute steps. Times that are full never show.')}</p></div>
    <div><b>${t('Confirm')}</b><p>${t('Sign in or create an account in seconds. Manage or cancel your visit from your account.')}</p></div></div></div></section>
  <section class="band"><div class="wrap info">
    <div><h2>${t('About us')}</h2><p>${esc(c.about)}</p></div>
    <div><h2>${t('Opening hours')}</h2><table class="hours"><caption class="sr-only">${t('Opening hours')}</caption>${[1, 2, 3, 4, 5, 6, 0].map(i => { const h = c.hours?.[i]; return `<tr><th scope="row">${dayName(i)}</th><td>${h ? tl(mm(h[0])) + ' – ' + tl(mm(h[1])) : t('Closed')}</td></tr>`; }).join('')}</table></div>
    <div><h2>${t('Visit us')}</h2>${c.address ? `<p>${esc(c.address)}</p>` : ''}${c.phone ? `<p>${t('Phone')}: <a href="tel:${esc(c.phone.replace(/[^+\d]/g, ''))}">${esc(c.phone)}</a></p>` : ''}${c.email ? `<p>${t('Email')}: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>` : ''}
      ${!c.address && !c.phone && !c.email ? `<p class="note">${t('Contact details appear here once they’re added in Admin → Settings.')}</p>` : ''}<a class="btn pri" href="#treatments">${t('Book now')}</a></div></div></section>`;
}
function vTreatments() {
  const cats = [...new Set(S.treats.map(x => x.category))]; if (!cats.includes(S.cat)) S.cat = 'All'; const show = S.cat === 'All' ? cats : cats.filter(c => c === S.cat);
  return `<div class="wrap page"><h1>${t('Treatments & offers')}</h1><p class="note" style="max-width:42em">${t('Laser hair removal packages and single zones. Add one or more to your visit; times shown are per session.')}</p>
  <div class="chips" role="group" aria-label="${t('Filter by category')}">${['All', ...cats].map(c => `<button class="sm" data-act="cat" data-c="${esc(c)}" aria-pressed="${S.cat === c}">${c === 'All' ? t('All') : esc(c)}</button>`).join('')}</div>
  ${show.map(cat => { const ts = S.treats.filter(x => x.category === cat), pr = promoOf(cat), pk = !!pr, none = ts.every(x => !+x.price), el = endsLabel(pr); return `<h2 class="cat${pk ? ' promo' : ''}">${esc(cat)}${el ? ` <span class="ends">${esc(el)}</span>` : ''}</h2>${pk ? `<p class="note catnote">${t('Prices are for the full package. Booking reserves your first session; we schedule the rest with you.')}</p>` : none ? `<p class="note catnote">${t('Each zone is priced after a short assessment. Ask us on WhatsApp or at your visit.')}</p>` : ''}<div class="cards">${ts.map(x => { const on = S.cart.includes(x.id); return `<article class="card${pk ? ' offer' : ''}">${pk ? `<span class="tag">${esc(cat)}</span>` : ''}<h3>${esc(x.name)}</h3><p>${esc(x.description)}</p>${(pk => pk?.included ? `<p class="own">${t('You have this package: {n} sessions left to book.', { n: pk.left })}</p>` : '')(pkgFor(x))}<div class="meta"><span>${dur(x.mins)}${pk ? ' · ' + t('per session') : ''}</span><b>${esc(priceLabel(x.price))}</b></div><button data-act="toggle" data-id="${x.id}" aria-pressed="${on}" class="${on ? '' : 'pri'}">${on ? t('Added · Remove') : t('Add to booking')}</button></article>`; }).join('')}</div>`; }).join('')}
  ${S.treats.length ? '' : `<p>${t('Treatments will be listed here soon.')}</p>`}</div>`;
}
function cartBar() {
  if (!S.cart.length || !['home', 'treatments'].includes(S.route)) return '';
  const ts = cartTreats(), mins = ts.reduce((a, x) => a + x.mins, 0), price = ts.reduce((a, x) => a + x.price, 0);
  return `<div class="cartbar" role="region" aria-label="${t('Your visit')}"><div class="wrap"><span><b>${plural(ts.length, '{n} treatment', '{n} treatments')}</b> · ${dur(mins)} · ${esc(money(price))}</span><a class="btn light" href="#book">${t('Choose a time')}</a></div></div>`;
}
function vBook() {
  const c = cfg(), ts = cartTreats();
  if (!ts.length) return `<div class="wrap page"><h1>${t('Book a visit')}</h1><div class="panel"><p>${t('Start by choosing one or more treatments.')}</p><a class="btn pri" href="#treatments">${t('Choose treatments')}</a></div></div>`;
  const mins = ts.reduce((a, x) => a + x.mins, 0), price = ts.reduce((a, x) => a + (pkgFor(x)?.included ? 0 : x.price), 0);
  let days = ''; for (let i = 0; i < 21; i++) {
    const k = addDays(TODAY, i), open = !!c.hours?.[dateOf(k).getDay()], n = S.cal[k] ?? 0;
    days += `<button class="day" data-act="bday" data-k="${k}" aria-pressed="${k === S.bk.day}"${!open || !n ? ' disabled' : ''}><small>${dl(k, { weekday: 'short' })}</small><b>${dateOf(k).getDate()}</b><span class="sr-only">${esc(dateOf(k).toLocaleDateString(LOC(), { month: 'long' }))},</span><small>${!open ? t('Closed') : n ? t('{n} times', { n }) : t('Full')}</small></button>`;
  }
  const groups = [['Morning', 0, 720], ['Afternoon', 720, 1140], ['Evening', 1140, 1440]].map(([l, a, b]) => [t(l), S.slots.filter(n => n >= a && n < b)]).filter(g => g[1].length);
  const sel = S.bk.start != null;
  let at = S.bk.start; const sched = sel ? ts.map(x => { const s = at; at += ceil15(x.mins + x.buffer); return `<li><span>${esc(x.name)}</span><span class="note nw">${tl(s)}</span></li>`; }).join('') : '';
  return `<div class="wrap page"><h1>${t('Book your visit')}</h1>${msgBox()}<div class="grid"><div>
  <section class="panel"><h2>${t('Your visit')}</h2><ul class="visit">${ts.map((x, i) => `<li><span><b>${esc(x.name)}</b><br><span class="note">${dur(x.mins)} · ${(pk => !pk ? esc(priceLabel(x.price)) : pk.included ? `${sessLabel(pk.n, pk.total)} · ${t('included in your package')}` : `${esc(priceLabel(x.price))} · ${t('package of {t} sessions; this is session 1', { t: pk.total })}`)(pkgFor(x))}</span></span><span class="ord"><button class="icon sm" data-act="mv" data-i="${i}" data-d="-1" aria-label="${t('Move {x} earlier', { x: esc(x.name) })}"${i ? '' : ' disabled'}>↑</button><button class="icon sm" data-act="mv" data-i="${i}" data-d="1" aria-label="${t('Move {x} later', { x: esc(x.name) })}"${i < ts.length - 1 ? '' : ' disabled'}>↓</button><button class="icon sm warn" data-act="toggle" data-id="${x.id}" aria-label="${t('Remove {x}', { x: esc(x.name) })}">✕</button></span></li>`).join('')}</ul>
    <div class="total"><span>${t('{d} of treatments', { d: dur(mins) })}</span><span>${esc(money(price))}</span></div><p style="margin-top:12px"><a href="#treatments">${t('+ Add another treatment')}</a></p></section>
  <section class="panel"><h2>${t('Pick a day')}</h2><div class="strip">${days}</div>
    <h2 style="margin-top:20px">${t('Pick a time')}</h2>${!S.bk.day ? `<p class="note">${t('No free times in the next three weeks for this combination. Try fewer treatments or call us.')}</p>` : groups.length ? groups.map(([l, list], gi) => `<h3 id="sg${gi}">${l}</h3><div class="slots" role="group" aria-labelledby="sg${gi}">${list.map(n => `<button class="slot" data-act="bslot" data-n="${n}" aria-pressed="${n === S.bk.start}">${tl(n)}</button>`).join('')}</div>`).join('') : `<p class="note">${t('No times left on this day.')}</p>`}</section></div>
  <aside class="panel"><h2>${t('Confirm')}</h2>${sel ? `<div class="summary"><b>${dlong(S.bk.day)}</b><br>${t('Arrive by {t}', { t: tl(S.bk.start) })}<ul class="visit" style="margin-top:8px">${sched}</ul></div>` : `<p class="note">${t('Pick a day and time to continue.')}</p>`}
    ${payOn() && sel && price > 0 ? `<div class="paybox"><h3>${t('Payment')}</h3><div class="total"><span>${t('Total to pay')}</span><b>${esc(money(price))}</b></div><p class="note">${t('Paid in full before the visit. Pay by {d} to confirm it; otherwise the time is released.', { d: `<b>${esc(dueText(payDueGuess(S.bk.day, S.bk.start)))}</b>` })}</p></div>` : ''}
    ${sel && until(S.bk.day, S.bk.start) < c.cancelHours * 60 ? `<p class="policy warn" role="note">${t('This visit is less than {h} hours away. Once booked, it can’t be cancelled.', { h: +c.cancelHours })}</p>` : cancelRule(+c.cancelHours)}
    <label for="bk-notes">${t('Anything we should know? (optional)')}</label><textarea id="bk-notes" placeholder="${t('Skin sensitivities, first visit, preferences…')}"></textarea>
    ${S.user ? `<p class="note" style="margin-top:12px">${t('Booking as')} <b>${esc(S.user.name)}</b> (${esc(S.user.phone || S.user.email || '')})</p>${c.wa && c.wa !== 'off' && S.user.role === 'client' ? `<label class="check wa-opt"><input type="checkbox" id="bk-wa"${S.user.wa_optin !== false ? ' checked' : ''}> <span>${WA_ICON}${S.user.phone ? t('Send me the confirmation on WhatsApp ({p})', { p: esc(S.user.phone) }) : t('Send me the confirmation on WhatsApp (add your phone in My account)')}</span></label>` : ''}<button class="pri" style="width:100%" data-act="confirm"${sel ? '' : ' disabled'}>${price || !ts.every(x => pkgFor(x)?.included) ? t(payOn() ? 'Book · pay {p}' : 'Confirm booking · {p}', { p: esc(money(price)) }) : t('Confirm booking · included in your package')}</button>`
      : `<h3>${t('Sign in to confirm')}</h3>${authForms('book')}`}
    ${payOn() && price > 0 ? '' : `<p class="note" style="margin-top:14px">${t('Payment is taken at the clinic.')}</p>`}</aside></div></div>`;
}
const loadPays = async () => { S.adm.pays = (await api('staff/payments')).payments; if (!S.adm.pays.some(b => b.id === S.adm.paySel)) S.adm.paySel = S.adm.pays[0]?.id ?? null; };
function vAdminPayments() {
  const A = S.adm, list = A.pays || [], b = list.find(x => x.id === A.paySel);
  const row = x => { const soon = x.pay_due - Date.now() < 2 * 36e5; return `<li><button class="payrow${x.id === A.paySel ? ' on' : ''}" data-act="paypick" data-id="${x.id}" aria-pressed="${x.id === A.paySel}"><b>${esc(x.client_name)}</b><span class="due${soon ? ' soon' : ''}">${t('Due {d}', { d: esc(leftText(x.pay_due)) })}</span><span class="note">${dl(x.day, { weekday: 'short', day: 'numeric', month: 'short' })} · ${tl(x.start)} · ${esc(x.items.map(i => iName(i)).join(' + '))}</span><span class="note r">${esc(money(x.price))}</span></button></li>`; };
  const detail = !b ? `<p class="note">${t('No payments pending. New online bookings appear here until they’re paid.')}</p>` : `<div class="payd-h"><div><h2>${esc(b.client_name)}</h2><p class="note">${esc(b.client_phone || '')} · ${dlong(b.day)}, ${tl(b.start)} · ${esc(b.items.map(i => iName(i)).join(' + '))}</p></div>${payChip(b)}</div>
    <div class="tiles"><div><span class="note">${t('Total')}</span><b>${esc(money(b.price))}</b></div><div><span class="note">${t('Paid')}</span><b>${esc(money(0))}</b></div><div><span class="note">${t('To pay')}</span><b class="gold">${esc(money(b.price))}</b></div></div>
    <form data-form="pay" data-id="${b.id}"><h3>${t('Record payment')}</h3>
      <div class="row"><div><label for="py-a">${t('Amount received ({c})', { c: esc(cfg().cur || 'Bs') })}</label><input id="py-a" inputmode="decimal" value="${b.price}"></div>
      <div><label for="py-h">${t('Payment method')}</label><select id="py-h"><option>${t('QR / transfer')}</option><option>${t('Cash')}</option><option>${t('Card')}</option></select></div></div>
      <label for="py-r">${t('Bank transaction no.')}</label><input id="py-r" autocomplete="off">
      <label class="check paycheck"><input type="checkbox" id="py-v"> <span><b>${t('I saw it credited in the bank app.')}</b> ${t('A photo of the receipt doesn’t confirm a payment.')}</span></label>
      <button class="pri" style="margin-top:14px">${t('Record and confirm visit')}</button>
      <p class="note">${t('We save who recorded it and when. The client gets “Your visit is confirmed” by WhatsApp.')}</p></form>`;
  const sent = A.paySent?.length ? `<section class="wa-demo"><h2>${t('WhatsApp preview (demo)')}</h2>${A.paySent.map(waBubble).join('')}</section>` : '';
  return `${head()}<h2 style="margin-top:8px">${t('Payments pending')}</h2><p class="note">${t('Sorted by deadline. When the deadline passes, the booking is released automatically.')}</p>
  <div class="paygrid"><ul class="paylist">${list.map(row).join('') || `<li class="note">${t('Nothing pending right now.')}</li>`}</ul><section class="panel payd">${detail}${sent}</section></div></div>`;
}
function vBooked() {
  const b = S.last; if (!b) return vAccount();
  const pend = b.pay_status === 'pending' && b.status === 'booked', wa = pend && receiptLink(b);
  const payPart = pend ? `<div class="payhead">${payChip(b)}<h1>${t('Your time is held')}</h1><p class="note">${t('Pay to confirm your visit.')}</p></div>
    <div class="paydue"><span>${t('Pay by')}<br><b>${esc(dueText(b.pay_due))}</b></span><span class="left">${esc(leftText(b.pay_due))}</span></div>
    <section class="payqrbox"><span class="lbl">${t('Total to pay')}</span><b class="amt">${esc(money(b.price))}</b>${window.qrcode ? qrSvg('DEPILASER-COBRO-EJEMPLO', t('Depilaser payment QR (example)'), '#1d1b17') : ''}<span class="note">${t('Depilaser’s payment QR (example). Scan it with your bank app and enter the exact amount.')}</span></section>
    ${wa ? `<a class="btn wa-btn paywa" href="${wa}" target="_blank" rel="noopener noreferrer">${WA_ICON}${t('Send the receipt by WhatsApp')}</a>` : ''}
    <p class="note">${t('We confirm your visit once we see the payment in our account, and let you know by WhatsApp.')}</p>` : '';
  return `<div class="wrap page"><div class="panel" style="max-width:620px;margin:0 auto">${pend ? payPart : `<h1>${t('You’re booked')}</h1><p>${t('We look forward to seeing you, {n}.', { n: esc(S.user?.name?.split(' ')[0] || '') })}</p>`}
  <div class="summary"><b>${dlong(b.day)}</b> · ${t('Arrive by {t}', { t: tl(b.start) })}<ul class="visit" style="margin-top:8px">${b.items.map(i => `<li><span>${esc(iName(i))}${i.session_no ? `<br><span class="note">${sessLabel(i.session_no, i.pkg_total)}</span>` : ''}</span><span class="note">${tl(i.start)}</span></li>`).join('')}</ul><div class="total"><span>${t('Total')}</span><span>${b.price || !b.items.every(i => i.session_no > 1) ? esc(money(b.price)) : t('Included in your package')}</span></div></div>
  ${S.lastWa?.sent ? `<p class="wa-note">${WA_ICON}<span>${t('We sent your confirmation by WhatsApp. Reply to that message to chat with us.')}</span></p>` : ''}
  ${S.lastWa?.preview?.length ? `<section class="wa-demo" aria-labelledby="wap"><h2 id="wap">${t('WhatsApp preview (demo)')}</h2><p class="note">${t('The demo sends nothing. These are the messages the live site sends at this moment:')}</p>${S.lastWa.preview.map(m => waBubble(m)).join('')}</section>` : ''}
  ${cancelRule(+cfg().cancelHours)}<p class="note">${t('Please arrive 5 minutes early.')}</p><div class="acts"><a class="btn pri" href="#account">${t('My bookings')}</a><a class="btn" href="#home">${t('Back to home')}</a></div></div></div>`;
}
const pwForm = forced => `<form data-form="cpw"><label for="c-o">${forced ? t('Temporary password') : t('Current password')}</label><input id="c-o" type="password" required autocomplete="current-password"><label for="c-n">${t('New password')}</label><input id="c-n" type="password" minlength="8" required autocomplete="new-password"><button class="pri" style="margin-top:12px">${t('Change password')}</button></form>`;
function vAccount() {
  if (!S.user) return `<div class="wrap page"><div class="panel" style="max-width:480px;margin:0 auto"><h1 style="font-size:40px">${S.bk.tab === 'register' ? t('Create your account') : t('My account')}</h1>${msgBox()}${authForms('account')}</div></div>`;
  const u = S.user, c = cfg();
  if (isStaff() && !u.must_change) return `<div class="wrap page"><div class="acct-head"><h1>${t('Hello, {n}', { n: esc(u.name.split(' ')[0]) })}</h1><button data-act="out">${t('Sign out')}</button></div>${msgBox()}<div class="grid"><section class="panel"><h2>${isDesk() ? t('Front desk') : t('Admin')}</h2><p class="note">${t('Signed in as {e}', { e: esc(u.email) })}</p><div class="acts"><a class="btn pri" href="#admin">${isDesk() ? t('Open front desk') : t('Open admin')}</a></div></section>
    <aside class="panel"><h2>${t('Change password')}</h2>${pwForm(false)}</aside></div></div>`;
  if (u.must_change) return `<div class="wrap page"><div class="panel" style="max-width:480px;margin:0 auto"><h1 style="font-size:40px">${t('Choose a new password')}</h1>${msgBox()}<p class="note">${t('You signed in with a temporary password. Set your own to continue.')}</p>${pwForm(true)}</div></div>`;
  const up = S.my.filter(b => b.status === 'booked' && until(b.day, b.end) > 0), past = S.my.filter(b => !up.includes(b)).reverse().slice(0, 10);
  const pk = S.pkgs || [], act = pk.filter(p => p.status === 'active'), old = pk.filter(p => p.status !== 'active');
  const pkPanel = pk.length ? `<section class="panel"><h2>${t('My packages')}</h2><ul class="pkgs">${act.map(p => { const left = p.total - p.used - p.pending; return `<li><div class="pk-h"><b>${esc(iName({ treatment_id: p.treatment_id, name: p.name }))}</b><span class="note">${t('{u} of {t} sessions used', { u: p.used, t: p.total })}</span></div>
      <progress max="${p.total}" value="${p.used}" aria-label="${esc(t('{u} of {t} sessions used', { u: p.used, t: p.total }))}"></progress>
      <p class="note">${[p.pending ? plural(p.pending, '{n} session booked', '{n} sessions booked') : '', left ? plural(left, '{n} session left to book', '{n} sessions left to book') : t('All sessions are booked')].filter(Boolean).join(' · ')}</p>
      ${left ? `<button class="sm pri" data-act="pkbook" data-id="${p.treatment_id}">${t('Book my next session')}</button>` : ''}</li>`; }).join('')}
      ${old.map(p => `<li class="done"><div class="pk-h"><b>${esc(iName({ treatment_id: p.treatment_id, name: p.name }))}</b><span class="chip ${p.status === 'completed' ? 'done' : 'cancelled'}">${p.status === 'completed' ? t('Completed') : t('Cancelled')}</span></div><p class="note">${t('{u} of {t} sessions used', { u: p.used, t: p.total })}</p></li>`).join('')}</ul></section>` : '';
  const P = S.pts, ptsPanel = P ? `<section class="panel"><div class="bar"><h2>Club Depilaser</h2><span class="bar-links"><button class="linkbtn" data-act="tour">${t('Take the tour')}</button><a class="sm" href="#club">${t('How it works')}</a></span></div>
    ${P.card && window.qrcode ? `<div class="mcard-wrap">${memberCard(P, u.name)}<div class="mcard-side"><p class="note">${t('Show this card at the front desk to see your points, class and packages straight away. You can save it as a picture, like a bank QR.')}</p>
      <div class="acts"><button class="pri" data-act="card-dl">${t('Save card as a picture')}</button><button class="sm" data-act="card-new">${S.adm.confirm === 'card' ? t('Tap again: the old card stops working') : t('Get a new card number')}</button></div>
      <p class="note">${t('Get a new number if you lost your phone or shared the picture. The old one stops working at once.')}</p></div></div>` : ''}${ptsCard(P, 'me')}
    <p class="note">${t('You earn {n} point for every {m} you pay, on packages and visits. Points are added when your visit is completed.', { n: P.per10, m: money(10) })}</p>
    <details class="rwlist"><summary>${t('Rewards you can get')}</summary><ul class="rws">${P.rewards.map(r => { const need = r.points - P.balance, why = r.unlocked === false ? t('Unlocks at {c}', { c: clsName(r.min_class) }) : r.left === 0 ? t('Already used this year') : need > 0 ? t('{n} to go', { n: ptsN(need) }) : t('Ask at the front desk');
      return `<li class="${r.unlocked === false ? 'locked' : ''}"><div><b>${esc(rwName(r))}</b> ${tierBadge(r.min_class)}${rwDesc(r) ? `<div class="note">${esc(rwDesc(r))}</div>` : ''}${r.per_year ? `<div class="note">${perYear(r.per_year)}</div>` : ''}</div><div class="rwp"><b>${rwCost(r)}</b><span class="note">${why}</span></div></li>`; }).join('')}</ul></details>
    ${P.history.length ? `<details class="rwlist"><summary>${t('Points history')}</summary><ul class="ptslog">${P.history.map(h => `<li><span class="note nw">${esc(dl(keyOf(new Date(h.created_at)), { day: 'numeric', month: 'short' }))}</span><span>${esc(ptsWhat(h))}</span>${ptsDelta(h.delta)}</li>`).join('')}</ul></details>` : ''}</section>` : '';
  return `<div class="wrap page"><div class="acct-head"><h1>${t('Hello, {n}', { n: esc(u.name.split(' ')[0]) })}</h1><button data-act="out">${t('Sign out')}</button></div>${msgBox()}${cartTreats().length ? `<div class="resume" role="note"><span>${t('Your visit in progress is saved: {x}.', { x: esc(cartTreats().map(x => x.name).join(', ')) })}</span><a class="btn pri sm" href="#book">${t('Continue booking')}</a></div>` : ''}<div class="grid"><div>${ptsPanel}${pkPanel}<section class="panel upcoming"><div class="bar"><h2>${t('Upcoming visits')}</h2><a class="btn pri sm" href="#treatments">${t('Book again')}</a></div>
    ${up.length ? `<ul class="blist">${up.map(b => { const can = until(b.day, b.start) >= c.cancelHours * 60; return `<li><div class="t">${tl(b.start)}</div><div class="c"><div><b>${dlong(b.day)}</b><div class="note">${itemsList(b)}</div>${payChip(b) ? `<div class="paystate">${payChip(b)}${b.pay_status === 'pending' ? `<span class="note">${t('Pay {p} by {d}', { p: esc(money(b.price)), d: esc(dueText(b.pay_due)) })}</span> <button class="linkbtn" data-act="payview" data-id="${b.id}">${t('How to pay')}</button>` : `<span class="note">${t('Paid {p}', { p: esc(money(b.paid_amount || b.price)) })}</span>`}</div>` : ''}</div>${can ? `<button class="sm warn" data-act="mycancel" data-id="${b.id}">${S.adm.confirm === 'b' + b.id ? t('Tap again to cancel') : t('Cancel')}</button>` : `<span class="lockwrap"><button class="sm warn locked" data-act="mylock" data-id="${b.id}" aria-disabled="true" aria-expanded="${S.lockTip === b.id}" aria-controls="lock-${b.id}">${t('Cancel')}</button>${S.lockTip === b.id ? `<span class="bubble" id="lock-${b.id}" role="status"><span>${t('This appointment can no longer be cancelled: there are less than {h} hours left before it.', { h: +c.cancelHours })}</span>${waClinic() ? `<a class="btn sm wa-btn" href="${waClinic()}" target="_blank" rel="noopener noreferrer">${WA_ICON}${t('Questions? Write to us on WhatsApp')}</a>` : ''}</span>` : ''}</span>`}</div></li>`; }).join('')}</ul>` : `<p class="note">${t('No upcoming visits.')}</p>`}${cancelRule(+c.cancelHours)}</section>
    ${past.length ? `<section class="panel"><h2>${t('Past visits')}</h2><ul class="blist">${past.map(b => `<li class="${esc(b.status)}"><div class="t">${dl(b.day, { day: 'numeric', month: 'short' })}</div><div class="c"><div class="who">${b.items.map(i => esc(iName(i)) + (i.session_no ? ` <span class="chip sess">${i.session_no}/${i.pkg_total}</span>` : '')).join(', ')}</div><span class="chip ${esc(b.status)}">${b.pay_status === 'released' ? t('Released (unpaid)') : esc(stName(b.status === 'booked' ? 'done' : b.status))}</span></div></li>`).join('')}</ul></section>` : ''}</div>
  <aside class="panel"><h2>${t('Your details')}</h2><form data-form="profile"><label for="pf-n">${t('Name')}</label><input id="pf-n" value="${esc(u.name)}" required autocomplete="name"><label for="pf-p">${t('Mobile (WhatsApp)')}</label><input id="pf-p" type="tel" value="${esc(u.phone || '')}" autocomplete="tel" aria-describedby="pf-p-h"><p class="note" id="pf-p-h">${t('You sign in with this number.')}</p><label for="pf-e">${t('Email (optional)')}</label><input id="pf-e" type="email" value="${esc(u.email || '')}" autocomplete="email"><label class="check"><input type="checkbox" id="pf-wa"${u.wa_optin !== false ? ' checked' : ''}> ${t('Send me my appointment confirmations on WhatsApp')}</label><button class="sm">${t('Save details')}</button></form>
    <details style="margin-top:16px"><summary style="cursor:pointer;min-height:32px">${t('Change password')}</summary>${pwForm(false)}</details>
    ${isAdmin() ? `<div class="acts" style="margin-top:16px"><a class="btn pri" href="#admin">${t('Open admin')}</a></div>` : ''}</aside></div></div>`;
}

/* ---------- admin ---------- */
const subnav = () => `<nav class="subnav" aria-label="${t('Admin')}">${[['admin', 'Schedule'], ...(payOn() ? [['admin-payments', 'Payments']] : []), ['admin-clients', 'Clients'], ['admin-points', 'Points'], ['admin-rewards', 'Rewards'], ['admin-treatments', 'Treatments'], ['admin-hours', 'Hours & blocks'], ['admin-team', 'Team'], ['admin-whatsapp', 'WhatsApp'], ['admin-slides', 'Slideshow'], ['admin-settings', 'Website']].map(([k, l]) => `<a href="#${k}"${S.route === k ? ' aria-current="page"' : ''}>${t(l)}</a>`).join('')}</nav>`;
const timeOpts = (from, to, sel) => { let o = ''; for (let n = from; n <= to; n += 15) o += `<option value="${n}"${n === sel ? ' selected' : ''}>${tl(n)}</option>`; return o; };
// Blocks: which cabins, why, and a required note.
const BLOCK_KINDS = { staff: 'Staff absent', equipment: 'Equipment fault', maintenance: 'Maintenance', training: 'Training', break: 'Lunch or break', holiday: 'Holiday or closure', other: 'Other' };
const cabName = n => t('Cabin {n}', { n });
function cabText(b) {
  const c = b.cabins == null || b.cabins === '' ? null : b.cabins === 'all' ? 'all' : JSON.parse(b.cabins);
  if (c === 'all') return t('All cabins');
  if (c) return c.length === 1 ? cabName(c[0]) : t('Cabins {l}', { l: c.join(', ') });
  return b.capacity ? plural(b.capacity, '{n} booth open', '{n} booths open') : t('Blocked');
}
const blockText = b => `<span><b>${esc(cabText(b))}</b>${b.kind ? ' · ' + esc(t(BLOCK_KINDS[b.kind] || b.kind)) : ''}</span>${b.reason ? `<span class="bnote">${esc(b.reason)}</span>` : ''}${b.by_name ? `<span class="note">${t('By {n}', { n: esc(b.by_name) })}${b.by_role === 'desk' && b.by_name !== t('Front desk') ? ' (' + t('Front desk') + ')' : ''}${b.created_at ? ' · ' + esc(when(b.created_at)) : ''}</span>` : ''}${b.removed_at ? `<span class="note rem">${t('Removed by {n}', { n: esc(b.removed_by || '—') })} · ${esc(when(b.removed_at))}</span>` : ''}`;
function blockFields(p, booths) {
  return `<fieldset class="cabs"><legend>${t('Cabins to block')}</legend><div class="cabgrid">${Array.from({ length: booths }, (_, i) => `<label class="check"><input type="checkbox" id="${p}-cab${i + 1}" data-cab="${i + 1}"> ${cabName(i + 1)}</label>`).join('')}<label class="check"><input type="checkbox" id="${p}-caball" data-act="caball" data-p="${p}"> ${t('All cabins')}</label></div></fieldset>
    <label for="${p}-kind">${t('Reason')}</label><select id="${p}-kind" required><option value="">${t('Choose…')}</option>${Object.entries(BLOCK_KINDS).map(([k, v]) => `<option value="${k}">${t(v)}</option>`).join('')}</select>
    <label for="${p}-note">${isDesk() ? t('Note (required)') : t('Note (optional)')}</label><textarea id="${p}-note"${isDesk() ? ' required minlength="3"' : ''} maxlength="300" placeholder="${t('e.g. Andrea is off sick; the laser in cabin 2 shows error E4, technician coming Thursday')}" aria-describedby="${p}-note-h"></textarea><p class="note" id="${p}-note-h">${isDesk() ? t('Required for the front desk. It stays on record with your name, and the admin can see every block and who removed it.') : t('Only staff see this. It stays on record with your name.')}</p>`;
}
function readBlock(p) {
  const all = checked(p + '-caball'), cabins = all ? 'all' : [...document.querySelectorAll(`[id^="${p}-cab"][data-cab]`)].filter(x => x.checked).map(x => +x.dataset.cab);
  if (!all && !cabins.length) { say(t('Choose which cabins to block.'), 1); $(`#${p}-cab1`)?.focus(); return null; }
  if (!val(p + '-kind')) { say(t('Choose the reason for the block.'), 1); $(`#${p}-kind`)?.focus(); return null; }
  if (isDesk() && val(p + '-note').length < 3) { say(t('Write a note explaining the block. It’s required.'), 1); $(`#${p}-note`)?.focus(); return null; }
  return { cabins, kind: val(p + '-kind'), reason: val(p + '-note') };
}
// After blocking, list bookings that no longer have a free cabin.
const clashMsg = (base, r) => ({ t: base + (r.clashes?.length ? ' ' + t('Heads up: these bookings no longer have a free cabin, move them or let the clients know: {l}.', { l: r.clashes.map(c => `${c.name} (${dl(c.day, { weekday: 'short', day: 'numeric' })}, ${tl(c.start)})`).join('; ') }) : ''), warn: !!r.clashes?.length });
const boothOpts = n => Array.from({ length: n }, (_, i) => `<option value="${i}">${i ? t('{i} of {n}', { i, n }) : t('None (blocked)')}</option>`).join('');
const deskNav = () => `<nav class="subnav" aria-label="${t('Front desk')}">${[['admin', 'Schedule'], ...(payOn() ? [['admin-payments', 'Payments']] : []), ['admin-points', 'Points']].map(([k, l]) => `<a href="#${k}"${S.route === k ? ' aria-current="page"' : ''}>${t(l)}</a>`).join('')}</nav>`;
const head = () => isDesk() ? `<div class="wrap page"><h1>${t('Front desk')}</h1>${deskNav()}${msgBox()}` : `<div class="wrap page"><h1>${t('Admin')}</h1>${subnav()}${msgBox()}`;
function vAdmin() {
  const d = S.adm.data; if (!d) return '';
  const bs = d.bookings, live = bs.filter(b => b.status !== 'cancelled');
  const used = d.timeline.reduce((a, x) => a + x.used, 0), capT = d.timeline.reduce((a, x) => a + x.cap, 0), blocked = d.timeline.filter(x => x.cap < d.booths).length;
  const rowsHtml = d.timeline.map(x => {
    const blks = d.blocks.filter(b => x.t >= b.start && x.t < b.end), blk = blks[0], starting = blks.filter(b => b.start === x.t), starts = live.filter(b => b.items.some(i => i.start === x.t));
    const cls = x.cap === 0 ? 'blocked full' : x.used >= x.cap ? 'full' : x.cap < d.booths ? 'blocked' : '';
    return `<tr class="${cls}"><th scope="row">${tl(x.t)}</th><td><span class="sr-only">${t('{u} of {c} booths in use', { u: x.used, c: x.cap })}${x.cap === 0 ? ', ' + t('blocked') : ''}</span><div class="meter" aria-hidden="true"><i><span style="width:${x.cap ? Math.min(100, x.used / x.cap * 100) : 100}%"></span></i><em>${x.used}/${x.cap}</em></div></td><td>${starts.map(b => esc(b.client_name.split(' ')[0])).join(', ')}${starting.map(b => `<div class="blk">${blockText(b)}<span class="note">${t('until {t}', { t: tl(b.end) })}</span></div>`).join('')}</td>
      <td style="text-align:right">${starting.filter(b => !isDesk() || b.by_user === S.user.id).map(b => `<button class="sm" data-act="unblock" data-id="${b.id}" aria-label="${esc(t('Unblock {c} from {t}', { c: cabText(b), t: tl(b.start) }))}">${t('Unblock')}</button>`).join('') + (x.cap > 0 ? `<button class="sm" data-act="block1" data-t="${x.t}" aria-label="${t('Block cabins from {t}', { t: tl(x.t) })}">${t('Block')}</button>` : '')}</td></tr>`;
  }).join('');
  const nb = S.adm.nb, cl = S.adm.clients;
  const btn = (b, s, l, w) => `<button class="sm${w ? ' warn' : ''}" data-act="st" data-id="${b.id}" data-s="${s}">${t(l)}</button>`;
  const dayPl = dayName(dateOf(S.adm.day).getDay()).toLowerCase();
  return `${head()}
  <div class="bar"><h2>${dlong(S.adm.day)}</h2><div class="acts"><button class="sm icon" data-act="aday" data-n="-1" aria-label="${t('Previous day')}">‹</button><button class="sm" data-act="aday" data-n="0">${t('Today')}</button><button class="sm icon" data-act="aday" data-n="1" aria-label="${t('Next day')}">›</button><input type="date" id="ad-date" data-fresh value="${S.adm.day}" style="width:auto" aria-label="${t('Go to date')}"></div></div>
  ${!d.hours ? `<div class="panel"><p>${t('Closed on {d}. Change opening days under', { d: dayPl })} ${isDesk() ? '' : `<a href="#admin-hours">${t('Hours & blocks')}</a>`}.</p></div>` : `
  <div class="stats"><div class="stat"><b>${live.length}</b>${t('bookings')}</div><div class="stat"><b>${capT ? Math.round(used / capT * 100) : 0}%</b>${t('booth time booked')}</div><div class="stat"><b>${d.booths}</b>${t('booths')}</div><div class="stat"><b>${blocked}</b>${t('blocked or reduced slots')}</div>${isDesk() ? '' : `<div class="stat"><b>${esc(money(live.reduce((a, b) => a + b.price, 0)))}</b>${t('booked value')}</div>`}</div>
  <div class="grid${isDesk() ? ' desk' : ''}"><div><section class="panel"><div class="bar"><h2>${t('Booth use')}</h2><span class="note">${t('booked / available booths, every 15 min')}</span></div><div style="overflow-x:auto"><table class="tl"><caption class="sr-only">${t('Booth use')}: ${t('booked / available booths, every 15 min')}</caption><thead class="sr-only"><tr><th scope="col">${t('Time')}</th><th scope="col">${t('Booths in use')}</th><th scope="col">${t('Starting')}</th><th scope="col">${t('Actions')}</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
    ${`<form data-form="blockrange"><h3 id="brh">${t('Block cabins on this day')}</h3><p class="note">${t('For a staff member who didn’t come in, equipment that isn’t working, or a break. Bookings already made stay; the site stops offering the blocked cabins.')}</p><div class="row"><div><label for="br-f">${t('From')}</label><select id="br-f">${timeOpts(d.hours[0], d.hours[1] - 15, d.hours[0])}</select></div><div><label for="br-t">${t('To')}</label><select id="br-t">${timeOpts(d.hours[0] + 15, d.hours[1], d.hours[1])}</select></div></div>${blockFields('br', d.booths)}<button class="pri" style="margin-top:12px">${t('Block this time')}</button></form>`}</section></div>
  <div><section class="panel"><h2>${t('Bookings')}</h2>${bs.length ? `<ul class="blist">${bs.map(b => `<li class="${esc(b.status)}"><div class="t">${tl(b.start)}</div><div class="c"><div class="who"><b>${esc(b.client_name)}</b> <span class="note nw">${esc(b.client_phone || '')}</span><div class="note">${itemsList(b)}</div>${b.notes ? `<div class="note">“${esc(b.notes)}”</div>` : ''}</div><div class="acts">${b.status === 'booked' && b.pay_status === 'pending' ? payChip(b) : ''}<span class="chip ${esc(b.status)}">${esc(stName(b.status))}</span>${isDesk() ? '' : b.status === 'booked' ? btn(b, 'done', 'Done') + btn(b, 'no-show', 'No-show') + btn(b, 'cancelled', 'Cancel', 1) : btn(b, 'booked', 'Undo')}</div></div></li>`).join('')}</ul>` : `<p class="note">${t('No bookings on this day.')}</p>`}</section>
  <section class="panel nbpanel"><h2>${t('New booking')}</h2>${`
    <div class="tabs" role="group" aria-label="${t('Client')}"><button class="sm" data-act="nbmode" data-m="new" aria-pressed="${nb.mode === 'new'}">${t('New walk-in')}</button><button class="sm" data-act="nbmode" data-m="existing" aria-pressed="${nb.mode !== 'new'}">${t('Existing client')}</button></div>
    ${nb.mode === 'new' ? `<div class="row"><div><label for="wi-n">${t('Name')}</label><input id="wi-n" autocomplete="off"></div><div><label for="wi-p">${t('Phone')}</label><input id="wi-p" type="tel" autocomplete="off"></div></div>`
    : cl.length ? `<label for="nb-c">${t('Client')}</label><select id="nb-c" data-nb="client"><option value="">${t('Choose a client…')}</option>${cl.map(x => `<option value="${x.id}"${String(x.id) === String(nb.client) ? ' selected' : ''}>${esc(x.name)}${x.phone ? ' · ' + esc(x.phone) : ''}</option>`).join('')}</select>` : `<p class="note">${t('No clients yet. Use New walk-in.')}</p>`}
    <label>${t('Treatments, in order')}</label><div class="tchecks">${S.adm.treatments.map(x => { const i = nb.items.indexOf(x.id); return `<label><input type="checkbox" data-act="nbt" data-id="${x.id}"${i >= 0 ? ' checked' : ''}> ${i >= 0 ? `<b>${i + 1}.</b> ` : ''}${esc(x.name)} <span class="note">${dur(x.mins)}${x.active ? '' : ' · ' + t('hidden')}</span></label>`; }).join('')}</div>
    ${isDesk() ? '' : `<label class="check"><input type="checkbox" data-act="nbforce"${nb.force ? ' checked' : ''}> ${t('Allow overbooking (ignore booth limits)')}</label>`}
    ${cfg().wa && cfg().wa !== 'off' ? `<label class="check"><input type="checkbox" id="nb-wa"> ${t('Send WhatsApp confirmation to the client')}</label>` : ''}
    <label for="nb-n">${t('Notes')}</label><input id="nb-n">
    <h3 id="nbst">${t('Start time')}</h3>${nb.items.length ? nb.slots.length ? `<div class="slots" role="group" aria-labelledby="nbst">${nb.slots.map(n => `<button class="slot" data-act="nbook" data-n="${n}">${tl(n)}</button>`).join('')}</div>` : `<p class="note">${t('No free times for this combination on this day.')}</p>` : `<p class="note">${t('Tick treatments to see free times.')}</p>`}`}</section></div></div>`}</div>`;
}
function vAdminClients() {
  const q = S.adm.q.toLowerCase(), all = S.adm.clients;
  const acct = c => c.has_password ? (c.must_change ? t('Temporary password') : t('Online account')) : t('No login');
  const next = c => { const b = c.bookings.find(b => b.status === 'booked' && until(b.day, b.start) > 0); return b ? dl(b.day) + ', ' + tl(b.start) : '—'; };
  const list = all.filter(c => !q || [c.name, c.email, c.phone].join(' ').toLowerCase().includes(q));
  const c = all.find(x => x.id === S.adm.sel); let side;
  if (c) {
    const id = c.id, visits = c.bookings.filter(b => b.status === 'done').length, ns = c.bookings.filter(b => b.status === 'no-show').length;
    side = `<div class="bar"><h2>${esc(c.name)}</h2><button class="sm" data-act="csel" data-id="">${t('Close')}</button></div>
    <dl class="kv"><dt>${t('Visits')}</dt><dd>${t('{n} completed', { n: visits })}${ns ? ', ' + plural(ns, '{n} no-show', '{n} no-shows') : ''}</dd><dt>${t('Spent')}</dt><dd>${esc(money(c.bookings.filter(b => b.status === 'done').reduce((a, b) => a + b.price, 0)))}</dd><dt>${t('Points')}</dt><dd><b>${ptsN(c.points || 0)}</b> ${clsChip(c.class || 'pearl')} <button class="linkbtn" data-act="ptopen" data-id="${id}">${t('See points and redeem')}</button></dd></dl>
    <form data-form="editc" data-id="${id}"><label for="en-${id}">${t('Name')}</label><input id="en-${id}" value="${esc(c.name)}" required><label for="ee-${id}">${t('Login email')}</label><input id="ee-${id}" type="email" value="${esc(c.email || '')}"><label for="ep-${id}">${t('Phone')}</label><input id="ep-${id}" type="tel" value="${esc(c.phone || '')}">
      <label for="eo-${id}">${t('Staff notes (skin type, patch test, consent…) · clients never see these')}</label><textarea id="eo-${id}">${esc(c.notes || '')}</textarea><button class="pri" style="margin-top:12px">${t('Save changes')}</button></form>
    <h3>${t('Login information')}</h3><dl class="kv"><dt>${t('Account')}</dt><dd>${acct(c)}</dd><dt>${t('Login email')}</dt><dd>${esc(c.email || '—')}</dd><dt>${t('Password')}</dt><dd>${c.has_password ? t('Stored securely (bcrypt hash)') : t('Not set')}</dd><dt>${t('Joined')}</dt><dd>${esc(when(c.created_at))}</dd><dt>${t('Last sign-in')}</dt><dd>${esc(when(c.last_login))}</dd></dl>
    ${S.adm.temp?.id === id ? `<p class="msg">${t('Temporary password')}: <b>${esc(S.adm.temp.pw)}</b><br>${t('Give it to {n} privately. They must change it at first sign-in. It won’t be shown again.', { n: esc(c.name) })}</p>` : ''}
    <div class="acts">${c.email || c.phone ? `<button class="sm" data-act="reset" data-id="${id}">${c.has_password ? t('Reset password') : t('Create login')}</button>` : ''}<button class="sm warn" data-act="cdel" data-id="${id}">${S.adm.confirm === 'c' + id ? t('Tap again to delete') : t('Delete client')}</button></div>
    <h3>${t('Packages')}</h3>${(c.packages || []).length ? `<ul class="pkgs adm">${c.packages.map(p => `<li class="${p.status === 'active' ? '' : 'done'}"><div class="pk-h"><b>${esc(p.name)}</b>${p.status === 'active' ? '' : `<span class="chip ${p.status === 'completed' ? 'done' : 'cancelled'}">${p.status === 'completed' ? t('Completed') : t('Cancelled')}</span>`}</div>
      <progress max="${p.total}" value="${p.used}" aria-label="${esc(t('{u} of {t} sessions used', { u: p.used, t: p.total }))}"></progress><p class="note">${t('{u} of {t} sessions used', { u: p.used, t: p.total })}${p.pending ? ' · ' + plural(p.pending, '{n} session booked', '{n} sessions booked') : ''}</p>
      ${p.status !== 'cancelled' ? `<div class="acts"><button class="sm" data-act="pkadj" data-id="${p.id}" data-d="-1"${p.used ? '' : ' disabled'} aria-label="${t('One session fewer for {x}', { x: esc(p.name) })}">−1</button><button class="sm" data-act="pkadj" data-id="${p.id}" data-d="1"${p.used < p.total ? '' : ' disabled'} aria-label="${t('One session more for {x}', { x: esc(p.name) })}">+1</button><button class="sm warn" data-act="pkcancel" data-id="${p.id}">${S.adm.confirm === 'k' + p.id ? t('Tap again to cancel') : t('Cancel package')}</button></div>` : ''}</li>`).join('')}</ul>` : `<p class="note">${t('No packages yet. They’re created when the client books a package, or add one sold at the clinic:')}</p>`}
    <details class="sell"><summary>${t('Add a package sold at the clinic')}</summary><form data-form="sellpkg" data-id="${id}"><label for="sp-t-${id}">${t('Package')}</label><select id="sp-t-${id}"><option value="">${t('Choose…')}</option>${S.adm.treatments.filter(x => x.sessions > 1).map(x => `<option value="${x.id}">${esc(x.name)} · ${esc(money(x.price))}</option>`).join('')}</select><label for="sp-u-${id}">${t('Sessions already used')}</label><input id="sp-u-${id}" type="number" min="0" value="0"><button class="pri" style="margin-top:12px">${t('Add package')}</button></form></details>
    <h3>${t('Bookings')}</h3>${c.bookings.length ? `<ul class="blist">${[...c.bookings].reverse().map(b => `<li class="${esc(b.status)}"><div class="t">${dl(b.day, { day: 'numeric', month: 'short' })}</div><div class="c"><div class="who">${tl(b.start)} · ${b.items.map(i => esc(iName(i))).join(', ')}</div><span class="chip ${esc(b.status)}">${esc(stName(b.status))}</span></div></li>`).join('')}</ul>` : `<p class="note">${t('None yet.')}</p>`}`;
  } else side = `<h2>${t('Add a client')}</h2><p class="note">${t('For phone or walk-in clients. Add an email and use “Create login” to give them online access.')}</p><form data-form="addc"><label for="ac-n">${t('Name')}</label><input id="ac-n" required><label for="ac-e">${t('Email')}</label><input id="ac-e" type="email"><label for="ac-p">${t('Phone')}</label><input id="ac-p" type="tel"><label for="ac-o">${t('Staff notes')}</label><textarea id="ac-o"></textarea><button class="pri" style="margin-top:14px">${t('Add client')}</button></form>`;
  return `${head()}<div class="grid"><section class="panel"><div class="bar"><h2>${t('Clients')} <span class="note">${all.length}</span></h2></div>
    <label for="q" style="margin-top:0">${t('Search by name, email or phone')}</label><input id="q" type="search" value="${esc(S.adm.q)}" style="margin-bottom:12px">
    ${list.length ? `<table class="list stack"><thead><tr><th>${t('Name')}</th><th>${t('Email')}</th><th>${t('Phone')}</th><th>${t('Login')}</th><th>${t('Last sign-in')}</th><th>${t('Next visit')}</th></tr></thead><tbody>${list.map(c => `<tr class="pick" data-act="csel" data-id="${c.id}" aria-selected="${c.id === S.adm.sel}"><td><button class="linkbtn" data-act="csel" data-id="${c.id}" aria-pressed="${c.id === S.adm.sel}">${esc(c.name)}</button></td><td>${esc(c.email || '')}</td><td class="nw">${esc(c.phone || '')}</td><td>${acct(c)}</td><td>${c.last_login ? esc(when(c.last_login)) : ''}</td><td>${esc(next(c))}</td></tr>`).join('')}</tbody></table>` : `<p class="note">${all.length ? t('No clients match.') : t('No clients yet. They appear when someone creates an account.')}</p>`}</section>
  <aside class="panel">${side}</aside></div></div>`;
}
function vAdminTreatments() {
  const P = S.adm.promos || [], pst = c => P.find(p => p.name === c);
  const stChip = p => `<span class="chip ${p.state === 'active' ? 'done' : p.state === 'ended' ? 'no-show' : 'booked'}">${t({ active: 'Running', scheduled: 'Scheduled', ended: 'Ended' }[p.state])}</span>`;
  const range = p => p.starts && p.ends ? t('{a} to {b}', { a: dl(p.starts, { day: 'numeric', month: 'short' }), b: dl(p.ends, { day: 'numeric', month: 'short', year: 'numeric' }) }) : p.starts ? t('From {a}', { a: dl(p.starts, { day: 'numeric', month: 'short', year: 'numeric' }) }) : p.ends ? t('Until {d}', { d: dl(p.ends, { day: 'numeric', month: 'short', year: 'numeric' }) }) : t('No dates: always on');
  const ts = S.adm.treatments, e = S.adm.editT === 'new' ? { id: 'new', name: '', category: ts[0]?.category || '', description: '', mins: 30, buffer: 10, price: 0, sessions: 1, max_parallel: 0, active: 1, sort: ts.length } : ts.find(x => x.id === S.adm.editT);
  const cats = [...new Set(ts.map(x => x.category))];
  const form = e ? `<div class="bar"><h2>${e.id === 'new' ? t('New treatment') : t('Edit treatment')}</h2><button class="sm" data-act="tsel" data-id="">${t('Close')}</button></div><form data-form="treat" data-id="${e.id}">
    <label for="t-n">${t('Name')}</label><input id="t-n" value="${esc(e.name)}" required><label for="t-c">${t('Category')}</label><input id="t-c" value="${esc(e.category)}" list="t-cats" required><datalist id="t-cats">${[...new Set([...(S.adm.promos || []).map(p => p.name), ...cats])].map(c => `<option value="${esc(c)}">`).join('')}</datalist>${pst(e.category) ? `<p class="note">${t('Part of the promotion “{p}”: {r}.', { p: esc(e.category), r: esc(range(pst(e.category))) })}</p>` : ''}
    <label for="t-d">${t('Description')}</label><textarea id="t-d">${esc(e.description)}</textarea>
    <details class="en"${e.name_en ? '' : ' open'}><summary>${t('English version (shown when visitors switch to EN)')}</summary>
    <label for="t-ne">${t('Name in English')}</label><input id="t-ne" lang="en" value="${esc(e.name_en || '')}"><label for="t-ce">${t('Category in English')}</label><input id="t-ce" lang="en" value="${esc(e.category_en || '')}"><label for="t-de">${t('Description in English')}</label><textarea id="t-de" lang="en">${esc(e.description_en || '')}</textarea>
    <p class="note">${t('Leave empty to show the Spanish text in English too.')}</p></details>
    <div class="row"><div><label for="t-m">${t('Treatment time (min)')}</label><input id="t-m" type="number" min="5" step="5" value="${e.mins}"></div><div><label for="t-b">${t('Clean-up / prep (min)')}</label><input id="t-b" type="number" min="0" step="5" value="${e.buffer}"></div></div>
    <p class="note">${t('The booth is held for {d} (rounded up to 15 min). Clients see the treatment time only.', { d: dur(ceil15(e.mins + e.buffer)) })}</p>
    <div class="row"><div><label for="t-p">${t('Price')}</label><input id="t-p" type="number" min="0" step="0.01" value="${e.price}"></div><div><label for="t-se">${t('Sessions included')}</label><input id="t-se" type="number" min="1" max="100" step="1" value="${e.sessions || 1}"></div><div><label for="t-x">${t('Max at once (0 = no limit)')}</label><input id="t-x" type="number" min="0" step="1" value="${e.max_parallel}"></div><div><label for="t-s">${t('Order')}</label><input id="t-s" type="number" step="1" value="${e.sort}"></div></div>
    <p class="note">${t('“Sessions included”: 1 for a single session; 8 for a package of 8. A package is charged on its first visit and each later visit uses one session.')} ${t('“Max at once” limits how many of this treatment run at the same time, e.g. 2 if you own two laser machines.')}</p>
    <label class="check"><input type="checkbox" id="t-a"${e.active ? ' checked' : ''}> ${t('Show on the website')}</label>
    <div class="acts"><button class="pri">${t('Save treatment')}</button>${e.id !== 'new' ? `<button type="button" class="sm warn" data-act="tdel" data-id="${e.id}">${S.adm.confirm === 't' + e.id ? t('Tap again to delete') : t('Delete')}</button>` : ''}</div></form>`
    : `<h2>${t('Treatments')}</h2><p class="note">${t('Pick a treatment to change its time, clean-up time, price or machine limit, or add a new one.')}</p><button class="pri" data-act="tsel" data-id="new">${t('Add a treatment')}</button>`;
  const ep = S.adm.editP === 'new' ? { id: 'new', name: '', name_en: '', starts: TODAY, ends: '' } : P.find(p => p.id === S.adm.editP);
  const promoForm = ep ? `<div class="bar"><h2>${ep.id === 'new' ? t('New promotion') : t('Edit promotion')}</h2><button class="sm" data-act="psel" data-id="">${t('Close')}</button></div><form data-form="promo" data-id="${ep.id}">
    <label for="p-n">${t('Name')}</label><input id="p-n" value="${esc(ep.name)}" required placeholder="${t('e.g. Christmas')}"><label for="p-ne">${t('Name in English')}</label><input id="p-ne" lang="en" value="${esc(ep.name_en || '')}">
    <div class="row"><div><label for="p-s">${t('Starts')}</label><input id="p-s" type="date" value="${esc(ep.starts || '')}"></div><div><label for="p-e">${t('Ends (last day)')}</label><input id="p-e" type="date" value="${esc(ep.ends || '')}"></div></div>
    <p class="note">${t('Its treatments appear on the website from the start date and disappear after the end date, on their own. Leave a date empty for no limit. Bookings already made are kept.')}</p>
    ${ep.id !== 'new' ? `<p class="note">${t('Renaming it moves its {n} treatments with it.', { n: ep.treatments })}</p>` : `<p class="note">${t('Then add treatments and choose this promotion as their category.')}</p>`}
    <div class="acts"><button class="pri">${t('Save promotion')}</button>${ep.id !== 'new' ? `<button type="button" class="sm warn" data-act="pdel" data-id="${ep.id}">${S.adm.confirm === 'p' + ep.id ? t('Tap again to delete') : t('Delete')}</button>` : ''}</div></form>` : '';
  return `${head()}<section class="panel promos"><div class="bar"><h2>${t('Promotions')}</h2><button class="sm pri" data-act="psel" data-id="new">${t('+ Schedule a promotion')}</button></div>
  <p class="note">${t('Give each promotion its dates: it switches on and off by itself. Schedule the next one ahead of time.')}</p>
  ${P.length ? `<ul class="plist">${P.map(p => `<li><div><b>${esc(p.name)}</b> ${stChip(p)}<div class="note">${esc(range(p))} · ${plural(p.treatments, '{n} treatment', '{n} treatments')}</div></div><button class="sm" data-act="psel" data-id="${p.id}" aria-label="${t('Edit {x}', { x: esc(p.name) })}">${t('Edit')}</button></li>`).join('')}</ul>` : `<p class="note">${t('No promotions yet.')}</p>`}</section>
  <div class="grid"><section class="panel"><div class="bar"><h2>${t('Treatments')}</h2><button class="sm pri" data-act="tsel" data-id="new">${t('+ New')}</button></div>
  <table class="list stack"><thead><tr><th>${t('Treatment')}</th><th>${t('Category')}</th><th>${t('Time')}</th><th>${t('Booth held')}</th><th>${t('Price')}</th><th>${t('Max at once')}</th><th>${t('Status')}</th></tr></thead><tbody>${ts.map(x => `<tr class="pick" data-act="tsel" data-id="${x.id}" aria-selected="${x.id === S.adm.editT}"><td><button class="linkbtn" data-act="tsel" data-id="${x.id}" aria-pressed="${x.id === S.adm.editT}">${esc(x.name)}</button></td><td>${esc(x.category)}${pst(x.category) ? ' ' + stChip(pst(x.category)) : ''}</td><td class="nw">${dur(x.mins)}</td><td class="nw">${dur(ceil15(x.mins + x.buffer))}</td><td>${esc(money(x.price))}</td><td>${x.max_parallel || '—'}</td><td>${x.active ? t('On website') : `<span class="note">${t('Hidden')}</span>`}</td></tr>`).join('')}</tbody></table></section>
  <aside class="panel">${promoForm || form}</aside></div></div>`;
}
function vAdminHours() {
  const s = S.adm.settings; if (!s) return '';
  const blocks = S.adm.blocks;
  return `${head()}<div class="grid"><section class="panel"><h2>${t('Hours & booths')}</h2><form data-form="hours">
    <div class="row"><div><label for="h-b">${t('Treatment booths')}</label><input id="h-b" type="number" min="1" max="50" value="${s.booths}"></div></div>
    <p class="note">${t('How many clients can be in treatment at the same moment. Each booked treatment occupies one booth for its time plus clean-up.')}</p>
    <h3>${t('Weekly opening hours')}</h3><div class="week">${[1, 2, 3, 4, 5, 6, 0].map(i => { const h = s.hours[i], d = dayName(i); return `<div class="wd"><label><input type="checkbox" id="h-o${i}"${h ? ' checked' : ''}> ${d}</label><input type="time" id="h-f${i}" step="900" value="${h ? h[0] : '09:00'}" aria-label="${t('{d} opens', { d })}"><input type="time" id="h-t${i}" step="900" value="${h ? h[1] : '18:00'}" aria-label="${t('{d} closes', { d })}"></div>`; }).join('')}</div>
    <h3>${t('Booking rules')}</h3><div class="row"><div><label for="h-c">${t('Online cancel up to (hours before)')}</label><input id="h-c" type="number" min="0" max="168" value="${s.cancelHours}"></div><div><label for="h-l">${t('Minimum notice (hours)')}</label><input id="h-l" type="number" min="0" max="72" value="${s.leadHours}"></div><div><label for="h-w">${t('Book up to (days ahead)')}</label><input id="h-w" type="number" min="1" max="365" value="${s.windowDays}"></div></div>
    <button class="pri" style="margin-top:16px">${t('Save hours & rules')}</button></form></section>
  <aside class="panel"><h2>${t('Block cabins')}</h2><p class="note">${t('Close one or more cabins, or all of them, for part of a day, a whole day or several days in a row.')}</p><form data-form="block">
    <label for="b-d">${t('Date')}</label><input id="b-d" type="date" value="${TODAY}" min="${TODAY}">
    <label class="check"><input type="checkbox" id="b-all"> ${t('All day')}</label>
    <div class="row"><div><label for="b-f">${t('From')}</label><select id="b-f">${timeOpts(0, 1425, 720)}</select></div><div><label for="b-t">${t('To')}</label><select id="b-t">${timeOpts(15, 1440, 780)}</select></div></div>
    <label for="b-r">${t('Repeat for (days)')}</label><input id="b-r" type="number" min="1" max="366" value="1" style="max-width:140px">
    ${blockFields('b', s.booths)}<button class="pri" style="margin-top:12px">${t('Add block')}</button></form>
    <details class="hist"${S.adm.histOpen ? ' open' : ''}><summary data-act="histopen">${t('Block history (who blocked and unblocked)')}</summary>${(S.adm.bhist || []).length ? `<ul class="blist">${S.adm.bhist.map(b => `<li class="${b.removed_at ? 'cancelled' : ''}"><div class="t">${dl(b.day, { day: 'numeric', month: 'short' })}</div><div class="c"><div>${b.start === 0 && b.end === 1440 ? t('All day') : tl(b.start) + ' – ' + tl(b.end)}<div class="blk">${blockText(b)}</div></div></div></li>`).join('')}</ul>` : `<p class="note">${t('No blocks in the last 30 days.')}</p>`}</details>
    <h3>${t('Upcoming blocks')}</h3>${blocks.length ? `<ul class="blist">${blocks.map(b => `<li><div class="t">${dl(b.day, { day: 'numeric', month: 'short' })}</div><div class="c"><div>${b.start === 0 && b.end === 1440 ? t('All day') : tl(b.start) + ' – ' + tl(b.end)}<div class="blk">${blockText(b)}</div></div><button class="sm" data-act="unblock" data-id="${b.id}" aria-label="${esc(t('Remove block: {c}, {d}', { c: cabText(b), d: dl(b.day, { day: 'numeric', month: 'short' }) }))}">${t('Remove')}</button></div></li>`).join('')}</ul>` : `<p class="note">${t('No blocks coming up.')}</p>`}</aside></div></div>`;
}
function vAdminTeam() {
  const A = S.adm, list = A.staff || [];
  return `${head()}<div class="grid"><section class="panel"><h2>${t('Team')}</h2><p class="note">${t('Front desk accounts can see the schedule and booth availability, book appointments for walk-ins and existing clients, and block cabins with a required note (they can only remove their own blocks). They can’t see client history, notes or emails, change bookings or edit settings.')}</p>
    <ul class="team">${list.map(u => `<li><div><b>${esc(u.name)}</b> <span class="chip">${u.role === 'admin' ? t('Admin') : t('Front desk')}</span><div class="note">${esc(u.email)}</div><div class="note">${t('Last sign-in')}: ${u.last_login ? esc(when(u.last_login)) : '—'}${u.must_change ? ' · ' + t('Temporary password') : ''}</div></div>
      ${u.role === 'desk' ? `<div class="acts"><button class="sm" data-act="sreset" data-id="${u.id}">${t('Reset password')}</button><button class="sm warn" data-act="sdel" data-id="${u.id}">${A.confirm === 's' + u.id ? t('Tap again to remove') : t('Remove')}</button></div>` : ''}
      ${A.stemp?.id === u.id ? `<p class="msg" style="margin:4px 0 0;flex-basis:100%">${t('Temporary password for {n}', { n: esc(u.name) })}: <b>${esc(A.stemp.pw)}</b><br>${t('Share it privately. They sign in at My account and must choose their own password first. It won’t be shown again.')}</p>` : ''}</li>`).join('')}</ul></section>
  <aside class="panel"><h2>${t('Add front desk login')}</h2><form data-form="staffadd"><label for="sf-n">${t('Name')}</label><input id="sf-n" required placeholder="${t('Reception')}"><label for="sf-e">${t('Email')}</label><input id="sf-e" type="email" required><button class="pri" style="margin-top:14px">${t('Create login')}</button></form>
    <p class="note" style="margin-top:12px">${t('You’ll get a temporary password to hand over. Each person at the desk can have their own login, so you can remove access when someone leaves.')}</p></aside></div></div>`;
}
function vAdminSettings() {
  const s = S.adm.settings; if (!s) return '';
  return `${head()}<section class="panel" style="max-width:760px"><h2>${t('Website details')}</h2><form data-form="site">
    <div class="row"><div><label for="w-n">${t('Business name')}</label><input id="w-n" value="${esc(s.name)}" required></div><div style="flex:0 1 120px"><label for="w-cur">${t('Currency')}</label><input id="w-cur" value="${esc(s.cur)}" maxlength="4"></div></div>
    <label for="w-t">${t('Tagline')}</label><input id="w-t" value="${esc(s.tagline)}"><label for="w-a">${t('About')}</label><textarea id="w-a">${esc(s.about)}</textarea>
    <div class="row"><div><label for="w-p">${t('Phone')}</label><input id="w-p" type="tel" value="${esc(s.phone)}"></div><div><label for="w-e">${t('Email')}</label><input id="w-e" type="email" value="${esc(s.email)}"></div></div>
    <label for="w-ad">${t('Address')}</label><input id="w-ad" value="${esc(s.address)}">
    <button class="pri" style="margin-top:16px">${t('Save website details')}</button></form></section></div>`;
}

// Points: front desk and admin look up a client, see their balance and history, and redeem rewards.
const sameDay = x => new Date(x).toDateString() === new Date().toDateString();
function vAdminPoints() {
  const A = S.adm, q = (A.pq || '').toLowerCase(), all = A.clients || [];
  const list = all.filter(c => !q || [c.name, c.phone, c.email].join(' ').toLowerCase().includes(q));
  const P = A.pts && A.pts.client.id === A.psel ? A.pts : null;
  let side = `<h2>${t('Choose a client')}</h2><p class="note">${t('Search by name or phone, then pick the client to see their points and redeem a reward.')}</p>`;
  if (P) {
    const c = P.client, cf = A.confirm?.startsWith('rd') ? A.rdPick : null;
    side = `<div class="bar"><h2>${esc(c.name)}</h2><button class="sm" data-act="ptsel" data-id="">${t('Close')}</button></div><p class="note">${esc(c.phone || '')}${P.card ? ' · ' + t('Card {c}', { c: esc(fmtCard(P.card)) }) : ''}</p>${ptsCard(P, 'staff')}
    <form data-form="redeem"><h3>${t('Redeem a reward')}</h3>${P.rewards.length ? `<label for="rd-r">${t('Reward')}</label><select id="rd-r" required><option value="">${t('Choose…')}</option>${P.rewards.map(r => { const why = rwBlock(r, P.balance); return `<option value="${r.id}"${why ? ' disabled' : ''}${cf && cf.id === r.id ? ' selected' : ''}>${esc(rwName(r))} · ${esc(rwCost(r))}${why ? ' · ' + esc(why) : ''}</option>`; }).join('')}</select>
      <label for="rd-n">${t('Note (optional)')}</label><input id="rd-n" maxlength="300" placeholder="${t('e.g. extra session booked for Saturday at 10:00')}">
      ${cf ? `<p class="msg warn">${cf.points ? t('Take {p} from {n} for “{r}”? Press the button again to confirm.', { p: ptsLabel(cf.points), n: esc(c.name), r: esc(rwName(cf)) }) : t('Give “{r}” to {n}? Press the button again to confirm.', { n: esc(c.name), r: esc(rwName(cf)) })}</p>` : ''}
      <button class="pri" style="margin-top:12px">${cf ? (cf.points ? t('Confirm: take {p}', { p: ptsLabel(cf.points) }) : t('Confirm: give it')) : t('Redeem')}</button><p class="note">${t('The points come off the balance at once and the redemption stays on record with your name.')}</p>` : `<p class="note">${t('There are no rewards in the catalogue yet.')}</p>`}</form>
    ${isAdmin() ? `<details class="sell"><summary>${t('Add or take off points by hand')}</summary><form data-form="padj"><label for="pa-d">${t('Points (use a minus sign to take off)')}</label><input id="pa-d" type="number" step="1" required><label for="pa-n">${t('Note (required)')}</label><input id="pa-n" required minlength="3" maxlength="300" placeholder="${t('e.g. birthday bonus; correction for visit on 12 Nov')}"><button class="pri" style="margin-top:12px">${t('Save change')}</button></form></details>` : ''}
    <h3>${t('History')}</h3>${P.history.length ? `<ul class="ptslog staff">${P.history.map(h => { const undo = h.kind === 'redeem' && !h.reversed && (isAdmin() || (h.by_user === S.user.id && sameDay(h.created_at)));
      return `<li class="${h.reversed ? 'rev' : ''}"><span class="note nw">${esc(when(h.created_at))}</span><span>${esc(ptsWhat(h))}${h.note ? `<span class="bnote">${esc(t(h.note))}</span>` : ''}${h.by_name ? `<span class="note">${t('By {n}', { n: esc(h.by_name) })}${h.by_role === 'desk' ? ' (' + t('Front desk') + ')' : ''}</span>` : ''}${h.reversed ? `<span class="note">${t('Undone')}</span>` : ''}</span>${ptsDelta(h.delta)}${undo ? `<button class="sm" data-act="ptundo" data-id="${h.id}">${A.confirm === 'u' + h.id ? t('Tap again to undo') : t('Undo')}</button>` : ''}</li>`; }).join('')}</ul>` : `<p class="note">${t('No points yet. They’re added when a visit is marked done or a package is sold.')}</p>`}`;
  }
  return `${head()}<div class="grid"><section class="panel"><div class="bar"><h2>${t('Points')} <span class="note">${all.length}</span></h2></div>
    <form data-form="card" class="cardfind"><label for="pcard" style="margin-top:0">${t('Club card')}</label><div class="row-inline"><input id="pcard" autocomplete="off" placeholder="${t('Scan or type the card number')}" aria-describedby="pcard-h"><button class="pri">${t('Find')}</button><button type="button" class="ghost" data-act="scan">${A.scanOn ? t('Close camera') : t('Use the camera')}</button></div>
      <p class="note" id="pcard-h">${t('A USB QR reader types into this box by itself.')}</p>
      ${A.scanOn ? `<div class="scanbox"><video id="scan-v" playsinline muted></video><div class="scanframe" aria-hidden="true"></div></div><p class="note" id="scan-st" role="status">${t('Starting the camera…')}</p>` : ''}</form>
    <label for="pq">${t('Search by name or phone')}</label><input id="pq" type="search" value="${esc(A.pq || '')}" style="margin-bottom:12px">
    ${list.length ? `<table class="list stack"><thead><tr><th>${t('Name')}</th><th>${t('Phone')}</th><th>${t('Class')}</th><th style="text-align:right">${t('Points')}</th></tr></thead><tbody>${list.slice(0, 200).map(c => `<tr class="pick" data-act="ptsel" data-id="${c.id}" aria-selected="${c.id === A.psel}"><td><button class="linkbtn" data-act="ptsel" data-id="${c.id}" aria-pressed="${c.id === A.psel}">${esc(c.name)}</button></td><td class="nw">${esc(c.phone || '')}</td><td>${clsChip(c.class || 'pearl')}</td><td style="text-align:right"><b>${ptsN(c.points || 0)}</b></td></tr>`).join('')}</tbody></table>` : `<p class="note">${t('No clients match.')}</p>`}</section>
  <aside class="panel">${side}</aside></div></div>`;
}
// Rewards (admin): how points are earned, the catalogue, and every movement.
function vAdminRewards() {
  const A = S.adm, R = A.rw; if (!R) return '';
  const e = A.editR === 'new' ? { name: '', name_en: '', description: '', description_en: '', points: 100, sort: 0, active: true, min_class: 'pearl', per_year: 0 } : R.rewards.find(r => r.id === A.editR);
  const rules = R.rules, mult = m => String(m);
  const form = e ? `<form data-form="reward" data-id="${A.editR}"><div class="bar"><h2>${A.editR === 'new' ? t('New reward') : t('Edit reward')}</h2><button type="button" class="sm" data-act="rwsel" data-id="">${t('Close')}</button></div>
    <label for="rw-n">${t('Name (Spanish)')}</label><input id="rw-n" value="${esc(e.name)}" required maxlength="80"><label for="rw-ne">${t('Name (English)')}</label><input id="rw-ne" value="${esc(e.name_en)}" maxlength="80">
    <label for="rw-d">${t('Description (Spanish, optional)')}</label><input id="rw-d" value="${esc(e.description)}" maxlength="300"><label for="rw-de">${t('Description (English, optional)')}</label><input id="rw-de" value="${esc(e.description_en)}" maxlength="300">
    <div class="row"><div><label for="rw-p">${t('Points needed')}</label><input id="rw-p" type="number" min="0" value=""${e.points}" required></div><div><label for="rw-s">${t('Order')}</label><input id="rw-s" type="number" value="${e.sort || 0}"></div></div>
    <div class="row"><div><label for="rw-c">${t('Who can redeem it')}</label><select id="rw-c">${[['pearl', 'Everyone'], ['gold', 'Gold+ (Gold, Platinum and Diamond)'], ['platinum', 'Platinum+ (Platinum and Diamond)'], ['diamond', 'Diamond']].map(([v, l]) => `<option value="${v}"${(e.min_class || 'pearl') === v ? ' selected' : ''}>${t(l)}</option>`).join('')}</select></div>
      <div><label for="rw-y">${t('Times per client in 12 months')}</label><input id="rw-y" type="number" min="0" max="52" value="${e.per_year || 0}" aria-describedby="rw-y-h"></div></div><p class="note" id="rw-y-h">${t('0 means no limit. A free reward (0 points) needs a limit, for example a free skin check once a year.')}</p>
    <label class="check"><input type="checkbox" id="rw-a"${e.active ? ' checked' : ''}> ${t('Offered to clients')}</label>
    <div class="acts" style="margin-top:12px"><button class="pri">${t('Save reward')}</button>${A.editR !== 'new' ? `<button type="button" class="sm warn" data-act="rwdel" data-id="${e.id}">${A.confirm === 'r' + e.id ? t('Tap again to delete') : e.used ? t('Stop offering') : t('Delete reward')}</button>` : ''}</div>${e.used ? `<p class="note">${t('Redeemed {n} times. It stays in clients’ history, so it can be switched off but not deleted.', { n: e.used })}</p>` : ''}</form>` : '';
  return `${head()}<div class="grid"><div><section class="panel"><div class="bar"><h2>${t('Rewards catalogue')}</h2><button class="sm pri" data-act="rwsel" data-id="new">${t('Add reward')}</button></div>
    <table class="list stack"><thead><tr><th>${t('Reward')}</th><th style="text-align:right">${t('Points')}</th><th style="text-align:right">${t('Redeemed')}</th><th>${t('Status')}</th></tr></thead><tbody>${R.rewards.map(r => `<tr class="pick" data-act="rwsel" data-id="${r.id}"><td><button class="linkbtn" data-act="rwsel" data-id="${r.id}" aria-pressed="${r.id === A.editR}">${esc(rwName(r))}</button> ${tierBadge(r.min_class)}${r.per_year ? `<div class="note">${perYear(r.per_year)}</div>` : ''}</td><td style="text-align:right">${r.points ? ptsN(r.points) : t('Free')}</td><td style="text-align:right">${r.used}</td><td>${r.active ? t('Offered') : `<span class="chip cancelled">${t('Not offered')}</span>`}</td></tr>`).join('')}</tbody></table></section>
    <section class="panel"><h2>${t('Latest point movements')}</h2>${A.plog?.length ? `<ul class="ptslog staff">${A.plog.slice(0, 100).map(h => `<li class="${h.reversed ? 'rev' : ''}"><span class="note nw">${esc(when(h.created_at))}</span><span><b>${esc(h.client_name)}</b><span>${esc(ptsWhat(h))}</span>${h.note ? `<span class="bnote">${esc(t(h.note))}</span>` : ''}${h.by_name ? `<span class="note">${t('By {n}', { n: esc(h.by_name) })}${h.by_role === 'desk' ? ' (' + t('Front desk') + ')' : ''}</span>` : ''}</span>${ptsDelta(h.delta)}</li>`).join('')}</ul>` : `<p class="note">${t('No movements yet.')}</p>`}</section></div>
  <aside class="panel">${form || `<form data-form="rwrules"><h2>${t('How points are earned')}</h2><label for="rr-p">${t('Points for every {m} paid', { m: money(10) })}</label><input id="rr-p" type="number" min="0" step="0.1" value="${rules.per10}" required>
    <p class="note">${t('Points are added when a visit is marked done, on what was charged at that visit, and when a package is sold at the clinic.')}</p>
    <h3>${t('Classes')}</h3><p class="note">${t('Set by what the client spent in the last 12 months. Higher classes earn more points.')}</p>
    <table class="list"><thead><tr><th>${t('Class')}</th><th>${t('From (spent in 12 months)')}</th><th>${t('Points ×')}</th></tr></thead><tbody>${rules.classes.map((c, i) => `<tr><td>${clsChip(c.key)}</td><td><input id="rr-m${i}" type="number" min="0" value="${c.min}"${i ? '' : ' disabled'} aria-label="${esc(t('Spend for {c}', { c: clsName(c.key) }))}"></td><td><input id="rr-x${i}" type="number" min="1" max="5" step="0.05" value="${mult(c.mult)}" aria-label="${esc(t('Multiplier for {c}', { c: clsName(c.key) }))}"></td></tr>`).join('')}</tbody></table>
    <button class="pri" style="margin-top:12px">${t('Save rules')}</button></form>`}</aside></div></div>`;
}
// Slideshow (admin): the pictures on the home page, their text, links and dates.
const SLIDE_LINKS = [['', 'No link'], ['#treatments', 'Treatments & offers'], ['#club', 'Club Depilaser'], ['#book', 'Book now'], ['#account', 'My account / sign up']];
const BUILTIN = [['img/slides/ofertas.svg', 'Gold sparkles (offers)'], ['img/slides/club.svg', 'Member card (club)'], ['img/slides/reserva.svg', 'Calendar (booking)']];
const SLIDE_STATE = { live: 'On the home page', scheduled: 'Scheduled', ended: 'Ended', hidden: 'Not shown' };
function vAdminSlides() {
  const A = S.adm, L = A.slides || [], e = A.editS === 'new' ? { image: '', alt: '', alt_en: '', title: '', title_en: '', text: '', text_en: '', button: '', button_en: '', link: '', overlay: true, focus: 'center', starts: '', ends: '', active: true } : L.find(x => x.id === A.editS);
  const img = A.slImg?.data || A.slImg?.url || e?.image || '';
  const custom = e && (A.slLink ?? (SLIDE_LINKS.some(([v]) => v === e.link) ? e.link : 'custom')) === 'custom', linkSel = e ? (A.slLink ?? (custom ? 'custom' : e.link)) : '';
  const prev = e && img ? { ...e, image: img, overlay: A.slOver ?? e.overlay, focus: A.slFocus ?? e.focus, title: A.slPrev?.title ?? e.title, text: A.slPrev?.text ?? e.text, button: A.slPrev?.button ?? e.button, link: linkSel === 'custom' ? 'https://' : linkSel } : null;
  const form = e ? `<form data-form="slide" data-id="${A.editS}"><div class="bar"><h2>${A.editS === 'new' ? t('New slide') : t('Edit slide')}</h2><button type="button" class="sm" data-act="slsel" data-id="">${t('Close')}</button></div>
    ${prev ? `<div class="slide-prev" aria-hidden="true"><div class="slides"><div class="slides-track"><div class="slide on">${slideInner(prev, 0)}</div></div></div></div><p class="note">${t('Preview. On phones the text shows under the picture.')}</p>` : ''}
    <fieldset><legend>${t('Picture')}</legend><label for="sl-img">${img ? t('Replace with a picture from your device') : t('Upload a picture')}</label><input id="sl-img" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="sl-img-h">
      <p class="note" id="sl-img-h">${t('JPG, PNG or WebP. A wide picture works best, at least 1600 × 700 pixels. It’s shrunk before uploading, so phone photos are fine.')}</p>${A.slImg?.small ? `<p class="msg warn">${t('This picture is only {w} pixels wide and may look blurry on large screens.', { w: A.slImg.small })}</p>` : ''}
      <label for="sl-bi">${t('Or use a built-in banner')}</label><select id="sl-bi"><option value="">${t('Choose…')}</option>${BUILTIN.map(([v, l]) => `<option value="${v}"${img === v ? ' selected' : ''}>${t(l)}</option>`).join('')}</select>
      <label for="sl-alt">${t('Describe the picture (Spanish)')}</label><input id="sl-alt" value="${esc(e.alt)}" required maxlength="200" aria-describedby="sl-alt-h"><label for="sl-alte">${t('Describe the picture (English)')}</label><input id="sl-alte" lang="en" value="${esc(e.alt_en)}" maxlength="200">
      <p class="note" id="sl-alt-h">${t('A few words for people who can’t see it, for example “Gold banner with sparkles”. Required.')}</p>
      <label for="sl-f">${t('Keep this part visible when the picture is cropped')}</label><select id="sl-f">${[['left', 'Left side'], ['center', 'Centre'], ['right', 'Right side']].map(([v, l]) => `<option value="${v}"${(A.slFocus ?? e.focus) === v ? ' selected' : ''}>${t(l)}</option>`).join('')}</select></fieldset>
    <fieldset><legend>${t('Text')}</legend><label class="check"><input type="checkbox" id="sl-o"${(A.slOver ?? e.overlay) ? ' checked' : ''}> ${t('Show a title, text and button over the picture')}</label>
      <p class="note">${t('Turn this off if the picture already has its own text, such as a designed promotion banner. Then the whole picture is the link.')}</p>
      <div class="row"><div><label for="sl-t">${t('Title (Spanish)')}</label><input id="sl-t" value="${esc(e.title)}" maxlength="80"></div><div><label for="sl-te">${t('Title (English)')}</label><input id="sl-te" lang="en" value="${esc(e.title_en)}" maxlength="80"></div></div>
      <div class="row"><div><label for="sl-x">${t('Text (Spanish)')}</label><input id="sl-x" value="${esc(e.text)}" maxlength="200"></div><div><label for="sl-xe">${t('Text (English)')}</label><input id="sl-xe" lang="en" value="${esc(e.text_en)}" maxlength="200"></div></div>
      <div class="row"><div><label for="sl-b">${t('Button (Spanish)')}</label><input id="sl-b" value="${esc(e.button)}" maxlength="30" placeholder="${t('e.g. See offers')}"></div><div><label for="sl-be">${t('Button (English)')}</label><input id="sl-be" lang="en" value="${esc(e.button_en)}" maxlength="30"></div></div></fieldset>
    <fieldset><legend>${t('Link and dates')}</legend><label for="sl-l">${t('Where it goes')}</label><select id="sl-l">${SLIDE_LINKS.map(([v, l]) => `<option value="${v}"${linkSel === v ? ' selected' : ''}>${t(l)}</option>`).join('')}<option value="custom"${linkSel === 'custom' ? ' selected' : ''}>${t('Another web address')}</option></select>
      ${linkSel === 'custom' ? `<label for="sl-u">${t('Web address')}</label><input id="sl-u" type="url" value="${esc(isExt(e.link) ? e.link : '')}" placeholder="https://www.instagram.com/depilaserbolivia/" required>` : ''}
      <div class="row"><div><label for="sl-s">${t('Starts')}</label><input id="sl-s" type="date" value="${esc(e.starts || '')}"></div><div><label for="sl-e">${t('Ends (last day)')}</label><input id="sl-e" type="date" value="${esc(e.ends || '')}"></div></div>
      <p class="note">${t('The slide appears from the start date and disappears after the end date, on its own. Leave a date empty for no limit.')}</p>
      <label class="check"><input type="checkbox" id="sl-a"${e.active ? ' checked' : ''}> ${t('Show on the home page')}</label></fieldset>
    <div class="acts" style="margin-top:12px"><button class="pri">${t('Save slide')}</button>${A.editS !== 'new' ? `<button type="button" class="sm warn" data-act="sldel" data-id="${e.id}">${A.confirm === 's' + e.id ? t('Tap again to delete') : t('Delete slide')}</button>` : ''}</div></form>`
    : `<h2>${t('How the slideshow works')}</h2><p class="note">${t('Slides rotate at the top of the home page every 6 seconds, in the order on the left. Visitors can pause them or move between them, and they stop moving while someone is reading them.')}</p><p class="note">${t('Use it for promotions, Club Depilaser, news or seasonal messages. Give a slide dates and it appears and disappears on its own.')}</p><button class="pri" data-act="slsel" data-id="new">${t('Add slide')}</button>`;
  const live = L.filter(x => x.state === 'live').length;
  return `${head()}<div class="grid"><section class="panel"><div class="bar"><h2>${t('Slideshow')} <span class="note">${t('{n} on the home page', { n: live })}</span></h2><button class="sm pri" data-act="slsel" data-id="new">${t('Add slide')}</button></div>
    ${L.length ? `<ol class="slist">${L.map((x, i) => `<li${x.id === A.editS ? ' class="sel"' : ''}><img src="${esc(x.image)}" alt="" width="128" height="56" loading="lazy"><div><button class="linkbtn" data-act="slsel" data-id="${x.id}" aria-pressed="${x.id === A.editS}">${esc(sx(x, 'title') || sx(x, 'alt'))}</button>
      <div class="note"><span class="chip ${x.state === 'live' ? 'done' : x.state === 'scheduled' ? 'booked' : 'cancelled'}">${t(SLIDE_STATE[x.state])}</span> ${x.starts || x.ends ? esc([x.starts ? t('from {d}', { d: dl(x.starts, { day: 'numeric', month: 'short' }) }) : '', x.ends ? t('until {d}', { d: dl(x.ends, { day: 'numeric', month: 'short' }) }) : ''].filter(Boolean).join(' ')) : ''}</div></div>
      <div class="ord"><button class="sm icon" data-act="slmove" data-id="${x.id}" data-d="up" aria-label="${esc(t('Move up: {x}', { x: sx(x, 'title') || sx(x, 'alt') }))}"${i ? '' : ' disabled'}>↑</button><button class="sm icon" data-act="slmove" data-id="${x.id}" data-d="down" aria-label="${esc(t('Move down: {x}', { x: sx(x, 'title') || sx(x, 'alt') }))}"${i < L.length - 1 ? '' : ' disabled'}>↓</button></div></li>`).join('')}</ol>`
    : `<p class="note">${t('No slides yet. The home page shows no slideshow until you add one.')}</p>`}</section>
  <aside class="panel">${form}</aside></div></div>`;
}
// Shrink a picture in the browser before uploading: at most 1920 pixels wide, as WebP (or JPEG where WebP isn't supported).
async function shrinkImage(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error(t('Upload a JPG, PNG or WebP image.'));
  const bmp = await createImageBitmap(file), k = Math.min(1, 1920 / bmp.width), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  let data = c.toDataURL('image/webp', 0.85); if (!data.startsWith('data:image/webp')) data = c.toDataURL('image/jpeg', 0.85);
  return { data, small: bmp.width < 1200 ? bmp.width : 0 };
}
const WA_ICON = '<svg class="wa-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Zm0 1.8a7.7 7.7 0 1 1-3.9 14.3l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 0 1 12 4.3Zm-3.1 3.9c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.2 5 4.3 2.5 1 3 .8 3.5.7.6 0 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4l-.5-.3-1.7-.8c-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5Z"/></svg>';
const WA_KIND = { alert: 'Booking alert to the business', confirm: 'Confirmation to the client', cancel: 'Cancellation alert', reply: 'Client’s reply', reset: 'Verification code', pending: 'Booking received · payment pending', paid: 'Visit confirmed · paid', paidAlert: 'Payment recorded (team alert)', released: 'Booking released (team alert)' };
const WA_ST = { simulated: 'Simulated', sending: 'Sending', sent: 'Sent', delivered: 'Delivered', read: 'Read', failed: 'Failed', skipped: 'Not sent', received: 'Received' };
const waPhone = p => { const d = String(p || ''); return d.startsWith('591') && d.length === 11 ? `+591 ${d.slice(3, 6)} ${d.slice(6)}` : d && /^\d+$/.test(d) ? '+' + d : d; };
const waBubble = m => `<div class="wa-msg ${m.kind === 'reply' ? 'in' : 'out'}"><div class="wa-meta"><b>${t(WA_KIND[m.kind] || m.kind)}</b>${(m.template || m.via) === 'callmebot' ? ' · CallMeBot' : ''} · ${m.kind === 'reply' ? t('from {p}', { p: esc(waPhone(m.to || m.to_phone)) }) : t('to {p}', { p: esc(waPhone(m.to || m.to_phone)) })}</div><p class="wa-b" lang="es">${esc(m.body || '').replace(/\*([^*\n]+)\*/g, '<b>$1</b>')}</p>${m.link ? `<a class="btn sm wa-real" href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">${WA_ICON}${t('Send it for real to your WhatsApp')}</a>` : ''}</div>`;
function vAdminWhatsApp() {
  const w = S.adm.wa; if (!w) return `${head()}</div>`;
  const st = w.status, demo = cfg().wa === 'demo';
  const state = demo ? `<p class="chip">${t('Demo')}</p><p>${t('This demo builds the exact messages but sends nothing. The live site sends them through Meta’s WhatsApp Cloud API once it’s connected.')}</p>`
    : st.connected ? `<p class="chip done">${t('Connected')}</p><p>${st.mode === 'hello' ? t('Test mode: every message goes out as Meta’s “hello_world” sample, to check the connection. Switch to your own templates once Meta approves them.') : t('Sending your approved templates ({a}, {c}, {x}).', { a: esc(st.templates.alert), c: esc(st.templates.confirm), x: esc(st.templates.cancel) })}</p><p class="note">${t('Sending number ID ending in {n}.', { n: esc(st.phoneIdEnd) })} ${st.webhook ? t('Delivery receipts and replies are on.') : t('Delivery receipts and replies are off until the webhook is set up.')}</p>`
    : st.cmb ? `<p class="chip done">${t('Alerts via CallMeBot')}</p><p>${t('Booking alerts go to {p} through CallMeBot. Client confirmations need Meta’s WhatsApp API (see the README, “WhatsApp”).', { p: esc(st.cmb.phone) })}</p>`
    : `<p class="chip cancelled">${t('Not connected')}</p><p>${t('Bookings work normally; messages are logged as “Not sent”. To connect, add WA_TOKEN and WA_PHONE_ID to the server settings (see the README, “WhatsApp”).')}</p>`;
  return `${head()}<div class="grid"><div><section class="panel"><h2>${t('WhatsApp messages')}</h2>${state}
    <div class="bar" style="margin-top:14px"><h3>${t('Recent messages')}</h3><button class="sm" data-act="warefresh">${t('Refresh')}</button></div>
    ${w.log.length ? `<ul class="wa-log">${w.log.map(m => `<li class="${m.kind === 'reply' ? 'in' : 'out'}">${waBubble(m)}<div class="wa-foot"><span class="chip ${m.status === 'failed' ? 'cancelled' : m.status === 'skipped' ? 'no-show' : ['delivered', 'read', 'received'].includes(m.status) ? 'done' : ''}">${t(WA_ST[m.status] || m.status)}</span><span class="note">${esc(when(m.created_at))}${m.template ? ' · ' + esc(m.template) : ''}</span>${demo && m.kind === 'confirm' ? `<button class="sm" data-act="wareply" data-id="${m.id}">${t('Simulate the client replying')}</button>` : ''}</div>${m.error ? `<p class="note err">${esc(tServer(m.error))}</p>` : ''}</li>`).join('')}</ul>` : `<p class="note">${t('No messages yet. Make a booking to see the alert and the confirmation here.')}</p>`}</section></div>
  <aside><section class="panel cmb"><h2>${t('Free alerts with CallMeBot')}</h2><p class="note">${t('Free for personal use. It can only message the phone that signs up, so it’s for the booking alert to the business, not for clients.')}</p>
    <ol class="steps"><li>${t('On the phone that should get the alerts, open')} <a href="https://www.callmebot.com/blog/free-api-whatsapp-messages/" target="_blank" rel="noopener noreferrer">${t('CallMeBot’s WhatsApp page')}</a> ${t('and save the bot’s number it shows as a contact.')}</li><li>${t('Send it on WhatsApp:')} <q lang="en">I allow callmebot to send me messages</q></li><li>${t('Within about 2 minutes it replies with your API key. Enter the phone and the key here.')}</li></ol>
    <form data-form="wacmb"><label for="cmb-p">${t('Phone that receives the alerts')}</label><input id="cmb-p" type="tel" value="${esc(st.cmb?.phone || '')}" placeholder="+591 7…">
    <label for="cmb-k">${t('CallMeBot API key')}</label><input id="cmb-k" autocomplete="off" inputmode="numeric" placeholder="${st.cmb ? esc(t('Saved (ends in {k}). Leave empty to keep it.', { k: st.cmb.keyEnd })) : ''}">
    <div class="acts" style="margin-top:12px"><button class="pri">${t('Save')}</button>${st.cmb ? `<button type="button" data-act="cmbtest">${t('Send test alert')}</button>` : ''}</div></form></section>
  <section class="panel"><h2>${t('Booking alerts go to')}</h2><form data-form="waalert"><p class="note">${t('Through Meta’s WhatsApp API. A phone saved for CallMeBot above gets its alert from CallMeBot instead.')}</p><label for="wa-to">${t('Phone numbers (up to 5, separated by commas)')}</label><input id="wa-to" type="tel" value="${esc(w.alertTo || '')}" aria-describedby="wa-to-h" placeholder="+591 7…"><p class="note" id="wa-to-h">${t('The owner’s or front desk’s own WhatsApp. It must be a different number from the one that sends the messages: a WhatsApp number can’t message itself.')}</p><button class="pri" style="margin-top:12px">${t('Save numbers')}</button></form></section>
  <section class="panel"><h2>${t('Send a test')}</h2><form data-form="watest"><label for="wa-tt">${t('Phone number')}</label><input id="wa-tt" type="tel" placeholder="${esc(String(w.alertTo || '').split(',')[0] || '+591 7…')}"><p class="note">${t('With Meta’s free test number, only phones you’ve verified in the Meta dashboard (up to 5) can receive messages.')}</p><button style="margin-top:12px">${t('Send test message')}</button></form></section>
  <section class="panel"><h2>${t('Message texts')}</h2><p class="note">${t('These go into WhatsApp Manager as “Utility” templates for Meta to approve. {v} are filled in for each booking.', { v: '{{1}}, {{2}}…' })}</p>${['alert', 'confirm', 'cancel'].map(k => `<h3>${t(WA_KIND[k])}</h3><p class="wa-b tpl" lang="es">${esc(w.texts[k])}</p>`).join('')}</section></aside></div></div>`;
}

// Club Depilaser: the public page about the rewards program, with the rewards table and a way to join.
function vClub() {
  const C = S.club; if (!C) return '';
  const cl = C.classes, mx = m => String(m).replace('.', LANG === 'es' ? ',' : '.'), first = C.rewards.find(r => r.points > 0 && (r.min_class || 'pearl') === cl[0].key);
  const cta = isStaff() ? '' : S.user ? `<a class="btn pri" href="#account">${t('See my points')}</a>` : `<button class="pri" data-act="join">${t('Join now, it’s free')}</button>`;
  const steps = [
    ['Create your account', 'Sign up with your mobile number. It’s free and takes a minute.'],
    ['Earn points', t('You get {n} point for every {m} you pay, on packages and single visits. Points are added when your visit is completed.', { n: mx(C.per10), m: money(10) })],
    ['Swap them for rewards', 'Choose a reward from the table below and ask for it at the front desk. The points come off your balance.'],
  ];
  return `<section class="hero club"><div class="wrap"><div><p class="eyebrow">${t('Rewards program')}</p><h1>Club Depilaser</h1><p class="lead">${t('Every visit counts. Earn points on everything you pay and swap them for extra sessions, skin checks and more.')}</p><div class="acts">${cta}<button class="ghost" data-act="torw">${t('See the rewards')}</button></div></div>
    <div class="clubcard" aria-hidden="true"><span>Club Depilaser</span><b>${t('Earn {n} point per {m}', { n: mx(C.per10), m: money(10) })}</b><span>${cl.map(c => esc(clsName(c.key))).join(' · ')}</span></div></div></section>
  <div class="wrap page">${msgBox()}
    <h2>${t('How it works')}</h2><ol class="csteps">${steps.map(([h, b], i) => `<li><span class="num" aria-hidden="true">${i + 1}</span><h3>${t(h)}</h3><p class="note">${i === 1 ? b : t(b)}</p></li>`).join('')}</ol>
    ${first ? `<p class="note">${t('For example, a {m} package earns {p}. A second one and you can already swap {q} for “{r}”.', { m: money(750), p: ptsLabel(Math.floor(75 * C.per10)), q: ptsLabel(first.points), r: rwName(first) })}</p>` : ''}
    <h2>${t('Classes')}</h2><p class="note" style="max-width:42em">${t('Your class depends on what you spent at Depilaser in the last 12 months. Higher classes earn points faster and unlock their own rewards. If your spending drops, you keep your class for {n} more months.', { n: Math.round((C.graceDays || 90) / 30) })}</p>
    <table class="list stack club-cls"><thead><tr><th>${t('Class')}</th><th>${t('Spent in the last 12 months')}</th><th>${t('Points you earn')}</th><th>${t('Also unlocks')}</th></tr></thead><tbody>${cl.map((c, i) => { const own = C.rewards.filter(r => (r.min_class || 'pearl') === c.key && i);
      return `<tr><td>${clsChip(c.key)}</td><td>${i ? t('From {m}', { m: money(c.min) }) : t('From your first visit')}</td><td>${mx(c.mult)}× · ${t('{n} per {m}', { n: mx(Math.round(C.per10 * c.mult * 100) / 100), m: money(10) })}</td><td>${!i ? t('All everyday rewards') : `${t('Everything in {c}', { c: clsName(cl[i - 1].key) }) + (own.length ? ', ' : '')}${own.map(r => esc(rwName(r)) + (r.per_year ? ' (' + perYear(r.per_year) + ')' : '')).join(', ')}`}</td></tr>`; }).join('')}</tbody></table>
    <h2 id="club-rewards" tabindex="-1">${t('Rewards')}</h2>${C.rewards.length ? `<table class="list stack club-rw"><thead><tr><th>${t('Reward')}</th><th style="text-align:right">${t('Points')}</th></tr></thead><tbody>${C.rewards.map(r => `<tr class="${r.min_class && r.min_class !== 'gold' ? 'tiered' : ''}"><td><b>${esc(rwName(r))}</b> ${tierBadge(r.min_class)}${rwDesc(r) ? `<div class="note">${esc(rwDesc(r))}</div>` : ''}${r.per_year ? `<div class="note">${perYear(r.per_year)}</div>` : ''}</td><td style="text-align:right" class="nw"><b>${rwCost(r)}</b></td></tr>`).join('')}</tbody></table>
    <p class="note">${t('Rewards are given at the front desk. Sessions are booked in a free slot. Rewards may change; the table above is always up to date.')}</p>` : `<p class="note">${t('Rewards will be announced soon.')}</p>`}
    ${isStaff() ? '' : `<section class="panel join"><h2>${S.user ? t('You’re already in the club') : t('Join Club Depilaser')}</h2><p>${S.user ? t('Every visit you complete adds points to your account. See your balance and history in My account.') : t('Create your free account and start earning points from your next visit.')}</p>${cta}</section>`}
  </div>`;
}
/* ---------- render ---------- */
const ROUTES = { home: vHome, treatments: vTreatments, club: vClub, book: vBook, booked: vBooked, account: vAccount, admin: vAdmin, 'admin-clients': vAdminClients, 'admin-treatments': vAdminTreatments, 'admin-hours': vAdminHours, 'admin-team': vAdminTeam, 'admin-whatsapp': vAdminWhatsApp, 'admin-settings': vAdminSettings, 'admin-points': vAdminPoints, 'admin-rewards': vAdminRewards, 'admin-slides': vAdminSlides, 'admin-payments': vAdminPayments };
const TITLES = { club: 'Club Depilaser', treatments: 'Treatments & offers', book: 'Book now', booked: 'You’re booked', account: 'My account' };
let drawnRoute = null;
let keepAct = null;
// A redraw can set off another one (removing a field that was just edited fires its change event).
// That second redraw waits until the first is finished.
let drawing = false;
function draw() { if (drawing) return void queueMicrotask(draw); drawing = true; try { drawNow(); } finally { drawing = false; } fitTop(); welcomeCheck(); }
function drawNow() {
  const c = cfg(), r = S.route;
  document.documentElement.lang = LANG;
  document.title = (r === 'home' ? '' : t(TITLES[r] || 'Admin') + ' · ') + (c.name || 'Depilaser');
  $('#logoText').textContent = c.name || 'Depilaser';
  $('#menuBtn').textContent = t('Menu');
  const cur = k => (r === k || (k === 'admin' && r.startsWith('admin'))) ? ' aria-current="page"' : '';
  $('#menu').innerHTML = `<a href="#home"${cur('home')}>${t('Home')}</a><a href="#treatments"${cur('treatments')}>${t('Treatments & offers')}</a><a href="#club"${cur('club')}>Club Depilaser</a>${isStaff() ? `<a href="#admin"${cur('admin')}>${isDesk() ? t('Front desk') : t('Admin')}</a>` : `<a href="#account"${cur('account')}>${S.user ? t('My account') : t('Sign in')}</a>`}<button class="sm lang icon" data-act="theme" aria-label="${effTheme() === 'dark' ? t('Switch to light mode') : t('Switch to dark mode')}" title="${effTheme() === 'dark' ? t('Switch to light mode') : t('Switch to dark mode')}">${effTheme() === 'dark' ? SUN : MOON}</button><button class="sm lang" lang="${LANG === 'es' ? 'en' : 'es'}" data-act="lang" aria-label="${LANG === 'es' ? 'EN, English' : 'ES, español'}">${LANG === 'es' ? 'EN' : 'ES'}</button>${isStaff() ? '' : `<a class="cta" href="#book">${t('Book now')}${S.cart.length ? `<span class="badge" aria-hidden="true">${S.cart.length}</span><span class="sr-only">, ${plural(S.cart.length, '{n} treatment', '{n} treatments')}</span>` : ''}</a>`}`;
  $('#menu').setAttribute('aria-label', t('Main menu')); $('#skip').textContent = t('Skip to main content');
  $('#menu').classList.toggle('open', S.menu); $('#menuBtn').setAttribute('aria-expanded', S.menu);
  const keep = {}; if (drawnRoute === r) document.querySelectorAll('#view input[id]:not([type=file]),#view select[id],#view textarea[id]').forEach(e => keep[e.id] = e.type === 'checkbox' ? e.checked : e.value);
  const fid = drawnRoute === r ? document.activeElement?.id : null;
  $('#view').innerHTML = (ROUTES[r] || vHome)();
  for (const [id, v] of Object.entries(keep)) { const e = document.getElementById(id); if (e && !e.hasAttribute('data-fresh')) e.type === 'checkbox' ? e.checked = v : e.value = v; }
  if (!fid && keepAct && drawnRoute === r) { const e = document.querySelector(keepAct); if (e && !e.disabled) e.focus({ preventScroll: true }); }
  if (fid) { const e = document.getElementById(fid); if (e) { e.focus(); try { e.setSelectionRange(e.value.length, e.value.length); } catch { } } }
  for (const td of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = td; while ((p = p.previousElementSibling)) i += p.colSpan; td.dataset.l = td.closest('table').rows[0].cells[i]?.textContent || ''; }
  $('#cart').innerHTML = cartBar();
  $('#foot').innerHTML = `${esc(c.name || '')}${c.address ? ' · ' + esc(c.address) : ''}${c.phone ? ' · ' + esc(c.phone) : ''} · <a href="#account">${S.user ? t('My account') : t('Staff login')}</a>${S.user ? ` · <a href="#" data-act="out">${t('Sign out')}</a>` : ''}`;
  if (drawnRoute !== r) { scrollTo(0, 0); if (drawnRoute !== null) { const h = $('#view h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
  drawnRoute = r;
  if (r === 'home') carWire(); else carStop();
  if (r !== 'admin-points' && scan) { scanStop(); S.adm.scanOn = false; }
  // A redraw replaces the video element: start the camera again on the new one.
  if (r === 'admin-points' && S.adm.scanOn && $('#scan-v') && !$('#scan-v').srcObject) { scanStop(); scanStart(); }
}
const say = (m, err) => { S.msg = { t: m, err: !!err }; draw(); announce(m); if (err) $('#msg')?.focus(); };
async function run(fn, ok) {
  if (S.working) return; S.working = true; document.body.style.cursor = 'progress';
  try { await fn(); if (ok !== undefined) S.msg = ok ? { t: ok } : null; } catch (e) { S.msg = { t: e.message, err: true }; }
  S.working = false; document.body.style.cursor = ''; draw();
  if (S.msg) { announce(S.msg.t); if (S.msg.err || S.msg.warn) $('#msg')?.focus({ preventScroll: false }); }
}
const val = id => (document.getElementById(id)?.value || '').trim();
const raw = id => document.getElementById(id)?.value || '';
const checked = id => !!document.getElementById(id)?.checked;
const clear = ids => ids.forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; });

async function route() {
  const h = location.hash.slice(1) || 'home';
  S.route = ROUTES[h] ? h : 'home'; S.menu = false; S.msg = null; S.adm.confirm = null;
  if (S.route.startsWith('admin') && isStaff() && S.user.must_change) S.route = 'account';
  else if (S.route.startsWith('admin') && !(['admin', 'admin-points', 'admin-payments'].includes(S.route) ? isStaff() : isAdmin())) { S.route = 'account'; S.msg = { t: S.user ? t('That area is for staff only.') : t('Sign in with a staff account to open admin.'), err: true }; }
  await run(async () => {
    if (S.route === 'book') await loadCal();
    if (S.route === 'account') await loadMy();
    if (S.route === 'club') S.club = await api('club');
    if (S.route === 'admin') { await loadAdminBasics(); await loadDay(); }
    if (S.route === 'admin-clients') await loadAdminBasics();
    if (S.route === 'admin-points') { await loadAdminBasics(); await loadPts(); }
    if (S.route === 'admin-rewards') await loadRw();
    if (S.route === 'admin-payments') await loadPays();
    if (S.route === 'admin-slides') S.adm.slides = (await api('admin/slides')).slides;
    if (S.route === 'admin-treatments') { S.adm.treatments = (await api('admin/treatments')).treatments; S.adm.promos = (await api('admin/promos')).promos; }
    if (S.route === 'admin-hours' || S.route === 'admin-settings') await loadSettings();
    if (S.route === 'admin-hours') S.adm.bhist = (await api('admin/blocks/history')).blocks;
    if (S.route === 'admin-team') S.adm.staff = (await api('admin/staff')).staff;
    if (S.route === 'admin-whatsapp') S.adm.wa = await api('admin/whatsapp');
  });
}
addEventListener('hashchange', route);
$('#menuBtn').addEventListener('click', () => { S.menu = !S.menu; draw(); if (S.menu) $('#menu a')?.focus(); });
$('#skip').addEventListener('click', e => { e.preventDefault(); const m = $('#view'); m.focus(); m.scrollIntoView(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.lockTip) { const id = S.lockTip; S.lockTip = null; draw(); $(`[data-act="mylock"][data-id="${id}"]`)?.focus(); return; } if (e.key === 'Escape' && S.menu) { S.menu = false; draw(); $('#menuBtn').focus(); } });

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  if (S.lockTip && !e.target.closest('.bubble, [data-act="mylock"]')) { S.lockTip = null; draw(); }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; if (b.tagName === 'A') e.preventDefault();
  keepAct = b.matches('button') ? `[data-act="${b.dataset.act}"]` + ['id', 'k', 'n', 'c', 't', 's', 'm', 'd', 'i'].filter(k => b.dataset[k] != null).map(k => `[data-${k}="${CSS.escape(b.dataset[k])}"]`).join('') : null;
  const d = b.dataset, A = S.adm; if (b.tagName !== 'INPUT') S.msg = null;
  const two = key => { if (A.confirm !== key) { A.confirm = key; draw(); const nb = document.querySelector(`[data-act="${d.act}"][data-id="${d.id}"]`); nb?.focus(); announce(nb?.textContent); return false; } A.confirm = null; return true; };
  switch (d.act) {
    case 'slsel': $('[data-form="slide"]')?.remove(); Object.assign(A, { editS: d.id === 'new' ? 'new' : d.id ? +d.id : null, slImg: null, slLink: undefined, slOver: undefined, slFocus: undefined, slPrev: null, confirm: null }); draw(); return $('#sl-img')?.focus();
    case 'slmove': return run(async () => { await api(`admin/slides/${d.id}/move`, 'POST', { dir: d.d }); A.slides = (await api('admin/slides')).slides; await loadConfig(); });
    case 'sldel': if (!two('s' + d.id)) return; return run(async () => { await api('admin/slides/' + d.id, 'DELETE'); A.editS = null; A.slides = (await api('admin/slides')).slides; await loadConfig(); }, t('Slide deleted.'));
    case 'sprev': case 'snext': slideTo((S.si || 0) + (d.act === 'snext' ? 1 : -1), true); return carStart();
    case 'sgo': slideTo(+d.i, true); return carStart();
    case 'splay': { S.spaused = !(S.spaused ?? reduceMotion()); b.innerHTML = S.spaused ? PLAY : PAUSE; b.setAttribute('aria-label', S.spaused ? t('Play slideshow') : t('Pause slideshow')); return carStart(); }
    case 'theme': THEME = effTheme() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('spa-theme', THEME); } catch { } applyTheme(); return draw();
    case 'lang': LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('spa-lang', LANG); } catch { } locTreats(); locPkgs(); return draw();
    case 'cat': S.cat = d.c; if (S.route !== 'treatments') location.hash = '#treatments'; else draw(); return;
    case 'toggle': { const id = +d.id, had = S.cart.includes(id); S.cart = had ? S.cart.filter(x => x !== id) : [...S.cart, id]; saveCart(); announce(t(had ? '{x} removed from your booking' : '{x} added to your booking', { x: tById(id)?.name || '' }) + '. ' + plural(S.cart.length, '{n} treatment', '{n} treatments') + '.'); if (S.route === 'book') return run(loadCal); return draw(); }
    case 'mv': { const i = +d.i, j = i + +d.d; [S.cart[i], S.cart[j]] = [S.cart[j], S.cart[i]]; saveCart(); return run(loadCal); }
    case 'bday': S.bk.day = d.k; S.bk.start = null; return run(loadSlots);
    case 'bslot': S.bk.start = +d.n; draw(); document.querySelector(`[data-act="bslot"][data-n="${d.n}"]`)?.focus(); return announce(t('Selected {t}. Confirm your booking to finish.', { t: tl(+d.n) }));
    case 'torw': { const h = $('#club-rewards'); h?.scrollIntoView({ behavior: 'smooth' }); h?.focus({ preventScroll: true }); return; }
    case 'join': S.bk.tab = 'register'; location.hash = '#account'; return;
    case 'tour': return tourStart();
    case 'tab': S.bk.tab = d.t; if (d.t === 'forgot') S.fp = { phone: val('l-e') && !val('l-e').includes('@') ? val('l-e') : '' }; draw(); return (document.querySelector('#view form input:not([tabindex="-1"])') || document.querySelector('[data-act="tab"][aria-pressed="true"]'))?.focus();
    case 'pwshow': { const el = document.getElementById(d.for), on = el.type === 'password'; el.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on); b.textContent = on ? t('Hide') : t('Show'); return; }
    case 'pkbook': { const id = +d.id; if (!S.cart.includes(id)) S.cart = [...S.cart, id]; saveCart(); location.hash = '#book'; return; }
    case 'pkadj': { const p = A.clients.flatMap(c => c.packages || []).find(p => p.id === +d.id); if (!p) return;
      return run(async () => { await api('admin/packages/' + p.id, 'PATCH', { used: p.used + +d.d }); A.clients = (await api('admin/clients')).clients; }, t('Sessions updated.')); }
    case 'pkcancel': if (!two('k' + d.id)) return; return run(async () => { await api('admin/packages/' + d.id, 'PATCH', { status: 'cancelled' }); A.clients = (await api('admin/clients')).clients; }, t('Package cancelled.'));
    case 'fpagain': S.fp.sent = false; return draw();
    case 'vback': S.ver = null; draw(); return $('#r-n')?.focus();
    case 'vresend': return run(async () => { const r = await api('register/resend', 'POST', { phone: S.ver.phone }); if (r.waPreview) S.ver.preview = r.waPreview; }, t('We sent you a new code.')).then(() => $('#v-c')?.focus());
    case 'confirm': { const day = S.bk.day, start = S.bk.start, items = [...S.cart];
      return run(async () => { const r = await api('my/bookings', 'POST', { items, day, start, notes: val('bk-notes'), wa: checked('bk-wa') }); await loadMy(); S.last = S.my.find(b => b.id === r.id); S.lastWa = { sent: !!r.wa, preview: r.waPreview || [] }; S.cart = []; saveCart(); S.bk.start = null; clear(['bk-notes']); location.hash = '#booked'; }, null).then(() => { if (S.msg?.err) loadCal().then(draw); }); }
    case 'payview': S.last = S.my.find(b => b.id === +d.id); location.hash = '#booked'; return;
    case 'paypick': S.adm.paySel = +d.id; S.adm.paySent = null; return draw();
    case 'mylock': S.lockTip = S.lockTip === +d.id ? null : +d.id; return draw();
    case 'mycancel': if (!two('b' + d.id)) return; return run(async () => { await api(`my/bookings/${d.id}/cancel`, 'POST', {}); await loadMy(); }, t('Your visit is cancelled.'));
    case 'out': return run(async () => { await api('logout', 'POST', {}); S.user = null; S.my = []; S.bk.tab = 'login'; Object.assign(S.adm, { pts: null, psel: null, pq: '', rw: null, plog: null, editR: null, rdPick: null, data: null, clients: [], staff: [], settings: null, blocks: [], sel: null, q: '', editT: null, temp: null, stemp: null, confirm: null, day: TODAY, nb: { items: [], client: '', force: false, slots: [] } }); location.hash = '#home'; }, null);
    // admin
    case 'aday': A.day = +d.n === 0 ? TODAY : addDays(A.day, +d.n); return run(loadDay);
    case 'st': return run(async () => { await api('admin/bookings/' + d.id, 'PATCH', { status: d.s }); await loadDay(); }, d.s === 'cancelled' ? t('Booking cancelled; the time is free again.') : t('Booking updated.'));
    case 'block1': { const f = $('#br-f'), to = $('#br-t'); f.value = d.t; if (+to.value <= +d.t) to.value = String(Math.min(+d.t + 60, +to.options[to.options.length - 1].value)); $('#brh').scrollIntoView({ block: 'start' }); $('#br-cab1')?.focus(); return announce(t('Block form set to start at {t}. Choose the cabins, the reason and a note.', { t: tl(+d.t) })); }
    case 'caball': document.querySelectorAll(`[id^="${d.p}-cab"][data-cab]`).forEach(x => { x.checked = b.checked; x.disabled = b.checked; }); return;
    case 'unblock': return run(async () => { await api('admin/blocks/' + d.id, 'DELETE'); if (S.route === 'admin') await loadDay(); else { await loadSettings(); A.bhist = (await api('admin/blocks/history')).blocks; } }, t('Block removed.'));
    case 'histopen': A.histOpen = !b.closest('details').open; return;
    case 'nbt': { const id = +d.id; A.nb.items = b.checked ? [...A.nb.items, id] : A.nb.items.filter(x => x !== id); return run(loadNb); }
    case 'nbforce': A.nb.force = b.checked; return run(loadNb);
    case 'nbmode': A.nb.mode = d.m; return draw();
    case 'nbook': { const n = +d.n, walk = A.nb.mode === 'new', wn = val('wi-n'), wp = val('wi-p');
      if (walk && (!wn || !wp)) return say(t('Enter the walk-in client’s name and phone.'), 1);
      if (!walk && !A.nb.client) return say(t('Choose a client first.'), 1);
      return run(async () => {
        const nc = walk ? await api('desk/clients', 'POST', { name: wn, phone: wp }) : null, client = walk ? nc.id : +A.nb.client;

        await api('admin/bookings', 'POST', { client, items: A.nb.items, day: A.day, start: n, notes: val('nb-n'), force: A.nb.force, wa: checked('nb-wa') });
        A.nb.items = []; clear(['nb-n', 'wi-n', 'wi-p']); await loadDay(); A.clients = (await api(isDesk() ? 'desk/clients' : 'admin/clients')).clients;
        S.msg = { t: t('Booked for {t}.', { t: tl(n) }) + (nc?.existing ? ' ' + t('{n} was already a client with that phone, so the visit is booked under their record.', { n: nc.existing }) : '') };
      }); }
    case 'cmbtest': return run(async () => { await api('admin/whatsapp/test', 'POST', { via: 'callmebot' }); A.wa = await api('admin/whatsapp'); }, cfg().wa === 'demo' ? t('Test alert added to the list. Tap “Send it for real” to get it on WhatsApp.') : t('Test sent. Check the phone and the list.'));
    case 'warefresh': return run(async () => { A.wa = await api('admin/whatsapp'); }, t('Updated.'));
    case 'wareply': return run(async () => { await api(`admin/whatsapp/${d.id}/reply`, 'POST', {}); A.wa = await api('admin/whatsapp'); }, t('Reply added (simulated).'));
    case 'card-dl': return saveCard().catch(e => say(e.message, 1));
    case 'card-new': if (A.confirm !== 'card') { A.confirm = 'card'; draw(); $('[data-act="card-new"]')?.focus(); return; } A.confirm = null; return run(async () => { S.pts.card = (await api('my/card/reset', 'POST', {})).card; }, t('New card number ready. Save the new picture; the old one no longer works.'));
    case 'scan': A.scanOn = !A.scanOn; scanStop(); draw(); return;
    case 'ptsel': A.psel = d.id ? +d.id : null; A.confirm = null; A.rdPick = null; return run(loadPts);
    case 'ptopen': A.psel = +d.id; A.pts = null; location.hash = '#admin-points'; return;
    case 'ptundo': if (!two('u' + d.id)) return; return run(async () => { await api(`staff/points/${d.id}/undo`, 'POST', {}); await loadPts(); await reloadClients(); }, t('Redemption undone. The points are back.'));
    case 'rwsel': A.editR = d.id === 'new' ? 'new' : d.id ? +d.id : null; A.confirm = null; draw(); return $('#rw-n')?.focus();
    case 'rwdel': if (!two('r' + d.id)) return; return run(async () => { const r = await api('admin/rewards/' + d.id, 'DELETE'); A.editR = null; await loadRw(); S.msg = { t: r.hidden ? t('Reward switched off. It stays in clients’ history.') : t('Reward deleted.') }; });
    case 'csel': A.sel = d.id ? +d.id : null; A.temp = null; A.confirm = null; return draw();
    case 'reset': return run(async () => { const r = await api(`admin/clients/${d.id}/reset-password`, 'POST', {}); A.temp = { id: +d.id, pw: r.temp }; A.clients = (await api('admin/clients')).clients; }, null);
    case 'cdel': if (!two('c' + d.id)) return; A.sel = null; return run(async () => { await api('admin/clients/' + d.id, 'DELETE'); A.clients = (await api('admin/clients')).clients; }, t('Client deleted.'));
    case 'sreset': return run(async () => { const r = await api(`admin/staff/${d.id}/reset-password`, 'POST', {}); A.stemp = { id: +d.id, pw: r.temp }; A.staff = (await api('admin/staff')).staff; }, null);
    case 'sdel': if (!two('s' + d.id)) return; return run(async () => { await api('admin/staff/' + d.id, 'DELETE'); A.staff = (await api('admin/staff')).staff; }, t('Front desk account removed.'));
    case 'tsel': A.editT = d.id === 'new' ? 'new' : d.id ? +d.id : null; A.editP = null; A.confirm = null; return draw();
    case 'psel': A.editP = d.id === 'new' ? 'new' : d.id ? +d.id : null; A.editT = null; A.confirm = null; draw(); return $('#p-n')?.focus();
    case 'pdel': if (!two('p' + d.id)) return; return run(async () => { await api('admin/promos/' + d.id, 'DELETE'); A.editP = null; A.promos = (await api('admin/promos')).promos; }, t('Promotion deleted.'));
    case 'tdel': if (!two('t' + d.id)) return; return run(async () => { await api('admin/treatments/' + d.id, 'DELETE'); A.editT = null; A.treatments = (await api('admin/treatments')).treatments; A.promos = (await api('admin/promos')).promos; await loadConfig(); }, t('Treatment deleted.'));
  }
});
document.addEventListener('change', e => {
  const x = e.target;
  if (x.id === 'ad-date' && x.value) { S.adm.day = x.value; run(loadDay); }
  if (x.dataset.nb) { S.adm.nb[x.dataset.nb] = x.value; }
  if (x.id === 'b-all') { const f = $('#b-f'), to = $('#b-t'); if (x.checked) { f.value = 0; to.value = 1440; } f.disabled = to.disabled = x.checked; }
});
document.addEventListener('input', e => { if (e.target.id === 'v-c') { const v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v !== e.target.value) e.target.value = v; if (v.length === 4) e.target.form?.requestSubmit(); return; } if (e.target.id === 'q') { S.adm.q = e.target.value; draw(); } if (e.target.id === 'pq') { S.adm.pq = e.target.value; draw(); } });
document.addEventListener('change', async e => {
  const A = S.adm, id = e.target.id; if (!id?.startsWith('sl-') || S.route !== 'admin-slides') return;
  const keepText = () => { A.slPrev = { title: val('sl-t'), text: val('sl-x'), button: val('sl-b') }; };
  if (id === 'sl-img' && e.target.files[0]) { try { A.slImg = await shrinkImage(e.target.files[0]); keepText(); draw(); announce(t('Picture ready. Save the slide to publish it.')); } catch (err) { say(err.message, 1); } }
  if (id === 'sl-bi' && e.target.value) { A.slImg = { url: e.target.value }; keepText(); draw(); }
  if (id === 'sl-l') { A.slLink = e.target.value; keepText(); draw(); $(A.slLink === 'custom' ? '#sl-u' : '#sl-l')?.focus(); }
  if (id === 'sl-o') { A.slOver = e.target.checked; keepText(); draw(); }
  if (id === 'sl-f') { A.slFocus = e.target.value; keepText(); draw(); }
  if (['sl-t', 'sl-x', 'sl-b'].includes(id)) { keepText(); draw(); }
});
document.addEventListener('change', e => { if (e.target.id === 'rd-r' && S.adm.rdPick) { S.adm.confirm = null; S.adm.rdPick = null; draw(); } }); // changing the reward cancels a pending confirmation

/* ---------- top bar: switch to the Menu button whenever the links don't fit on one line ---------- */
// Measured, not a fixed breakpoint: Spanish/English labels, a logged-in admin's extra link and the cart badge all change the width.
function fitTop() {
  const top = $('header.top'), wrap = top?.querySelector('.wrap'), menu = $('#menu'), brand = $('#logo'); if (!wrap || !menu || !brand) return;
  const was = top.classList.contains('compact');
  top.classList.add('measuring'); top.classList.remove('compact');
  const cs = getComputedStyle(wrap), avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const need = brand.scrollWidth + parseFloat(cs.columnGap || 16) + menu.scrollWidth;
  top.classList.remove('measuring');
  const compact = need > avail - 2; top.classList.toggle('compact', compact);
  if (was !== compact && !compact && S.menu) { S.menu = false; menu.classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); }
}
if (window.ResizeObserver) new ResizeObserver(() => fitTop()).observe(document.querySelector('header.top .wrap') || document.body); else addEventListener('resize', fitTop);
document.fonts?.ready.then(fitTop);

/* ---------- welcome card (after sign-up) + guided tour ---------- */
const WKEY = id => 'spa-welcome-' + id;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ovl = null, ovlBack = null, TS = null;

function ovlOpen(html, cls) {
  ovlClose(true); ovlBack = document.activeElement;
  ovl = document.createElement('div'); ovl.className = 'ovl ' + cls; ovl.innerHTML = html; document.body.append(ovl);
  [...document.body.children].forEach(el => { if (el !== ovl && !/^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) el.inert = true; });
  document.documentElement.classList.add('ovl-on');
}
function ovlClose(quiet) {
  if (!ovl) return; const back = ovlBack;
  ovl.remove(); ovl = null; [...document.body.children].forEach(el => { el.inert = false; }); document.documentElement.classList.remove('ovl-on');
  if (TS) { TS = null; if (S.menu) { S.menu = false; draw(); } }
  if (!quiet) (back && document.contains(back) ? back : $('#view'))?.focus?.({ preventScroll: true });
}
function welcomeCheck() {
  const u = S.user; if (!u || u.role !== 'client' || ovl || S.route === 'book' || store.get(WKEY(u.id)) !== 'pending') return;
  setTimeout(() => { if (!ovl && S.route !== 'book' && store.get(WKEY(u.id)) === 'pending') welcomeShow(); }, 350);
}
async function welcomeShow() {
  const u = S.user; if (!u) return; if (!S.pts || !window.qrcode) { try { await loadMy(); } catch (e) {} }
  const P = S.pts; if (!P || !P.card) return; store.set(WKEY(u.id), 'done');
  const k = P.class.key, nx = P.next, first = esc(u.name.split(' ')[0]);
  ovlOpen(`<div class="wel" role="dialog" aria-modal="true" aria-labelledby="wel-h" aria-describedby="wel-p">
    <span class="wel-spark s1" aria-hidden="true"></span><span class="wel-spark s2" aria-hidden="true"></span><span class="wel-spark s3" aria-hidden="true"></span><span class="wel-spark s4" aria-hidden="true"></span>
    <p class="wel-kick">${t('Welcome, {n}', { n: first })}</p><h2 id="wel-h">${t('You’re in Club Depilaser')}</h2>
    <div class="wel-card ${esc(k)}">${memberCard(P, u.name)}<span class="wel-shine" aria-hidden="true"></span></div>
    <p class="wel-txt" id="wel-p">${t('Your class is {c}. You earn {n} point for every {m} you pay.', { c: `<b>${esc(clsName(k))}</b>`, n: P.per10, m: money(10) })}${nx ? ' ' + t('Spend {m} in 12 months to reach {c}.', { m: money(nx.min), c: esc(clsName(nx.key)) }) : ''}</p>
    <div class="wel-acts"><button class="pri" data-act="tour-go">${t('Show me around')}</button><button data-act="ovl-x">${t('Not now')}</button></div>
    <p class="note wel-note">${t('You can take the tour again any time from My account.')}</p></div>`, 'wel-ovl');
  ovl.querySelector('[data-act=tour-go]').focus({ preventScroll: true });
}

const TOUR = () => [
  { sel: '#menu a.cta', nav: 1, h: t('Book here'), p: t('Choose your treatments, then the day and time that suit you. You can book several areas in one visit.') },
  { sel: '#menu a[href="#treatments"]', nav: 1, h: t('Treatments & offers'), p: t('Prices, packages and this month’s offers. Add what you like and book it all together.') },
  { sel: '#menu a[href="#club"]', nav: 1, h: 'Club Depilaser', p: t('See how to earn points and which rewards you can get.') },
  { sel: '#menu a[href="#account"]', nav: 1, h: t('My account'), p: t('Here you’ll find your appointments, your points and your card.') },
  { route: 'account', sel: '#view .mcard', h: t('Your member card'), p: t('Show it at the front desk and they’ll see your points straight away. Save it as a picture to keep it on your phone.') },
  { route: 'account', sel: '#view .ptscard', h: t('Points and class'), p: t('Your points and your class.') },
  { route: 'account', sel: '#view details.rwlist', h: t('Your rewards'), p: t('Open this list to see which rewards you can ask for now, and how many points the others need.') },
  { route: 'account', sel: '#view .upcoming', h: t('Your visits'), p: t('Your next appointments appear here. You can cancel up to {h} hours before; after that it’s no longer possible, because we prepare your treatment in advance.', { h: +cfg().cancelHours }) },
  { sel: '#menu [data-act=theme], #menu [data-act=lang]', nav: 1, h: t('Light or dark, Spanish or English'), p: t('Change how the page looks and its language from these two buttons.') },
  { h: t('You’re all set!'), p: t('Book your first visit whenever you like. Every visit earns points.'), end: 1 },
];
function tourStart() {
  if (!S.user) return; ovlClose(true);
  TS = { steps: TOUR(), i: 0, seq: 0, dir: 1 };
  ovlOpen(`<div class="tour-hole" aria-hidden="true"></div>
    <div class="tour-tip" role="dialog" aria-modal="true" aria-labelledby="tour-h" aria-describedby="tour-p">
      <button class="tour-x" data-act="ovl-x" aria-label="${t('Close the tour')}">×</button>
      <p class="tour-n" aria-live="polite"></p><h2 id="tour-h"></h2><p id="tour-p"></p>
      <div class="tour-foot"><span class="tour-dots" aria-hidden="true"></span><span class="tour-btns"><button class="sm" data-act="tour-back">${t('Back')}</button><button class="sm pri" data-act="tour-next"></button></span></div>
    </div>`, 'tour-ovl');
  tourGo(0, 1);
}
async function waitFor(sel, ms = 2500) {
  const end = Date.now() + ms;
  while (Date.now() < end) { const el = document.querySelector(sel), r = el?.getBoundingClientRect(); if (r && r.width && r.height) return el; await sleep(60); }
  return null;
}
const headH = () => $('header.top')?.getBoundingClientRect().bottom || 0;
async function tourGo(i, dir) {
  if (!TS) return; const N = TS.steps.length; if (i < 0 || i >= N) return; TS.i = i; TS.dir = dir; const my = ++TS.seq, s = TS.steps[i];
  ovl.classList.add('moving');
  if (s.route && S.route !== s.route) location.hash = '#' + s.route;
  const compact = $('header.top').classList.contains('compact');
  if (s.nav && compact && !S.menu) { S.menu = true; draw(); } else if ((!s.nav || !compact) && S.menu) { S.menu = false; draw(); }
  let el = s.sel ? await waitFor(s.sel, s.route ? 2500 : 800) : null; if (!TS || my !== TS.seq) return;
  if (s.sel && !el) { const j = i + dir, ok = j >= 0 && j < N; return tourGo(ok ? j : i - dir, ok ? dir : -dir); } // not on this page (e.g. no visits yet): skip it
  const tip = ovl.querySelector('.tour-tip');
  tip.querySelector('.tour-n').textContent = t('Step {i} of {n}', { i: i + 1, n: N });
  tip.querySelector('#tour-h').textContent = s.h; tip.querySelector('#tour-p').textContent = s.p;
  tip.querySelector('.tour-dots').innerHTML = TS.steps.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('');
  const back = tip.querySelector('[data-act=tour-back]'), next = tip.querySelector('[data-act=tour-next]');
  back.hidden = i === 0; next.textContent = s.end ? t('Book now') : t('Next');
  let fin = tip.querySelector('.tour-fin'); if (s.end && !fin) { fin = document.createElement('button'); fin.className = 'sm tour-fin'; fin.dataset.act = 'ovl-x'; fin.textContent = t('Finish'); next.before(fin); } else if (!s.end && fin) fin.remove();
  if (el && s.nav) el.scrollIntoView({ block: 'nearest' }); // the dropdown menu scrolls on short screens
  if (el && !s.nav) { // scroll the page so the item and the tip both fit
    tip.style.maxHeight = ''; tip.style.width = Math.min(380, document.documentElement.clientWidth - 24) + 'px';
    const r = el.getBoundingClientRect(), th = tip.offsetHeight, vh = innerHeight, H = headH(), M = 12; let y;
    if (H + M + r.height + M + th + M <= vh) y = r.top - H - Math.max(M, (vh - H - r.height - th - M) / 3); // item under the bar, tip below it
    else if (r.height + th + M * 3 <= vh) y = r.bottom - (vh - M); // tip above it (over the dimmed bar)
    else y = r.top - H - M; // taller than the screen: show its top
    scrollTo({ top: Math.max(0, scrollY + y), behavior: calm() ? 'auto' : 'smooth' }); await sleep(calm() ? 30 : 420); if (!TS || my !== TS.seq) return;
  }
  tourPaint(); ovl.classList.remove('moving'); next.focus({ preventScroll: true });
}
function tourPaint() {
  if (!TS || !ovl) return; const s = TS.steps[TS.i], hole = ovl.querySelector('.tour-hole'), tip = ovl.querySelector('.tour-tip');
  const el = s.sel && document.querySelector(s.sel), vw = document.documentElement.clientWidth, vh = innerHeight, M = 12;
  let r = null;
  if (el) { const bs = [...document.querySelectorAll(s.sel)].map(x => x.getBoundingClientRect()).filter(x => x.width), b = { top: Math.min(...bs.map(x => x.top)), bottom: Math.max(...bs.map(x => x.bottom)), left: Math.min(...bs.map(x => x.left)), right: Math.max(...bs.map(x => x.right)) }; b.width = b.right - b.left; b.height = b.bottom - b.top; const pad = s.nav ? 4 : 8; const t0 = Math.max(b.top - pad, 2), b0 = Math.min(b.bottom + pad, vh - 2); r = { top: t0, left: b.left - pad, width: b.width + pad * 2, height: Math.max(0, b0 - t0) }; r.bottom = r.top + r.height; r.right = r.left + r.width; // only the part on screen
    const br = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0; Object.assign(hole.style, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: Math.min(br + pad, r.height / 2) + 'px' }); hole.classList.remove('off'); }
  else { Object.assign(hole.style, { top: vh / 2 + 'px', left: vw / 2 + 'px', width: '0px', height: '0px' }); hole.classList.add('off'); }
  tip.style.maxHeight = ''; tip.style.width = Math.min(380, vw - M * 2) + 'px';
  let th = tip.offsetHeight, tw = tip.offsetWidth, top, left;
  if (!r) { top = (vh - th) / 2; left = (vw - tw) / 2; }
  else {
    const vt = Math.max(r.top, 0), vb = Math.min(r.bottom, vh), below = vh - vb - M, above = vt - M, right = vw - r.right - M, leftRoom = r.left - M;
    const side = room => { const w = Math.min(380, room - M); if (w < 240) return false; tip.style.width = w + 'px'; th = tip.offsetHeight; tw = w; return th <= vh - M * 2; };
    if (below >= th + 4) { top = vb + M; left = r.left + r.width / 2 - tw / 2; }
    else if (above >= th + 4) { top = vt - M - th; left = r.left + r.width / 2 - tw / 2; }
    else if (right >= leftRoom && side(right)) { left = r.right + M; top = (vt + vb) / 2 - th / 2; }
    else if (side(leftRoom)) { left = r.left - M - tw; top = (vt + vb) / 2 - th / 2; }
    else { tip.style.width = Math.min(380, vw - M * 2) + 'px'; tw = tip.offsetWidth; left = r.left + r.width / 2 - tw / 2;
      if (below >= above) { tip.style.maxHeight = Math.max(150, below) + 'px'; top = vh - M - tip.offsetHeight; } else { tip.style.maxHeight = Math.max(150, above) + 'px'; top = M; } }
    top = Math.min(Math.max(M, top), vh - tip.offsetHeight - M); left = Math.min(Math.max(M, left), vw - tw - M);
  }
  Object.assign(tip.style, { top: Math.max(M, top) + 'px', left: left + 'px' });
}
let tourRaf = 0, tourResize = 0;
addEventListener('scroll', () => { if (TS && !tourRaf) tourRaf = requestAnimationFrame(() => { tourRaf = 0; tourPaint(); }); }, { passive: true });
addEventListener('resize', () => { if (!TS) return; tourPaint(); clearTimeout(tourResize); tourResize = setTimeout(() => TS && tourGo(TS.i, TS.dir), 200); });
document.addEventListener('keydown', e => {
  if (!ovl) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return ovlClose(); }
  if (TS && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); return e.key === 'ArrowRight' ? (TS.steps[TS.i].end ? null : tourGo(TS.i + 1, 1)) : tourGo(TS.i - 1, -1); }
  if (e.key === 'Tab') { const f = [...ovl.querySelectorAll('button:not([hidden]),a[href]')].filter(x => x.offsetParent !== null); if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || !ovl.contains(document.activeElement))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (document.activeElement === z || !ovl.contains(document.activeElement))) { e.preventDefault(); a.focus(); } }
}, true);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || !ovl?.contains(b)) return; e.stopImmediatePropagation();
  const a = b.dataset.act;
  if (a === 'ovl-x') ovlClose();
  else if (a === 'tour-go') tourStart();
  else if (a === 'tour-back') tourGo(TS.i - 1, -1);
  else if (a === 'tour-next') { if (TS.steps[TS.i].end) { ovlClose(true); location.hash = cartTreats().length ? '#book' : '#treatments'; } else tourGo(TS.i + 1, 1); }
}, true);

/* ---------- forms ---------- */
document.addEventListener('submit', e => {
  e.preventDefault(); S.msg = null; const f = e.target, A = S.adm;
  const signedUp = async user => { S.user = user; S.ver = null; S.regVals = null; S.regShown = 0; S.bk.tab = 'login'; if (user?.role === 'client') store.set(WKEY(user.id), 'pending'); if (S.route !== 'account') location.hash = '#account'; await loadMy(); };
  const after = async () => { if (f.dataset.where === 'book') await loadSlots(); else { await loadMy(); if (isStaff() && S.route === 'account' && !S.user.must_change) location.hash = '#admin'; } };
  switch (f.dataset.form) {
    case 'login': return run(async () => { S.user = (await api('login', 'POST', { login: val('l-e'), password: raw('l-w') })).user; clear(['l-w']); await after(); }, null);
    case 'reg': {
      const miss = [['r-n', t('Enter your full name.')], ['r-p', t('Enter your mobile number.')], ['r-w', t('Choose a password of 8 or more characters.')]].find(([id]) => id === 'r-w' ? raw(id).length < 8 : !val(id));
      if (miss) { say(miss[1], 1); return document.getElementById(miss[0])?.focus(); }
      S.regVals = { n: val('r-n'), p: val('r-p'), e: val('r-e') };
      return run(async () => { const r = await api('register', 'POST', { name: val('r-n'), email: val('r-e'), phone: val('r-p'), password: raw('r-w'), wa: checked('r-wa'), website: val('r-web'), ft: Date.now() - (S.regShown || Date.now()) }); clear(['r-w']);
        if (r.verify) { S.ver = { phone: r.phone, to: r.to, minutes: r.minutes, preview: r.waPreview || [], demo: r.demoCode }; return; }
        await signedUp(r.user); }, null).then(() => $('#v-c')?.focus()); }
    case 'pay': {
      if (!checked('py-v')) { say(t('Check the payment in the bank app first, then tick the box.'), 1); return $('#py-v')?.focus(); }
      const id = +f.dataset.id;
      return run(async () => { const r = await api(`staff/payments/${id}`, 'POST', { amount: +val('py-a').replace(',', '.'), how: $('#py-h').value, ref: val('py-r'), verified: true }); await loadPays(); S.adm.paySent = r.waPreview || []; }, t('Payment recorded. The visit is confirmed.')); }
    case 'verify': {
      const code = val('v-c').replace(/\D/g, ''); if (code.length !== 4) { say(t('Enter the 4-digit code.'), 1); return $('#v-c')?.focus(); }
      return run(async () => { await signedUp((await api('register/verify', 'POST', { phone: S.ver.phone, code })).user); }, t('Welcome! Your account is ready.')); }
    case 'forgot': return run(async () => { const phone = val('f-p'); const r = await api('password/forgot', 'POST', { phone }); S.fp = { phone, sent: true, preview: r.waPreview || [] }; }, null).then(() => $('#f-c')?.focus());
    case 'reset': return run(async () => { S.user = (await api('password/reset', 'POST', { phone: S.fp.phone, code: val('f-c'), password: raw('f-w') })).user; S.fp = null; S.bk.tab = 'login'; await after(); }, t('Password changed. You’re signed in.'));
    case 'cpw': return run(async () => { await api('my/password', 'POST', { current: raw('c-o'), next: raw('c-n') }); S.user.must_change = false; clear(['c-o', 'c-n']); await loadMy(); if (isStaff()) location.hash = '#admin'; }, t('Password changed.'));
    case 'profile': return run(async () => { await api('my/profile', 'PATCH', { name: val('pf-n'), phone: val('pf-p'), email: val('pf-e'), wa: checked('pf-wa') }); S.user = (await api('me')).user; }, t('Details saved.'));
    case 'blockrange': { const s = +val('br-f'), en = +val('br-t'); if (en <= s) return say(t('The end time must be after the start.'), 1);
      const bl = readBlock('br'); if (!bl) return;
      return run(async () => { const r = await api('admin/blocks', 'POST', { day: A.day, start: s, end: en, ...bl }); clear(['br-note']); await loadDay(); S.msg = clashMsg(t('Blocked {a} – {b}.', { a: tl(s), b: tl(en) }), r); }); }
    case 'block': { const all = checked('b-all'), s = all ? 0 : +val('b-f'), en = all ? 1440 : +val('b-t'); if (!val('b-d')) return say(t('Pick a date.'), 1); if (en <= s) return say(t('The end time must be after the start.'), 1);
      const bl = readBlock('b'); if (!bl) return;
      return run(async () => { const r = await api('admin/blocks', 'POST', { day: val('b-d'), start: s, end: en, repeatDays: +val('b-r') || 1, ...bl }); clear(['b-note']); await loadSettings(); A.bhist = (await api('admin/blocks/history')).blocks; S.msg = clashMsg(t('Time blocked.'), r); }); }
    case 'hours': { const hours = {}; for (let i = 0; i < 7; i++) hours[i] = checked('h-o' + i) ? [val('h-f' + i), val('h-t' + i)] : null;
      return run(async () => { await api('admin/settings', 'PUT', { booths: +val('h-b'), cancelHours: +val('h-c'), leadHours: +val('h-l'), windowDays: +val('h-w'), hours }); await loadSettings(); await loadConfig(); }, t('Hours and rules saved.')); }
    case 'wacmb': return run(async () => { await api('admin/whatsapp', 'PUT', { cmbPhone: val('cmb-p'), cmbKey: val('cmb-k') }); clear(['cmb-k']); A.wa = await api('admin/whatsapp'); }, val('cmb-p') ? t('CallMeBot saved. Booking alerts now go to that phone.') : t('CallMeBot removed.'));
    case 'waalert': return run(async () => { await api('admin/whatsapp', 'PUT', { alertTo: val('wa-to') }); A.wa = await api('admin/whatsapp'); }, t('Alert numbers saved.'));
    case 'watest': return run(async () => { await api('admin/whatsapp/test', 'POST', { to: val('wa-tt') }); A.wa = await api('admin/whatsapp'); }, cfg().wa === 'demo' ? t('Test message simulated. See it in the list.') : t('Test sent. Check the phone and the list.'));
    case 'site': return run(async () => { await api('admin/settings', 'PUT', { name: val('w-n'), cur: val('w-cur'), tagline: val('w-t'), about: val('w-a'), phone: val('w-p'), email: val('w-e'), address: val('w-ad') }); await loadSettings(); await loadConfig(); }, t('Website details saved.'));
    case 'card': { const v = val('pcard'); if (!v) return say(t('Scan or type the card number'), 1); clear(['pcard']); scanStop(); return findCard(v); }
    case 'slide': { const id = f.dataset.id, cur = id === 'new' ? null : A.slides.find(x => x.id === +id), link = val('sl-l') === 'custom' ? val('sl-u') : val('sl-l');
      if (!(A.slImg || cur)) return say(t('Choose a picture for the slide.'), 1);
      return run(async () => {
        let image = A.slImg?.url || cur?.image; if (A.slImg?.data) image = (await api('admin/uploads', 'POST', { data: A.slImg.data })).url;
        const body = { image, alt: val('sl-alt'), alt_en: val('sl-alte'), title: val('sl-t'), title_en: val('sl-te'), text: val('sl-x'), text_en: val('sl-xe'), button: val('sl-b'), button_en: val('sl-be'), link, overlay: checked('sl-o'), focus: val('sl-f'), starts: val('sl-s'), ends: val('sl-e'), active: checked('sl-a') };
        const r = await api(id === 'new' ? 'admin/slides' : 'admin/slides/' + id, id === 'new' ? 'POST' : 'PUT', body);
        Object.assign(A, { editS: id === 'new' ? r.id : +id, slImg: null, slLink: undefined, slOver: undefined, slFocus: undefined, slPrev: null }); A.slides = (await api('admin/slides')).slides; await loadConfig();
      }, t('Slide saved.')); }
    case 'redeem': { const P = A.pts, r = P?.rewards.find(x => x.id === +val('rd-r')); if (!r) return say(t('Choose a reward.'), 1);
      if (A.confirm !== 'rd' + r.id) { A.confirm = 'rd' + r.id; A.rdPick = r; draw(); $('#view [data-form="redeem"] button')?.focus(); return announce(r.points ? t('Take {p} from {n} for “{r}”? Press the button again to confirm.', { p: ptsLabel(r.points), n: P.client.name, r: rwName(r) }) : t('Give “{r}” to {n}? Press the button again to confirm.', { n: P.client.name, r: rwName(r) })); }
      return run(async () => { await api('staff/points/redeem', 'POST', { client: P.client.id, reward: r.id, note: val('rd-n') }); A.confirm = null; A.rdPick = null; clear(['rd-n']); await loadPts(); await reloadClients(); S.msg = { t: t('Redeemed “{r}”. {n} now has {p}.', { r: rwName(r), n: P.client.name, p: ptsLabel(A.pts.balance) }) }; }); }
    case 'padj': { const n = Math.round(+val('pa-d')); if (!n) return say(t('Enter the points to add or take off.'), 1); if (val('pa-n').length < 3) return say(t('Write a note explaining the change. It’s required.'), 1);
      return run(async () => { await api('admin/points/adjust', 'POST', { client: A.psel, delta: n, note: val('pa-n') }); clear(['pa-d', 'pa-n']); await loadPts(); await reloadClients(); }, t('Points updated.')); }
    case 'rwrules': return run(async () => { await api('admin/rewards-rules', 'PUT', { per10: +val('rr-p'), classes: A.rw.rules.classes.map((c, i) => ({ min: i ? +val('rr-m' + i) : 0, mult: +val('rr-x' + i) })) }); await loadRw(); }, t('Rules saved.'));
    case 'reward': { const id = f.dataset.id, body = { name: val('rw-n'), name_en: val('rw-ne'), description: val('rw-d'), description_en: val('rw-de'), points: +val('rw-p'), sort: +val('rw-s'), active: checked('rw-a'), min_class: val('rw-c'), per_year: +val('rw-y') };
      return run(async () => { const r = await api(id === 'new' ? 'admin/rewards' : 'admin/rewards/' + id, id === 'new' ? 'POST' : 'PUT', body); if (id === 'new') A.editR = r.id; await loadRw(); }, t('Reward saved.')); }
    case 'addc': return run(async () => { const r = await api('admin/clients', 'POST', { name: val('ac-n'), email: val('ac-e'), phone: val('ac-p'), notes: val('ac-o') }); clear(['ac-n', 'ac-e', 'ac-p', 'ac-o']); A.clients = (await api('admin/clients')).clients; A.sel = r.id; }, t('Client added.'));
    case 'editc': { const id = f.dataset.id; return run(async () => { await api('admin/clients/' + id, 'PATCH', { name: val('en-' + id), email: val('ee-' + id), phone: val('ep-' + id), notes: val('eo-' + id) }); A.clients = (await api('admin/clients')).clients; }, t('Client saved.')); }
    case 'staffadd': return run(async () => { const r = await api('admin/staff', 'POST', { name: val('sf-n'), email: val('sf-e') }); A.stemp = { id: r.id, pw: r.temp }; clear(['sf-n', 'sf-e']); A.staff = (await api('admin/staff')).staff; }, null);
    case 'sellpkg': { const id = f.dataset.id; if (!val('sp-t-' + id)) return say(t('Choose a package.'), 1);
      return run(async () => { await api(`admin/clients/${id}/packages`, 'POST', { treatment_id: +val('sp-t-' + id), used: +val('sp-u-' + id) || 0 }); clear(['sp-u-' + id]); A.clients = (await api('admin/clients')).clients; }, t('Package added.')); }
    case 'promo': { const id = f.dataset.id, body = { name: val('p-n'), name_en: val('p-ne'), starts: val('p-s'), ends: val('p-e') };
      return run(async () => { await api(id === 'new' ? 'admin/promos' : 'admin/promos/' + id, id === 'new' ? 'POST' : 'PUT', body); A.editP = null; A.promos = (await api('admin/promos')).promos; A.treatments = (await api('admin/treatments')).treatments; await loadConfig(); }, t('Promotion saved.')); }
    case 'treat': { const id = f.dataset.id, body = { name: val('t-n'), category: val('t-c'), description: val('t-d'), name_en: val('t-ne'), category_en: val('t-ce'), description_en: val('t-de'), mins: +val('t-m'), buffer: +val('t-b'), price: +val('t-p'), sessions: +val('t-se') || 1, max_parallel: +val('t-x'), sort: +val('t-s'), active: checked('t-a') };
      return run(async () => { if (id === 'new') { const r = await api('admin/treatments', 'POST', body); A.editT = r.id; } else await api('admin/treatments/' + id, 'PUT', body); A.treatments = (await api('admin/treatments')).treatments; A.promos = (await api('admin/promos')).promos; await loadConfig(); }, t('Treatment saved.')); }
  }
});

/* ---------- start ---------- */
(async () => {
  document.documentElement.lang = LANG; applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (!THEME) draw(); });
  try { await loadConfig(); S.user = (await api('me')).user; }
  catch { window.__appReady = true; $('#view').innerHTML = `<div class="wrap page"><div class="panel"><p>${t('We couldn’t reach the booking system. Please refresh the page.')}</p></div></div>`; return; }
  await route();
  window.__appReady = true;   // lets the opening animation fade out
})();
}
