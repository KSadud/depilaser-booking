# Depilaser booking website

A complete booking website for a laser hair removal and spa business. It works on computers and phones.

**Languages:** Spanish by default, with an EN/ES switch in the header that each visitor's browser remembers. All buttons, dates, times (24-hour in Spanish) and error messages are translated. Business content (name, tagline, about text, treatment names and descriptions) is shown as the admin writes it; the samples are in Spanish. To add or change interface text, edit the `ES` list at the top of `public/app.js`.

**For clients**
- **Home page**: business name, tagline, treatment categories, how booking works, about text, opening hours and contact details.
- **Treatments page**: treatments grouped by category, each with a description, time and price, and an **Add to booking** button. A bar at the bottom shows what's been chosen.
- **Multi-treatment booking**: clients combine several treatments into one visit, reorder them, pick a day and a 15-minute start time, and confirm. Treatments are scheduled back to back.
- **Accounts**: clients create an account (name, email, phone, password) or sign in right on the booking page. Under My account they can see upcoming and past visits, cancel within the allowed window, and update their details and password.

**For the admin**
- **Schedule**: one day at a time. Shows booth use every 15 minutes (booked versus available), the day's bookings with client phone, treatments and notes, and buttons to mark each booking done, no-show or cancelled. Staff can book for any client, with an option to overbook.
- **Block time**: block any 15-minute slot with one tap, or a range. You can close a range completely or leave only some booths open (for example, 1 of 3 during lunch).
- **Hours & blocks**: set the number of treatment booths and the opening hours for each weekday (Sunday is closed by default). Set the booking rules: how many hours before a visit clients can cancel online, how much notice a booking needs, and how many days ahead clients can book. Add multi-day blocks for holidays or machine servicing.
- **Treatments**: add, edit, hide or delete treatments. Each has:
  - **Treatment time**, which is what clients see.
  - **Clean-up / prep time**, which is added to the treatment time to decide how long the booth is held, rounded up to 15 minutes.
  - **Price**.
  - **Max at once**, which limits how many of that treatment can run at the same time, e.g. 2 if there are two laser machines.
- **Clients**: the client database. Shows contact details, login email, account status, when they joined, last sign-in, visit history, total spent, no-shows and private staff notes. Staff can reset a password, which gives a temporary password the client must change, or create a login for a walk-in client.
- **Website**: business name, tagline, about text, phone, email, address and currency.

**Front desk (Recepción) logins**: create them under **Admin → Team (Equipo)**. You get a temporary password to hand over, and the person must choose their own password the first time they sign in. Front desk staff:
- **Can:** see the day's schedule, booth use and bookings (client name and phone only), and book appointments for walk-ins ("Cliente sin cita": name and phone) or existing clients. Walk-ins can be booked into the 15-minute slot already under way.
- **Can't:** see client emails, history or staff notes; change or cancel bookings; block time; overbook; or open treatments, hours, team or website settings.

Everyone books into the same schedule, so availability stays in sync. Remove a login when someone leaves.

**Where to sign in**: there is no sign-in link in the top menu. Staff use **Acceso del personal** in the footer. Customers create an account or sign in at the last step of booking, and a dedicated customer login can be added later. Once signed in, the footer shows **Mi cuenta** and **Cerrar sesión**.

**Light/dark mode**: the sun/moon button in the header switches themes and is remembered on that device. Until someone presses it, the site follows the device's own setting.

**Opening animation**: when someone opens the site, the gold ring draws itself and the hair strand appears. The laser sparkle then draws the logo's tail, trailing gold glitter, lands with a flash, and "DEPILASER" fades in letter by letter.
- **Timing:** it lasts about 2.5 seconds, then fades into the page.
- **How often:** it plays once per visit (per browser tab). It does not replay on reload or when moving between pages.
- **Skipping:** a tap, click or key press skips it.
- **Reduced motion:** devices set to reduce motion skip it entirely.
- **Slow connections:** if the site is still loading, the finished logo stays until the site is ready, for at most 6 seconds.
- **Files:** `public/loader.js` (animation) and the `#intro` block at the top of `public/index.html`. To turn the animation off, delete that block and the `loader.js` line.

