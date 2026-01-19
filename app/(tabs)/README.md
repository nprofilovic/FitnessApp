🏋️ FitnessApp – Trenutno stanje i sledeći koraci
Ovaj projekat je Expo + React Native aplikacija za praćenje treninga, napretka i ishrane, uz Redux za globalno stanje i trajno čuvanje podataka.

1. Trenutna arhitektura
Platforma: Expo (React Native)

Navigacija: Expo Router (app/ folder, (tabs) layout)

State management: Redux Toolkit + trajno čuvanje stanja

Persistencija: AsyncStorage + Redux persist za čuvanje korisničkih podataka.
​

Struktura projekta (bitni delovi)
app/

app/_layout.js – root layout, Redux provider + persist gate, Stack.

app/(tabs)/_layout.js – bottom tabs (Home, Workout, Progress, Nutrition, Profile).

app/(tabs)/index.js – Home ekran.

app/(tabs)/workout.js – lista trening programa.

app/(tabs)/progress.js – napredak, streak, dugme ka istoriji treninga.

app/(tabs)/nutrition.js – kalorije, makroi, voda, lista obroka, link ka dodavanju obroka.

app/(tabs)/profile.js – profil, postavke, logout.

app/workout-detail.js – detalji izabranog trening programa (lista vežbi).

app/exercise-tracking.js – ekran praćenja treninga (setovi, ponavljanja, odmor).

app/workout-history.js – istorija završenih treninga.

app/add-meal.js – forma za dodavanje obroka.

src/

src/redux/store.js – konfigurisan Redux store + Redux persist (AsyncStorage).

src/redux/slices/

userSlice.js – korisnički podaci i fitness podešavanja.

workoutSlice.js – trenutni trening, istorija treninga.

nutritionSlice.js – kalorijski ciljevi, makroi, voda, obroci.

progressSlice.js – ukupno treninga, streak, težina, merenja.

src/data/exercises.js – definisani programi treninga (upperBody, lowerBody, fullBody, hiit) sa vežbama.

src/styles/colors.js – paleta boja, spacing, border radius, tipografija.

2. Implementirane funkcionalnosti
Trening (Workout)
Lista programa: Upper Body, Lower Body, Full Body, HIIT.

Ekran detalja programa:

prikaz naziva, trajanja, nivoa, broja vežbi;

numerisana lista vežbi sa setovima, ponavljanjima, grupom mišića i opremom.

Ekran praćenja treninga:

pokazatelj napretka (vježba X od Y);

prikaz trenutne vežbe, grupe mišića, seta i ponavljanja;

unos težine i broja ponavljanja po setu;

timer za odmor između setova (sekunde se odbrojavaju);

završetak seta, prelazak na sledeći set ili sledeću vežbu;

završetak treninga uz potvrdu i povećavanje ukupnog broja treninga.

Istorija treninga (Workout History)
Ekran sa listom završenih treninga.

Svaki unos prikazuje:

naziv treninga,

datum/vreme starta,

broj vežbi,

simulirano trajanje (placeholder),

prvih nekoliko vežbi u treningu.

Povezan je sa:

Home ekranom (kartica sa linkom „Istorija treninga“),

Progress ekranom (dugme „Pogledaj istoriju treninga“).

Ishrana (Nutrition)
Dnevni kalorijski cilj i trenutno unete kalorije.

Makro barovi za:

proteine,

masti,

ugljikohidrate.

Praćenje vode:

prikaz uneseno / cilj čaša,

dugme „Dodaj čašu vode“.

Dodavanje obroka:

ekran za unos naziva, kalorija, proteina, masti i ugljikohidrata;

obrok se čuva u Redux-u i utiče na kalorije i makroe;

na Nutrition ekranu se prikazuje lista obroka sa makroima i kalorijama.

Napredak (Progress)
Prikaz:

ukupnog broja treninga,

trenutnog streak-a (uzastopni dani).

Lista statičkih dostignuća (badge-ova) kao početak gamifikacije.

Dugme za otvaranje istorije treninga.

Profil (Profile)
Prikaz: avatar (inicijal imena), ime, email (ili default vrednosti).

Lista postavki (cilj, nivo, notifikacije, jezik, opšte postavke).

Logout akcija koja resetuje korisnički state.

Persistencija podataka
Korišćen je AsyncStorage kao storage sloj za Redux persist, što omogućava da se korisnički podaci zadrže nakon zatvaranja aplikacije.
​

Persistuju se sledeći delovi state-a:

user,

workout,

nutrition,

progress.

3. Sledeće faze (predlog roadmap-a)
Faza 2 – Analitika i vizuelni napredak
Dodati grafikone:

težina (line chart po danima),

kalorije (bar chart po danima),

broj treninga nedeljno.

Vizuelni prikaz napretka po vežbi (npr. max težina u bench press-u).

Faza 3 – Onboarding i profil
Onboarding wizard:

cilj (mršavljenje, masa, snaga),

nivo (početnik, srednji, napredni),

dostupna oprema,

vreme dostupno za trening.

Izračunavanje preporučenog kalorijskog unosa i makro ciljeva na osnovu cilja i parametara.

Faza 4 – Autentifikacija i backend
Dodati sistem prijave/registracije:

email + lozinka (npr. Firebase Auth),

opcioni social login (Google, Apple).

Sinhronizacija podataka sa backend-om:

korisnički profil,

istorija treninga,

ishrana/obroci.

Faza 5 – UX/UI polish
Dodavanje animacija (screen transitions, progress bar animacije).

Poboljšanje dizajna kartica i tipografije.

Light/dark tema (preklopnik u postavkama).

4. Kako nastaviti u nekom budućem chatu
Kada nastaviš rad:

Napomeni da:

projekt je Expo + React Native sa Expo Router-om,

Redux Toolkit + Redux persist su već podešeni,

postoje ekrani za workout tracking, istoriju treninga, ishranu, napredak i profil,

state se čuva u AsyncStorage.

Navedi da želiš da nastaviš npr. od:

implementacije grafikona napretka,

onboarding procesa i postavki ciljeva,

autentifikacije i backend integracije.

Ovaj README je dovoljno detaljan da bilo koja buduća sesija može odmah nastaviti razvoj bez ponovnog objašnjavanja dosadašnjeg rada.
​