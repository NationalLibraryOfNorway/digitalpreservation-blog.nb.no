---
title: Kjernemetadata
weight: 1
---

Et forlag pliktavleverer en e-bok til Nasjonalbiblioteket. Biblioteket skanner også et trykt eksemplar av samme verk. I DPS er dette **to digitale eksemplarer**. Hvert eksemplar er en egen intellektuell entitet med egen informasjonspakke, egen identifikator og egne kjernemetadata.

**Kjernemetadata** gir DPS en felles måte å beskrive og identifisere ressurser på tvers av samlinger. Beskrivelsen som leveres gjennom API-et, gjør ressursen søkbar også for den som ikke har tilgang til den opprinnelige katalogen. En identifikator kan knytte ressursen til en mer detaljert beskrivelse i katalogen.

## Hva beskriver kjernemetadataene?

Kjernemetadataene skal beskrive **ressursen i informasjonspakken**. I eksemplet med boka er ressursen det enkelte digitale eksemplaret. En beskrivelse av verket alene er utilstrekkelig. Tittel, forfatter og handlingsreferat kan være identiske for begge pakkene. Hvordan kan den som får treff på begge, se hva hver pakke inneholder?

For e-boka kan beskrivelsen opplyse at dette er utgaven forlaget pliktavleverte. For det digitaliserte eksemplaret kan den opplyse hvilken trykt utgave biblioteket skannet, og hvilket eksemplar det brukte. Hvis boka er skannet flere ganger, kan en identifikator for den enkelte skanningen skille de digitale eksemplarene fra hverandre.

Biblioteket bevarer de ubeskårne, ubehandlede skanningene som TIFF-filer, én for hver side. Til sammen utgjør filene primærrepresentasjonen av det skannede eksemplaret.

De ansatte har brukt mye tid på å beskjære og rette opp hvert enkelt sidebilde manuelt før de satte sidene sammen til en PDF. For å slippe å gjøre dette arbeidet på nytt bevarer biblioteket også PDF-en som en [avledet representasjon i samme pakke](/nb/docs/understanding/information-packages/#ny-pakke-eller-ny-representasjon). Begge representasjonene viser det samme digitale eksemplaret og deler kjernemetadata.

Filformatet kan gi en pekepinn om det digitale objektets funksjon eller status. En video kodet med ProRes kan være en arbeidskopi eller en master. Selv om to mastere av samme program begge er kodet med ProRes, kan den ene være laget for TV-sending og den andre for distribusjon på nett. Oppgi derfor hva hver master er laget for.

## Kjernemetadata og filer i informasjonspakken

DPS indekserer kjernemetadataene som leveres gjennom API-et. Fila med deskriptive metadata i informasjonspakken (SIP) følger med boka og kan inneholde hele katalogbeskrivelsen fra biblioteket. En fil som følger den skannede representasjonen, kan også dokumentere det trykte eksemplaret som ble brukt til skanningen. [PREMIS-eventer](/nb/docs/understanding/metadata-management/preservation-events/) dokumenterer hva som skjedde under behandlingen.

Se [krav til metadata](/nb/docs/reference/descriptive-metadata/) for en oversikt over feltene og de tillatte verdiene.
