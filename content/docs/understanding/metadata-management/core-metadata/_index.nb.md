---
title: Kjernemetadata
weight: 1
---

Du leter etter en skannet bok med forfatterens håndskrevne merknader i margen. Et søk i DPS gir tre treff med samme tittel og forfatter. Hvordan vet du hvilken informasjonspakke du skal hente ut?

**Kjernemetadata** gjør det mulig å finne og skille mellom pakker med svært likt innhold. I dette eksemplet kan beskrivelsene fortelle hva som er bevart i hver pakke.

- **E-bok** – utgaven som forlaget pliktavleverte.
- **Skannet bok** – bibliotekets utlånseksemplar av førsteutgaven.
- **Skannet bok** – forfatterens eget eksemplar av førsteutgaven, med håndskrevne merknader i margen.

Opplysningen om førsteutgaven passer på begge skanningene. Det er beskrivelsen av det enkelte eksemplaret som gjør at du kan velge den tredje pakken, selv uten tilgang til bibliotekets katalog.

## Hva beskriver kjernemetadataene?

Kjernemetadataene skal beskrive **ressursen i informasjonspakken**. En beskrivelse av verket alene er utilstrekkelig. I eksemplet er hvert av de tre digitale eksemplarene en egen intellektuell entitet med egen pakke, egen identifikator og egne kjernemetadata. Identifikatoren kan knytte eksemplaret til en mer detaljert katalogpost.

Metadataene skal beskrive det konkrete bevaringsobjektet som avleveres til DPS, og forklare hvordan det digitale objektet forholder seg til innholdet. Representerer det et helt verk eller en del av et verk? Er det et kildeelement, en digitalisert kopi, en restaurering eller en versjon laget for et bestemt formål? Opplysninger om verket, samlingen eller et annet overordnet objekt gir nyttig kontekst, men er ikke tilstrekkelige alene. Eksisterende katalogmetadata må ofte suppleres, slik at brukere kan forstå hva pakken bevarer og skille den fra beslektede pakker uten å hente ut filene.

Tenk deg at fem pakker gjelder den samme filmen. Hvis alle pakkene bare har tittelen «[Filmtittel]», kan ikke brukeren se hva hver pakke inneholder uten å hente ut og undersøke filene. Beskrivende titler kan skille dem slik:

- **[Filmtittel] – Ubearbeidet skanning av originalnegativ**
- **[Filmtittel] – Restaurert visningsmaster**
- **[Filmtittel] – Digitalisert lyd fra lydnegativ, akt 3**
- **[Filmtittel] – Digitalisert kinokopi**
- **[Filmtittel] – DCP av restaurert versjon**

Opplysninger om verket kan fortsatt være med, men de forklarer ikke alene hvilken versjon eller hvilket materiale hver pakke bevarer. En meningsbærende tittel hjelper brukere med å velge mellom lignende pakker uten å hente ut filene.

I pakken med forfatterens eksemplar bevarer biblioteket de ubeskårne, ubehandlede skanningene som TIFF-filer, én for hver side. Til sammen utgjør filene primærrepresentasjonen av det skannede eksemplaret.

De ansatte har brukt mye tid på å beskjære og rette opp hvert enkelt sidebilde manuelt før de satte sidene sammen til en PDF. For å slippe å gjøre dette arbeidet på nytt bevarer biblioteket også PDF-en som en [avledet representasjon i samme pakke](/nb/docs/understanding/information-packages/#ny-pakke-eller-ny-representasjon). Begge representasjonene viser det samme digitale eksemplaret og deler kjernemetadata.

Filformatet kan gi en pekepinn om det digitale objektets funksjon eller status. En video kodet med ProRes kan være en arbeidskopi eller en master. Selv om to mastere av samme program begge er kodet med ProRes, kan den ene være laget for TV-sending og den andre for distribusjon på nett. Oppgi derfor hva hver master er laget for.

## Kjernemetadata og filer i informasjonspakken

DPS indekserer kjernemetadataene som leveres gjennom API-et. Fila med deskriptive metadata i informasjonspakken (SIP) følger med boka og kan inneholde hele katalogbeskrivelsen fra biblioteket. En fil som følger den skannede representasjonen, kan også dokumentere det trykte eksemplaret som ble brukt til skanningen. [PREMIS-eventer](/nb/docs/understanding/metadata-management/preservation-events/) dokumenterer hva som skjedde under behandlingen.

Se [krav til metadata](/nb/docs/reference/descriptive-metadata/) for en oversikt over feltene og de tillatte verdiene.
