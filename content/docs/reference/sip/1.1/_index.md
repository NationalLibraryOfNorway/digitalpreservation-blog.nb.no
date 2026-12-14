---
title: Version 1.1 (draft)
weight: 5
---

> [!IMPORTANT]
> **NB-SIP-1.1 draft.** For submissions today, follow the [published requirements](/docs/reference/sip/1.0/).

NB-SIP-1.1 proposes one METS profile for all media. You classify the resource in the Submission API before uploading files. For example, a film transferred from VHS has resource type `Film`, digital origin `Digitalisert` and source medium `Videobånd`. The METS files identify the package profile.

## Describe one resource per package

Each SIP MUST describe exactly one intellectual entity (resource). Describe it once in the submission's `metadata` object. A package can contain several technical representations of that resource. Files such as subtitles, comments, thumbnails and documentation can accompany the resource without changing its classification.

1. Choose the most specific applicable resource [`type`](/docs/reference/sip/1.1/descriptive-metadata/#type). DPS resolves the media group from the vocabulary.
2. Set [`digitalOrigin`](/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin) for the principal resource.
3. For digitized resources, include at least one [`source`](/docs/reference/sip/1.1/descriptive-metadata/#source). For born-digital resources, include sources when applicable. Give each source one `medium`.
4. Use the common METS declarations for the package and each representation.

See the [classification examples](/docs/reference/sip/1.1/examples/) and [checks before upload](/docs/reference/api/#nb-sip-11).

## Requirements and examples

- [Package structure](/docs/reference/sip/1.1/structure-requirements/)
- [METS.xml requirements](/docs/reference/sip/1.1/mets/)
- [Descriptive metadata](/docs/reference/sip/1.1/descriptive-metadata/)
- [Examples](/docs/reference/sip/1.1/examples/)
