---
title: SIP specifications
weight: 2
aliases:
  - /docs/dps/sip/
  - /docs/dps/reference/sip/
---

> [!IMPORTANT]
> **NB-SIP-1.1 draft.** For submissions today, follow the [published requirements](https://digitalpreservation.no/docs/reference/sip/).

The [E-ARK standard](https://dilcis.eu/) is a common European specification for structuring, packaging, and transferring digital objects. The standard is based on established frameworks and standards for digital preservation, such as the OAIS standard, PREMIS, and METS. E-ARK defines common requirements for the structure, content, and metadata of information packages (SIP, AIP, and DIP), and facilitates interoperability between system vendors, data producers, and preservation institutions.

Within E-ARK, the Common Specification for Information Packages (CSIP) is a core specification that defines requirements common to all information packages. In addition to CSIP, there are sub-specifications for packages intended for submission to the preservation environment (SIP), archiving within the preservation environment (AIP), and dissemination from the preservation environment (DIP).

The applicable specifications for Submission Information Packages (SIP) at the National Library are based on E-ARK and include internal adaptations and clarifications. The documents in this specification define how information packages must be structured and described when delivered to the National Library.

> [!NOTE]
> You can create and validate packages with the National Library’s DPS E-ARK SIP Generator. The generator checks the package against E-ARK. Check the package against the National Library’s additional requirements as well. See [Tools for E-ARK packages](/docs/how-to/prepare-content/#tools-for-e-ark-packages).

The specification consists of the requirements for package structure, the requirements for METS.xml, and examples. What a package contains and how to decide its scope is explained in [Information packages](/docs/understanding/information-packages/). For a step-by-step guide, see [Prepare content for submission](/docs/how-to/prepare-content/).

NB-SIP-1.1 proposes one METS profile for all media. You classify the resource in the Submission API before uploading files. For example, a film transferred from VHS has resource type `Film`, digital origin `Digitalisert` and source medium `Videobånd`. The METS files identify the package profile.

## Describe one resource per package

Each SIP MUST describe exactly one intellectual entity (resource). Describe it once in the submission's `metadata` object. A package can contain several technical representations of that resource. Files such as subtitles, comments, thumbnails and documentation can accompany the resource without changing its classification.

1. Choose the most specific applicable resource [`type`](/docs/reference/descriptive-metadata/#type). DPS resolves the media group from the vocabulary.
2. Set [`digitalOrigin`](/docs/reference/descriptive-metadata/#digitalorigin) for the principal resource.
3. For digitized resources, include at least one [`source`](/docs/reference/descriptive-metadata/#source). For born-digital resources, include sources when applicable. Give each source one `medium`.
4. Use the common METS declarations for the package and each representation.

See the [classification examples](/docs/reference/sip/examples/) and [checks before upload](/docs/reference/api/#nb-sip-11).

{{< cards >}}
  {{< card link="../../understanding/information-packages" title="Information packages" subtitle="What a package contains, kinds of metadata, and package scope" icon="document-text">}}
  {{< card link="structure-requirements" title="Requirements for SIP structure" icon="document-text" >}}
  {{< card link="mets" title="METS.xml requirements" icon="document-text" >}}
  {{< card link="examples" title="Examples" icon="document-text">}}
  {{< card link="1.0" title="Version 1.0" icon="document-text" >}}
{{< /cards >}}
