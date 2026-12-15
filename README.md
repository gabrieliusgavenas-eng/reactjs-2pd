# Receptinė · praktinė užduotis Nr. 2

„Receptinė“ yra React programėlė. Joje galima užsiregistruoti, prisijungti, naršyti receptus ir išsaugoti mėgstamiausius. Receptų puslapiai pasiekiami tik prisijungus. Kiekviena paskyra turi savo mėgstamiausių sąrašą.

## Naudotos versijos

- Node.js 24.15.0 ir npm 11.12.1
- React 19.3.1
- Vite 8.4.1
- React Router DOM 6.30.6
- json-server 0.17.4

## Paleidimas

Projekto aplanke įdiekite priklausomybes:

```powershell
npm.cmd ci
```

Pirmame „PowerShell“ skirtuke paleiskite duomenų serverį:

```powershell
npx.cmd json-server --watch db.json --host 127.0.0.1 --port 3001
```

Antrame „PowerShell“ skirtuke, tame pačiame projekto aplanke, paleiskite programėlę:

```powershell
npm.cmd run dev
```

Naršyklėje atidarykite `http://localhost:5173` arba terminale prie `Local` nurodytą adresą. Receptai ir nuotraukos įkeliami iš „DummyJSON“, todėl jiems reikia interneto ryšio.

## Demonstracinės paskyros

| Vardas | El. paštas | Mokomasis slaptažodis |
| --- | --- | --- |
| Rūta | `ruta@example.test` | `ruta-demo` |
| Matas | `matas@example.test` | `matas-demo` |

`db.json` saugo mokomąsias paskyras ir mėgstamiausių įrašus. Registruodamiesi naudokite išgalvotus duomenis.

## Kaip patikrinti

1. Atsijungę atidarykite `/dashboard`. Programėlė turi nukreipti į `/login`.
2. Prisijunkite kaip Rūta. Patikrinkite, ar rodoma po penkis receptus ir ar paspaudus pavadinimą atsidaro išsami peržiūra.
3. Išsaugokite receptą, atidarykite „Mėgstamiausi“ ir perkraukite puslapį. Receptas turi likti sąraše.
4. Atsijunkite ir prisijunkite kaip Matas. Rūtos išsaugotas receptas Mato sąraše neturi būti rodomas.
5. Vėl prisijunkite kaip Rūta, pašalinkite receptą ir perkraukite puslapį. Pašalintas receptas neturi grįžti.