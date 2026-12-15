---
title: Krav til metadata
weight: 4
aliases:
  - /docs/reference/descriptive-metadata/
  - /docs/dps/api/submission/metadata/
  - /docs/dps/reference/descriptive-metadata/
---

Nasjonalbiblioteket krever at du leverer en metadatafil i informasjonspakka (SIP) og et sett med deskriptive metadata via innleverings-API-et.
DPS indekserer metadataene du leverer via API-et, slik at ressursen blir søkbar.

Metadatakravene bygger på [Dublin Core](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/), en internasjonal ISO-standard som er mye brukt innen arkiv, bibliotek og digitale samlinger. 
Dublin Core-standarden ble valgt fordi den er relativt enkel å forstå, lett å implementere, og er både fleksibel og utvidbar. 
Standarden er supplert med attributter i feltene for å gjøre metadataene mer strukturerte.

De fleste metadataelementene er valgfrie, men det oppfordres til å fylle dem ut så grundig som mulig. 
Dette gir bedre søkbarhet og forståelse av ressursene – også i et langtidsperspektiv.

## Generelle retningslinjer for bruk av standarder
- Tegnsetting for utfylling av felter følger [UTF-8](https://snl.no/UTF-8).
- [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) brukes som standard for å angi språk når attributt `lang` brukes.
- [ISO 8601-2](https://www.iso.org/obp/ui/en/#iso:std:iso:8601:-2:ed-1:v1:en) brukes som standard for angivelse av tid/dato.
- [ISO 3166-1 alpha-2](https://www.iso.org/obp/ui/en/#iso:std:iso:3166:-1:ed-4:v1:en) brukes for angivelse av land.

## Beskrivelse av ressursen {#metadataelementer}

Metadataene skal beskrive **det konkrete bevaringsobjektet i pakken**. Opplysninger om verket, samlingen eller et annet overordnet objekt er relevante, men ikke tilstrekkelige alene. Suppler med opplysninger om eksemplar, versjon, bearbeiding eller innholdsdel, slik at brukere kan forstå hva pakken bevarer og skille den fra lignende pakker uten å hente ut filene. En meningsbærende tittel kan bidra til dette. Se [eksempler på ressursbeskrivelser](/nb/docs/understanding/metadata-management/core-metadata/#hva-beskriver-kjernemetadataene).

Når du oppretter en innlevering, må du fylle ut disse fire feltene i `metadata` for alle ressurser.

Skriv de norske verdiene slik de står i vokabularet. Se [validering ved innlevering](/nb/docs/reference/api/#nb-sip-11).

| Felt | Krav | Kardinalitet | Beskrivelse |
|---|---|---|---|
| `type` | MÅ | 1..1 | Ressurstype |
| `title` | MÅ | 1..1 | Ressursens tittel |
| `identifier` | MÅ | 1..n | Identifikatorer for ressursen, hver med `type` og `value` |
| `digitalOrigin` | MÅ | 1..1 | `Født digitalt` eller `Digitalisert` |

**Når må du oppgi en kilde?**

Kravet til `source` avhenger av verdien i `digitalOrigin`.

- `Digitalisert` – Du MÅ oppgi minst én kilde.
- `Født digitalt` – Det er valgfritt å oppgi en kilde. Du BØR oppgi kilden når det er relevant.

Følgende krav gjelder for hver kilde du oppgir.

| Felt | Krav | Kardinalitet | Beskrivelse |
|---|---|---|---|
| `source[].medium` | MÅ | 1..1 per kildeobjekt | Kildemedium |
| `source[].identifier` | BØR når identifikator er tilgjengelig | 0..n per kildeobjekt | Liste over identifikatorer med `type` og `value` |
| `source[].description` | KAN | 0..1 per kildeobjekt | Kort beskrivelse i fritekst |
| `source[].uri` | KAN | 0..1 per kildeobjekt | Lenke til mer informasjon om kildeobjektet |

### Type

| Navn         | **Type**                                                                                                                        |
|:-------------|:--------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Form/sjanger på ressursen. Nasjonalbiblioteket bruker et eget vokabular for tillatte typer. Vokabularet har kun norske verdier. |
| Krav         | MÅ                                                                                                                              |
| Kardinalitet | 1..1                                                                                                                            | 


> [!NOTE]
> Vi ønsker innspill på dette vokabularet. Det vil være muligheter for å få lagt til flere gyldige typer ved behov.
> 


DPS utleder medietypen fra `metadata.type`. Oppgi bare verdien i kolonnen Type. Versjon 1.1 beholder de 25 eksisterende ressurstypene og legger til `Fotografi`, `Podkast`, `Nettarkiv` og `Diskbilde`.

Elementet `type` angir ressursens form eller sjanger. Nasjonalbiblioteket bruker et eget vokabular for tillatte typer. Hver ressurstype hører inn under én medietype. En bok som er skannet til TIFF, er fortsatt en `Bok` under Tekst. Ei TIFF-fil som inneholder ett bilde fra en filmskanning, kan inngå i en `Film` under Levende bilder.

#### Tekst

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

#### Bilder

| Type | Beskrivelse |
|---|---|
| `Bilde` | Visuell framstilling, for eksempel en tegning, illustrasjon eller et maleri, som ikke dekkes av en mer spesifikk type. |
| `Fotografi` | Stillbilde framstilt ved en analog eller digital fotografisk prosess, der det er selve fotografiet som skal bevares. |
| `Kart` | Grafisk framstilling av geografiske områder eller romlige forhold. |
| `Plakat` | Visuell framstilling beregnet for oppslag, formidling eller annonsering. |
| `Postkort` | Trykt eller digitalt postkort, vanligvis med bilde og plass til en kort melding. |
| `Referansemateriale` | Visuelt materiale brukt som støtte eller dokumentasjon. |

Hvilken type som skal brukes for et fotografi av et maleri, avhenger av hva som skal bevares. Bruk `Bilde` ved digitalisering av maleriet, `Fotografi` når fotografiet skal bevares som et selvstendig verk, og `Referansemateriale` når bildet dokumenterer maleriets tilstand. Et postkort med et fotografi registreres som `Postkort` når det er postkortet som skal bevares.

#### Lyd

| Type | Beskrivelse |
|---|---|
| `Lydbok` | Innlesning eller lydteknisk versjon av et litterært verk. |
| `Musikk` | Lydopptak med primært musikalsk innhold. |
| `Radio` | Lydinnhold produsert for radiosending eller -distribusjon. Omfatter enkeltprogrammer, originale programproduksjoner og sammenhengende opptak av sendinger. |
| `Dokumentasjonslyd` | Lydopptak som dokumenterer hendelser, personer, ytringer, fenomener eller miljøer. Brukes også for andre taleopptak og lydopptak der innholdet ikke er vurdert og en mer spesifikk type ikke kan angis. |
| `Podkast` | Enkeltepisode eller serie produsert for distribusjon som podkast. |

Når vi vet at et program opprinnelig er produsert for radio, brukes `Radio` også når programmet senere distribueres som podkast.

#### Levende bilder

| Type | Beskrivelse |
|---|---|
| `Film` | Spillefilm, kortfilm, dokumentarfilm, amatørfilm og annet materiale med levende bilder. Brukes også når innholdet ikke er vurdert og en mer spesifikk type ikke kan angis. |
| `Fjernsyn` | Audiovisuelt innhold produsert for fjernsynsdistribusjon. Omfatter enkeltprogrammer, originale programproduksjoner og sammenhengende opptak av sendinger. |

En enkeltvideo fra nettet hører under Levende bilder også når kommentarer og undertekster følger med. Bruk `Fjernsyn` for kjente fjernsynsproduksjoner og `Film` når det ikke finnes en mer spesifikk type. Ved innhøsting der også nettsidene rundt videoen skal bevares som del av nettkonteksten, brukes `Nettarkiv`.

#### Strukturerte data

| Type | Beskrivelse |
|---|---|
| `Datasett` | Systematisk organisert samling av data for bearbeiding, utveksling, analyse eller gjenfinning. Omfatter strukturerte og semistrukturerte data. |
| `Database` | Det samlede innholdet i en database som skal bevares som en helhet, med struktur og relasjoner der det er relevant. |

Et uttrekk fra en katalog som skal bevares som et selvstendig forskningsdatasett, registreres som `Datasett`. Skal hele databasen bevares, brukes `Database`. Dette gjelder selv om begge leveres som CSV-filer. Et forskningskorpus kan defineres ved hjelp av utvalgskriterier, annotasjoner og varige identifikatorer som viser til ressurser som bevares hver for seg.

#### Nettarkiv

| Type | Beskrivelse |
|---|---|
| `Nettarkiv` | Nettressurser som er høstet inn sammen med konteksten de inngår i på nettet. Omfatter blant annet domeneinnhøsting, selektiv innhøsting og innhøsting knyttet til temaer eller hendelser. |

For en avis eller et datasett som er hentet enkeltvis fra et nettsted, brukes henholdsvis `Avis` og `Datasett`.

#### Sammensatt digitalt materiale

Medietypen omfatter materiale som bevares samlet fordi den opprinnelige organiseringen, sammenhengen eller relasjonene mellom delene har betydning. Innholdet kan være sammensatt eller ennå ikke vurdert.

| Type | Beskrivelse |
|---|---|
| `Diskbilde` | Digital avbildning av den logiske eller fysiske strukturen og innholdet på en databærer, bevart som en selvstendig ressurs. |

Når en CD-ROM skal bevares som en avbildning av bæreren, kan `Diskbilde` brukes. Når det er en utgitt bok som skal bevares og ISO-fila er den tekniske representasjonen av boka, brukes `Bok`.

**Eksempel:**
```json
{
  "type": "Bilde"
}
```

### Identifier

| Navn         | **Identifier**                                                                                                     |
|:-------------|:-------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Identifikatorer (type ID + ID/verdi). <br>Attributt `type` og `value` MÅ brukes for å definere type identifikator. |
| Krav         | MÅ                                                                                                                 |
| Kardinalitet | 1..n                                                                                                               |

**Retningslinjer for bruk:**

Det MÅ defineres type identifikator. 
Bruk av `type`-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform). 

Eksempler på identifikatortyper kan være URN, PID, URI til post i en katalog/metadatasystem, dokID, hefteID, eksemplarnummer, ISBN, ISSN, ISMN, ISNI, DOI, plateetikett etc. 

**Eksempler:**
```json
{
  "identifier": [
    {
      "type": "URN",
      "value": "URN:NBN:no-nb_digifoto_20220311_00191_NB_PE_VM_M_05_09_01_036"
    },
    {
      "type": "bilde-id",
      "value": "NB_PE_VM_M_05_09_01_036"
    },
    {
      "type": "strekkode",
      "value": "POEL00003975"
    }
  ]
}
```

### Title

| Navn         | **Title**                                                                                                                                                                   |
|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Navn gitt til ressursen. Der tittel mangler er anbefalt praksis å gi ressursen en “meningsbærende” tittel. <br> Attributt `lang` BØR brukes for å definere tittelens språk. |
| Krav         | MÅ                                                                                                                                                                          |
| Kardinalitet | 1..1                                                                                                                                                                        |

**Retningslinjer for bruk:**

Alle pakker MÅ ha en tittel.

En del ressurser har allerede en forhåndsdefinert tittel, som bøker, tidsskrift, artikler, malte verk, kunstfoto osv. 
Der tittel mangler er anbefalt praksis å konstruere en meningsbærerende tittel for ressursen. 
Med meningsbærende menes noe som gir mening for gjenkjennelse og identifikasjon av ressursen (navn som gir mening for avleverer). 

Tittelens språk bør angis med språkkode i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) med `lang`-attributten. 

**Eksempler:**
```json
{
  "title": {
    "value": "Ola og Kari på fisketur i Rondane",
    "lang": "nor"
  }
}
```
```json
{
  "title": {
    "value": "Negativopptak fra juni 1972 [bilde 394]",
    "lang": "nor"
  }
}
```
```json
{
  "title": {
    "value": "20131007.jpg"
  }
}
```

### Alternative

| Navn         | **Alternative**                                                                                                                                                            |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Alternativ tittel (originaltittel, undertittel etc). <br>Attributt `type` MÅ brukes for å definere type tittel. <br> Attributt `lang` BØR brukes for å definere språkkode. |
| Krav         | BØR                                                                                                                                                                        |
| Kardinalitet | 0..n                                                                                                                                                                       |

**Retningslinjer for bruk:**

Dette elementet gir mulighet for å oppgi flere titler, for eksempel titler på andre språk, arbeidstitler, etc.

For å bedre muligheter for søk på tittel anbefales det å legge til alternativ tittel der tittelen inneholder tall og/eller spesialtegn, eller der tall opprinnelig er skrevet som tekst. 

Den alternative tittelen MÅ ha en type, for å beskrive hva slags type tittel som oppgis. 
Bruk av `type`-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform).

Tittelens språk bør angis med språkkode i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) med `lang`-attributten.

**Eksempel:**
```json
{
  "alternative": [
    {
      "type": "originaltittel",
      "value": "Ola and Kari on fishing trip in Rondane",
      "lang": "eng"
    }
  ]
}
```

### Creator

| Navn         | **Creator**                                                                                                                                                                                                                                                                                                                                   |
|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Navn/korporasjon som opptrer i sentral rolle (forfatter, komponist, filmregissør, fotograf, etc.). <br>Attributt `role` BØR brukes for å definere rolle. <br>Attributt `type` BØR brukes for å angi type. Tillatte typer: `person`, `korporasjon`, `konferanse`, `standardtittel`. <br>Attributt `authority` BØR brukes for å angi autoritet. |
| Krav         | BØR                                                                                                                                                                                                                                                                                                                                           |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                                                                                                          |

**Retningslinjer for bruk:**

Det anbefales å referere til autoritetsregistre når relevante registre finnes, både for personnavn og korporasjoner. 
Det må oppgis hvilket autoritetsregister som er benyttet. 
Et eksempel på autoritetsregister er [Felles autoritetsregister for personer og korporasjoner](https://bibliotekutvikling.no/kunnskapsorganisering/vokabularer-utkast/felles-autoritetsregister-for-personer-og-korporasjoner/).

Creator identiseres i tillegg ved å skrives ut i sin fulle form ("etternavn, navn" eller "korporasjonsnavn"). 
Fødselsår - dødsår kan legges til bak navnet i parentes. 
Eksempler: 
*Nesbø, Jo (1960-  ), Shakespeare, William (1564-1616)*. 

`type` bruke til å spesifisere om det er snakk om personnavn eller korporasjon. 
Dette er løst på ulike måter i ulike metadatakataloger og autoritetsregistre.
Foreløpig er de følgende verdiene tillat for angivelse av navn/korporasjon (type), men det er mulig å få lagt til flere typer ved behov: 

- `person`
- `korporasjon`
- `konferanse`
- `standardtittel`  (traktat, kontrakt).  

Det bør oppgis hvilken rolle (role) navn/korporasjoner har med `role`-attributtet. 
Eksempler på roller er: 
forfatter, komponist, filmregissør, fotograf, skaper etc. 

Bruk av role-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform). 

Forklaring til bruk av *authority*-informasjon: 
- `source`: Navnet på autoritetsregisteret verdien er hentet fra, oppgitt som en tekststreng.
- `code`: En unik identifikator for autoriteten i registeret, ofte i form av en tall- eller alfanumerisk kode.
- `uri`: En entydig lenke (URI) som peker til autoritetsoppføringen verdien er hentet fra.

**Eksempler:**
```json
{
  "creator": [
    {
      "name": "Marek, Václav (1908-1994)",
      "type": "person",
      "role": "fotograf",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "90169632",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG90169632"
      }
    }
  ]
}
```
```json
{
  "creator": [
    {
      "name": "Shakespeare, William (1564-1616)",
      "type": "person",
      "role": "forfatter",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "9016555",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG9016555"
      }
    }
  ]
}
```

### Contributor

| Navn         | **Contributor**                                                                                                                                                                                                                                                                                                             |
|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Navn som opptrer i sentral rolle (illustratør, fotograf, medforfatter). <br>Attributt `role` BØR brukes for å definere rolle. <br>Attributt `type` BØR brukes for å angi type autoritet. Tillatte typer: `person`, `korporasjon`, `konferanse`, `standardtittel`.<br>Attributt `authority` BØR brukes for å angi autoritet. |
| Krav         | BØR                                                                                                                                                                                                                                                                                                                         |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                                                                                        |

**Retningslinjer for bruk:**

Det anbefales å referere til autoritetsregistre når relevante registre finnes, både for personnavn og korporasjoner. 
Det må oppgis hvilket autoritetsregister som er benyttet. 
Et eksempel på autoritetsregister er [Felles autoritetsregister for personer og korporasjoner](https://bibliotekutvikling.no/kunnskapsorganisering/vokabularer-utkast/felles-autoritetsregister-for-personer-og-korporasjoner/).

Contributor identiseres i tillegg ved å skrives ut i sin fulle form (navn, etternavn/korporasjon). 
Fødselsår - dødsår kan legges til bak navnet i parentes. 
Eksempler: 
*Nesbø, Jo (1960-  ), Shakespeare, William (1564-1616)*. 

Det bør oppgis om det er snakk om personnavn eller korporasjon. 
Dette er løst på ulike måter i ulike metadatakataloger og autoritetsregistre.
Foreløpig er disse verdiene tillat for angivelse av navn/korporasjon (type), men det er mulig å få lagt til flere typer ved behov: 

- `person`
- `korporasjon`
- `konferanse`
- `standardtittel`  (traktat, kontrakt).  

Det bør oppgis hvilken rolle (role) navn/korporasjoner har. 
Eksempler på roller er: bidragsyter, avbildet, illustratør, modell, redaktør, designer etc.  

Bruk av `role`-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform). 

Forklaring til bruk av *authority*-informasjon: 
- `source`: Navnet på autoritetsregisteret verdien er hentet fra, oppgitt som en tekststreng.
- `code`: En unik identifikator for autoriteten i registeret, ofte i form av en tall- eller alfanumerisk kode.
- `uri`: En entydig lenke (URI) som peker til autoritetsoppføringen verdien er hentet fra.


**Eksempler:**
```json
{
  "contributor": [
    {
      "role": "avbildet",
      "type": "person",
      "name": "Nordmann, Ola"
    },
    {
      "role": "avbildet",
      "name": "Nordmann, Kari"
    }
  ]
}
```

```json
{
  "contributor": [
    {
      "role": "illustratør",
      "type": "person",
      "name": "Solberg, Erna",
      "authority": {
        "source": "Kulturnav",
        "code": "e762d909-5cce-4d2b-892b-258272514fde",
        "uri": "https://kulturnav.org/e762d909-5cce-4d2b-892b-258272514fde"
      }
    }
  ]
}
```

### Publisher

| Navn         | **Publisher**                                                                                                                                                                                                                                                              |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Navn som opptrer i sentral rolle (entiteten som har publisert ressursen). <br> Attributt `type` BØR brukes for å definer type autoritet. Tillatte typer: `person`, `korporasjon`, `konferanse`, `standardtittel`<br>Attributt `authority` BØR brukes for å angi autoritet. |
| Krav         | BØR                                                                                                                                                                                                                                                                        |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                                       |

**Retningslinjer for bruk:**

Det anbefales å bruke autoritetsregister når relevante registre finnes. 
Hvis et autoritetsregister brukes, MÅ det oppgis hvilket register det er. 
Det BØR oppgis hvilken type autoritet det er (type): 

- `person`
- `korporasjon`
- `konferanse`
- `standardtittel`  (traktat, kontrakt).  

Ved bruk av autoritetsregister bør utgiver i tillegg skrives ut i sin fulle form. 

Forklaring til bruk av *authority*-informasjon: 
- `source`: Navnet på autoritetsregisteret verdien er hentet fra, oppgitt som en tekststreng.
- `code`: En unik identifikator for autoriteten i registeret, ofte i form av en tall- eller alfanumerisk kode.
- `uri`: En entydig lenke (URI) som peker til autoritetsoppføringen verdien er hentet fra.

**Eksempel:**
```json
{
  "publisher": [
    {
      "name": "Nasjonalbiblioteket",
      "type": "korporasjon",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "90362181",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG90362181"
      }
    }
  ]
}
```

### Spatial

| Navn         | **Spatial**                                                                                                                                                                                                                                                                                                  |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Relevante stedsnavn for ressursen. Kan referere til geografiske steder som land, regioner og byer som har betydning for ressursen. <br> Det BØR angis `type` for hvilket sted som oppgis.<br>Attributt `authority` BØR brukes for å angi autoritet. |
| Krav         | BØR                                                                                                                                                                                                                                                                                                          |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                                                                         |

**Retningslinjer for bruk:**

- Bruk [ISO 3166-1 alpha-2](https://www.iso.org/obp/ui/en/#iso:std:iso:3166:-1:ed-4:v1:en) for angivelse av land. Landkoden skal stå i parentes etter landnavnet (f.eks. Norge (NO)).

Vi anbefaler bruk av stedsnavstjenester/registre for angivelse av norske stedsnavn. 
Et eksempel er [Sentralt stedsnavnregister](https://www.kartverket.no/api-og-data/stedsnavndata) (SSR) fra kartverket. Hvis et register brukes, MÅ det oppgis i `authority` hvilket register det er.  

Ved bruk av autoritetsregistre for å angi Spatial, bør man skrive plassering/navn i sin fulle form i tillegg. 
Brukes ikke register, skrives plassering/navn fortrinnsvis land;region/fylke;kommune;sted;gate;. 

Det er mulig å oppgi koordinater i form av lengde- og breddegrader. 
Det skal brukes på denne måten: 
`latitude`=61.85401 `longitude`=9.80856

Eksempler på `type` sted kan være utgiversted, innspillingssted, handlingssted, trykkested, fødested osv. 
Bruk av `type`-attributt her bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform).  

Forklaring til bruk av *authority*-informasjon: 
- `source`: Navnet på autoritetsregisteret verdien er hentet fra, oppgitt som en tekststreng.
- `code`: En unik identifikator for autoriteten i registeret, ofte i form av en tall- eller alfanumerisk kode.
- `uri`: En entydig lenke (URI) som peker til autoritetsoppføringen verdien er hentet fra.

**Eksempel:**
```json
{
  "spatial": [
    {
      "name": "Norge (NO);Innlandet;Stor-Elvdal;Rondane gjestegård",
      "type": "Avbildet sted",
      "authority": {
        "source": "Kulturnav",
        "code": "1031636c-0717-4d12-8895-fb88a7d4e952",
        "uri": "http://kulturnav.org/1031636c-0717-4d12-8895-fb88a7d4e952"
      },
      "coordinateReferenceSystem": "EPSG:4326",
      "latitude": 61.788453,
      "longitude": 10.224725
    },
    {
      "name": "Norge (NO);Innlandet;Lillehammer;Lillehammer"
    },
    {
      "name": "Norge (NO); Oslo",
      "type": "Utgiversted"
    }
  ]
}
```

### Date

| Navn         | **Date**                                                                                                                                                                                                                                  |
|:-------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Relevante datoer for ressursen (for eksempel utgivelses-, copyright-, opprettelse-/digitaliseringsdato etc. med type). <br> Attributt `type` MÅ brukes for å definere type dato. |
| Krav         | BØR                                                                                                                                                                                                                                       |
| Kardinalitet | 0..n                                                                                                                                                                                                                                      |

**Retningslinjer for bruk:**

Det må angis type årstall + årstall/verdi. 
[ISO 8601-2](https://www.iso.org/obp/ui/en/#iso:std:iso:8601:-2:ed-1:v1:en) brukes som standard.  

Bruk av `type`-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform). 

**Eksempler:**
```json
{
  "date": [
    {
      "type": "motivdato",
      "value": "1938"
    },
    {
      "type": "digitalisert",
      "value": "2022-03-05T14:28:12+02:00"
    },
    {
      "type": "publisert",
      "value": "2022-03-12"
    }
  ]
}
```

### Language

| Navn         | **Language**                                                                                                                                                                                                                                                   |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Språk som benyttes i ressursen. Verdien skal oppgis i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en). <br>Attributt `type` MÅ brukes for å definere hva språket representerer (undertekster, talespråk, skriftspråk etc.). |
| Krav         | BØR                                                                                                                                                                                                                                                            |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                           |

**Retningslinjer for bruk:**

Verdien skal oppgis i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en).

