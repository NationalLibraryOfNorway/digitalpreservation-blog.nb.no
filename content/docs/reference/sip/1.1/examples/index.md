---
title: Classification and metadata examples
weight: 4
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

[Resource types](/docs/reference/sip/1.1/types/) · [Digital origin and source medium](/docs/reference/sip/1.1/origin/) · [Submission metadata and validation](/docs/reference/sip/1.1/metadata/)

## Classification examples

A dash indicates that Source is omitted. Values in the last column refer to source objects, including those used to produce born-digital resources.

| Resource | Type | Digital origin | Source medium |
|---|---|---|---|
| Book scanned from paper | Bok | Digitalisert | Papir |
| E-book delivered on a USB drive | Bok | Født digitalt | — |
| Newspaper scanned from microfilm | Avis | Digitalisert | Mikrofilm |
| Known historical newspaper scan, carrier unknown | Avis | Digitalisert | Ukjent |
| Glass plate negative scanned externally | Fotografi | Digitalisert | Fotografisk negativ |
| Digital photograph documenting a cassette | Referansemateriale | Født digitalt | Lydbånd |
| Audio CD transferred to BIN/CUE | Musikk | Digitalisert | Lydplate |
| Music delivered as files | Musikk | Født digitalt | — |
| Radio transferred from DAT | Radio | Digitalisert | Lydbånd |
| Television transferred from Digital Betacam | Fjernsyn | Digitalisert | Videobånd |
| Feature film on DVD-Video captured as ISO | Film | Digitalisert | Videoplate |
| Master made from temporary 35 mm scans | Film | Digitalisert | Film |
| Restoration from preserved film scans | Film | Digitalisert | Digitalt objekt |
| Restoration from a preserved born-digital film | Film | Født digitalt | Digitalt objekt |
| CD-ROM imaged as ISO or BIN/CUE | Diskbilde | Født digitalt | Optisk dataplate |
| Forensic image of a personal hard drive | Diskbilde | Født digitalt | Harddisk |
| USB flash drive preserved as an image | Diskbilde | Født digitalt | Flashminne |
| Born-digital database recovered from data tape | Database | Født digitalt | Databånd |
| Domain crawl | Nettarkiv | Født digitalt | — |

The general-purpose disk examples assume born-digital material unless evidence indicates another origin.

## Metadata examples

These are `metadata` objects. A publisher delivers a born-digital book on a USB drive. The drive serves only for transport, so omit Source.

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

A scan can have a known carrier type even when no inventory number survives.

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
      "description": "Scanned in 2005"
    }
  ]
}
```

For the next issue, the archive knows it was scanned but cannot establish the carrier.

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

A restoration can use two distinct film reels and a separate soundtrack.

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

[Disk images in personal archives](/docs/reference/sip/1.1/personal-archives/)

## Request with all metadata elements

An archive scanned a photographic print from an album. The print bears a handwritten caption in Norwegian. The resource has its own URN in `metadata.identifier`. The inventory number in `metadata.source[0].identifier` identifies the print. The example uses fictional data.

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
