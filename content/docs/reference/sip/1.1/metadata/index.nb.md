---
title: Metadata og validering ved innlevering
weight: 1
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

Dagens krav til [feltene i forespørselen](/nb/docs/reference/api/#opprett-submission) og [deskriptive metadata](/nb/docs/reference/descriptive-metadata/) gjelder med endringene for `type`, `digitalOrigin` og `source` beskrevet her.

Metadataelementene nedenfor oppgis i `metadata` når innleveringen opprettes. Verdiene MÅ skrives slik de står i vokabularet. Det er fortsatt obligatorisk å oppgi identifikator for ressursen (1..n) og tittel (1..1). For hver identifikator MÅ både `type` og `value` oppgis.

| Metadataelement | Krav | Kardinalitet | Beskrivelse |
|---|---|---|---|
| `type` | MÅ | 1..1 | Ressurstype |
| `digitalOrigin` | MÅ | 1..1 | `Født digitalt` eller `Digitalisert` |
| `source` | MÅ for `Digitalisert` | 1..n | Liste over kildeobjekter |
| `source` | BØR for `Født digitalt` når det finnes et kildeobjekt | 0..n | Liste over kildeobjekter |
| `source[].medium` | MÅ | 1..1 per kildeobjekt | Kildemedium |
| `source[].identifier` | BØR når identifikator er tilgjengelig | 0..n per kildeobjekt | Liste over identifikatorer med `type` og `value` |
| `source[].description` | KAN | 0..1 per kildeobjekt | Kort beskrivelse i fritekst |
| `source[].uri` | KAN | 0..1 per kildeobjekt | Lenke til mer informasjon om kildeobjektet |

De foreslåtte vokabularene bruker norske verdier.

- [Ressurstyper](/nb/docs/reference/sip/1.1/types/) (`type`)
- [Digitalt opphav og kildemedium](/nb/docs/reference/sip/1.1/origin/) (`digitalOrigin`, `source[].medium`)

## Opprett en innlevering

Eksempel på en forespørsel til `POST /v1/contracts/{contractId}/submissions`. Identifikatorene i eksemplene er fiktive.

```json
{
  "objectId": "film_001",
  "metadata": {
    "type": "Film",
    "identifier": [
      {
        "type": "URN",
        "value": "urn:example:film_001"
      }
    ],
    "title": {
      "value": "Hjelp vi flyr",
      "lang": "nob"
    },
    "digitalOrigin": "Digitalisert",
    "source": [
      {
        "medium": "Videobånd",
        "identifier": [
          {
            "type": "inventory number",
            "value": "FVVB00000015"
          }
        ],
        "description": "U-matic HB"
      }
    ]
  }
}
```

## Validering når innleveringen opprettes

Forslaget innebærer at DPS kontrollerer klassifiseringen når du oppretter innleveringen, før du laster opp filene. Kontrollene kommer i tillegg til dagens validering av forespørselen.

| Regel | Kontroll |
|---|---|
| V1 | Det MÅ oppgis én gyldig ressurstype. |
| V2 | Det MÅ oppgis én gyldig verdi for digitalt opphav. |
| V3 | For `Digitalisert` MÅ lista i `source` inneholde minst ett kildeobjekt. |
| V4 | For `Født digitalt` KAN `source` utelates. Kildeobjekter som er oppgitt, valideres. |
| V5 | Det MÅ oppgis én gyldig verdi i `medium` for hvert kildeobjekt. |
| V6 | For hver kildeidentifikator som oppgis, MÅ både `type` og `value` være med. |

Det er ingen egen liste over tillatte kombinasjoner. Lyd overført fra lydsporet på en film og et digitalt referansebilde av et lydbånd er begge gyldige eksempler. Uvanlige kombinasjoner kan undersøkes nærmere, men er i seg selv ingen grunn til å avvise en innlevering.

[Eksempler på klassifisering og metadata](/nb/docs/reference/sip/1.1/examples/)