Det må angis type for hva språket representerer. 
Eksempler på type som språket representerer kan være undertekster, talespråk, skriftspråk etc.  

Bruk av `type`-attributt bør gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform). 

**Eksempler:**
```json
{
  "language": [
    {
      "type": "undertekster",
      "value": "eng"
    }
  ]
}
```
```json
{
  "language": [
    {
      "type": "skriftspråk",
      "value": "fra"
    }
  ]
}
```

### Relation

| Navn         | **Relation**                                                                                                                                                                                                                                                                                                                              |
|:-------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | En relatert ressurs der den beskrevne ressursen er fysisk eller logisk inkludert (tittel på overordnet verk, samling, serie, del).<br>Det MÅ brukes attributter for `title` + `type` ELLER `id` + `type`.<br>Attributt `uri` BØR brukes. <br> Attributt `lang` BØR brukes for å definere språket på tittelen til den relaterte ressursen. |
| Krav         | BØR                                                                                                                                                                                                                                                                                                                                       |
| Kardinalitet | 0..n                                                                                                                                                                                                                                                                                                                                      |

**Retningslinjer for bruk:**

Bruk av attributter kan varieres, men det kreves alltid bruk av `type` OG `title` eller `id`.

Attributt `title` angir tittel på relatert ressurs. Tittelens språk bør angis med med `lang`-attributten i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en).

