---
title: Metadata Requirements
weight: 4
aliases:
  - /docs/reference/descriptive-metadata/
  - /docs/dps/api/submission/metadata/
  - /docs/dps/reference/descriptive-metadata/
---

The National Library of Norway requires a metadata file in the Submission Information Package (SIP) and a set of descriptive metadata submitted through the Submission API.
DPS indexes the metadata you submit through the API so that the resource can be found in searches.

The metadata requirements are based on [Dublin Core](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/), an international ISO standard widely used in archives, libraries, and digital collections. 
Dublin Core was chosen because it is relatively easy to understand, simple to implement, and both flexible and extensible. 
To make the metadata more structured, the standard are supplemented with attributes.

Most metadata elements are optional, but it is strongly recommended to provide as complete metadata as possible. This enhances searchability and improves the long-term understanding and usability of the resources.

## General Guidelines for the Use of Standards
- Punctuation and character encoding for field input should follow [UTF-8](https://snl.no/UTF-8).
- [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) is used as the standard for specifying language when the lang attribute is applied.
- [ISO 8601-2](https://www.iso.org/obp/ui/en/#iso:std:iso:8601:-2:ed-1:v1:en) is used as the standard format for specifying dates and times.
- [ISO 3166-1 alpha-2](https://www.iso.org/obp/ui/en/#iso:std:iso:3166:-1:ed-4:v1:en) is used to specify country codes.

## Describing the resource {#metadata-elements}

Describe **the specific preservation object in the package**. Information about the work, collection or another higher-level object is relevant, but is not sufficient on its own. Add details about the exemplar, version, processing or content segment so users can understand what the package preserves and distinguish it from similar packages without retrieving the files. A meaningful title can help. See [examples of resource-level descriptions](/docs/understanding/metadata-management/core-metadata/#what-does-the-description-cover).

When you create a submission, you must provide these four fields in `metadata` for every resource.

Use the Norwegian vocabulary values exactly as shown. See [validation at submission creation](/docs/reference/api/#nb-sip-11).

| Field | Requirement | Cardinality | Form |
|---|---|---|---|
| `type` | MUST | 1..1 | Resource type string |
| `title` | MUST | 1..1 | Title of the resource |
| `identifier` | MUST | 1..n | Resource identifiers, each with `type` and `value` |
| `digitalOrigin` | MUST | 1..1 | `Født digitalt` or `Digitalisert` |

**When is a source required?**

The requirement for `source` depends on the value of `digitalOrigin`.

- `Digitalisert` – You MUST provide at least one source.
- `Født digitalt` – A source is optional. You SHOULD provide one when applicable.

The following requirements apply to each source you provide.

| Field | Requirement | Cardinality | Form |
|---|---|---|---|
| `source[].medium` | MUST | 1..1 per source | Source medium string |
| `source[].identifier` | SHOULD when available | 0..n per source | Array of identifiers, each with `type` and `value` |
| `source[].description` | MAY | 0..1 per source | Free text |
| `source[].uri` | MAY | 0..1 per source | Link to further information |

### Type


| Name        | **Type**                                                                                                                                      |
|:------------|:----------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Form/genre of the resource. The National Library uses its own controlled vocabulary for allowed types. The vocabulary terms are in Norwegian. |
| Requirement | MUST                                                                                                                                          |
| Cardinality | 1..1                                                                                                                                          | 


> [!NOTE]
> We would like input and suggestions for any missing terms in this vocabulary. It is possible to request the addition of new types if needed.



DPS derives the media group from `metadata.type`. Supply only the Norwegian value in the first column. Version 1.1 retains the 25 existing types and adds `Fotografi`, `Podkast`, `Nettarkiv` and `Diskbilde`.

Choose the form or genre of the intellectual resource. Each term belongs to exactly one media group. For example, a book scanned to TIFF remains `Bok` under Tekst. A TIFF frame in a film scan belongs to a `Film` under Levende bilder.

#### Tekst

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

#### Bilder

| Value | English | Use for |
|---|---|---|
| `Bilde` | Image | A still visual work such as a drawing, illustration or painting when no more specific type applies. |
| `Fotografi` | Photograph | A still image created by a photographic process, analogue or digital, preserved as a photograph. |
| `Kart` | Map | A visual representation of geographical or spatial information. |
| `Plakat` | Poster | A visual item intended for public display, communication or advertising. |
| `Postkort` | Postcard | A printed or digital postcard, typically combining an image with space for a short message. |
| `Referansemateriale` | Reference material | Visual material created or collected for documentation or reference. |

A photograph of a painting can serve three purposes. Choose `Bilde` when preserving the painting through reproduction, `Fotografi` when preserving the photograph as a work, and `Referansemateriale` when documenting the painting's condition. A photographic postcard preserved as a postcard is `Postkort`.

#### Lyd

| Value | English | Use for |
|---|---|---|
| `Lydbok` | Audiobook | A narrated or audio-produced version of a literary work. |
| `Musikk` | Music | A recording with primarily musical content. |
| `Radio` | Radio | Material produced for radio, including programmes, original productions and continuous broadcast recordings. |
| `Dokumentasjonslyd` | Documentary audio | Recordings documenting events, people, expressions or environments, other spoken-word recordings and unassessed audio without a more specific classification. |
| `Podkast` | Podcast | An episode or series produced for on-demand audio distribution as a podcast. |

A radio programme redistributed as a podcast remains `Radio` when its production context is known.

#### Levende bilder

| Value | English | Use for |
|---|---|---|
| `Film` | Film | Feature films, short films, documentaries, amateur films and other moving images, including unassessed material when a more specific type cannot be established. |
| `Fjernsyn` | Television | Programmes, original productions and continuous broadcasts produced for television distribution. |

An individual online video with comments and subtitles remains a moving image resource. Use `Fjernsyn` for a known television production and `Film` when no more specific term applies. A web capture preserving the surrounding site belongs under Nettarkiv.

#### Strukturerte data

| Value | English | Use for |
|---|---|---|
| `Datasett` | Dataset | A systematically organized collection for processing, exchange, analysis or retrieval, including structured and semi-structured data. |
| `Database` | Database | The complete content of a database preserved as a whole, including its structure and relationships where applicable. |

A catalogue export prepared as an independent research resource is a `Datasett`. An export preserving the whole database is a `Database`, even if both arrive as CSV. A research corpus can be defined by persistent identifiers, selection criteria and annotations linking to individually preserved resources.

#### Nettarkiv

| Value | English | Use for |
|---|---|---|
| `Nettarkiv` | Web archive | Resources captured with their web context through domain, selective, thematic, event-based or other web harvesting. |

A newspaper or dataset acquired individually from a website retains its own resource type.

#### Sammensatt digitalt materiale

This group covers components preserved together when their organization, relationships or context are significant. The content can be mixed or unassessed.

| Value | English | Use for |
|---|---|---|
| `Diskbilde` | Disk image | A digital representation of the logical or physical structure and contents of a storage medium preserved as an independently identified resource. |

A CD-ROM preserved as a carrier image can be a `Diskbilde`. If the preservation objective is a published book and the ISO is its technical representation, use `Bok`.

**Example:**
```json
{
  "type": "Bilde"
}
```

### Identifier

| Name        | **Identifier**                                                                                                              |
|:------------|:----------------------------------------------------------------------------------------------------------------------------|
| Description | Identifiers (identifier type + ID/value).<br> The `type` and `value` attributes MUST be used to define the identifier type. |
| Requirement | MUST                                                                                                                        |
| Cardinality | 1..n                                                                                                                        |

**Guidelines for use:**

The identifier type MUST be defined. 
The use of the `type attribute should be meaningful to the designated community, reflect the metadata catalog or system, and be applied consistently (using a standardized format).

Examples of identifier types may include URN, PID, URI to a record in a catalog or metadata system, document ID, issue ID, copy number, ISBN, ISSN, ISMN, ISNI, DOI, record label, etc.

**Examples:**
```json
{
  "identifier": [
    {
      "type": "URN",
      "value": "URN:NBN:no-nb_digifoto_20220311_00191_NB_PE_VM_M_05_09_01_036"
    },
    {
      "type": "image-id",
      "value": "NB_PE_VM_M_05_09_01_036"
    },
    {
      "type": "inventory number",
      "value": "POEL00003975"
    }
  ]
}
```

### Title

| Name        | **Title**                                                                                                                                                                                                  |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Name given to the resource. If a title is missing, the recommended practice is to assign the resource a “meaningful” title. <br> The `lang` attribute SHOULD be used to specify the language of the title. |
| Requirement | MUST                                                                                                                                                                                                       |
| Cardinality | 1..1                                                                                                                                                                                                       |

**Guidelines for use:**

Every package MUST have a title.

Some resources already have predefined titles, such as books, journals, articles, painted works, artistic photographs, etc. 
When a title is missing, the recommended practice is to devise a “meaningful” title for the resource. 
By meaningful, we mean a title that facilitates recognition and identification of the resource, essentially, a name that makes sense to the designated community.

The language of the title should be specified according to the [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) standard, when the `lang` attribute is applied.
 
**Examples:**
```json
{
  "title": {
    "value": "Ola and Kari on a fishing trip in Rondane",
    "lang": "eng"
  }
}
```
```json
{
  "title": {
    "value": "Photographic negative from June 1972 [image 394]",
    "lang": "eng"
  }
}
```
```json
{
  "title": {
    "value": "20131007.jpg"
  }
}
```

### Alternative

| Name        | **Alternative**                                                                                                                                                                               |
|:------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Alternative Title (original title, subtitle, etc.) <br>The `type` attribute MUST be used to specify the type of title. <br> The `lang` attribute SHOULD be used to specify the language code. |
| Requirement | SHOULD                                                                                                                                                                                        |
| Cardinality | 0..n                                                                                                                                                                                          |

**Guidelines for use:**

This element allows the resource to be given multiple titles. For example titles on different languages, working titles, etc.

To improve searchability by title, it is recommended to add an alternative title when the original title contains numbers and/or special characters, or when numbers are originally written out as words. 

The alternative titles MUST have a type, to describe what kind of title is submitted.
The use of the type attribute should be meaningful to the designated community, reflect the metadata catalog or system, and be applied consistently (using a standardized format).

The language of the title should be specified according to the [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) standard, using the `lang` attribute is applied.

**Example:**
```json
{
  "alternative": [
    {
      "type": "original title",
      "value": "Ola and Kari on fishing trip in Rondane",
      "lang": "eng"
    }
  ]
}
```

### Creator

| Name        | **Creator**                                                                                                                                                                                                                                                                                                                                                                                                      |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Name or entity appearing in a central role (e.g. author, composer, film director, photographer, etc.). <br>The`role` attribute SHOULD be used to define the specific role. <br>The `type` attribute SHOULD be used to indicate the type of entity. Allowed types include: `person`, `korporasjon`, `konferanse`, `standardtittel`. <br>The `authority` attribute SHOULD be used to specify the authority source. |
| Requirement | SHOULD                                                                                                                                                                                                                                                                                                                                                                                                           |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                                                                                                                                             |

**Guidelines for use:**

The use of an authority file is recommended whenever one is available, both for personal names and corporate entities. 
The specific authority file used must be identified. 
An example of such a register is the Norwegian [Shared Authority file for Persons and Corporate Bodies](https://bibliotekutvikling.no/kunnskapsorganisering/vokabularer-utkast/felles-autoritetsregister-for-personer-og-korporasjoner/).

The creator should also be identified using their full name ("last name, first name" or "corporation name"). 
Birth and death years may be included in parentheses after the name. 
Examples: 
*Nesbø, Jo (1960– )*, *Shakespeare, William (1564–1616)*. 

`type` should be specified to indicate whether the name refers to a person or a corporation. 
This is handled in different ways across various metadata catalogs and authority files. 
Currently, the following values are allowed to define the type of name or entity though additional types may be added if needed. The vocabulary terms for `type` are in Norwegian: 

- `person`
- `korporasjon` (organization)
- `konferanse` (conferance)
- `standardtittel` (uniform title. e.g., treaty, contract)

The role of the person or organization should be specified using the `role` attribute. 
Examples of roles include: 
author, composer, film director, photographer, creator, etc. 

The use of the `role` attribute should be meaningful for the designated community, reflect the metadata catalog or system being used, and follow consistent (standardized) formatting.

Explanation of *authority* information:
- `source`: The name of the authority file from which the value is taken, provided as a plain text string.
- `code`: A unique identifier for the authority entry within the register, typically a numeric or alphanumeric code.
- `uri`: A persistent link (URI) that points directly to the authority record from which the value is derived.


**Examples:**
```json
{
  "creator": [
    {
      "name": "Marek, Václav (1908-1994)",
      "type": "person",
      "role": "Photographer",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "90169632",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG90169632"
      }
    }
  ]
}
```
```json
{
  "creator": [
    {
      "name": "Shakespeare, William (1564-1616)",
      "type": "person",
      "role": "author",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "9016555",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG9016555"
      }
    }
  ]
}
```

### Contributor

| Name        | **Contributor**                                                                                                                                                                                                                                                                                                                                                                                                  |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Names appearing in a central role (e.g., illustrator, photographer, co-author). <br>The `role` attribute SHOULD be used to specify the person's or organization's role. <br>The `type` attribute SHOULD be used to indicate the type of authority. Allowed types include: `person`, `korporasjon`, `konferanse`, `standardtittel`. <br>The `authority` attribute SHOULD be used to specify the authority source. |
| Requirement | SHOULD                                                                                                                                                                                                                                                                                                                                                                                                           |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                                                                                                                                             |

**Guidelines for use:**
  
The use of an authority file is recommended whenever one is available, both for personal names and corporate entities. 
The specific authority file used must be identified. 
An example of such a register is the Norwegian [Shared Authority file for Persons and Corporate Bodies](https://bibliotekutvikling.no/kunnskapsorganisering/vokabularer-utkast/felles-autoritetsregister-for-personer-og-korporasjoner/).

The contributor should also be identified using their full name (first name, last name/corporation). 
Birth and death years may be included in parentheses after the name. 
Examples: 
*Nesbø, Jo (1960– )*, *Shakespeare, William (1564–1616)*. 

`type` should be specified to indicate whether the name refers to a person or a corporation. 
This is handled in different ways across various metadata catalogs and authority files. 
Currently, the following values are allowed to define the type of name or entity though additional types may be added if needed. The vocabulary terms for `type` are in Norwegian: 

- `person`
- `korporasjon` (organization)
- `konferanse` (conferance)
- `standardtittel` (uniform title. e.g., treaty, contract)

The role of the person or organization should be specified using the `role` attribute. 
Examples of roles include: 
contributor, depicted person, illustrator, model, editor, designer, etc.

The use of the `role` attribute should be meaningful for the designated community, reflect the metadata catalog or system being used, and follow consistent (standardized) formatting.

Explanation of *authority* information:
- `source`: The name of the authority file from which the value is taken, provided as a plain text string.
- `code`: A unique identifier for the authority entry within the register, typically a numeric or alphanumeric code.
- `uri`: A persistent link (URI) that points directly to the authority record from which the value is derived.


**Examples:**
```json
{
  "contributor": [
    {
      "role": "depicted",
      "type": "person",
      "name": "Nordmann, Ola"
    },
    {
      "role": "depicted",
      "name": "Nordmann, Kari"
    }
  ]
}
```

```json
{
  "contributor": [
    {
      "role": "illustrator",
      "type": "person",
      "name": "Solberg, Erna",
      "authority": {
        "source": "Kulturnav",
        "code": "e762d909-5cce-4d2b-892b-258272514fde",
        "uri": "https://kulturnav.org/e762d909-5cce-4d2b-892b-258272514fde"
      }
    }
  ]
}
```

### Publisher

| Name        | **Publisher**                                                                                                                                                                                                                                                                                                           |
|:------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Names appearing in a central role (the entity that has published the resource). <br> The `type` attribute SHOULD be used to define the type of authority. Allowed types include: `person`, `korporasjon`, `konferanse`, `standardtittel`. <br>The `authority` attribute SHOULD be used to specify the authority source. |
| Requirement | SHOULD                                                                                                                                                                                                                                                                                                                  |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                                                    |

**Guidelines for use:**

It is recommended to use an authority file whenever one is available. 
If an authority file is used, it MUST be identified. 
The type of authority SHOULD be indicated. Allowed types include: 

- `person`
- `korporasjon` (Organization)
- `konferanse` (conference)
- `standardtittel`  (uniform title  e.g., treaty, contract).

When using an authority file, the publisher’s full name should also be provided. 


Explanation of *authority* information:
- `source`: The name of the authority file from which the value is taken, provided as a plain text string.
- `code`: A unique identifier for the authority entry within the register, typically a numeric or alphanumeric code.
- `uri`: A persistent link (URI) that points directly to the authority record from which the value is derived.

**Example:**
```json
{
  "publisher": [
    {
      "name": "National Library of Norway",
      "type": "korporasjon",
      "authority": {
        "source": "Felles autoritetsregister (BARE)",
        "code": "90362181",
        "uri": "https://bibsys-almaprimo.hosted.exlibrisgroup.com/permalink/f/nelpa2/AUTREG90362181"
      }
    }
  ]
}
```

### Spatial

| Name        | **Spatial**                                                                                                                                                                                                                                                                                                                                        |
|:------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Names of relevant geographic locations (place names). These may refer to geographic locations such as countries, regions or cities that are significant to the resource. <br> The `type` attribute SHOULD be used to specify what type of place is being referred to.<br>The `authority` attribute SHOULD be used to specify the authority source. |
| Requirement | SHOULD                                                                                                                                                                                                                                                                                                                                             |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                                                                               |

**Guidelines for use:**

- Use [ISO 3166-1 alpha-2](https://www.iso.org/obp/ui/en/#iso:std:iso:3166:-1:ed-4:v1:en) for specifying countries. Country codes should be placed in parentheses after the country name (e.g., Norway (NO)). 

It is recommended to use official place name services or registries for specifying Norwegian place names. 
One example is the  [Central Place Name Register (SSR)](https://www.kartverket.no/api-og-data/stedsnavndata) provided by the Norwegian Mapping Authority (Kartverket). 
If a registry is used, it MUST be specified in `authority`. 

When using an authority file to specify spatial information, the full form of the place name should also be included. 
If no registry is used, the location should preferably be written in the following format: 
country; region/county; municipality; place; street.
 
Coordinates may be provided using latitude and longitude. 
The format should be as follows: 
`latitude`=61.85401 `longitude`=9.80856.

Examples of `type` might include place of publication, recording location, setting, place of printing, place of birth, etc. 
The use of the `type` attribute should be meaningful for the designated community, reflect the metadata catalog or system, and follow a consistent and standardized format.

Explanation of *authority* information:
- `source`: The name of the authority file from which the value is taken, provided as a plain text string.
- `code`: A unique identifier for the authority entry within the register, typically a numeric or alphanumeric code.
- `uri`: A persistent link (URI) that points directly to the authority record from which the value is derived.

**Examples:**
```json
{
  "spatial": [
    {
      "name": "Norway (NO);Innlandet;Stor-Elvdal;Rondane gjestegård",
      "type": "Depicted location",
      "authority": {
        "source": "Kulturnav",
        "code": "1031636c-0717-4d12-8895-fb88a7d4e952",
        "uri": "http://kulturnav.org/1031636c-0717-4d12-8895-fb88a7d4e952"
      },
      "coordinateReferenceSystem": "EPSG:4326",
      "latitude": 61.788453,
      "longitude": 10.224725
    },
    {
      "name": "Norge (NO);Innlandet;Lillehammer;Lillehammer"
    },
    {
      "name": "Norge (NO); Oslo",
      "type": "Place of publication"
    }
  ]
}
```

### Date

| Name        | **Date**                                                                                                                                                                                                                 |
|:------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Relevant dates for the resource (such as publication, copyright, creation, digitization date, etc., including the type of date.). <br> The `type` attribute MUST be used to specify what kind of date it is referred to. |
| Requirement | SHOULD                                                                                                                                                                                                                   |
| Cardinality | 0..n                                                                                                                                                                                                                     |

**Guidelines for use:**

The type of date and the corresponding year or value must be specified. 
[ISO 8601-2](https://www.iso.org/obp/ui/en/#iso:std:iso:8601:-2:ed-1:v1:en) is the standard to be used.  

The use of the `type` attribute should be meaningful for the designated community, reflect the metadata catalog or system, and be applied consistently with a standardized format.

**Examples:**
```json
{
  "date": [
    {
      "type": "Content date",
      "value": "1938"
    },
    {
      "type": "Digitized",
      "value": "2022-03-05T14:28:12+02:00"
    },
    {
      "type": "Published",
      "value": "2022-03-12"
    }
  ]
}
```

### Language

| Name        | **Language**                                                                                                                                                                                                                                                                        |
|:------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Languages used in the resource. The value should conform to a [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) code.<br> The `type` attribute MUST be used to define what the language represents (e.g., subtitles, spoken language, written language, etc.). |
| Requirement | SHOULD                                                                                                                                                                                                                                                                              |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                |

**Guidelines for use:**

The value should be in the form of a [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) code.

The type of language representation must be indicated. 
Examples of language types include subtitles, spoken language, written language, etc. 

The use of the `type` attribute should be meaningful for the designated community, reflect the metadata catalog or system, and be applied consistently using a standardized format.
  
**Examples:**
```json
{
  "language": [
    {
      "type": "subtitle",
      "value": "eng"
    }
  ]
}
```
```json
{
  "language": [
    {
      "type": "written language",
      "value": "fra"
    }
  ]
}
```

### Relation

| Name        | **Relation**                                                                                                                                                                                                                                                                                                                                                                 |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | A related resource in which the described resource is physically or logically included (e.g., title of the parent or related work, collection, series, or part).<br>Attributes for `title` + `type` OR `id` + `type` MUST be used. <br> The `uri` attribute SHOULD be used.<br> The `lang` attribute SHOULD be used to specify the language of the related resource's title. |
| Requirement | SHOULD                                                                                                                                                                                                                                                                                                                                                                       |
| Cardinality | 0..n                                                                                                                                                                                                                                                                                                                                                                         |

**Guidelines for use:**

The use of attributes may vary, but the `type` attribute AND `title` attribute or `id` attribute are always required.

The `title` attribute specifies the title of the related resource. Language of the title should be specified using the `lang` attribute and a code from the [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) standard.

The `type` attribute indicates the nature of the relationship between resources. 
It is recommended to use terms from Dublin Core (`conformsTo`, `hasFormat`, `hasPart`, `hasVersion`, `isFormatOf`, `isPartOf`, `isReferencedBy`, `isReplacedBy`, `isRequiredBy`, `isVersionOf`, `references`, `replaces`, `requires`).
If other terms are used for the `type` attribute, they should be meaningful to the designated community, reflect the metadata catalog or system, and be applied consistently with a standardized format.

An example of using the `id` attribute is to reference a series record, work record, or other resources within the same series or work.

The `uri` attribute is used to provide a link to the related resource (such as a catalog record or webpage). 

**Examples:**
```json
{
  "relation": [
    {
      "title": "Norway from end to end with Ola and Kari",
      "lang": "eng",
      "id": "987654321",
      "type": "isPartOf",
      "uri": "https://www.nb.no/items/eb57e3c314894b0120cf631104065e74?page"
    }
  ]
}
```
```json
{
  "relation": [
    {
      "title": "Chronicles of Narnia",
      "lang": "eng",
      "type": "isPartOf"
    }
  ]
}
```
```json
{
  "relation": [
    {
      "title": "20161203.jpg",
      "type": "hasPart",
      "uri": "https://www.nb.no/items/83af9a36b005c5737aa33d1fb64f429d?page"
    }
  ]
}
```

### digitalOrigin

You MUST supply exactly one `digitalOrigin` value for the principal resource. The National Library uses this field as an extension to Dublin Core.

| Value | Meaning |
|---|---|
| Født digitalt | Originally created digitally, including subsequent masters of born-digital resources. |
| Digitalisert | Produced by digitizing physical material or transferring content from a dedicated carrier, including digital carriers such as audio CDs or DAT. Subsequent masters of digitized resources retain this origin. |

For external digital deliveries, assume `Født digitalt` unless information indicates otherwise. Depositors need not investigate undocumented production history. Use `Digitalisert` for a known external scan, even when the original carrier cannot be identified.

- Follow the principal resource and production purpose for mixed works. A restored historical film with a new soundtrack remains `Digitalisert`. A born-digital podcast using archival clips remains `Født digitalt`.
- Repackaging, migration, copying and re-archiving preserve origin. Retaining or discarding production intermediates has no effect on origin.
- Recovering existing files from general-purpose storage retains their origin. A drive used solely for delivery has no bearing on classification.
- A new digital photograph documenting a cassette is born digital. A scan reproducing an existing photographic print is digitized.

### Source

For `Digitalisert`, `source` MUST contain at least one object. For `Født digitalt`, you SHOULD supply sources when applicable. Each object MUST have one `medium`. You MAY add a description and a URI linking to a catalogue record.

#### Source medium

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

#### Identifying sources

- Record each source separately, even if several share a medium. Group multiple identifiers for the same object in its own identifier array.
- Provide a persistent identifier or inventory number whenever available. For new workflows, establish source identifiers where possible. Omit unavailable identifiers. Never invent placeholders.
- Ignore temporary intermediates. A master created from temporary scans points to the film. A new master derived from an independently preserved scan points to the scan using `Digitalt objekt` and its identifier.
- For visual documentation of an object, identify the documented object. Omit carriers used only for transport.
- Use the actual carrier for a disk image. File characterization records ISO, IMG, BIN/CUE or other technical formats separately.

See [classification and metadata examples](/docs/reference/sip/1.1/examples/).

**Examples:**

*One source:*

```json
{
  "source": [
    {
      "medium": "Videobånd",
      "description": "Hjelp vi flyr, U-matic HB video tape",
      "identifier": [
        {
          "type": "inventory number",
          "value": "FVVB00000015"
        }
      ],
      "uri": "https://collections.nb.no/collections/link/xplus/audiovisualcatalogue/50979618"
    }
  ]
}
```

*Multiple sources (composite object):*

```json
{
  "source": [
    {
      "medium": "Fotografisk negativ",
      "description": "Negative 120, frame 7.",
      "identifier": [
        {
          "type": "inventory number",
          "value": "PHOTO_120_007"
        }
      ]
    },
    {
      "medium": "Fotografisk negativ",
      "description": "Negative 120, frame 8.",
      "identifier": [
        {
          "type": "inventory number",
          "value": "PHOTO_120_008"
        }
      ]
    }
  ]
}
```

### Provenance

| Name        | **Provenance**                                                                                                                                                                                                                     |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Information about any changes that may affect the authenticity, integrity, or interpretation of the resource (e.g., ownership, management, etc.). <br> The `lang` attribute MUST be used to specify the language of the attribute. |
| Requirement | SHOULD                                                                                                                                                                                                                             |
| Cardinality | 0..n                                                                                                                                                                                                                               |

**Guidelines for use:**

The language of the provenance value must be provided using the `lang` attribute according to the [ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) standard.

**Example:**
```json
{
  "provenance": [
    {
      "value": "The image is part of a digital collection that was donated to the National Library of Norway by Ola Nordmann on 2025-01-01.",
      "lang": "eng"
    }
  ]
}
```
```json
{
  "provenance": [
    {
      "value": "This digital object was previously part of the collection of Museum X between 1999 and 2002, before being transferred to Museum Y. Museum Y deposited the object with the National Library of Norway in 2025.",
      "lang": "eng"
    }
  ]
}
```
```json
{
  "provenance": [
    {
      "value": "Digitization was carried out internally at the National Library of Norway between 2022 and 2024. The project was initiated and completed after it was discovered that the film was a lost German feature film, with no other known copies internationally. As part of the digital work, the original projection print (ID-12345) was scanned in 2022. The aim of the project was to digitally safeguard the film with its original colour characteristics.",
      "lang": "eng"
    }
  ]
}
```

### Subject

| Name        | **Subject**                                                                                                         |
|:------------|:--------------------------------------------------------------------------------------------------------------------|
| Description | Subject terms related to the resource.<br>The `authority` attribute SHOULD be used to specify the authority source. |
| Requirement | MAY                                                                                                                 |
| Cardinality | 0..n                                                                                                                |

**Guidelines for use:**

This field is used to describe the content or subject matter of the resource. 
Examples include words or expressions that indicate the subject, theme, events, landmarks, buildings, or time periods relevant to the resource.

Dewey Decimal Classification (DDC) values are valid.

References to authority files may be used where applicable. 
When using an authority file, subject terms must still be spelled out alongside the authority reference, so that they remain human-readable.

Explanation of *authority* information:
- `source`: The name of the authority file from which the value is taken, provided as a plain text string.
- `code`: A unique identifier for the authority entry within the register, typically a numeric or alphanumeric code.
- `uri`: A persistent link (URI) that points directly to the authority record from which the value is derived.

**Examples:**
```json
{
  "subject": [
    {
      "value": "rondane"
    },
    {
      "value": "fishingtrip"
    },
    {
      "value": "nature"
    }
  ]
}
```

```json
{
  "subject": [
    {
      "value": "nature",
      "authority": {
        "source": "Kulturnav",
        "code": "1031536c-0717-4d12-8895-fb88a7d4e952",
        "uri": "http://kulturnav.org/1031636c-0717-4d32-8895-fb88a7d4e952"
      }
    }
  ]
}
```

### Description

| Name        | **Description**                                                                                                                                                                                                                              |
|:------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Description | Description of the resource. The description may include a summary, a table of contents, a graphical representation or any free-text information about the resource.  <br> The `lang` attribute MUST be used to specify the language code. |
| Requirement | MAY                                                                                                                                                                                                                                          |
| Cardinality | 0..n                                                                                                                                                                                                                                         |

**Guidelines for use:** 

If a description is provided the language code must be specified using the `lang` attribute. 
[ISO 639-3](https://www.iso.org/obp/ui/#iso:std:iso:639:-3:ed-1:v1:en) is used as the standard for indicating language.

**Example:**
```json
{
  "description": [
    {
      "value": "The image is part of the collection of Václav Marek, who followed Ola and Kari Nordmann on their journey across Norway. Václav Marek was an Englishman with a strong interest in Norway and its natural environment.",
      "lang": "eng"
    }
  ]
}
```

## Example containing all the metadata elements

An archive scanned a photographic print from an album. The print bears a handwritten caption in Norwegian. The resource has its own URN in `metadata.identifier`. The inventory number in `metadata.source[0].identifier` identifies the print. The example uses fictional data.

```json
{
  "objectId": "foto_001",
  "priority": 50,
  "metadata": {
    "type": "Fotografi",
    "digitalOrigin": "Digitalisert",
    "identifier": [
      {
        "type": "URN",
        "value": "urn:example:foto_001"
      }
    ],
    "title": {
      "value": "Fisketur i Rondane",
      "lang": "nob"
    },
    "alternative": [
      {
        "type": "translated title",
        "value": "Fishing in Rondane",
        "lang": "eng"
      }
    ],
    "creator": [
      {
        "name": "Nordmann, Kari",
        "type": "person",
        "role": "Photographer"
      }
    ],
    "contributor": [
      {
        "name": "Nordmann, Ola",
        "type": "person",
        "role": "depicted"
      }
    ],
    "publisher": [
      {
        "name": "Eksempelarkivet",
        "type": "korporasjon"
      }
    ],
    "spatial": [
      {
        "name": "Rondane",
        "type": "Depicted location"
      }
    ],
    "date": [
      {
        "type": "Content date",
        "value": "1938"
      },
      {
        "type": "digitized",
        "value": "2022-03-05"
      }
    ],
    "language": [
      {
        "type": "written language",
        "value": "nob"
      }
    ],
    "relation": [
      {
        "type": "isPartOf",
        "title": "Fjellturer i Norge",
        "lang": "nob",
        "id": "album_001"
      }
    ],
    "source": [
      {
        "medium": "Fotografisk positivkopi",
        "identifier": [
          {
            "type": "inventory number",
            "value": "FOTO-001"
          }
        ],
        "description": "Papirfotografi med håndskrevet tekst",
        "uri": "https://example.org/catalogue/FOTO-001"
      }
    ],
    "provenance": [
      {
        "value": "Fotografen ga albumet til Eksempelarkivet i 1979.",
        "lang": "nob"
      }
    ],
    "subject": [
      {
        "value": "fiske"
      }
    ],
    "description": [
      {
        "value": "Ola fisker i Rondane. Sted og årstall er skrevet på bildet.",
        "lang": "nob"
      }
    ]
  }
}
```