**Accessibility (WCAG 2.2 AA)**: the site was checked with the axe-core accessibility checker on every page: customer, admin and front desk, light and dark, desktop and a 320px-wide phone. It reported no issues, and a full booking was completed using only the keyboard. What's built in:
- **Navigation:** a "skip to main content" link. Every page has its title and landmarks (header, menu, main, footer). Keyboard focus moves to the new page's heading when the page changes, and stays on the button you just used. Escape closes the mobile menu.
- **Screen reader announcements:** messages are announced through a live region, such as "Axilas added to your booking", the selected time, confirmations and errors. Error messages also receive focus.
- **Spoken names:** day buttons read the full date ("Mar 24 noviembre, 39 horarios"). Time slots are grouped under Mañana, Tarde and Noche. The booth table has proper headers and spoken text ("1 de 3 cabinas ocupadas, bloqueado"), and the cart badge reads its count.
- **Keyboard:** everything works by keyboard, including opening client and treatment rows in admin. All controls are at least 36px tall.
- **Contrast and focus:** text, buttons and focus outlines meet AA contrast in both themes. Status is never shown by color alone. High-contrast mode is supported.
- **Forms:** every field has a visible label, and forms use autocomplete for name, email, phone and passwords.
- **Language and zoom:** page language updates with the ES/EN switch. Content reflows to 320px with no sideways scrolling, and motion is reduced when the device asks for it.

Automated tests can't catch everything. Before launch, it's worth having someone try the site with a real screen reader (VoiceOver on iPhone or NVDA on Windows).

**How availability works**: a start time is offered only if every 15-minute block of the visit is within opening hours and has a free booth, after taking blocks into account. Treatments with a machine limit must also have a free machine. Each booking is checked and saved in one database transaction, so two people can never take the last booth.

**Security**: passwords are hashed with bcrypt, and login sessions are stored in HttpOnly SameSite cookies. Sign-in is rate-limited, and the app sends strict security headers.

The 11 starting treatments and their prices are **samples**. Replace them in Admin → Treatments.

## Run it on a computer

You need Node.js 18 or newer.

```bash
npm install
ADMIN_EMAIL=owner@yourspa.com ADMIN_PASSWORD='choose-a-long-password' TZ=America/La_Paz npm start
```

Open http://localhost:3000, choose **Sign in**, and use the admin email and password. The **Admin** menu then appears. The admin account is created on the first start only.

## Put it online (Render example)

