---
title: Examples
weight: 5
aliases:
  - /docs/reference/sip/examples/
  - /docs/dps/sip/examples/
  - /docs/dps/reference/sip/examples/
---

Each example uses the [common METS profile](/docs/reference/sip/1.1/mets/#nb-sip-11). Submit [resource type](/docs/reference/sip/1.1/descriptive-metadata/#type), [digital origin](/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin) and [sources](/docs/reference/sip/1.1/descriptive-metadata/#source) with the submission.

{{< cards >}}
  {{< card link="images" title="Images" icon="document-text" >}} 
  {{< card link="moving-images" title="Moving images" icon="document-text" >}} 
  {{< card link="audio" title="Audio" icon="document-text" >}} 
{{< /cards >}}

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
| Feature film on DVD-Video saved as a disk image (ISO) | Film | Digitalisert | Videoplate |
| Master made from temporary 35 mm scans | Film | Digitalisert | Film |
| Restoration from preserved film scans | Film | Digitalisert | Digitalt objekt |
| Restoration from a preserved born-digital film | Film | Født digitalt | Digitalt objekt |
| CD-ROM saved as a disk image (ISO or BIN/CUE) | Diskbilde | Født digitalt | Optisk dataplate |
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

## Disk images in personal archives

A floppy disk contains three WordPerfect files. Decide which objects need their own descriptions and identifiers. Follow the [package and representation guidance](/docs/understanding/information-packages/) and [NBSIPSTR1, NBSIPSTR11 and NBSIPSTR12](/docs/reference/sip/1.1/structure-requirements/). Dates in representation names indicate when the folders were created.

### A. One disk image with extracted files

Use one SIP when the disk and extracted filesystem form a single resource. Preserve the image as the primary representation. Include the extracted files as a derived representation when preservation warrants the extra copy, for example after specialist recovery on an obsolete filesystem. Avoid keeping derivatives that are easy to recreate automatically.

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

### B. Disk image and three separately described documents

Use separate SIPs when the archive identifies and manages each document independently. The four primary content paths below omit each package's required METS, metadata and schema folders for brevity.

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

See the [common METS declarations](/docs/reference/sip/1.1/mets/#nb-sip-11) for the package and its representations.