Attributt `type` angir hvilken type relasjon det er mellom ressurser. 
Bruk av termer fra Dublin Core anbefales (`conformsTo`, `hasFormat`, `hasPart`, `hasVersion`, `isFormatOf`, `isPartOf`, `isReferencedBy`, `isReplacedBy`, `isRequiredBy`, `isVersionOf`, `references`, `replaces`, `requires`) .
Hvis andre termer brukes bør de gi mening for avleverer, gjenspeile metadatakatalog/system, og bruken bør være konsekvent (standardisert skriveform).

Eksempel på bruk av attributt `id` er henvisning til en seriepost, verkspost, eller andre ressurser i samme i serie/verk.

Attributt `uri` brukes for å angi lenke til relatert ressurs (katalogpost, nettside).  

**Eksempler:**
```json
{
  "relation": [
    {
      "title": "Norge på langs med Ola og Kari",
      "lang": "nor",
      "id": "987654321",
      "type": "isPartOf",
      "uri": "https://www.nb.no/items/eb57e3c314894b0120cf631104065e74?page"
    }
  ]
}
```
```json
{
  "relation": [
    {
      "title": "Chronicles of Narnia",
      "lang": "eng",
      "type": "isPartOf"
    }
  ]
}
```
```json
{
  "relation": [
    {
      "title": "20161203.jpg",
      "type": "hasPart",
      "uri": "https://www.nb.no/items/83af9a36b005c5737aa33d1fb64f429d?page"
    }
  ]
}
```


