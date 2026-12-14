---
title: Ressurstyper
weight: 2
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

DPS skal utlede medietypen fra `metadata.type`. Oppgi bare verdien i kolonnen Type. Forslaget beholder de 25 eksisterende ressurstypene og legger til `Fotografi`, `Podkast`, `Nettarkiv` og `Diskbilde`.

Elementet `type` angir ressursens form eller sjanger. Nasjonalbiblioteket bruker et eget vokabular for tillatte typer. Hver ressurstype hører inn under én medietype. En bok som er skannet til TIFF, er fortsatt en `Bok` under Tekst. Ei TIFF-fil som inneholder ett bilde fra en filmskanning, kan inngå i en `Film` under Levende bilder.

## Tekst

| Type | Beskrivelse |
|---|---|
| `Bok` | Selvstendig, sammenhengende tekst publisert som én enhet. Omfatter også e-bøker. |
| `Avis` | Periodisk publikasjon med nyhets- og aktualitetsstoff. |
| `Tidsskrift` | Periodisk publikasjon med faglig eller tematisk innhold. |
| `Artikkel` | Selvstendig tekst publisert som del av en større publikasjon. |
| `Småtrykk` | Kort trykksak uten periodisitet eller bokstruktur. Omfatter også tilsvarende materiale som er født digitalt. |
| `Brev` | Individuell skriftlig kommunikasjon mellom avsender og mottaker. |
| `Epost` | Elektronisk skriftlig kommunikasjon sendt via e-postsystem. Brukes om enkeltmeldinger og samlinger av meldinger som bevares som én ressurs, med eventuelle vedlegg. |
| `Manuskript` | Utkast eller ferdig manuskript. Omfatter også manuskriptet til et verk som senere er utgitt. |
| `Musikkmanuskript` | Manuskript som primært består av musikalsk notasjon. Omfatter også ferdige håndskrevne partiturer. |
| `Noter` | Musikalsk notasjon utgitt som noter eller partitur beregnet for framføring. |
| `Programrapport` | Rapport som beskriver innhold eller gjennomføring av program. |
| `Programstatistikk` | Dokument med statistisk materiale knyttet til programproduksjon eller -bruk. |

Bruk `Programstatistikk` for en skannet rapport med programstatistikk. Avleveres datagrunnlaget for rapporten som et selvstendig datasett, brukes `Datasett`.

## Bilder

| Type | Beskrivelse |
|---|---|
| `Bilde` | Visuell framstilling, for eksempel en tegning, illustrasjon eller et maleri, som ikke dekkes av en mer spesifikk type. |
| `Fotografi` | Stillbilde framstilt ved en analog eller digital fotografisk prosess, der det er selve fotografiet som skal bevares. |
| `Kart` | Grafisk framstilling av geografiske områder eller romlige forhold. |
| `Plakat` | Visuell framstilling beregnet for oppslag, formidling eller annonsering. |
| `Postkort` | Trykt eller digitalt postkort, vanligvis med bilde og plass til en kort melding. |
| `Referansemateriale` | Visuelt materiale brukt som støtte eller dokumentasjon. |

Hvilken type som skal brukes for et fotografi av et maleri, avhenger av hva som skal bevares. Bruk `Bilde` ved digitalisering av maleriet, `Fotografi` når fotografiet skal bevares som et selvstendig verk, og `Referansemateriale` når bildet dokumenterer maleriets tilstand. Et postkort med et fotografi registreres som `Postkort` når det er postkortet som skal bevares.

## Lyd

| Type | Beskrivelse |
|---|---|
| `Lydbok` | Innlesning eller lydteknisk versjon av et litterært verk. |
| `Musikk` | Lydopptak med primært musikalsk innhold. |
| `Radio` | Lydinnhold produsert for radiosending eller -distribusjon. Omfatter enkeltprogrammer, originale programproduksjoner og sammenhengende opptak av sendinger. |
| `Dokumentasjonslyd` | Lydopptak som dokumenterer hendelser, personer, ytringer, fenomener eller miljøer. Brukes også for andre taleopptak og lydopptak der innholdet ikke er vurdert og en mer spesifikk type ikke kan angis. |
| `Podkast` | Enkeltepisode eller serie produsert for distribusjon som podkast. |

Når vi vet at et program opprinnelig er produsert for radio, brukes `Radio` også når programmet senere distribueres som podkast.

## Levende bilder

| Type | Beskrivelse |
|---|---|
| `Film` | Spillefilm, kortfilm, dokumentarfilm, amatørfilm og annet materiale med levende bilder. Brukes også når innholdet ikke er vurdert og en mer spesifikk type ikke kan angis. |
| `Fjernsyn` | Audiovisuelt innhold produsert for fjernsynsdistribusjon. Omfatter enkeltprogrammer, originale programproduksjoner og sammenhengende opptak av sendinger. |

En enkeltvideo fra nettet hører under Levende bilder også når kommentarer og undertekster følger med. Bruk `Fjernsyn` for kjente fjernsynsproduksjoner og `Film` når det ikke finnes en mer spesifikk type. Ved innhøsting der også nettsidene rundt videoen skal bevares som del av nettkonteksten, brukes `Nettarkiv`.

## Strukturerte data

| Type | Beskrivelse |
|---|---|
| `Datasett` | Systematisk organisert samling av data for bearbeiding, utveksling, analyse eller gjenfinning. Omfatter strukturerte og semistrukturerte data. |
| `Database` | Det samlede innholdet i en database som skal bevares som en helhet, med struktur og relasjoner der det er relevant. |

Et uttrekk fra en katalog som skal bevares som et selvstendig forskningsdatasett, registreres som `Datasett`. Skal hele databasen bevares, brukes `Database`. Dette gjelder selv om begge leveres som CSV-filer. Et forskningskorpus kan defineres ved hjelp av utvalgskriterier, annotasjoner og varige identifikatorer som viser til ressurser som bevares hver for seg.

## Nettarkiv

| Type | Beskrivelse |
|---|---|
| `Nettarkiv` | Nettressurser som er høstet inn sammen med konteksten de inngår i på nettet. Omfatter blant annet domeneinnhøsting, selektiv innhøsting og innhøsting knyttet til temaer eller hendelser. |

For en avis eller et datasett som er hentet enkeltvis fra et nettsted, brukes henholdsvis `Avis` og `Datasett`.

## Sammensatt digitalt materiale

Medietypen omfatter materiale som bevares samlet fordi den opprinnelige organiseringen, sammenhengen eller relasjonene mellom delene har betydning. Innholdet kan være sammensatt eller ennå ikke vurdert.

| Type | Beskrivelse |
|---|---|
| `Diskbilde` | Digital avbildning av den logiske eller fysiske strukturen og innholdet på en databærer, bevart som en selvstendig ressurs. |

Når en CD-ROM skal bevares som en avbildning av bæreren, kan `Diskbilde` brukes. Når det er en utgitt bok som skal bevares og ISO-fila er den tekniske representasjonen av boka, brukes `Bok`.

[Diskbilder i personarkiv](/nb/docs/reference/sip/1.1/personal-archives/)
