---
title: Eksempler
weight: 5
aliases:
  - /docs/reference/sip/examples/
  - /docs/dps/sip/examples/
  - /docs/dps/reference/sip/examples/
---

Alle eksemplene bruker [felles METS-profil](/nb/docs/reference/sip/1.1/mets/#nb-sip-11). Oppgi [ressurstype](/nb/docs/reference/sip/1.1/descriptive-metadata/#type), [digitalt opphav](/nb/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin) og [kilder](/nb/docs/reference/sip/1.1/descriptive-metadata/#source) når du oppretter innleveringen.

{{< cards >}}
  {{< card link="images" title="Bilder" icon="document-text" >}}
  {{< card link="moving-images" title="Levende bilder" icon="document-text" >}}
  {{< card link="audio" title="Lyd" icon="document-text" >}}  
{{< /cards >}}

## Eksempler på klassifisering

En tankestrek betyr at `source` er utelatt. Siste kolonne viser kildemediet, også for ressurser som er født digitalt.

| Ressurs | Type | Digitalt opphav | Kildemedium |
|---|---|---|---|
| Bok skannet fra papir | Bok | Digitalisert | Papir |
| E-bok levert på minnepinne | Bok | Født digitalt | — |
| Avis skannet fra mikrofilm | Avis | Digitalisert | Mikrofilm |
| Eldre avisskanning der bæreren er ukjent | Avis | Digitalisert | Ukjent |
| Glassplatenegativ skannet eksternt | Fotografi | Digitalisert | Fotografisk negativ |
| Digitalt fotografi som dokumenterer en lydkassett | Referansemateriale | Født digitalt | Lydbånd |
| Lyd-CD overført til BIN/CUE | Musikk | Digitalisert | Lydplate |
| Musikk avlevert som filer | Musikk | Født digitalt | — |
| Radioopptak overført fra DAT | Radio | Digitalisert | Lydbånd |
| Fjernsynsopptak overført fra Digital Betacam | Fjernsyn | Digitalisert | Videobånd |
| Spillefilm på DVD-Video lagret som et diskbilde (ISO) | Film | Digitalisert | Videoplate |
| Master produsert fra midlertidige skanninger av 35 mm film | Film | Digitalisert | Film |
| Restaurering basert på bevarte filmskanninger | Film | Digitalisert | Digitalt objekt |
| Restaurering basert på en bevart film som er født digitalt | Film | Født digitalt | Digitalt objekt |
| CD-ROM lagret som et diskbilde (ISO eller BIN/CUE) | Diskbilde | Født digitalt | Optisk dataplate |
| Bitvis kopi av en harddisk fra et personarkiv | Diskbilde | Født digitalt | Harddisk |
| Minnepinne bevart som diskbilde | Diskbilde | Født digitalt | Flashminne |
| Digitalt skapt database hentet ut fra databånd | Database | Født digitalt | Databånd |
| Domeneinnhøsting | Nettarkiv | Født digitalt | — |

For diskbilder av generelle databærere har vi i eksemplene lagt til grunn at materialet er født digitalt, med mindre andre opplysninger foreligger.

## Eksempler på metadata

Eksemplene viser innholdet i `metadata`. Et forlag leverer en e-bok på en minnepinne. Minnepinnen brukes bare til transport, og `source` utelates.

```json
{
  "type": "Bok",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:bok_001"
    }
  ],
  "title": {
    "value": "Eksempelboka",
    "lang": "nob"
  },
  "digitalOrigin": "Født digitalt"
}
```

For en skannet avis kan kildemediet være kjent selv om inventarnummeret ikke lenger er tilgjengelig.

```json
{
  "type": "Avis",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:avis_001"
    }
  ],
  "title": {
    "value": "Eksempelavisen, 3. mai 1930",
    "lang": "nob"
  },
  "digitalOrigin": "Digitalisert",
  "source": [
    {
      "medium": "Mikrofilm",
      "description": "Skannet i 2005"
    }
  ]
}
```

Vi vet at neste nummer av avisa er skannet, men mangler opplysninger om hvilken bærer som ble brukt.

```json
{
  "type": "Avis",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:avis_002"
    }
  ],
  "title": {
    "value": "Eksempelavisen, 4. mai 1930",
    "lang": "nob"
  },
  "digitalOrigin": "Digitalisert",
  "source": [
    {
      "medium": "Ukjent"
    }
  ]
}
```

Ved restaurering av en film kan kildene være to filmruller og et eget lydbånd.

```json
{
  "type": "Film",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:film_002"
    }
  ],
  "title": {
    "value": "Restaurert kortfilm",
    "lang": "nob"
  },
  "digitalOrigin": "Digitalisert",
  "source": [
    {
      "medium": "Film",
      "identifier": [
        {
          "type": "inventory number",
          "value": "F001"
        }
      ]
    },
    {
      "medium": "Film",
      "identifier": [
        {
          "type": "inventory number",
          "value": "F002"
        }
      ]
    },
    {
      "medium": "Lydbånd",
      "identifier": [
        {
          "type": "inventory number",
          "value": "L001"
        }
      ]
    }
  ]
}
```

## Diskbilder i personarkiv

På en diskett ligger det tre WordPerfect-dokumenter. Hvilke objekter skal ha egen beskrivelse og identifikator? Se [pakke-, representasjons- og dataomfang](/nb/docs/understanding/information-packages/) og kravene [NBSIPSTR1, NBSIPSTR11 og NBSIPSTR12](/nb/docs/reference/sip/1.1/structure-requirements/). Datoen i navnet på representasjonsmappa angir når mappa ble opprettet.

### A. Diskbilde og uthentede filer i samme informasjonspakke

Når diskbildet og filsystemet som er hentet ut, skal beskrives som én ressurs, brukes én SIP. Diskbildet er primærrepresentasjonen. De uthentede filene kan bevares som en avledet representasjon når det er grunn til å ta vare på begge. Det kan for eksempel være tilfelle når det har krevd spesialkompetanse å hente ut filer fra et eldre filsystem. Vi fraråder å bevare derivater som enkelt kan gjenskapes maskinelt.

{{< filetree/container legend=true >}}
  {{< filetree/folder name="diskett_001" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="catalogue.xml" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20270115" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="diskett_001.img" required=true >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="extracted_20270115" >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="BREV.WPD" required=true >}}
          {{< filetree/file name="MANUS.WPD" required=true >}}
          {{< filetree/file name="NOTATER.WPD" required=true >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

Legg ved de aktuelle skjemaene. Behold opprinnelige filstier der det er mulig. Bruk [PREMIS-hendelser](/nb/docs/reference/preservation-events/) til å dokumentere forholdet mellom representasjonene, formålet med uttrekket, programvare og versjon, resultatet, eventuelle utelatelser og endrede filstier. Dersom bare deler av innholdet er hentet ut, ber vi om at dere avklarer med Nasjonalbiblioteket om uttrekket kan inngå som en representasjon av hele disketten.

Følgende metadata brukes for diskbildet i alternativ A og for den første informasjonspakka i alternativ B.

```json
{
  "type": "Diskbilde",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:diskett_001"
    }
  ],
  "title": {
    "value": "Diskett 001",
    "lang": "nob"
  },
  "digitalOrigin": "Født digitalt",
  "source": [
    {
      "medium": "Diskett",
      "identifier": [
        {
          "type": "inventory number",
          "value": "DISK-001"
        }
      ],
      "description": "3,5-tommers diskett fra et personarkiv"
    }
  ]
}
```

### B. Diskbilde og tre dokumenter som beskrives hver for seg

Når arkivet identifiserer og forvalter dokumentene som selvstendige ressurser, avleveres de i hver sin SIP. Her viser vi bare filstiene til innholdsfilene i de fire primærrepresentasjonene. Hver pakke skal også inneholde de påkrevde METS-filene og mappene for metadata og skjemaer.

{{< filetree/container >}}
  {{< filetree/folder name="diskett_001" >}}
    {{< filetree/folder name="representations" >}}
      {{< filetree/folder name="primary_20270115" >}}
        {{< filetree/folder name="data" >}}
          {{< filetree/file name="diskett_001.img" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
  {{< filetree/folder name="brev_001" >}}
    {{< filetree/folder name="representations" >}}
      {{< filetree/folder name="primary_20270115" >}}
        {{< filetree/folder name="data" >}}
          {{< filetree/file name="BREV.WPD" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
  {{< filetree/folder name="manus_001" >}}
    {{< filetree/folder name="representations" >}}
      {{< filetree/folder name="primary_20270115" >}}
        {{< filetree/folder name="data" >}}
          {{< filetree/file name="MANUS.WPD" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
  {{< filetree/folder name="notater_001" >}}
    {{< filetree/folder name="representations" >}}
      {{< filetree/folder name="primary_20270115" >}}
        {{< filetree/folder name="data" >}}
          {{< filetree/file name="NOTATER.WPD" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

Hvert dokument viser til det bevarte diskbildet. I `source` for diskbildet er det disketten som er oppgitt som kilde. Eksempelet viser metadataene for brevet.

```json
{
  "type": "Brev",
  "identifier": [
    {
      "type": "URN",
      "value": "urn:example:brev_001"
    }
  ],
  "title": {
    "value": "Brev til forlaget",
    "lang": "nob"
  },
  "digitalOrigin": "Født digitalt",
  "source": [
    {
      "medium": "Digitalt objekt",
      "identifier": [
        {
          "type": "URN",
          "value": "urn:example:diskett_001"
        }
      ],
      "description": "Opprinnelig filsti BREV.WPD"
    }
  ]
}
```

I katalogen er de to andre filene beskrevet som manuskripter. Bruk verdiene nedenfor på samme måte som i eksempelet med brevet. Oppgi den samme identifikatoren for diskbildet i `source` for begge manuskriptene.

| Fil | Type | Identifikator for ressursen | Tittel | Beskrivelse av kilden |
|---|---|---|---|---|
| MANUS.WPD | Manuskript | `urn:example:manus_001` | Romanutkast | Opprinnelig filsti MANUS.WPD |
| NOTATER.WPD | Manuskript | `urn:example:notater_001` | Arbeidsnotater | Opprinnelig filsti NOTATER.WPD |

I begge alternativene bevares fire innholdsfiler fra én diskett. I A beskrives én ressurs med to representasjoner. I B beskrives fire ressurser med én representasjon hver.

Se [felles krav til METS.xml](/nb/docs/reference/sip/1.1/mets/#nb-sip-11) for pakka og representasjonene.