### digitalOrigin

Du MÅ oppgi nøyaktig én verdi i `digitalOrigin` for hovedressursen. Nasjonalbiblioteket bruker feltet som en utvidelse av Dublin Core.

| Verdi | Beskrivelse |
|---|---|
| Født digitalt | Ressursen er opprinnelig skapt digitalt. Omfatter også nye mastere produsert på grunnlag av materiale som er født digitalt. |
| Digitalisert | Ressursen er framstilt ved digitalisering av fysisk materiale eller overføring av innhold fra en bærer beregnet på avspilling. Dette omfatter også digitale bærere som lyd-CD og DAT. Nye mastere produsert på grunnlag av digitalisert materiale beholder samme opphav. |

Ved eksterne avleveringer av digitale ressurser legger vi til grunn at materialet er `Født digitalt` hvis det ikke foreligger andre opplysninger. Avleverer trenger ikke å undersøke produksjonshistorikk som ikke er dokumentert. Vet vi at materialet er skannet eksternt, brukes `Digitalisert` selv om den opprinnelige bæreren ikke kan identifiseres.

**Retningslinjer for bruk**

- Når en ressurs inneholder materiale med ulikt opphav, tas det utgangspunkt i hovedressursen og formålet med produksjonen. En restaurert, digitalisert film med nytt lydspor er fortsatt `Digitalisert`. En podkast som er født digitalt og inneholder arkivopptak, er fortsatt `Født digitalt`.
- Ompakking, migrering, kopiering og rearkivering endrer ikke digitalt opphav. Det har heller ingen betydning om mellomfiler fra produksjonen tas vare på.
- Filer som hentes ut fra en databærer, beholder sitt opprinnelige opphav. En harddisk som bare brukes til transport, har ingen betydning for klassifiseringen.
- Et digitalt fotografi som dokumenterer en kassett, er født digitalt. En skannet kopi av et eksisterende papirfotografi er digitalisert.

