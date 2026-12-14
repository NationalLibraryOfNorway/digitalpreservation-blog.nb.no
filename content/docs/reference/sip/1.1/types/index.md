---
title: Resource types
weight: 2
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

DPS would derive the media group from `metadata.type`. Supply only the Norwegian value in the first column. The proposal retains the 25 existing types and adds `Fotografi`, `Podkast`, `Nettarkiv` and `Diskbilde`.

Choose the form or genre of the intellectual resource. Each term belongs to exactly one media group. For example, a book scanned to TIFF remains `Bok` under Tekst. A TIFF frame in a film scan belongs to a `Film` under Levende bilder.

## Tekst

| Value | English | Use for |
|---|---|---|
| `Bok` | Book | An independent, cohesive text published as one unit, including an e-book. |
| `Avis` | Newspaper | A periodical publication featuring news and current affairs. |
| `Tidsskrift` | Journal | A periodical publication with academic or thematic content. |
| `Artikkel` | Article | An independently described text published as part of a larger publication. |
| `Småtrykk` | Ephemera | A short, non-periodical item without book structure, including a born-digital equivalent. |
| `Brev` | Letter | An individual written communication between sender and recipient. |
| `Epost` | Email | An individual email message or a collection of messages preserved as one resource, including any accompanying attachments. |
| `Manuskript` | Manuscript | A draft or completed manuscript, including the manuscript of a subsequently published work. |
| `Musikkmanuskript` | Music manuscript | A manuscript primarily consisting of musical notation, including a complete handwritten score. |
| `Noter` | Sheet music | Music issued as sheet music or a score for performance. |
| `Programrapport` | Programme report | A document describing a programme's content or execution. |
| `Programstatistikk` | Programme statistics | A document presenting statistics on programme production or use. |

Use `Programstatistikk` for a scanned statistical report. Use `Datasett` for the underlying data when supplied as an independent dataset.

## Bilder

| Value | English | Use for |
|---|---|---|
| `Bilde` | Image | A still visual work such as a drawing, illustration or painting when no more specific type applies. |
| `Fotografi` | Photograph | A still image created by a photographic process, analogue or digital, preserved as a photograph. |
| `Kart` | Map | A visual representation of geographical or spatial information. |
| `Plakat` | Poster | A visual item intended for public display, communication or advertising. |
| `Postkort` | Postcard | A printed or digital postcard, typically combining an image with space for a short message. |
| `Referansemateriale` | Reference material | Visual material created or collected for documentation or reference. |

A photograph of a painting can serve three purposes. Choose `Bilde` when preserving the painting through reproduction, `Fotografi` when preserving the photograph as a work, and `Referansemateriale` when documenting the painting's condition. A photographic postcard preserved as a postcard is `Postkort`.

## Lyd

| Value | English | Use for |
|---|---|---|
| `Lydbok` | Audiobook | A narrated or audio-produced version of a literary work. |
| `Musikk` | Music | A recording with primarily musical content. |
| `Radio` | Radio | Material produced for radio, including programmes, original productions and continuous broadcast recordings. |
| `Dokumentasjonslyd` | Documentary audio | Recordings documenting events, people, expressions or environments, other spoken-word recordings and unassessed audio without a more specific classification. |
| `Podkast` | Podcast | An episode or series produced for on-demand audio distribution as a podcast. |

A radio programme redistributed as a podcast remains `Radio` when its production context is known.

## Levende bilder

| Value | English | Use for |
|---|---|---|
| `Film` | Film | Feature films, short films, documentaries, amateur films and other moving images, including unassessed material when a more specific type cannot be established. |
| `Fjernsyn` | Television | Programmes, original productions and continuous broadcasts produced for television distribution. |

An individual online video with comments and subtitles remains a moving image resource. Use `Fjernsyn` for a known television production and `Film` when no more specific term applies. A web capture preserving the surrounding site belongs under Nettarkiv.

## Strukturerte data

| Value | English | Use for |
|---|---|---|
| `Datasett` | Dataset | A systematically organized collection for processing, exchange, analysis or retrieval, including structured and semi-structured data. |
| `Database` | Database | The complete content of a database preserved as a whole, including its structure and relationships where applicable. |

A catalogue export prepared as an independent research resource is a `Datasett`. An export preserving the whole database is a `Database`, even if both arrive as CSV. A research corpus can be defined by persistent identifiers, selection criteria and annotations linking to individually preserved resources.

## Nettarkiv

| Value | English | Use for |
|---|---|---|
| `Nettarkiv` | Web archive | Resources captured with their web context through domain, selective, thematic, event-based or other web harvesting. |

A newspaper or dataset acquired individually from a website retains its own resource type.

## Sammensatt digitalt materiale

This group covers components preserved together when their organization, relationships or context are significant. The content can be mixed or unassessed.

| Value | English | Use for |
|---|---|---|
| `Diskbilde` | Disk image | A digital representation of the logical or physical structure and contents of a storage medium preserved as an independently identified resource. |

A CD-ROM preserved as a carrier image can be a `Diskbilde`. If the preservation objective is a published book and the ISO is its technical representation, use `Bok`.

[Disk images in personal archives](/docs/reference/sip/1.1/personal-archives/)
