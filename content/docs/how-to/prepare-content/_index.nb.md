---
title: Klargjøre materiale for levering
weight: 1
aliases:
  - /docs/dps/how-to/prepare-content/
---

Slik klargjør du en innleveringspakke (SIP) for DPS. Pakken må oppfylle både [E-ARK-spesifikasjonene](https://dilcis.eu/specifications) og [Nasjonalbibliotekets tilleggskrav](/nb/docs/reference/sip/). Se [Informasjonspakker](/nb/docs/understanding/information-packages/) for en forklaring på hva pakken inneholder.

## Før du starter

- **Innholdsfilene**, helst i et av de [foretrukne filformatene](/nb/policies/formats/).
- **Deskriptive metadata** for materialet, for eksempel en eksport av en katalogpost.
- **En identifikator for pakken.** Den brukes som navn på pakkens rotmappe.
- **[Ressurstype](/nb/docs/reference/sip/1.1/descriptive-metadata/#type) og [digitalt opphav](/nb/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin)** for ressursen. For digitalisert materiale må du oppgi minst én [kilde](/nb/docs/reference/sip/1.1/descriptive-metadata/#source) med kildemedium.
- **ID-en til bevaringsavtalen** med Nasjonalbiblioteket (`contractId`). Avtalen må være på plass før du leverer. Se [Bevaringsavtaler](/nb/docs/understanding/access-and-agreements/#bevaringsavtaler-submission-agreement).

## Verktøy for E-ARK-pakker

Verktøyene nedenfor kan hjelpe deg med å sette sammen og kontrollere pakken slik stegene beskriver. Se dokumentasjonen for verktøyet du bruker.

- [DPS E-ARK SIP Generator](https://github.com/NationalLibraryOfNorway/dps-eark-generator) er Nasjonalbibliotekets kommandolinjeverktøy for å lage og validere E-ARK-pakker. Det krever Java 21 eller nyere.
- [Commons IP](https://github.com/keeps/commons-ip) er Java-biblioteket som generatoren bygger på. Det har også et eget kommandolinjeverktøy for å lage og validere E-ARK-pakker.

## Steg

{{% steps %}}

### Avgjør pakkens omfang

En pakke beskriver nøyaktig én intellektuell entitet ([NBSIPSTR1](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR1)). Vi anbefaler å avgrense en pakke til ett bestemt digitalt eksemplar, for eksempel én skanning av et fotografi eller én digitalisering av en bok. En teknisk variant av det samme eksemplaret, for eksempel et avledet visningsformat, er en ny representasjon i samme pakke, ikke en ny pakke. Se [Ny pakke eller ny representasjon?](/nb/docs/understanding/information-packages/#ny-pakke-eller-ny-representasjon)

### Lag mappestrukturen

Lag en rotmappe med pakkens identifikator som navn, med bare bokstavene `A–Z`, `a–z`, sifre, `-` og `_`. Den samme identifikatoren brukes som `@OBJID` i rot-`METS.xml` ([NBSIPSTR2](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR2)). Gi den denne strukturen:

{{< filetree/container legend=true >}}
  {{< filetree/folder name="pakkeidentifikator" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_ÅÅÅÅMMDD" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

Pakken kan bare inneholde mapper som kravene tillater ([NBSIPSTR20](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR20)). [Hva en pakke inneholder](/nb/docs/understanding/information-packages/#hva-en-pakke-inneholder) forklarer hva hver mappe er til.

### Legg til innholdsfilene

Legg innholdsfilene i `representations/primary_ÅÅÅÅMMDD/data/` ([NBSIPSTR11](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR11), [NBSIPSTR13](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR13)), der `ÅÅÅÅMMDD` er datoen mappen ble opprettet. Hvis pakken har mer enn én representasjon, får hver ekstra representasjon sin egen mappe, navngitt med et meningsfullt navn og datoen, for eksempel `processed_20251214` ([NBSIPSTR12](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR12)).

Hvis du tar med filer som er hentet ut fra et diskbilde, beholder du de opprinnelige filstiene så langt det er mulig. Hvis du bare fikk hentet ut deler av filsystemet eller valgte ut enkelte filer, ber vi deg avklare med Nasjonalbiblioteket om uttrekket kan representere hele disken. Se [eksemplene på diskbilder i SIP versjon 1.1](/nb/docs/reference/sip/1.1/examples/#diskbilder-i-personarkiv).

Har du hentet ut filer fra et diskbilde, dokumenterer du uttrekket i en [PREMIS-hendelse](/nb/docs/how-to/add-preservation-events/). Oppgi hvilket diskbilde filene ble hentet fra, og hvilke filer som ble hentet ut. Beskriv formålet med uttrekket, programvaren og versjonen du brukte, resultatet, eventuelle utelatelser og endringer i filstiene.

### Legg til metadatafilene

Legg minst én fil med deskriptive metadata i `metadata/descriptive/` ([NBSIPSTR9](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR9)). Legg kilde-, tekniske og bevaringsmetadata i representasjonen de hører til. [Plassering av metadata i korte trekk](/nb/docs/reference/sip/1.1/structure-requirements/#plassering-av-metadata-i-korte-trekk) viser hvor hver type skal ligge.

PREMIS-eventer, for eksempel digitalisering eller validering, leveres heller via API-et enn som filer. Se [Legge til PREMIS-eventer](/nb/docs/how-to/add-preservation-events/).

### Legg til skjemaer og dokumentasjon

Legg alle XML-skjemaer for de strukturerte metadataene i pakken i `schemas/` ([NBSIPSTR18](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR18)). Hvis det trengs tilleggsdokumentasjon for å nyttiggjøre seg innholdet, legger du den i `documentation/` ([NBSIPSTR19](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR19)).

### Skriv METS-filene

Skriv en `METS.xml` i rotmappa ([NBSIPSTR4](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR4)) og én i hver representasjonsmappe ([NBSIPSTR14](/nb/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR14)). Bruk [de felles verdiene for NB-SIP-1.1](/nb/docs/reference/sip/1.1/mets/#nb-sip-11) i alle METS-filene. Sett `OBJID` til navnet på mappa som inneholder fila.

### Beregn sjekksummer

Beregn en MD5-sjekksum for hver fil i pakken. Du registrerer hver fil med sjekksummen når du leverer, og DPS verifiserer sjekksummene ved mottak. Kontroller sjekksummene på nytt rett før du leverer, for å sikre at filene ikke er endret.

### Kontroller pakken

Kontroller at pakken oppfyller både E-ARK-kravene og Nasjonalbibliotekets tilleggskrav før du leverer. DPS kontrollerer begge kravsettene etter overføring. Hvis pakken blir avvist, får du en liste over årsakene.

{{% details title="Valider mot E-ARK med DPS E-ARK SIP Generator" closed="true" %}}

Kommandoen `validate` kontrollerer en pakkemappe eller ZIP-fil mot E-ARK og lagrer resultatet i en JSON-rapport. Bytt ut `VERSJON` med versjonen i JAR-filnavnet. Kontroller Nasjonalbibliotekets tilleggskrav separat.

```bash
java -jar dps-eark-generator-VERSJON-jar-with-dependencies.jar validate \
  "/sti/til/pakke" "/sti/til/valideringsrapport.json"
```

{{% /details %}}

{{% /steps %}}

## Neste steg

- [Levere materiale til bevaring](/nb/docs/how-to/submit-content/) via API-et.
- Se [eksemplene](/nb/docs/reference/sip/1.1/examples/) på komplette pakker for ulike medietyper.
