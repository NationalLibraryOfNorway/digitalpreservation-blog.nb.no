---
title: Slik fungerer DPS
weight: 1
aliases:
  - /docs/dps/understanding/how-dps-works/
---

DPS tar imot informasjonspakker gjennom et offentlig API, validerer dem og lagrer data og metadata på en sikker måte. Bevart innhold utleveres gjennom det samme API-et. Denne siden beskriver referansemodellen DPS bygger på, og tjenestene DPS består av.

<span id="oais-som-referansepunkt"></span>

## OAIS-modellen

OAIS (Open Archival Information System) er en modell for arkivering og bevaring av digital informasjon. Nasjonalbiblioteket bruker OAIS som et faglig og arkitektonisk utgangspunkt for digital bevaring.

{{< figure src="OAIS_Functional_Model_(en).svg" alt="OAIS-modellen" caption="" attr="Mathieualexhache (original work); Mess (SVG conversion & English translation), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via Wikimedia Commons" >}}

Sentrale OAIS-begreper er de forskjellige informasjonspakkene:

- **SIP** (Submission Information Package): Informasjonspakken som overføres til DPS for bevaring. Inneholder filer, dokumentasjon og metadata som trengs for å bevare og gjøre materialet tilgjengelig over tid.
- **AIP** (Archival Information Package): informasjonspakken slik den lagres i DPS. Kan være identisk med SIP-en eller inneholde mer informasjon som er lagt til for bevaring.
- **DIP** (Dissemination Information Package): Informasjonspakken som gjøres tilgjengelig ved bestilling eller uttrekk. Kan inneholde hele eller deler av en AIP.

Med mindre noe annet er spesifisert, refererer vi til SIP-er når vi snakker om informasjonspakker i disse dokumentene.

## Tjenestene i DPS

DPS består av flere tjenester:

- **API-tjenesten**: Grensesnittet som brukes for både innlevering og utlevering, inkludert filoverføringer. All kommunikasjon med DPS skjer gjennom API-tjenesten.
- **Mottak**: En kjede av tjenester (overføring, validering, karakterisering, pakking, arkivering og varsling) som behandler pakker før de bevares i bit-lageret.
- **Utlevering**: En kjede av tjenester som behandler pakker for uthenting før de leveres via API-et.

**Metadatatjenesten** og **bit-lageret** er kjernen i DPS. Her forvaltes det digitale innholdet og tilhørende metadata.

- **Metadatatjenesten**: Består av databaser og objektlagring som brukes til å forvalte metadata om det bevarte innholdet. De fleste tjenestene i DPS lagrer metadata her eller henter metadata herfra.
- **Bit-lager**: Består av tekniske løsninger som sørger for sikker og langsiktig lagring av digitalt innhold.

{{< figure src="dpskonsept.drawio.svg" alt="DPS konseptuell arkitektur" caption="Konseptuell oversikt over DPS. Hele linjer representerer innlevering, stiplede linjer representerer utlevering. Dataflyt er vist i svart, metadataflyt i rødt." >}}

All tilgang og bruk styres av rollebasert tilgangskontroll knyttet til bevaringsavtaler. Se [Tilgangskontroll](/nb/docs/understanding/access-and-agreements/).

## Les mer

- [Dataforvaltning](/nb/docs/understanding/data-management/) og [Metadataforvaltning](/nb/docs/understanding/metadata-management/): hva som skjer med data og metadata i DPS.
- [DPS i Nasjonalbiblioteket](/nb/docs/understanding/preservation-at-nln/): hvordan DPS passer inn i Nasjonalbibliotekets eget systemlandskap.