### Source

For `Digitalisert` MÅ `source` inneholde minst ett kildeobjekt. For `Født digitalt` BØR du oppgi kilder når det er relevant. Hvert kildeobjekt MÅ ha én verdi i `medium`. Du KAN legge til en beskrivelse og en URI til en katalogpost.

#### Kildemedium

I `source` beskrives det fysiske eller digitale objektet som ressursen er utledet fra, eller som ressursen dokumenterer. I `medium` oppgis materialet eller bæreren til kildeobjektet. Nasjonalbiblioteket har utvidet bruken av [Medium i Dublin Core](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/terms/medium/) til også å omfatte digitale kildeobjekter (`Digitalt objekt`) og tilfeller der kildemediet ikke er kjent (`Ukjent`).

For en avis skannet fra mikrofilm og lagret som TIFF oppgis `Mikrofilm` i `medium`. Filformatet TIFF registreres separat ved filkarakterisering.

Den mest spesifikke termen som kan angis ut fra tilgjengelige opplysninger, BØR brukes. Både overordnede og underordnede termer er gyldige. Det MÅ oppgis nøyaktig én verdi per kildeobjekt. DPS kan gruppere underordnede termer under den overordnede termen.

| Overordnet term | Underordnede termer og eksempler |
|---|---|
| Lyd | `Lydbånd` for spolebånd, kassetter og DAT. `Lydplate` for vinyl, skjellakkplater, lyd-CD og MiniDisc. `Lydsylinder` for blant annet voksruller. |
| Video | `Videobånd` for VHS, U-matic og Digital Betacam. `Videoplate` for DVD-Video, Blu-ray Video og LaserDisc. |
| Film | Film i blant annet formatene 8, 16, 35 og 70 mm. |
| Papir | Bøker, aviser, manuskripter, kart, plakater og noter på papir. Papirfotografier hører under Fotografisk materiale. |
| Fotografisk materiale | `Fotografisk positivkopi` for blant annet papirfotografier. `Fotografisk negativ` for negativer på film eller glass. `Dias` for positive gjennomsiktsbilder. Bruk overordnet term for andre fotografiske prosesser. |
| Mikroform | `Mikrofilm` og `Mikrofiche`. |
| Databærer | `Diskett`, `Optisk dataplate` for CD-ROM og DVD-ROM, `Databånd`, `Harddisk` og `Flashminne` for blant annet minnekort og minnepinner. |
| Digitalt objekt | Eksisterende digital ressurs som brukes i en ny produksjon, for eksempel en tidligere bevart skanning, master eller et diskbilde. |
| Ukjent | MÅ bare brukes når det ikke er mulig å fastslå kildemediet. |

