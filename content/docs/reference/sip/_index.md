---
title: SIP specifications
weight: 2
aliases:
  - /docs/dps/sip/
  - /docs/dps/reference/sip/
---

The [E-ARK standard](https://dilcis.eu/) is a common European specification for structuring, packaging, and transferring digital objects. The standard is based on established frameworks and standards for digital preservation, such as the OAIS standard, PREMIS, and METS. E-ARK defines common requirements for the structure, content, and metadata of information packages (SIP, AIP, and DIP), and facilitates interoperability between system vendors, data producers, and preservation institutions.

Within E-ARK, the Common Specification for Information Packages (CSIP) is a core specification that defines requirements common to all information packages. In addition to CSIP, there are sub-specifications for packages intended for submission to the preservation environment (SIP), archiving within the preservation environment (AIP), and dissemination from the preservation environment (DIP).

The applicable specifications for Submission Information Packages (SIP) at the National Library are based on E-ARK and include internal adaptations and clarifications. The documents in this specification define how information packages must be structured and described when delivered to the National Library.

> [!NOTE]
> You can create and validate packages with the National Library’s DPS E-ARK SIP Generator. The generator checks the package against E-ARK. Check the package against the National Library’s additional requirements as well. See [Tools for E-ARK packages](/docs/how-to/prepare-content/#tools-for-e-ark-packages).

The specification consists of the requirements for package structure, the requirements for METS.xml (with additional requirements per media type), and examples. What a package contains and how to decide its scope is explained in [Information packages](/docs/understanding/information-packages/). For a step-by-step guide, see [Prepare content for submission](/docs/how-to/prepare-content/).

{{< cards >}}
  {{< card link="../../understanding/information-packages" title="Information packages" subtitle="What a package contains, kinds of metadata, and package scope" icon="document-text">}}
  {{< card link="structure-requirements" title="Requirements for SIP structure" icon="document-text" >}}
  {{< card link="mets" title="METS.xml requirements" icon="document-text" >}}
  {{< card link="examples" title="Examples" icon="document-text">}}
{{< /cards >}}
