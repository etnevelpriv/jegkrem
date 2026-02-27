A feladatot önállóan is el lehet végezni, de alapvetően vezetett feladat.

TypeScript nyelven kell elkészíteni!

Egy jégkrém-árus szeretné nyilván tartani a jégkrémek adatait.
A tárolandó adatok:
fajta: "Vanília", "Csokoládé", "Pisztácia"
ár: pozitív egész
mennyiség (liter): nemnegatív tört
Alapfeladat:
Készítsük el az adattípust!
Hosszabb távon fájlból is szeretnénk olvasni, ezért osztály helyett interface-szel dolgozzunk
Vegyünk fel tesztadatot
Konzolról olvassunk be +1 adatsort.

Projekt előkészítése:
TypeScript -> hogyan futtassuk?
tsc telepítése
tsconfig
Konzol v. böngésző?

Kódoljuk le!

Futtatásra módszer #1:
Fordítás, mint pl. C#-ban!
ts -> js -> node

Módszer #2:
tsx (TypeScript Execute)
Egyszerűbb (1 lépés), de nincs típusellenőrzés

Módszer #3:
Node-dal közvetlen futtatás
Még egyszerűbb (nem kell tsx-et telepíteni), de nem minden TS funkciót támogat
-> Erasable types


Önálló feladat:
Készíts egy JSON fájlt az interface alapján. (AI megengedett!)
Olvasd be a fájlt a program elején
A beolvasás után írd vissza
