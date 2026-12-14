---
title: Diskbilder i personarkiv
weight: 5
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

På en diskett ligger det tre WordPerfect-dokumenter. Hvilke objekter skal ha egen beskrivelse og identifikator? Se [pakke-, representasjons- og dataomfang](/nb/docs/understanding/information-packages/) og kravene [NBSIPSTR1, NBSIPSTR11 og NBSIPSTR12](/nb/docs/reference/sip/structure-requirements/). Datoen i navnet på representasjonsmappa angir når mappa ble opprettet.

## A. Diskbilde og uthentede filer i samme informasjonspakke

Når diskbildet og filsystemet som er hentet ut, skal beskrives som én ressurs, brukes én SIP. Diskbildet er primærrepresentasjonen. De uthentede filene kan bevares som en avledet representasjon når det er grunn til å ta vare på begge. Det kan for eksempel være tilfelle når det har krevd spesialkompetanse å hente ut filer fra et eldre filsystem. Vi fraråder å bevare derivater som enkelt kan gjenskapes maskinelt.

```text
diskett_001/
├── METS.xml
├── metadata/descriptive/catalogue.xml
├── representations/
│   ├── primary_20270115/
│   │   ├── METS.xml
│   │   └── data/diskett_001.img
│   └── extracted_20270115/
│       ├── METS.xml
│       └── data/
│           ├── BREV.WPD
│           ├── MANUS.WPD
│           └── NOTATER.WPD
└── schemas/
```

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

## B. Diskbilde og tre dokumenter som beskrives hver for seg

Når arkivet identifiserer og forvalter dokumentene som selvstendige ressurser, avleveres de i hver sin SIP. Her viser vi bare filstiene til innholdsfilene i de fire primærrepresentasjonene. Hver pakke skal også inneholde de påkrevde METS-filene og mappene for metadata og skjemaer.

```text
diskett_001/representations/primary_20270115/data/diskett_001.img
brev_001/representations/primary_20270115/data/BREV.WPD
manus_001/representations/primary_20270115/data/MANUS.WPD
notater_001/representations/primary_20270115/data/NOTATER.WPD
```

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

Se [felles krav til METS.xml](/nb/docs/reference/sip/1.1/) for pakka og representasjonene.
