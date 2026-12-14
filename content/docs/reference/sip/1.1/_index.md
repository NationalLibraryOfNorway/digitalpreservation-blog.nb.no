---
title: Version 1.1
weight: 5
---

## What’s new since version 1.0?

Version 1.1 replaces six media-specific METS profiles with one profile for the package and all its representations. The [Submission API](/docs/reference/api/#nb-sip-11) checks the classification before file upload.

- **Resource type.** DPS derives the media group from [`type`](/docs/reference/sip/1.1/descriptive-metadata/#type). Four new values are available alongside the existing 25 — `Fotografi`, `Podkast`, `Nettarkiv` and `Diskbilde`.
- **Digital origin.** The new [`digitalOrigin`](/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin) field requires either `Født digitalt` or `Digitalisert`.
- **Sources.** Digitized resources require at least one [`source`](/docs/reference/sip/1.1/descriptive-metadata/#source). Each source requires a `medium`. Source identifiers are optional but are recommended when available.

## Requirements and examples

- [Package structure](/docs/reference/sip/1.1/structure-requirements/)
- [METS.xml requirements](/docs/reference/sip/1.1/mets/)
- [Descriptive metadata](/docs/reference/sip/1.1/descriptive-metadata/)
- [Examples](/docs/reference/sip/1.1/examples/)