1. Push this folder to a GitHub repository.
2. On render.com, create a **New Web Service** from the repository. Use `npm install` as the build command and `npm start` as the start command.
3. Add these environment variables:
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD` (10 or more characters)
   - `NODE_ENV=production`
   - `TZ=America/La_Paz` (or the spa's time zone)
   - `DB_FILE=/var/data/spa.db`
4. Add a persistent **Disk** mounted at `/var/data`. Without it, bookings are lost on every deploy.
5. Connect the spa's domain name under **Custom domains**. Render provides HTTPS automatically.

Railway, Fly.io or a VPS work the same way. Back up the database file regularly, because it holds everything.

## Client accounts
- Clients create their account with **name, mobile (WhatsApp) and password**; email is optional. They sign in with their mobile number (or email); staff sign in with their email.
- One account per mobile number. If the number belongs to a client the desk registered earlier (walk-in), the site asks them to request access at the desk instead of taking over that record; the admin then uses **Create login / Reset password** in Clients, which gives a temporary password.
- **Bots** are kept out without a visible captcha: a hidden field only bots fill in, a minimum time on the form, and at most 5 sign-ups per connection per hour. If spam ever appears, Cloudflare Turnstile (free) can be added to the form.
- **Forgotten password:** a 6-digit code is sent to the account's WhatsApp (valid 15 minutes, 5 tries, 3 codes per hour). This needs Meta connected with an approved **Authentication** template named `codigo_acceso` (Meta writes its body: "*{{1}}* es tu código de verificación…", with a "Copy code" button). Until then, the page tells clients to ask at the desk.
- Security questions are deliberately not used: their answers are easy to guess or find, so they weaken accounts.

## Blocking cabins
Admin → Schedule (for one day) or Hours & blocks (for a date range): choose the time, **which cabins** (one, several or all), the **reason** (staff absent, equipment fault, maintenance, training, lunch or break, holiday or closure, other) and a **note**. The front desk can block cabins too (from Schedule, one day at a time) and must write the note; for the admin the note is optional. Blocks are never erased: removing one keeps it in the **block history** (Hours & blocks) with who created it, when, and who removed it. The front desk can only remove its own blocks. Each blocked cabin removes one booth from what the site offers online. If bookings already made no longer fit in the cabins left open, the admin sees who to move or call.

## Packages and sessions
- A treatment with **Sessions included** above 1 (Admin → Treatments) is a package. The first booking creates the client's package and charges its price; later bookings use the next session at no charge ("Session 4 of 8").
- A session counts as used when the visit is marked **Done**; **Undo** gives it back. Cancelling the visit that started a package, before any session was used, removes the package.
- Clients see their packages in My account (progress, sessions booked and left) and can book the next session in one tap, even after the promotion that sold it has ended.
- In Admin → Clients the admin can correct sessions used (−1/+1), cancel a package, or add a package sold at the clinic.

## Rewards points: Club Depilaser

The rewards program is called **Club Depilaser**. Its public page (menu → *Club Depilaser*) explains how it works, shows the classes and the rewards table straight from the catalogue, and has a **Join now** button that opens the sign-up form. Signed-in clients see their balance under *My account*.

Every client earns points: **1 point for every Bs 10 paid** by default. Points are added when the admin marks a visit **Done** (on what was charged at that visit, such as a package paid on its first session) and when a package is sold at the clinic from the client's page.

- **Classes.** A client's class comes from what they spent in the last 12 months: Pearl from the first visit (1×), Gold from Bs 700 (1.1×), Platinum from Bs 2,500 (1.25×), Diamond from Bs 4,500 (1.5×). The multiplier applies to new points. Change the rule and the classes under **Admin → Rewards**. A site set up with the earlier three classes gets Pearl added under Gold automatically, and its everyday rewards move to Pearl.
- **Softer step down.** If spending over the last 12 months falls below a class, the client keeps that class for 3 more months from the day it fell. *My account* and the staff *Points* page show "kept until …" with the date and how much more they'd need to spend to stay.
- **Rewards by class.** Each reward is open to everyone (Pearl and up), Gold+, Platinum+ or Diamond only. Locked rewards stay visible with a badge (*Gold+*, *Platinum+* or *Diamond*), so clients see what the next class unlocks; the front desk can't redeem them for a lower class. Lists show rewards for everyone first, then Gold+, Platinum+ and Diamond. Out of the box: the skin check and the after-care kit for Gold+; an extra medium-area session and a free skin check once a year for Platinum+; the family-package discount, an extra large-area session and a premium after-care kit for Diamond.
- **Yearly limits.** A reward can be limited to a number of times per client in 12 months (needed for free, 0-point rewards).
- **Where clients see them.** *My account* shows the balance, the class, how much more they need to spend for the next class, the rewards catalogue and their points history. Staff notes and staff names are not shown to clients.
- **Redeeming.** Under **Points** (admin and front desk), search for the client, pick a reward and press **Redeem** twice: the first press asks to confirm. The points come off at once; a client can't go below 0. Each redemption keeps who did it, when, and the optional note.
- **Undoing.** A redemption can be undone and the points go back. The front desk can only undo its own redemptions, on the same day; the admin can undo any.
- **By hand.** Only the admin can add or take off points by hand (a birthday bonus, a correction), and a note is required.
- **Automatic corrections.** Putting a visit back from *Done*, or cancelling a package, takes back the points it earned.
- **Nothing is erased.** Every change is a row in the points ledger; mistakes are corrected with a reversing row. **Admin → Rewards** lists the latest 300 movements with the client, the reason and who made them.
- **Catalogue.** Add, edit or switch off rewards under **Admin → Rewards**. Only rewards switched on appear on the club page. Three rewards meant for members (pause, move up a plan, price lock) start switched off until memberships launch. A reward that was ever redeemed can be switched off but not deleted, so clients' history stays complete.

## Club card (QR)

Every client has a personal Club Depilaser card in **My account**: a QR code with her name, class and an 8-character member number (for example Nº 7Q4M-K2XP). She can tap **Save card as image** to keep it in her photos, like a bank QR, and show it at the desk.

At the front desk, open **Points** and either:
- type the member number (with or without the dash),
- scan the QR with a USB/Bluetooth barcode reader (it types into the same box and presses Enter), or
- press **Use the camera** and hold the card up to the computer's or tablet's camera.

Her file opens straight away with points, class and packages, ready to redeem a reward.

The picture is a fixed code, so anyone holding a copy could show it. That's why the card always shows her name for the desk to check, and the code only opens her file (it can't book, pay or redeem on its own). If she loses her phone or shares the picture, **Ask for a new number** replaces it and the old one stops working at once.

Libraries included in `public/vendor/`: qrcode-generator 1.4.4 (MIT) to draw the QR, and jsQR 1.4.0 (Apache-2.0) to read it on browsers without a built-in barcode reader.

## Phone check at sign-up

When WhatsApp is connected (Meta's API with the `codigo_acceso` template approved, `WA_TEMPLATES=custom`), creating an account takes two steps: the form, then a **4-digit code** sent to that number by WhatsApp. The account only exists once the code is right, so nobody can open accounts with numbers that aren't theirs. Codes last 10 minutes, allow 5 tries, and a new one can be asked for once a minute (5 per hour). The hidden bot field, minimum form time and per-connection limits still apply.

Without WhatsApp connected there's no way to deliver a code, so sign-up stays one step until it is. In the demo the code is always **0000**.

After creating an account, people always land on **My account** with the welcome card, even if they started on the booking page. The visit they were building stays saved, with a **Continue booking** button.

## Cancellation rule (48 hours)

Clients can cancel online only up to **48 hours** before an appointment, because treatments need preparation. The rule is shown when booking, on the confirmation page, in My account and in the tour. Inside the 48 hours the **Cancel** button stays visible but locked: tapping it explains why and offers a WhatsApp link to the clinic's phone (Admin → Settings → phone). If someone books a time less than 48 hours away, the booking page warns that it can't be cancelled. The server enforces the same rule; staff can still cancel any visit from the agenda. The number of hours is set in Admin → Hours & rules ("Online cancel up to"); sites still on the old 24-hour default move to 48 automatically.

## Welcome card and guided tour

When a client creates an account she sees her new Club Depilaser card animate in (class, name, member number), with two choices: **Show me around** or **Not now**. If she signs up in the middle of booking, the welcome waits until the booking is finished. It shows once per account on that device.

The tour dims the page and spotlights, one by one: Book now, Treatments & offers, Club Depilaser, My account, her member card, points and class, rewards, upcoming visits, and the light/dark and language buttons. On phones it opens the Menu so the links can be shown. Next/Back buttons, ← → keys and Esc work; it adapts to small and sideways phones, and it plays without animation for people who turn motion off on their device. She can replay it from **Take the tour** in the Club panel of My account.

## Top bar

The links switch to the **Menu** button whenever they wouldn't fit on one line next to the Depilaser name, measured live (so it adapts to Spanish/English, signed-in links and the cart badge) rather than at a fixed screen width.

## Home page slideshow

The top of the home page shows a slideshow. Manage it under **Admin → Slideshow**.

- **Each slide** has a picture, an optional title, text and button over it (in Spanish and English), where it links (a page of the site or any `https://` address), and optional start and end dates. Slides appear and disappear on their own on those dates.
- **Pictures.** Upload a JPG, PNG or WebP from the computer or phone; the browser shrinks it to at most 1920 pixels wide before uploading, so phone photos are fine. A wide picture (about 1600 × 700) works best. Three built-in banners come with the site. Uploaded files are kept in `data/uploads/`, next to the database, so back up the whole `data/` folder.
- **Pictures that already have text** (a designed promotion banner): untick *Show a title, text and button over the picture*; the whole picture then becomes the link.
- **Order:** use the arrows in the list. The slideshow moves on every 6 seconds, stops while someone hovers over it or uses the keyboard on it, and has pause, previous, next and dot buttons. It doesn't move on its own for visitors whose device asks for reduced motion.
- A required picture description is read out to people who can't see the picture.

