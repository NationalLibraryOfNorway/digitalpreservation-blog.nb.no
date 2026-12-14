---
title: Eksempler på klassifisering og metadata
weight: 4
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

[Ressurstyper](/nb/docs/reference/sip/1.1/types/) · [Digitalt opphav og kildemedium](/nb/docs/reference/sip/1.1/origin/) · [Metadata og validering ved innlevering](/nb/docs/reference/sip/1.1/metadata/)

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
| Spillefilm på DVD-Video avbildet som ISO | Film | Digitalisert | Videoplate |
| Master produsert fra midlertidige skanninger av 35 mm film | Film | Digitalisert | Film |
| Restaurering basert på bevarte filmskanninger | Film | Digitalisert | Digitalt objekt |
| Restaurering basert på en bevart film som er født digitalt | Film | Født digitalt | Digitalt objekt |
| CD-ROM avbildet som ISO eller BIN/CUE | Diskbilde | Født digitalt | Optisk dataplate |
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

[Diskbilder i personarkiv](/nb/docs/reference/sip/1.1/personal-archives/)

## Forespørsel med alle metadataelementene

Arkivet har skannet et papirfotografi fra et album. Bildet har en håndskrevet tekst på norsk. Ressursen har en egen URN i `metadata.identifier`. Inventarnummeret i `metadata.source[0].identifier` viser til papirfotografiet. Eksempelet bruker fiktive opplysninger.

```json
{
  "objectId": "foto_001",
  "priority": 50,
  "metadata": {
    "type": "Fotografi",
    "digitalOrigin": "Digitalisert",
    "identifier": [
      {
        "type": "URN",
        "value": "urn:example:foto_001"
      }
    ],
    "title": {
      "value": "Fisketur i Rondane",
      "lang": "nob"
    },
    "alternative": [
      {
        "type": "translated title",
        "value": "Fishing in Rondane",
        "lang": "eng"
      }
    ],
    "creator": [
      {
        "name": "Nordmann, Kari",
        "type": "person",
        "role": "Photographer"
      }
    ],
    "contributor": [
      {
        "name": "Nordmann, Ola",
        "type": "person",
        "role": "depicted"
      }
    ],
    "publisher": [
      {
        "name": "Eksempelarkivet",
        "type": "korporasjon"
      }
    ],
    "spatial": [
      {
        "name": "Rondane",
        "type": "Depicted location"
      }
    ],
    "date": [
      {
        "type": "Content date",
        "value": "1938"
      },
      {
        "type": "digitized",
        "value": "2022-03-05"
      }
    ],
    "language": [
      {
        "type": "written language",
        "value": "nob"
      }
    ],
    "relation": [
      {
        "type": "isPartOf",
        "title": "Fjellturer i Norge",
        "lang": "nob",
        "id": "album_001"
      }
    ],
    "source": [
      {
        "medium": "Fotografisk positivkopi",
        "identifier": [
          {
            "type": "inventory number",
            "value": "FOTO-001"
          }
        ],
        "description": "Papirfotografi med håndskrevet tekst",
        "uri": "https://example.org/catalogue/FOTO-001"
      }
    ],
    "provenance": [
      {
        "value": "Fotografen ga albumet til Eksempelarkivet i 1979.",
        "lang": "nob"
      }
    ],
    "subject": [
      {
        "value": "fiske"
      }
    ],
    "description": [
      {
        "value": "Ola fisker i Rondane. Sted og årstall er skrevet på bildet.",
        "lang": "nob"
      }
    ]
  }
}
```
