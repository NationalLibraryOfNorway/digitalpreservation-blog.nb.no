---
title: Moving images
draft: false
weight: 2
aliases:
  - /docs/reference/sip/examples/moving-images/
  - /docs/dps/sip/examples/moving_images/
  - /docs/dps/reference/sip/examples/moving-images/
---

Use the [common METS profile](/docs/reference/sip/1.1/mets/#nb-sip-11) in every representation. In the [submission metadata](/docs/reference/sip/1.1/descriptive-metadata/), supply `type`, `digitalOrigin` and, for each source, `medium`. For a feature film scanned from 35 mm film, use `Film`, `Digitalisert` and `Film`. If you restore it from an independently preserved scan, keep the type and origin and identify the scan as a `Digitalt objekt`.

{{< filetree/container legend=true >}}
  {{< filetree/folder name="URN_levende_bilder_01" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="digital_item_axiell_collections_173199857.xml" required=true >}}
        {{< filetree/folder name="deprecated_mets" >}}
          {{< filetree/file name="METS_digifilm_20200425_01.xml" >}}
          {{< filetree/file name="METS_digifilm_20200425_02.xml" >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20200425" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425_batch01.mkv" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425_batch02.mkv" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425_batch03.mkv" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425_batchPRE.mkv" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425.wav" required=true >}}
          {{< filetree/file name="nb_digifilm_20200425.xmp" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="preservation" >}}
            {{< filetree/file name="scanityTransfer.xml" >}}
            {{< filetree/folder name="dpx" >}}
              {{< filetree/file name="nb_digifilm_20200425_dpx_manifest.xml" >}}
            {{< /filetree/folder >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="source" >}}
            {{< filetree/file name="analog_item_axiell_collections_2022114.xml" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
      {{< filetree/file name="DILCISExtensionMETS.xsd" required=true >}}
      {{< filetree/file name="DILCISExtensionSIPMETS.xsd" required=true >}}
      {{< filetree/file name="mets1_12.xsd" required=true >}}
      {{< filetree/file name="xlink.xsd" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}
