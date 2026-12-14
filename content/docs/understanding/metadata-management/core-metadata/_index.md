---
title: Core metadata
weight: 1
---

You’re looking for a scan of a book with the author’s handwritten notes in the margins. A search in DPS returns three results with the same title and author. Which information package should you retrieve?

**Core metadata** helps you find packages and tell them apart even when their contents are very similar. In this example, the descriptions could tell you what each package contains.

- **E-book** – the edition the publisher supplied under legal deposit.
- **Scanned book** – the library’s lending copy of the first edition.
- **Scanned book** – the author’s own copy of the first edition, with handwritten notes in the margins.

Both scans are of the first edition. The description of the particular copy lets you choose the third package even without access to the library’s catalogue.

## What does the description cover?

Core metadata describes **the resource in the information package**. A description of the work alone is insufficient. In this example, each of the three digital exemplars is a separate intellectual entity with its own package, identifier and core metadata. The identifier can link the exemplar to a more detailed catalogue record.

In the package for the author’s copy, the library preserves the raw, uncropped scans as TIFF files, one per page. Together they form the primary representation of the scanned exemplar.

To produce a PDF, library staff spent considerable time manually cropping and straightening each page image. Recreating the PDF would mean repeating that work, so the library also preserves it as a [derived representation in the same package](/docs/understanding/information-packages/#new-package-or-new-representation). Both representations share the core metadata for the same digital exemplar.

The file format can suggest the role or status of a digital object. A video encoded with ProRes could be a working copy or a master. Two masters of the same programme may both use ProRes, yet one may be intended for television broadcast and the other for online distribution. Describe the intended use of each master explicitly.

## Core metadata and files in the SIP

DPS indexes the core metadata submitted through the API. The descriptive metadata file in the Submission Information Package (SIP) travels with the book and can preserve the library’s full catalogue description. A file accompanying the scanned representation can also document the particular printed copy used for scanning. [PREMIS events](/docs/understanding/metadata-management/preservation-events/) record what happened during processing.

The [metadata requirements](/docs/reference/descriptive-metadata/) define the fields and allowed values.
