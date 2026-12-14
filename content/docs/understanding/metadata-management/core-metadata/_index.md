---
title: Core metadata
weight: 1
---

A publisher sends the National Library of Norway an e-book under legal deposit. The library also scans a printed copy of the same work. DPS treats these as **two digital exemplars**. Each exemplar is a separate intellectual entity with its own information package, identifier and core metadata.

**Core metadata** gives DPS a common way to describe and identify resources across collections. The description submitted through the API makes each resource searchable, even when the reader has no access to the original catalogue. An identifier can link the resource back to a more detailed catalogue record.

## What does the description cover?

Core metadata describes **the resource in the information package**. In the book example, that resource is the individual digital exemplar. A description of the work alone is insufficient. Both packages can have the same title, author and plot summary. How can someone who finds both in a search tell what each package contains?

For the e-book, the description can identify the edition the publisher supplied under legal deposit. For the digitized exemplar, it can identify the printed edition and the particular copy the library scanned. If the library scanned the same copy more than once, an identifier for each scan can distinguish the resulting digital exemplars.

The library preserves the raw, uncropped scans as TIFF files, one per page. Together they form the primary representation of the scanned exemplar.

To produce a PDF, library staff spent considerable time manually cropping and straightening each page image. Recreating the PDF would mean repeating that work, so the library also preserves it as a [derived representation in the same package](/docs/understanding/information-packages/#new-package-or-new-representation). Both representations share the core metadata for the same digital exemplar.

The file format can suggest the role or status of a digital object. A video encoded with ProRes could be a working copy or a master. Two masters of the same programme may both use ProRes, yet one may be intended for television broadcast and the other for online distribution. Describe the intended use of each master explicitly.

## Core metadata and files in the SIP

DPS indexes the core metadata submitted through the API. The descriptive metadata file in the Submission Information Package (SIP) travels with the book and can preserve the library’s full catalogue description. A file accompanying the scanned representation can also document the particular printed copy used for scanning. [PREMIS events](/docs/understanding/metadata-management/preservation-events/) record what happened during processing.

The [metadata requirements](/docs/reference/descriptive-metadata/) define the fields and allowed values.
