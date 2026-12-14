---
title: Disk images in personal archives
weight: 5
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

A floppy disk contains three WordPerfect files. Decide which objects need their own descriptions and identifiers. Follow the [package and representation guidance](/docs/understanding/information-packages/) and [NBSIPSTR1, NBSIPSTR11 and NBSIPSTR12](/docs/reference/sip/structure-requirements/). Dates in representation names indicate when the folders were created.

## A. One disk image with extracted files

Use one SIP when the disk and extracted filesystem form a single resource. Preserve the image as the primary representation. Include the extracted files as a derived representation when preservation warrants the extra copy, for example after specialist recovery on an obsolete filesystem. Avoid keeping derivatives that are easy to recreate automatically.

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

Supply the applicable schemas. Retain original paths where possible. Document the relationship, extraction purpose, software and version, outcome, omissions and changed paths in [PREMIS events](/docs/reference/preservation-events/). Discuss partial or selective recovery with NB before treating it as a representation of the whole disk.

Use this disk metadata for A or for the first package in B.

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
      "description": "3.5-inch floppy disk from a personal archive"
    }
  ]
}
```

## B. Disk image and three separately described documents

Use separate SIPs when the archive identifies and manages each document independently. The four primary content paths below omit each package's required METS, metadata and schema folders for brevity.

```text
diskett_001/representations/primary_20270115/data/diskett_001.img
brev_001/representations/primary_20270115/data/BREV.WPD
manus_001/representations/primary_20270115/data/MANUS.WPD
notater_001/representations/primary_20270115/data/NOTATER.WPD
```

Each document points back to the preserved disk image. The disk's own Source identifies the floppy. For example, the letter has its own metadata.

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
      "description": "Original path BREV.WPD"
    }
  ]
}
```

The catalogue identifies the other two files as manuscripts. Use these values in the same pattern, retaining the disk image source identifier.

| File | Type | Resource identifier | Title | Source description |
|---|---|---|---|---|
| MANUS.WPD | Manuskript | `urn:example:manus_001` | Romanutkast | Original path MANUS.WPD |
| NOTATER.WPD | Manuskript | `urn:example:notater_001` | Arbeidsnotater | Original path NOTATER.WPD |

Both arrangements preserve four content files from one floppy. A describes one resource with two representations. B describes four resources with one representation each.

See the [common METS declarations](/docs/reference/sip/1.1/) for the package and its representations.
