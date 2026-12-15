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

Tenk deg at fem pakker alle gjelder den samme filmen. Hvis tittelen i alle pakkene bare er «[Filmtittel]», kan en bruker ikke vite hvilken pakke som inneholder hva uten å hente ut og undersøke filene. Beskrivelsen kan for eksempel skille mellom pakkene slik:

- **[Filmtittel] – Ubearbeidet skanning av originalnegativ**
- **[Filmtittel] – Restaurert visningsmaster**
- **[Filmtittel] – Digitalisert lyd fra lydnegativ, akt 3**
- **[Filmtittel] – Digitalisert kinokopi**
- **[Filmtittel] – DCP av restaurert versjon**

Tittelen beskriver her den konkrete ressursen. Opplysninger om verket kan fortsatt følge med, men de forklarer ikke alene hvilken versjon eller hvilket materiale pakken bevarer.

I pakken med forfatterens eksemplar bevarer biblioteket de ubeskårne, ubehandlede skanningene som TIFF-filer, én for hver side. Til sammen utgjør filene primærrepresentasjonen av det skannede eksemplaret.

De ansatte har brukt mye tid på å beskjære og rette opp hvert enkelt sidebilde manuelt før de satte sidene sammen til en PDF. For å slippe å gjøre dette arbeidet på nytt bevarer biblioteket også PDF-en som en [avledet representasjon i samme pakke](/nb/docs/understanding/information-packages/#ny-pakke-eller-ny-representasjon). Begge representasjonene viser det samme digitale eksemplaret og deler kjernemetadata.

Filformatet kan gi en pekepinn om det digitale objektets funksjon eller status. En video kodet med ProRes kan være en arbeidskopi eller en master. Selv om to mastere av samme program begge er kodet med ProRes, kan den ene være laget for TV-sending og den andre for distribusjon på nett. Oppgi derfor hva hver master er laget for.

## Ressurstyper og medietyper

DPS utleder medietypen fra ressurstypen. Alle tre eksemplarene har ressurstypen `Bok` og hører til medietypen `Tekst`. En TIFF-fil kan like gjerne inneholde et enkeltbilde fra en film. Da er ressurstypen `Film` og medietypen `Levende bilder`.

Hva arkivet ønsker å bevare, har også betydning. En bok utgitt på CD-ROM kan bevares som en ISO-fil. Hvis arkivet vil bevare strukturen og innholdet på plata som en selvstendig ressurs, representerer den samme fila et diskbilde. Da er ressurstypen `Diskbilde`.

## Digitalt opphav

Digitalt opphav forteller hvordan ressursen ble digital. Forlaget skapte e-boka digitalt (`Født digitalt`). Begge de skannede eksemplarene er digitalisert (`Digitalisert`) og har papir som kildemedium (`Papir`).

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
