---
title: Information packages
weight: 2
aliases:
  - /docs/dps/sip/scope/
  - /docs/dps/sip/1.0/scope/
  - /docs/dps/understanding/information-packages/
---

The DPS is a system designed to receive, safely preserve and disseminate preserved **digital objects**. 
In our terminology a digital object is used synonymously with a digital **representation** of some **intellectual entity**. 

The DPS receives, manages, and disseminates such representations through the exchange of information packages.
Each information package can contain one or more representations.
To create and submit a package to the DPS, you must first define what content the package should cover.
Each package has an **intellectual scope**, which guides what **data** it should contain.

## What a package contains

A Submission Information Package (SIP) has a fixed structure, based on the [E-ARK specifications](https://dilcis.eu/specifications) and the National Library's own requirements. The structure has two levels: the **package** as a whole, which describes the intellectual entity, and one or more **representations**, which hold the associated files.

{{< filetree/container legend=true >}}
  {{< filetree/folder name="root_folder" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="preservation" >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_YYYYMMDD" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="source" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="technical" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="preservation" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="documentation" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

- **`METS.xml` in the root folder** identifies the package and contains references to the METS files for the package's representations.
- **`metadata/`** holds metadata describing the package as a whole. Descriptive metadata must only be placed here.
- **`representations/`** holds one or more representations. Each representation has its own `METS.xml`. It also has two folders: `data/` with the content files and `metadata/` with metadata about those files.
- **`schemas/`** holds the XML schemas for the structured metadata in the package.
- **`documentation/`** holds any additional documentation necessary to understand and/or make use of the content of the package.

The exact requirements are listed in [Requirements for SIP structure](/docs/reference/sip/1.1/structure-requirements/) and [METS.xml requirements](/docs/reference/sip/1.1/mets/).

## Kinds of metadata

A package contains four kinds of metadata, which describe different aspects of the content.

- **Descriptive metadata** describes the intellectual object the package represents, typically an exemplar of a work. The metadata is used to identify and retrieve the intellectual *content* of the package. It belongs at package level and does not describe files.
- **Technical metadata** documents measurable, system-generated technical properties of the files in a representation, based on file analysis. It describes what the files actually are, not their intellectual content or what has been done to them.
- **Preservation metadata** (digital provenance) describes the origin of the package's content and how it came into being. This includes digital processes, actions, and events, and their outcomes. At package level, preservation metadata describes the origin of the package, while at representation level it describes the origin of the files. Some kinds of preservation metadata should be submitted as [preservation events](/docs/understanding/metadata-management/preservation-events/) through the API.
- **Source metadata** describes the object a representation is derived from. Typically this is metadata about a physical information carrier (for example a book, a photograph, or a film reel) that has been digitized, including information about the carrier's condition at the time of digitization. Source metadata can also describe a digital object that has been used as the starting point for deriving another digital object.

> [!TIP]
> **Rule of thumb:**
> - **Descriptive metadata:** what the package represents
> - **Technical metadata:** which technical properties the files have
> - **Preservation metadata:** how the package and files were created and which processes they have undergone
>
> When the representation is derived from a source:
> - **Source metadata:** metadata about the source object, physical or digital

Where each kind of metadata is placed, and which METS element refers to it, is summarized in [Metadata placement at a glance](/docs/reference/sip/1.1/structure-requirements/#metadata-placement-at-a-glance).

## Representations
The representation concept is defined in PREMIS:

> A **Representation** is the set of all file objects needed to render an Intellectual Entity.
> For example, a journal article may be complete in one PDF file; this single file constitutes the Representation.
> Another journal article may consist of one SGML file and two image files; these three files constitute the Representation.
> A third article may be represented by one TIFF image for each of 12 pages plus an XML file of structural metadata showing the order of the pages; these 13 files constitute the Representation. 

Representations can thus be either **simple objects** consisting of single discrete files, or **composite objects** consisting of groups of files intended to be utilized together. 
An example of a simple digital object can be a singular image in TIFF-format, while an example of a composite digital object can be the aforementioned example of the article represented by 12 TIFF images and an XML or a DCP (which is a directory containing image and audio streams in MXF containers along with xml-files).

## Intellectual entities and content
The following definitions stem from the PREMIS data dictionary:
> An **Intellectual Entity** is a distinct intellectual or artistic creation that is considered relevant to a designated community in the context of digital preservation: for example, a particular book, map, photograph, database, or hardware or software.

Intellectual entities tend to describe **intellectual content**.
To keep complexity down, we recommend letting simple, tangible intellectual entites define package scope (like **items** or **exemplars**), rather than high-level abstract intellectual entities (like **works**).

> [!WARNING]
> We **strongly recommend** limiting the intellectual scope of a package to a particular digital **exemplar**. 

This means that the intellectual entity defining the package scope is closely tied to its primary representation. The descriptive metadata describes the intellectual content of this **specific** exemplar.
Most packages will consist of a single representation.

Some examples of what makes up a package for born-digital materials:
- A particular digital image
- A particular digital exemplar of a book
- A particular audio master file of an audio track
- A particular video master file of a feature film

Some examples of what makes up a package for digitized materials:
- A particular scan of a photographic image
- A particular digitization of a book
- A particular digitization of a video tape
- A particular scan of a film reel

A package contains one particular digital exemplar, not all digitized versions or digital editions of the same work.
Each of these exemplars is regarded as a separate intellectual entity and makes up a separate package.
The same applies when a physical source object is digitized again. The new digitization is handled as a separate intellectual entity and package.

## New package or new representation?

The definition of package scope guides whether to create more representations or more packages.
Put simply, a new representation in our ruleset is an **alternative technical version** of the primary representation.
If the intellectual scope of a package is one particular exemplar, the representations are different digital versions of **this** exemplar.

In the National Library, a new package is typically created when a new digital exemplar is created in the metadata management systems and given a URN. The URN identifies the exemplar in the metadata management system and the package in the DPS. The primary representation is typically what is described in a metadata management system.

Additional representations in the same package are technical variants of the primary representation. They are usually not described in the metadata management systems. All representations in the package are identified by the same URN. If you have only one URN describing some digital content but want to preserve several variants of it, create a new representation in the same package as the primary digital representation.

> [!TIP]
> Internal rule of thumb:
> - A single URN = a single package
> - Multiple URNs = multiple packages

### One floppy disk, one package or four? {#one-floppy-disk}

A personal archive contains a floppy disk with a letter and two manuscripts. The archive preserves a disk image and the three files extracted from it. The number of packages depends on what the archive describes and identifies independently.

If the catalogue describes the disk as a whole, the disk image and the extracted files are two representations of one resource. The image preserves the disk layout, while the extracted files give direct access to the documents. Keeping both in **one package** can be worthwhile when recovering the files from an obsolete file system took specialist work.

If the archive also catalogues the letter and each manuscript separately, each document has its own description and identifier. Together with the disk image, that makes **four packages**. The source information for each document links it back to the disk image.

[Compare the two package structures and their metadata](/docs/reference/sip/1.1/examples/#disk-images-in-personal-archives).

## Examples of representations
Most of our internally produced information packages contain only a single representation. This is because we advise against preserving derivatives that can easily be recreated by machine from the primary representation. Compressed access files and the like are typically not preserved.

We have two types of representations:

### Primary
The primary representation is the one containing the original digital object, usually the digital exemplar that has defined the package.

### Derivatives of the primary representation
Creating multiple representations in a package is only relevant if you want to preserve both the primary representation and something derived from it in the same information package.
This might be a processed, normalized, format-migrated, or repaired variant of the primary representation.
Compressed access representations are only relevant to manage in the DPS if they are the result of significant work and/or cannot be derived automatically from the primary representation. Derivative representations are typically not represented in metadata management systems outside the DPS.

The purpose of a derivative, how it is produced, and how it is related to the primary representation should be documented as preservation metadata in the package. 

> [!IMPORTANT]
> We strongly recommend against preserving derivatives that easily and mechanically can be recreated from the primary representation. 

### Examples:
#### Example showing a typical package containing a single representation
{{< filetree/container >}}
  {{< filetree/folder name="Film scan" description="Intellectual entity (URN)" >}}
    {{< filetree/folder name="DPX sequence" description="1 · Primary representation" >}}
      {{< filetree/file name="000001.dpx" description="First file in the sequence" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

#### Example containing two representations
In-house digitization of photo negatives currently produces two files: a large TIFF file for preservation and an inverted, post-processed JP2 file for access.
Only the TIFF file is described in the metadata management system, but both digital objects are preserved in the DPS.
The JP2 is the result of extensive manual labor and cannot be automatically or easily reproduced from the primary TIFF.

The TIFF file is in the primary representation in the package, while the JP2 file is in an access representation.

{{< filetree/container >}}
  {{< filetree/folder name="Digitized negative" description="Intellectual entity (URN)" >}}
    {{< filetree/folder name="TIFF" description="1 · Primary representation" >}}
      {{< filetree/file name="image.tiff" description="File" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="JP2" description="2 · Access copy derived from 1" >}}
      {{< filetree/file name="image.jp2" description="File" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

#### Example containing three representations
An example showing a video master, with an access representation and a representation holding a digital object resulting from a hypothetical format migration/normalization.

{{< filetree/container >}}
  {{< filetree/folder name="Video master" description="Intellectual entity (URN)" >}}
    {{< filetree/folder name="FFV1/MKV" description="1 · Primary representation" >}}
      {{< filetree/file name="video.mkv" description="File" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="H.264/MP4" description="2 · Access copy derived from 1" >}}
      {{< filetree/file name="video.mp4" description="File" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="New format" description="3 · Preservation copy derived from 1" >}}
      {{< filetree/file name="video.*" description="File" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}
