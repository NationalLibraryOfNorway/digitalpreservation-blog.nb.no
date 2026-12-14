---
title: Audio
draft: false
weight: 3
aliases:
  - /docs/reference/sip/examples/audio/
  - /docs/dps/sip/examples/audio/
  - /docs/dps/reference/sip/examples/audio/
---

Use the [common METS profile](/docs/reference/sip/1.1/mets/#nb-sip-11) in every representation. In the [submission metadata](/docs/reference/sip/1.1/descriptive-metadata/), supply `type`, `digitalOrigin` and, for each source, `medium`. For a radio programme transferred from DAT, use `Radio`, `Digitalisert` and `Lydbånd`. Adding an access copy leaves the classification unchanged.

## Radio with one representation

{{< filetree/container legend=true >}}
  {{< filetree/folder name="no-nb_nrk_RAK202303190100" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="preservation" >}}
        {{< filetree/file name="events.jsonl" >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="MODS.xml" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20230319" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="nrk_RAK202303190100_BWFWAV_48s24.wav" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="technical" >}}
            {{< filetree/folder name="Mediainfo" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.json" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.xml" >}}
            {{< /filetree/folder >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="preservation" >}}
            {{< filetree/file name="events.jsonl" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
      {{< filetree/file name="DILCISExtensionMETS.xsd" required=true >}}
      {{< filetree/file name="DILCISExtensionSIPMETS.xsd" required=true >}}
      {{< filetree/file name="mediainfo_2_0.xsd" required=true >}}
      {{< filetree/file name="mets1_12.xsd" required=true >}}
      {{< filetree/file name="mods-v3-8.xsd" required=true >}}
      {{< filetree/file name="xlink.xsd" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

## Radio with an access copy

{{< filetree/container legend=true >}}
  {{< filetree/folder name="no-nb_nrk_RAK202303190100" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="preservation" >}}
        {{< filetree/file name="events.jsonl" >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="MODS.xml" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20230319" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="nrk_RAK202303190100_BWFWAV_48s24.wav" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="technical" >}}
            {{< filetree/folder name="Mediainfo" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.json" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.xml" >}}
            {{< /filetree/folder >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="preservation" >}}
            {{< filetree/file name="events.jsonl" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="access_20230319" >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="nrk_RAK202303190100_MPEG2L3_40_16m16.mp3" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="preservation" >}}
            {{< filetree/file name="events.jsonl" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="technical" >}}
            {{< filetree/folder name="Mediainfo" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_MPEG2L3_40_16m16.mp3.json" >}}
              {{< filetree/file name="MEDIAINFO_nrk_RAK202303190100_MPEG2L3_40_16m16.mp3.xml" >}}
            {{< /filetree/folder >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
      {{< filetree/file name="DILCISExtensionMETS.xsd" required=true >}}
      {{< filetree/file name="DILCISExtensionSIPMETS.xsd" required=true >}}
      {{< filetree/file name="mediainfo_2_0.xsd" required=true >}}
      {{< filetree/file name="mets1_12.xsd" required=true >}}
      {{< filetree/file name="mods-v3-8.xsd" required=true >}}
      {{< filetree/file name="xlink.xsd" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

## Digitized audio recording

{{< filetree/container legend=true >}}
  {{< filetree/folder name="URN_lyd_01" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
        {{< filetree/file name="digital_item_axiell_collections_2022113.xml" required=true >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_20260706" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
          {{< filetree/file name="nb_digilyd_20220905110.wav" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="technical" >}}
            {{< filetree/folder name="audioinspector" >}}
              {{< filetree/file name="nb_digilyd_20220905.xml" >}}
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
      {{< filetree/file name="mets1.xsd" required=true >}}
      {{< filetree/file name="xlink.xsd" required=true >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}
