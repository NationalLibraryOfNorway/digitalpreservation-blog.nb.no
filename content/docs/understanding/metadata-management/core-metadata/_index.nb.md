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

## Ressurstyper og medietyper

DPS utleder medietypen fra ressurstypen. Begge eksemplarene har ressurstypen `Bok` og hører til medietypen `Tekst`. En TIFF-fil kan like gjerne inneholde et enkeltbilde fra en film. Da er ressurstypen `Film` og medietypen `Levende bilder`.

Hva arkivet ønsker å bevare, har også betydning. En bok utgitt på CD-ROM kan bevares som en ISO-fil. Hvis arkivet vil bevare strukturen og innholdet på plata som en selvstendig ressurs, representerer den samme fila et diskbilde. Da er ressurstypen `Diskbilde`.

## Digitalt opphav

Digitalt opphav forteller hvordan ressursen ble digital. Forlaget skapte e-boka digitalt (`Født digitalt`). Det skannede eksemplaret er digitalisert (`Digitalisert`) og har papir som kildemedium (`Papir`).

Skillet har også betydning når innholdet på den opprinnelige bæreren allerede er digitalt. En lyd-CD og en CD-ROM ser like ut, men har ulike funksjoner.

- **Lyd-CD.** I DPS regnes overføring av musikk fra en bærer laget for lyd som digitalisering, selv om lyden allerede er digitalt kodet.
- **CD-ROM.** Filer som hentes ut fra en generell databærer, beholder sitt digitale opphav. En e-bok som er født digitalt, er fortsatt født digitalt. En skannet bok på den samme plata er fortsatt digitalisert.

## Kilder og bærere

En kilde er et objekt som er brukt til å lage ressursen, eller som ressursen dokumenterer. Kildemediet forteller hva slags objekt det er. Når en avis er skannet fra mikrofilm, er avisa ressursen og mikrofilm kildemediet, selv om avisa opprinnelig ble utgitt på papir.

Også en ressurs som er født digitalt, kan ha en fysisk kilde. Et digitalt fotografi som dokumenterer en lydkassett, ble til i kameraet. Kassetten er kilden fordi det er den fotografiet dokumenterer. En overføring av lydopptaket fra den samme kassetten ville gitt en annen ressurs med et annet digitalt opphav.

En bærer kan ha ulike roller. Når forlaget bare bruker minnepinnen til å overføre e-boka, oppgis den ikke som kilde. Hvis et arkiv bevarer et diskbilde av selve minnepinnen, er minnepinnen kilden til diskbildet.

## Digitalt opphav og kilder ved videre bearbeiding

Et filmarkiv skanner en rull med 35 mm film og bruker skanningene til å lage en master. Hvis skanningene er midlertidige arbeidsfiler, er filmrullen kilden til masteren. Hvis arkivet bevarer skanningene som en egen ressurs og senere bruker dem til å restaurere filmen, er de bevarte skanningene kilden til den restaurerte masteren.

Kilden har endret seg fra film til et eksisterende digitalt objekt (`Digitalt objekt`). Begge masterne har fortsatt sitt digitale opphav i skanningen av filmen. Verken kopiering, formatmigrering eller produksjon av en ny master endrer det digitale opphavet.

## Kjernemetadata og filer i informasjonspakken

DPS indekserer kjernemetadataene som leveres gjennom API-et. Fila med deskriptive metadata i informasjonspakken (SIP) følger med boka og kan inneholde hele katalogbeskrivelsen fra biblioteket. En fil som følger den skannede representasjonen, kan også dokumentere det trykte eksemplaret som ble brukt til skanningen. [PREMIS-eventer](/nb/docs/understanding/metadata-management/preservation-events/) dokumenterer hva som skjedde under behandlingen.

[Krav til metadata i SIP versjon 1.1](/nb/docs/reference/sip/1.1/descriptive-metadata/) angir feltene og de tillatte verdiene. [Eksemplene på klassifisering](/nb/docs/reference/sip/1.1/examples/#eksempler-på-klassifisering) viser hvordan verdiene brukes for ulike ressurser.