Hvis det bare er kjent at kilden er en videobærer, brukes `Video`. Hvis vi vet at en avis er skannet, men ikke om den er skannet fra papir eller mikrofilm, brukes `Ukjent`. Dersom kildemediet er kjent og ingen av termene passer, ber vi om at dere tar kontakt med Nasjonalbiblioteket for å få lagt til en ny term. `Annet` er ikke en tillatt verdi.

#### Identifisering av kildeobjekter

- Før opp hvert kildeobjekt for seg, også når flere har samme kildemedium. Flere identifikatorer for samme objekt oppgis i samme `identifier`-liste.
- Oppgi varig identifikator eller inventarnummer når det finnes. Vi anbefaler å etablere identifikatorer for kildeobjektene i nye produksjonslinjer. Utelat identifikatoren hvis den mangler. Ikke bruk fiktive verdier.
- Se bort fra midlertidige filer i produksjonen. For en master produsert fra midlertidige filmskanninger oppgis filmen som kilde. For en ny master produsert fra en skanning som er bevart som en selvstendig ressurs, brukes `Digitalt objekt` og identifikatoren til skanningen.
- Ved fotografering av en bærer for dokumentasjonsformål oppgis bæreren som kilde. Bærere som bare brukes til transport, utelates.
- For diskbilder oppgis den opprinnelige bæreren. ISO, IMG, BIN/CUE og andre tekniske formater registreres separat ved filkarakterisering.

