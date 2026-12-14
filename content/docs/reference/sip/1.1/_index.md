---
title: NB-SIP-1.1 (draft)
weight: 6
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

NB-SIP-1.1 proposes one METS profile for all media. You classify the resource in the Submission API before uploading files. For example, a film transferred from VHS has resource type `Film`, digital origin `Digitalisert` and source medium `Videobånd`. The METS files identify the package profile.

## Describe one resource per package

Each SIP MUST describe exactly one intellectual entity (resource). Describe it once in the submission's `metadata` object. A package can contain several technical representations of that resource. Files such as subtitles, comments, thumbnails and documentation can accompany the resource without changing its classification.

1. Choose the most specific applicable resource `type`. DPS resolves the media group from the vocabulary.
2. Set `digitalOrigin` for the principal resource.
3. For digitized resources, include at least one `source`. For born-digital resources, include sources when applicable. Give each source one `medium`.
4. Use the common METS declarations for the package and each representation.

## Common METS declarations

The following values apply to the root element of **every** METS document in an NB-SIP-1.1 package, including each representation. They replace the media-specific category and content information type rules for audio, images, moving images, text, datasets and web archives.

| Attribute on `mets:mets` | Value | Requirement | E-ARK rule |
|---|---|---|---|
| `TYPE` | `OTHER` | MUST, 1..1 | CSIP2 |
| `csip:OTHERTYPE` | `OTHER` | MUST, 1..1 | CSIP3 |
| `csip:CONTENTINFORMATIONTYPE` | `OTHER` | MUST, 1..1 | CSIP4 |
| `csip:OTHERCONTENTINFORMATIONTYPE` | `NB-SIP-1.1` | MUST, 1..1 | CSIP5 |

Keep the E-ARK SIP `PROFILE` URI. The NB identifier goes in `csip:OTHERCONTENTINFORMATIONTYPE`. This example shows only the root element.

```xml
<mets:mets xmlns:mets="http://www.loc.gov/METS/"
           xmlns:csip="https://DILCIS.eu/XML/METS/CSIPExtensionMETS"
           OBJID="diskett_001"
           LABEL="Diskett 001"
           TYPE="OTHER"
           csip:OTHERTYPE="OTHER"
           csip:CONTENTINFORMATIONTYPE="OTHER"
           csip:OTHERCONTENTINFORMATIONTYPE="NB-SIP-1.1"
           PROFILE="https://earksip.dilcis.eu/profile/E-ARK-SIP-v2-2-0.xml">
  <!-- Other required METS content omitted. -->
</mets:mets>
```

The other [SIP structure requirements](/docs/reference/sip/structure-requirements/) and [general METS rules](/docs/reference/sip/mets/) still apply. In particular, use the relevant folder name as `OBJID`, reference representations from the root METS and include descriptive metadata files at package level. API metadata does not replace those files. See [CSIP2–6](https://earkcsip.dilcis.eu/#CSIP2) and the [E-ARK SIP specification](https://earksip.dilcis.eu/).

In scenario A of the [disk image example](/docs/reference/sip/1.1/personal-archives/), the three METS files have different `OBJID` values. Use `diskett_001` at package level, `primary_20270115` for the disk image and `extracted_20270115` for the extracted files. All three use the same four values above.

## Metadata and examples

- [Submission metadata and validation](/docs/reference/sip/1.1/metadata/)
- [Resource types](/docs/reference/sip/1.1/types/)
- [Digital origin and source medium](/docs/reference/sip/1.1/origin/)
- [Classification and metadata examples](/docs/reference/sip/1.1/examples/)
- [Disk images in personal archives](/docs/reference/sip/1.1/personal-archives/)
