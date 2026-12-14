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

## Resource types and media groups

DPS uses the resource type to determine the media group. Both exemplars are books (`Bok`) and belong to the text group (`Tekst`). A TIFF file could just as easily contain a frame from a film. In that case the resource is a film (`Film`) and belongs to the moving image group (`Levende bilder`).

The purpose of preservation matters, too. An ISO file might be a way to preserve a book published on CD-ROM. If the archive is preserving the structure and contents of the disc as a resource in its own right, the same file represents a disk image (`Diskbilde`).

## Digital origin

Digital origin describes how the resource came to be digital. The publisher created the e-book digitally (`Født digitalt`). The scanned copy is digitized (`Digitalisert`), and its source medium is paper (`Papir`).

The distinction also matters when the original carrier stores digital signals. An audio CD and a CD-ROM look alike, but they play different roles.

- **Audio CD.** Transferring the music from a carrier designed for audio counts as digitization in DPS, even though the sound is already digitally encoded.
- **CD-ROM.** Recovering files from a general-purpose data disc preserves their existing origin. An e-book created digitally remains born digital. A scan stored on the same disc remains digitized.

## Sources and carriers

A source is an object used to produce the resource or an object the resource documents. The source medium describes what kind of object it is. For a newspaper scanned from microfilm, the resource is the newspaper and the source medium is microfilm, even if the newspaper first appeared on paper.

A born-digital resource can also have a physical source. A digital photograph documenting an audio cassette was created by the camera. The cassette is the source because it is the object being documented. Transferring the recording from that cassette would produce a different resource with a different digital origin.

The role of a carrier can change. When the publisher uses a USB drive solely to transfer the e-book, the drive is omitted from the source information. If an archive preserves a disk image of the drive itself, the drive is the source of that image.

## Digital origin and sources after further processing

A film archive scans a reel of 35 mm film and uses the scans to make a master. If the scans are temporary working files, the reel is the source of the master. If the archive preserves the scans as a separate resource and later uses them for a restoration, the preserved scans are the source of the restored master.

The source has changed from film to an existing digital object (`Digitalt objekt`). Both masters still trace their digital origin to the scanning of the film. Copying files, migrating formats or creating a new master leaves that origin unchanged.

## Core metadata and files in the SIP

DPS indexes the core metadata submitted through the API. The descriptive metadata file in the Submission Information Package (SIP) travels with the book and can preserve the library’s full catalogue description. A file accompanying the scanned representation can also document the particular printed copy used for scanning. [PREMIS events](/docs/understanding/metadata-management/preservation-events/) record what happened during processing.

The [SIP 1.1 metadata requirements](/docs/reference/sip/1.1/descriptive-metadata/) define the fields and allowed values. The [classification examples](/docs/reference/sip/1.1/examples/#classification-examples) show how they apply to different resources.
