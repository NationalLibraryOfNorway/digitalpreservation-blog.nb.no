---
title: Digital origin and source medium
weight: 3
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

Set `metadata.digitalOrigin` once for the resource. For `Digitalisert`, supply at least one object in `metadata.source`. For `Født digitalt`, include sources when applicable. Each source requires one `medium`.

## Digital origin

| Value | Meaning |
|---|---|
| Født digitalt | Originally created digitally, including subsequent masters of born-digital resources. |
| Digitalisert | Produced by digitizing physical material or transferring content from a dedicated carrier, including digital carriers such as audio CDs or DAT. Subsequent masters of digitized resources retain this origin. |

For external digital deliveries, assume `Født digitalt` unless information indicates otherwise. Depositors need not investigate undocumented production history. Use `Digitalisert` for a known external scan, even when the original carrier cannot be identified.

- Follow the principal resource and production purpose for mixed works. A restored historical film with a new soundtrack remains `Digitalisert`. A born-digital podcast using archival clips remains `Født digitalt`.
- Repackaging, migration, copying and re-archiving preserve origin. Retaining or discarding production intermediates has no effect on origin.
- Recovering existing files from general-purpose storage retains their origin. A drive used solely for delivery has no bearing on classification.
- A new digital photograph documenting a cassette is born digital. A scan reproducing an existing photographic print is digitized.

## Source medium

Each `source` entry describes an object used to produce the resource or an object documented by it. Its `medium` identifies the material or carrier of that source. NB extends [Dublin Core Medium](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/terms/medium/) to cover an existing digital source (`Digitalt objekt`) and to record when the medium cannot be established (`Ukjent`). For example, a TIFF scan of a newspaper on microfilm has `medium` set to `Mikrofilm`. File characterization records TIFF separately.

You SHOULD choose the most specific supported value known for each source. Both levels below are valid. Supply **one** value per object. DPS can group narrower values under their parent.

| Broad value | Narrower values and examples |
|---|---|
| Lyd | `Lydbånd` for reels, cassettes and DAT. `Lydplate` for vinyl, shellac, audio CD and MiniDisc. `Lydsylinder` for audio cylinders. |
| Video | `Videobånd` for VHS, U-matic and Digital Betacam. `Videoplate` for DVD-Video, Blu-ray Video and LaserDisc. |
| Film | Motion picture film, including 8, 16, 35 and 70 mm. |
| Papir | Paper books, newspapers, manuscripts, maps, posters and sheet music. Use photographic material for photographic prints on paper. |
| Fotografisk materiale | `Fotografisk positivkopi` for photographic prints. `Fotografisk negativ` for negatives on film or glass. `Dias` for positive transparencies. Use the broad term for other photographic processes. |
| Mikroform | `Mikrofilm` for microfilm. `Mikrofiche` for microfiche. |
| Databærer | `Diskett` for floppy disks. `Optisk dataplate` for CD-ROM or DVD-ROM. `Databånd` for data tape. `Harddisk` for hard disks. `Flashminne` for memory cards or USB flash drives. |
| Digitalt objekt | An existing digital object, including an independently preserved scan, master or disk image used for further production. |
| Ukjent | This value MUST only be used when the source medium cannot be established. |

If you know the carrier was video but cannot identify the technology, use `Video`. If you cannot establish whether a newspaper came from paper or microfilm, use `Ukjent`. If a known source fits no available term, contact NB to request an addition. There is no `Annet` value.

### Identifying sources

- Record each source separately, even if several share a medium. Group multiple identifiers for the same object in its own identifier array.
- Provide a persistent identifier or inventory number whenever available. For new workflows, establish source identifiers where possible. Omit unavailable identifiers. Never invent placeholders.
- Ignore temporary intermediates. A master created from temporary scans points to the film. A new master derived from an independently preserved scan points to the scan using `Digitalt objekt` and its identifier.
- For visual documentation of an object, identify the documented object. Omit carriers used only for transport.
- Use the actual carrier for a disk image. File characterization records ISO, IMG, BIN/CUE or other technical formats separately.

[Classification and metadata examples](/docs/reference/sip/1.1/examples/)
