---
title: Bilder
weight: 1
aliases:
  - /docs/reference/sip/examples/images/
  - /docs/dps/sip/examples/images/
  - /docs/dps/reference/sip/examples/images/
---

Bruk [felles METS-profil](/nb/docs/reference/sip/1.1/mets/#nb-sip-11) i alle representasjonene. I [metadataene for innleveringen](/nb/docs/reference/sip/1.1/descriptive-metadata/) oppgir du `type`, `digitalOrigin` og én verdi i `medium` for hver kilde. For en TIFF-fil fra skanning av et glassnegativ bruker du `Fotografi`, `Digitalisert` og `Fotografisk negativ`. Et nytt digitalt fotografi som dokumenterer negativets tilstand, får typen `Referansemateriale` og opphavet `Født digitalt`.

{{< filetree/container legend=true >}}
  {{< filetree/folder name="URN_bilde_1" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="MODS.xml" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20250325" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="bilde_1.tiff" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="preservation" >}}
            {{< filetree/file name="events.xml" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="technical" >}}
            {{< filetree/folder name="JHOVE" >}}
              {{< filetree/file name="JHOVE_bilde_1.tiff.xml" >}}
            {{< /filetree/folder >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="source" >}}
            {{< filetree/file name="primus_analog_bærer.xml" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
      {{< filetree/file name="xlink.xsd" required=true >}}
      {{< filetree/file name="mets1_12.xsd" required=true >}}
      {{< filetree/file name="DILCISExtensionSIPMETS.xsd" required=true >}}
      {{< filetree/file name="DILCISExtensionMETS.xsd" required=true >}}
      {{< filetree/file name="MODS.xsd" required=true >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="documentation" >}}
      {{< filetree/file name="manual.txt" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}