## Promotions
- Admin → Treatments → Promotions: each promotion has a start and an end date. Its treatments (those whose category is the promotion's name) appear on the website on the start date and disappear after the end date. Schedule the next promotion ahead of time; it shows as "Scheduled" until it starts. Clients see "Ends in 3 days" near the end.

## WhatsApp messages
Every booking sends two WhatsApp messages through Meta's own WhatsApp Cloud API (no reseller needed):
- **Booking alert** to the owner's or front desk's phone (set in Admin → WhatsApp, up to 5 numbers).
- **Confirmation** to the client, if they leave "Send me the confirmation on WhatsApp" ticked. When the client replies, that starts a chat with the business number.
Cancellations made by a client online send a cancellation alert. Staff bookings send the alert, and send the client a confirmation only if "Send WhatsApp confirmation to the client" is ticked.
Admin → WhatsApp lists every message with its status (sent, delivered, read, failed and the reason) and clients' replies.
If WhatsApp isn't connected, bookings still work and messages are logged as "Not sent".

### Free booking alerts with CallMeBot (5 minutes, no Meta account)
CallMeBot is a free service, for personal use, that sends WhatsApp messages to **your own phone only**. It suits the booking alert to the owner's phone. It can't message clients, so client confirmations still need Meta (below).
1. On the phone that should get the alerts, open callmebot.com → "Free API WhatsApp", save the bot number shown there as a contact (it changes from time to time, so always take it from the site), and send it `I allow callmebot to send me messages`.
2. Within about 2 minutes the bot replies with an API key.
3. In Admin → WhatsApp → "Free alerts with CallMeBot", enter that phone and the key, then **Send test alert**.
Every booking and online cancellation now sends that phone an alert with the client's details and a `wa.me` link to message the client in one tap. If both CallMeBot and Meta are set up, a phone saved for CallMeBot gets its alert from CallMeBot only.
Being free and unofficial, CallMeBot has no delivery guarantee and is not meant for business use at volume. Treat it as a way to try the flow and as a backup, and move to Meta when going live.

### Try it free with Meta's test number (about 15 minutes)
1. Go to developers.facebook.com → **Create app** → type **Business**, then add the **WhatsApp** product. Meta creates a free **test number** for you. Test messages are free and need no payment method.
2. In **WhatsApp → API Setup**, copy the **Phone number ID** and click **Generate access token** (it lasts 24 hours; step 6 gives a permanent one).
3. Still in API Setup, under **To**, add and verify the phones that should receive messages (up to 5): for example the owner's phone and your own phone acting as a client.
4. Add these to the server's environment (Render: Environment tab) and restart:
   ```
   WA_TOKEN=<access token>
   WA_PHONE_ID=<phone number ID>
   ```
   In this first mode every message goes out as Meta's pre-approved **hello_world** sample. It proves the connection end to end: book an appointment and the verified phones receive it. Admin → WhatsApp → **Send a test** does the same on demand.
5. **Your own messages:** in WhatsApp Manager → **Message templates**, create three templates, category **Utility**, language **Spanish (es)**, with exactly these names and bodies:
   - `nueva_reserva`: `Nueva reserva: {{1}} reservó para el {{2}} a las {{3}} ({{4}}). Teléfono del cliente: {{5}}. Revisa la agenda en el sistema de Depilaser.`
   - `confirmacion_cita`: `Hola {{1}}, tu cita en Depilaser está confirmada para el {{2}} a las {{3}}. Tratamientos: {{4}}. Te esperamos en {{5}}. Si necesitas cambiar tu cita, responde a este mensaje.`
   - `cita_cancelada`: `Cita cancelada: {{1}} canceló su cita del {{2}} a las {{3}}. El horario vuelve a estar disponible en la agenda.`

   Approval usually takes minutes to a day. Then add `WA_TEMPLATES=custom` and restart. (Other names? Set `WA_TPL_ALERT`, `WA_TPL_CONFIRM`, `WA_TPL_CANCEL`.)
6. **Permanent token:** Business Settings → Users → **System users** → add one (Admin), assign the app and the WhatsApp account, **Generate token** with `whatsapp_business_messaging` and `whatsapp_business_management`. Replace `WA_TOKEN` with it.
7. **Delivery receipts and replies (optional):** set `WA_VERIFY_TOKEN` (any secret word) and `WA_APP_SECRET` (App settings → Basic → App secret). In WhatsApp → Configuration → Webhook, enter `https://<your-site>/api/whatsapp/webhook` and the same verify token, then subscribe to **messages**.

### Going live with the business number
- Add the business's real number in WhatsApp Manager and verify the business (Meta asks for company documents; it can take a few days). Add a payment method: each alert and confirmation is a "utility" message, about US$0.013 each in Bolivia (see the budget sheet).
- To keep using the WhatsApp Business app on the company phone, register that number through **coexistence** (the "connect existing WhatsApp Business app" option). Confirmations then come from the company number, and clients' replies appear in the app as normal chats.
- A number can't message itself, so booking alerts must go to a different phone (the owner's or the desk's personal WhatsApp).
- Swap `WA_PHONE_ID` for the real number's ID. Nothing else changes.

Other settings: `WA_COUNTRY` (default `591`, added to 8-digit local numbers), `WA_TPL_LANG` (default `es`), `WA_API_VERSION` (default `v23.0`).

## Ideas for the next version
- WhatsApp reminders 24 hours before a visit (a fourth template plus a scheduled job), to cut no-shows.
- Online deposits through Stripe or a local payment provider.
- Laser session packages, e.g. 6 sessions of underarms, with remaining sessions tracked.
- Digital consent and medical-history forms, plus a "patch test done" flag that is required before a client's first laser booking.
- Assigning specific technicians or rooms to bookings.
- A waitlist for full days, gift cards, and client reviews.