Se [eksempler på klassifisering og metadata](/nb/docs/reference/sip/1.1/examples/).

**Eksempler:**

*Én kilde*

```json
{
  "source": [
    {
      "medium": "Videobånd",
      "description": "Hjelp vi flyr, U-matic HB videobånd",
      "identifier": [
        {
          "type": "inventory number",
          "value": "FVVB00000015"
        }
      ],
      "uri": "https://collections.nb.no/collections/link/xplus/audiovisualcatalogue/50979618"
    }
  ]
}
```

*Flere kilder (sammensatt objekt)*

```json
{
  "source": [
    {
      "medium": "Fotografisk negativ",
      "description": "Negativ 120, bilderute 7.",
      "identifier": [
        {
          "type": "inventory number",
          "value": "PHOTO_120_007"
        }
      ]
    },
    {
      "medium": "Fotografisk negativ",
      "description": "Negativ 120, bilderute 8.",
      "identifier": [
        {
          "type": "inventory number",
          "value": "PHOTO_120_008"
        }
      ]
    }
  ]
}
```


### Provenance

| Navn         | **Provenance**                                                                                                                                                                                               |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Informasjon om eventuelle endringer som har betydning for ressursens autentisitet, integritet og tolkning (eierskap, forvaltning etc). <br> Attributt `lang` MÅ brukes for å definere språkkode for verdien. |
| Krav         | BØR                                                                                                                                                                                                          |
| Kardinalitet | 0..n                                                                                                                                                                                                         |

**Retningslinjer for bruk:**

Språket brukt til å beskrive provenance må oppgis med `lang`-attributtet for verdien i henhold til [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en).

**Eksempel:**
```json
{
  "provenance": [
    {
      "value": "Bildet er del av en digital samling, som ble donert til Nasjonalbiblioteket av Ola Nordmann 2025-01-01.",
      "lang": "nor"
    }
  ]
}
```
```json
{
  "provenance": [
    {
      "value": "Dette digitale objektet var tidligere en del av samlinga til Museum X mellom 1999 og 2002, før den ble overført til Museum Y. Museum Y deponerte objektet til Nasjonalbiblioteket i 2025",
      "lang": "nor"
    }
  ]
}
```
```json
{
  "provenance": [
    {
      "value": "Digitisering gjort internt ved Nasjonalbiblioteket i 2022-24. Prosjektet ble startet og ferdigstilt etter det ble oppdaget at filmen var en tapt tysk spillefilm, uten andre kjente kopier. I det digitale arbeidet ble den originale visningskopien (ID-12345) skannet i 2022. Prosjektet hadde som mål å digitalt sikre filmen, med dens originale fargeuttrykk. ",
      "lang": "nor"
    }
  ]
}
```


