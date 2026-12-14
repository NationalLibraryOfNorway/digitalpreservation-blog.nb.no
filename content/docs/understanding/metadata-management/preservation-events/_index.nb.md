---
title: PREMIS-eventer
weight: 1
aliases:
  - /docs/dps/understanding/metadata-management/preservation-events/
---

PREMIS-eventer er en type bevaringsmetadata. En event dokumenterer en handling eller hendelse som har påvirket et digitalt objekt, for eksempel opprettelse, migrering, validering eller overføring. Sammen utgjør eventene en oversikt over hva som er gjort med et objekt gjennom hele livssyklusen, av hvem, og med hvilket resultat. [Metadataforvaltning](/nb/docs/understanding/metadata-management/) beskriver hvordan eventer kommer inn i DPS, både fra produsenten og fra DPS selv. Denne siden forklarer hvordan eventer er modellert, hvorfor vi anbefaler å levere dem via API-et, og hvor mye som bør dokumenteres.

## Hvordan eventer er modellert

DPS baserer eventene sine på [PREMIS-datamodellen](https://www.loc.gov/standards/premis/) for bevaringsmetadata. Hver event knytter sammen:

- **Objektet** eventen gjelder: enten hele informasjonspakken (den intellektuelle entiteten) eller en enkelt fil i den.
- **Eventen**: hva slags handling det var, når den skjedde, hva som ble gjort, og hva utfallet ble.
- **Agenten** som utførte den: programvare, maskinvare, en organisasjon eller en person.

PREMIS er et fleksibelt rammeverk, ikke en detaljert standard for hvordan metadata skal registreres. Nasjonalbiblioteket har valgt å starte med en enkel modell, som kan utvides over tid. Bakgrunnen for valgene er beskrevet i blogginnlegget [PREMIS uten fasit](/nb/blog/2026-03-24-premis-without-a-single-right-answer-our-approach-to-preservation-metadata-and-events/).

Nasjonalbibliotekets eventtyper er hentet fra Library of Congress sin liste over [eventtyper](https://id.loc.gov/vocabulary/preservation/eventType.html). Lista er innskrenket og spesifisert for å passe vårt materiale og våre bevaringsomgivelser.

## Eventer i API-et og i SIP-en

Eventer avlevert i API-et lagres i databasen for bevaringsmetadata. Det gjør det mulig å legge til nye eventer gjennom hele levetiden til et objekt. Eventer som produsenten leverer, bevares på lik linje med eventene DPS registrerer selv, slik at hele historikken til et objekt er samlet på ett sted når det hentes ut.

SIP-en kan også inneholde bevaringsmetadata i andre former, for eksempel dokumentasjon fra digitalisering. [SIP-spesifikasjonene](/nb/docs/reference/sip/1.1/structure-requirements/#plassering-av-metadata-i-korte-trekk) viser hvor slike filer skal ligge. Slike filer bevares som en del av pakken, men de er ikke tilgjengelige som eventer gjennom API-et. Relevante eventer bør leveres via API-et. Hvis praktiske eller tekniske grunner gjør det umulig, er det likevel bedre å legge informasjonen i SIP-en enn å utelate den.

Opplysninger om proveniens kan oppgis i feltet [Provenance](/nb/docs/reference/sip/1.1/descriptive-metadata/#provenance) i kjernemetadataene.

## Hva bør dokumenteres

Flere eventer gir ikke nødvendigvis bedre dokumentasjon. Unødvendige eller overlappende eventer kan gjøre historikken vanskeligere å lese og øke mengden metadata som må forvaltes over tid.
Som hovedregel bør eventer knyttes til informasjonspakken som helhet. Eventer på filnivå bør brukes når det er nødvendig å dokumentere en handling eller et avvik som gjelder en bestemt fil.

Det bør gjøres en bevisst vurdering av hva som dokumenteres, hvorfor det dokumenteres, og hvilket nivå eventet skal knyttes til. Dokumentasjonen bør være forståelig og etterprøvbar, også for dem som skal forvalte og bruke materialet senere.

## Les mer

- [Legge til PREMIS-eventer](/nb/docs/how-to/add-preservation-events/): hvilke eventer du bør registrere for din arbeidsflyt, og hvordan du leverer dem.
- [Referanse for PREMIS-eventer](/nb/docs/reference/preservation-events/): event-elementer, eventtyper og eksempler.
