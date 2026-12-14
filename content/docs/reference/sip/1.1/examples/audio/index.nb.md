---
title: Lyd
draft: false
weight: 3
aliases:
  - /docs/reference/sip/examples/audio/
  - /docs/dps/sip/examples/audio/
  - /docs/dps/reference/sip/examples/audio/
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt [de publiserte kravene](/nb/docs/reference/sip/1.0/).

Bruk [felles METS-profil](/nb/docs/reference/sip/1.1/mets/#nb-sip-11) i alle representasjonene. I [metadataene for innleveringen](/nb/docs/reference/sip/1.1/descriptive-metadata/) oppgir du `type`, `digitalOrigin` og én verdi i `medium` for hver kilde. For et radioprogram overført fra DAT bruker du `Radio`, `Digitalisert` og `Lydbånd`. En brukskopi i samme pakke endrer ikke klassifiseringen.

## Eksempel på SIP for lyd


## Radio med én representasjon
```
no-nb_nrk_RAK202303190100
├── metadata
│   ├── preservation 
│   │   └── events.jsonl
│   └── descriptive
│       └── MODS.xml
├── METS.xml
├── representations
│   └── primary_20230319
│       ├── data
│       │   └── nrk_RAK202303190100_BWFWAV_48s24.wav
│       ├── metadata
│       │   ├── technical
│       │   │   └── Mediainfo
│       │   │       ├── MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.json
│       │   │       └── MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.xml
│       │   └── preservation
│       │       └── events.jsonl
│       └── METS.xml
└── schemas
    ├── DILCISExtensionMETS.xsd
    ├── DILCISExtensionSIPMETS.xsd
    ├── mediainfo_2_0.xsd
    ├── mets1_12.xsd
    ├── mods-v3-8.xsd
    └── xlink.xsd
```

## Radio med brukskopi i samme pakke
```
no-nb_nrk_RAK202303190100
├── metadata
│   ├── preservation 
│   │   └── events.jsonl
│   └── descriptive
│       └── MODS.xml
├── METS.xml
├── representations
│   ├── primary_20230319
│   │   ├── data
│   │   │   └── nrk_RAK202303190100_BWFWAV_48s24.wav
│   │   ├── metadata
│   │   │   ├── technical
│   │   │   │   └── Mediainfo
│   │   │   │       ├── MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.json
│   │   │   │       └── MEDIAINFO_nrk_RAK202303190100_BWFWAV_48s24.wav.xml
│   │   │   └── preservation
│   │   │       └── events.jsonl
│   │   └── METS.xml
│   └── access_20230319
│       ├── data
│       │   └── nrk_RAK202303190100__MPEG2L3_40_16m16.mp3
│       ├── metadata
│       │   ├── preservation 
│       │   │   └── events.jsonl
│       │   ├── technical
│       │   │   └── Mediainfo
│       │   │       ├── MEDIAINFO_nrk_RAK202303190100_MPEG2L3_40_16m16.mp3.json
│       │   │       └── MEDIAINFO_nrk_RAK202303190100_MPEG2L3_40_16m16.mp3.xml
│       └── METS.xml
└── schemas
    ├── DILCISExtensionMETS.xsd
    ├── DILCISExtensionSIPMETS.xsd
    ├── mediainfo_2_0.xsd
    ├── mets1_12.xsd
    ├── mods-v3-8.xsd
    └── xlink.xsd
```


### Eksempel på SIP for lyd: 

![Eksempel SIP lyd](eksempel_lydpakke.png)

**Forklaring av symboler:**
- **Blå ruter:** Mapper
- **Gule ruter:** Filer
- **Røde rammer:** Viser elementer som er omfattet av MÅ-krav i pakkestrukturen.