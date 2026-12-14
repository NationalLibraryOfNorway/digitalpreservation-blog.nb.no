---
title: Digitalt opphav og kildemedium
weight: 3
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

Oppgi én verdi i `metadata.digitalOrigin` for ressursen. For `Digitalisert` må du oppgi minst ett kildeobjekt i `metadata.source`. For `Født digitalt` bør du oppgi kilder når det er relevant. Hvert kildeobjekt må ha én verdi i `medium`.

## Digitalt opphav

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

## Kildemedium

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

### Identifisering av kildeobjekter

- Før opp hvert kildeobjekt for seg, også når flere har samme kildemedium. Flere identifikatorer for samme objekt oppgis i samme `identifier`-liste.
- Oppgi varig identifikator eller inventarnummer når det finnes. Vi anbefaler å etablere identifikatorer for kildeobjektene i nye produksjonslinjer. Utelat identifikatoren hvis den mangler. Ikke bruk fiktive verdier.
- Se bort fra midlertidige filer i produksjonen. For en master produsert fra midlertidige filmskanninger oppgis filmen som kilde. For en ny master produsert fra en skanning som er bevart som en selvstendig ressurs, brukes `Digitalt objekt` og identifikatoren til skanningen.
- Ved fotografering av en bærer for dokumentasjonsformål oppgis bæreren som kilde. Bærere som bare brukes til transport, utelates.
- For diskbilder oppgis den opprinnelige bæreren. ISO, IMG, BIN/CUE og andre tekniske formater registreres separat ved filkarakterisering.

[Eksempler på klassifisering og metadata](/nb/docs/reference/sip/1.1/examples/)
