---
title: Bilder
weight: 1
aliases:
  - /docs/reference/sip/examples/images/
  - /docs/dps/sip/examples/images/
  - /docs/dps/reference/sip/examples/images/
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt [de publiserte kravene](/nb/docs/reference/sip/1.0/).

Bruk [felles METS-profil](/nb/docs/reference/sip/1.1/mets/#nb-sip-11) i alle representasjonene. I [metadataene for innleveringen](/nb/docs/reference/sip/1.1/descriptive-metadata/) oppgir du `type`, `digitalOrigin` og én verdi i `medium` for hver kilde. For en TIFF-fil fra skanning av et glassnegativ bruker du `Fotografi`, `Digitalisert` og `Fotografisk negativ`. Et nytt digitalt fotografi som dokumenterer negativets tilstand, får typen `Referansemateriale` og opphavet `Født digitalt`.

## Eksempel på SIP for bilder
{{< filetree/container >}}
  {{< filetree/folder name="URN_bilde_1" >}}
    {{< filetree/folder name="metadata" state="closed" >}}
		{{< filetree/folder name="descriptive" state="open">}}
  			{{< filetree/file name="MODS.xml" >}}
		{{< /filetree/folder >}}
	{{< /filetree/folder >}}
	{{< filetree/folder name="representations" state="open" >}}
		{{< filetree/folder name="primary_20250325" state="open" >}}
			{{< filetree/file name="METS.xml" >}}
			{{< filetree/folder name="data" state="open" >}}
				{{< filetree/file name="bilde_1.tiff" >}}
			{{< /filetree/folder >}}
			{{< filetree/folder name="metadata" state="closed" >}}
				{{< filetree/folder name="preservation" state="open" >}}
					{{< filetree/file name="events.xml" >}}
				{{< /filetree/folder >}}
				{{< filetree/folder name="technical" state="open" >}}
					{{< filetree/folder name="JHOVE" state="open" >}}
						{{< filetree/file name="JHOVE_bilde_1.tiff.xml" >}}
					{{< /filetree/folder >}}
				{{< /filetree/folder >}}
				{{< filetree/folder name="source" state="open" >}}
					{{< filetree/file name="primus_analog_bærer.xml" >}}
				{{< /filetree/folder >}}
			{{< /filetree/folder >}}
		{{< /filetree/folder >}}
	{{< /filetree/folder >}}
	{{< filetree/folder name="schemas" state="closed" >}}
		{{< filetree/file name="xlink.xsd" >}}
		{{< filetree/file name="mets1_12.xsd" >}}
		{{< filetree/file name="DILCISExtensionSIPMETS.xsd" >}}
		{{< filetree/file name="DILCISExtensionMETS.xsd" >}}
		{{< filetree/file name="MODS.xsd" >}}
	{{< /filetree/folder >}}
	{{< filetree/folder name="documentation" state="closed" >}}
		{{< filetree/file name="manual.txt" >}}
	{{< /filetree/folder >}}
	{{< filetree/file name="METS.xml" >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

## Eksempel på SIP for bilder

{{< figure src="imagesip.nb.svg" caption="Røde rammer gjenspeiler MÅ-krav i pakkestrukturen" alt="Røde rammer gjenspeiler MÅ-krav i pakkestrukturen" >}}

---