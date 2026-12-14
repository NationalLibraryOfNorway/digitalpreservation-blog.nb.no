---
title: Prepare content for submission
weight: 1
aliases:
  - /docs/dps/how-to/prepare-content/
---

To submit content to DPS, assemble it as a Submission Information Package (SIP). The package must meet both the [E-ARK specifications](https://dilcis.eu/specifications) and the [National Library’s additional requirements](/docs/reference/sip/). See [Information packages](/docs/understanding/information-packages/) for an explanation of what a package contains.

## Before you start

- **The content files**, preferably in one of the [preferred file formats](/policies/formats/).
- **Descriptive metadata** for the content, for example an export of a catalogue record.
- **An identifier for the package.** It is used as the name of the package's root folder.
- **The [resource type](/docs/reference/sip/1.1/descriptive-metadata/#type) and [digital origin](/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin)** of the resource. For digitized material, identify at least one [source](/docs/reference/sip/1.1/descriptive-metadata/#source) and its medium.
- **The ID of your preservation agreement** with the National Library (`contractId`). The agreement must be in place before you submit. See [Preservation agreement](/docs/understanding/access-and-agreements/#preservation-agreement).

## Tools for E-ARK packages

The tools below can help you assemble and check a package as described in the steps. See the documentation for the tool you use.

- [DPS E-ARK SIP Generator](https://github.com/NationalLibraryOfNorway/dps-eark-generator) is the National Library’s command-line tool for creating and validating E-ARK packages. It requires Java 21 or later.
- [Commons IP](https://github.com/keeps/commons-ip) is the Java library the generator uses. It also provides a command-line tool for creating and validating E-ARK packages.

## Steps

{{% steps %}}

### Decide the scope of the package

A package describes exactly one intellectual entity ([NBSIPSTR1](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR1)). We recommend limiting a package to one particular digital exemplar, such as one scan of a photograph or one digitization of a book. A technical variant of the same exemplar, such as a derived access format, is a new representation in the same package, not a new package. See [New package or new representation?](/docs/understanding/information-packages/#new-package-or-new-representation)

### Create the folder structure

Create a root folder named after the package identifier, using only the letters `A–Z`, `a–z`, digits, `-` and `_`. The same identifier is used as `@OBJID` in the root `METS.xml` ([NBSIPSTR2](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR2)). Give it this structure:

{{< filetree/container legend=true >}}
  {{< filetree/folder name="package_identifier" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_YYYYMMDD" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

The package may only contain folders that the requirements permit ([NBSIPSTR20](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR20)). The [anatomy of a package](/docs/understanding/information-packages/#what-a-package-contains) explains what each folder is for.

### Add the content files

Put the content files in `representations/primary_YYYYMMDD/data/` ([NBSIPSTR11](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR11), [NBSIPSTR13](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR13)), where `YYYYMMDD` is the date the folder was created. If the package has more than one representation, give each additional representation its own folder, named with a meaningful name and the date, for example `processed_20251214` ([NBSIPSTR12](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR12)).

If you include files extracted from a disk image, keep their original paths where possible. If you recovered only part of the file system or selected specific files, consult the National Library before using the extraction as a representation of the whole disk. See the [SIP 1.1 disk image examples](/docs/reference/sip/1.1/examples/#disk-images-in-personal-archives).

If you extracted files from a disk image, record the extraction in a [PREMIS event](/docs/how-to/add-preservation-events/). Identify the disk image and the files extracted from it. Describe the purpose of the extraction, the software and version used, the outcome, any omissions and any changes to file paths.

### Add the metadata files

Put at least one file with descriptive metadata in `metadata/descriptive/` ([NBSIPSTR9](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR9)). Add source, technical, and preservation metadata to the representation they belong to. [Metadata placement at a glance](/docs/reference/sip/1.1/structure-requirements/#metadata-placement-at-a-glance) shows where each kind goes.

Preservation events, such as digitization or validation, are better submitted through the API than as files. See [Add preservation events](/docs/how-to/add-preservation-events/).

### Add schemas and documentation

Put all XML schemas for the structured metadata in the package in `schemas/` ([NBSIPSTR18](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR18)). If additional documentation is needed to make use of the content, add it in `documentation/` ([NBSIPSTR19](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR19)).

### Write the METS files

Write a `METS.xml` in the root folder ([NBSIPSTR4](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR4)) and one in each representation folder ([NBSIPSTR14](/docs/reference/sip/1.1/structure-requirements/#:~:text=NBSIPSTR14)). Use the [common NB-SIP-1.1 declarations](/docs/reference/sip/1.1/mets/#nb-sip-11) in every METS file. Set `OBJID` to the name of the folder containing that file.

### Calculate checksums

Calculate an MD5 checksum for every file in the package. You register each file with its checksum when you submit, and DPS verifies the checksums on ingest. Verify the checksums again just before you submit, to make sure the files have not changed.

### Check the package

Before submitting, check the package against both E-ARK and the National Library’s additional requirements. DPS checks both sets of requirements after transfer. If DPS rejects the package, it reports the reasons.

{{% details title="Validate against E-ARK with DPS E-ARK SIP Generator" closed="true" %}}

The `validate` command checks a package folder or ZIP file against E-ARK and saves the results in a JSON report. Replace `VERSION` with the version in the JAR filename. Check the National Library’s additional requirements separately.

```bash
java -jar dps-eark-generator-VERSION-jar-with-dependencies.jar validate \
  "/path/to/package" "/path/to/validation_report.json"
```

{{% /details %}}

{{% /steps %}}

## Next steps

- [Submit content for preservation](/docs/how-to/submit-content/) through the API.
- See the [examples](/docs/reference/sip/1.1/examples/) of complete packages for different media types.