### Subject

| Navn         | **Subject**                                                                               |
|:-------------|:------------------------------------------------------------------------------------------|
| Beskrivelse  | Emneord knyttet til ressursen. <br>Attributt `authority` BØR brukes for å angi autoritet. |
| Krav         | KAN                                                                                       |
| Kardinalitet | 0..n                                                                                      |

**Retningslinjer for bruk:**

Feltet brukes for å beskrive hva ressursen inneholder/handler om. 
Eksempler på dette er ord eller uttrykk som forteller noe om emne, tema, hendelser, landemerker, bygninger eller tidsperioder som har betydning for ressursen. 

Desimalklassifikasjon er også gyldige verdier.

Det kan brukes henvisning til autoritetsregistre der det er relevant. Der det brukes autoritetsregister må emneord skrives i sin fulle form i tillegg.

Forklaring til bruk av *authority*-informasjon: 
- `source`: Navnet på autoritetsregisteret verdien er hentet fra, oppgitt som en tekststreng.
- `code`: En unik identifikator for autoriteten i registeret, ofte i form av en tall- eller alfanumerisk kode.
- `uri`: En entydig lenke (URI) som peker til autoritetsoppføringen verdien er hentet fra.

**Eksempler:**
```json
{
  "subject": [
    {
      "value": "rondane"
    },
    {
      "value": "fisketur"
    },
    {
      "value": "natur"
    }
  ]
}
```


```json
{
  "subject": [
    {
      "value": "natur",
      "authority": {
        "source": "Kulturnav",
        "code": "1031536c-0717-4d12-8895-fb88a7d4e952",
        "uri": "http://kulturnav.org/1031636c-0717-4d32-8895-fb88a7d4e952"
      }
    }
  ]
}
```

### Description

| Navn         | **Description**                                                                                                                                                                                                                              |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Beskrivelse  | Beskrivelse av ressursen. Beskrivelsen kan inkludere, men er ikke begrenset til: et sammendrag, en innholdsfortegnelse, en grafisk representasjon eller en fritekst om ressursen.  <br> Attributt `lang` MÅ brukes for å definere språkkode. |
| Krav         | KAN                                                                                                                                                                                                                                          |
| Kardinalitet | 0..n                                                                                                                                                                                                                                         |

**Retningslinjer for bruk:**

Språkkode må angis (lang-attributt). 
[ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) brukes som standard for å angi språk når attributt `lang` brukes.

**Eksempel:**
```json
{
  "description": [
    {
      "value": "Bildet er en del av samlingen etter Václav Marek, der han fulgte Ola og Kari Nordmann Norge på langs. Václav Marek var en engelskmann som var interessert i Norge og norsk natur.",
      "lang": "nor"
    }
  ]
}
```

## Eksempel som inneholder alle metadataelementene

Arkivet har skannet et papirfotografi fra et album. Bildet har en håndskrevet tekst på norsk. Ressursen har en egen URN i `metadata.identifier`. Inventarnummeret i `metadata.source[0].identifier` viser til papirfotografiet. Eksempelet bruker fiktive opplysninger.

```json
{
  "objectId": "foto_001",
  "priority": 50,
  "metadata": {
    "type": "Fotografi",
    "digitalOrigin": "Digitalisert",
    "identifier": [
      {
        "type": "URN",
        "value": "urn:example:foto_001"
      }
    ],
    "title": {
      "value": "Fisketur i Rondane",
      "lang": "nob"
    },
    "alternative": [
      {
        "type": "translated title",
        "value": "Fishing in Rondane",
        "lang": "eng"
      }
    ],
    "creator": [
      {
        "name": "Nordmann, Kari",
        "type": "person",
        "role": "Photographer"
      }
    ],
    "contributor": [
      {
        "name": "Nordmann, Ola",
        "type": "person",
        "role": "depicted"
      }
    ],
    "publisher": [
      {
        "name": "Eksempelarkivet",
        "type": "korporasjon"
      }
    ],
    "spatial": [
      {
        "name": "Rondane",
        "type": "Depicted location"
      }
    ],
    "date": [
      {
        "type": "Content date",
        "value": "1938"
      },
      {
        "type": "digitized",
        "value": "2022-03-05"
      }
    ],
    "language": [
      {
        "type": "written language",
        "value": "nob"
      }
    ],
    "relation": [
      {
        "type": "isPartOf",
        "title": "Fjellturer i Norge",
        "lang": "nob",
        "id": "album_001"
      }
    ],
    "source": [
      {
        "medium": "Fotografisk positivkopi",
        "identifier": [
          {
            "type": "inventory number",
            "value": "FOTO-001"
          }
        ],
        "description": "Papirfotografi med håndskrevet tekst",
        "uri": "https://example.org/catalogue/FOTO-001"
      }
    ],
    "provenance": [
      {
        "value": "Fotografen ga albumet til Eksempelarkivet i 1979.",
        "lang": "nob"
      }
    ],
    "subject": [
      {
        "value": "fiske"
      }
    ],
    "description": [
      {
        "value": "Ola fisker i Rondane. Sted og årstall er skrevet på bildet.",
        "lang": "nob"
      }
    ]
  }
}
```
