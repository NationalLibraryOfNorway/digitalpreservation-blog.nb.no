---
title: Digital Preservation Services (DPS)
breadcrumbs: false
sidebar:
  landingTitle: DPS
aliases:
  - /docs/services/dps/
  - /docs/services/
  - /docs/dps/
---

DPS (Digital Preservation Services) refererer til Nasjonalbibliotekets tjenester for bevaring av digitalt kulturarvmateriale. Med digitalt kulturarvmateriale menes både digitalisert og «digitalt født» materiale. Det omfatter både materiale som er underlagt pliktavleveringsloven, digitalt innhold som anses å være en del av nasjonal kulturarv, og materiale som på andre måter anses å være digitalt bevaringsverdig. DPS er basert på OAIS-modellen.

Her finner du dokumentasjon som forklarer hvordan DPS fungerer, hvordan tjenestene brukes, og hvilke tekniske spesifikasjoner og krav som gjelder.

## Hvem kan bruke DPS

DPS er offentlig tilgjengelig, men tilgang krever en bevaringsavtale med Nasjonalbiblioteket. Hvordan avtaler og roller styrer tilgang, er beskrevet under [Tilgangskontroll](/nb/docs/understanding/access-and-agreements/).

<span id="hva-dps-gjør"></span>

## Hva gjør DPS

DPS bruker et offentlig API både for innlevering og utlevering av informasjon. Systemet tar imot informasjonspakker (SIP-er), validerer dem og lagrer data og metadata på en sikker måte. Systemet tilbyr utlevering av informasjonspakker (DIP-er) gjennom det samme API-et. All tilgang og bruk styres av rollebasert tilgangskontroll knyttet til bevaringsavtaler.

[Slik fungerer DPS](/nb/docs/understanding/how-dps-works/) beskriver tjenestene DPS består av.

## Forstå DPS

Disse sidene forklarer konsepter, ansvarsområder og hvordan DPS fungerer:

{{< cards >}}
  {{< card link="understanding/how-dps-works" title="Slik fungerer DPS" subtitle="OAIS, tjenestene i DPS og hvordan de henger sammen" icon="cube" >}}
  {{< card link="understanding/information-packages" title="Informasjonspakker" subtitle="Hva er omfanget på en pakke, hva består den av og hvilke metadata bør den inneholde" icon="archive" >}}
  {{< card link="understanding/data-management" title="Dataforvaltning" subtitle="Hvordan data overføres til, lagres, bevares og hentes ut fra DPS" icon="database" >}}
  {{< card link="understanding/metadata-management" title="Metadataforvaltning" subtitle="Hvordan metadata registreres, lagres og brukes i DPS" icon="tag" >}}
  {{< card link="understanding/access-and-agreements" title="Tilgangskontroll" subtitle="Hvordan roller, bevaringsavtaler og rettigheter styrer tilgang i DPS" icon="shield-check" >}}
  {{< card link="understanding/preservation-at-nln" title="DPS i Nasjonalbiblioteket" subtitle="Hvordan DPS inngår i Nasjonalbibliotekets systemdomener" icon="map" >}}
{{< /cards >}}

<span id="bruke-dps"></span>

## Hvordan bruke DPS

Veiledning og steg-for-steg-forklaringer for produsenter og konsumenter:

{{< cards >}}
  {{< card link="how-to/prepare-content" title="Klargjøre materiale for levering" subtitle="Hvordan pakke materiale i henhold til krav" icon="archive" >}}
  {{< card link="how-to/submit-content" title="Levere materiale til bevaring" subtitle="Hvordan registrere og overføre materiale til DPS" icon="upload" >}}
  {{< card link="how-to/add-preservation-events" title="Legge til PREMIS-eventer" subtitle="Hvordan legge til PREMIS-eventer i en innlevering" icon="collection" >}}
  {{< card link="how-to/retrieve-content" title="Bestille utlevering av bevart materiale" subtitle="Hvordan bestille og hente ut materiale bevart i DPS" icon="download" >}}
  {{< card link="how-to/receive-notifications" title="Motta varsler" subtitle="Hvordan få statusoppdateringer fra DPS via webhooks" icon="bell" >}}
{{< /cards >}}

<span id="referanse"></span>

## Spesifikasjoner

Spesifikasjoner og API-referanse:

{{< cards >}}
  {{< card link="reference/api" title="Programmeringsgrensesnitt (API)" subtitle="Autentisering, roller og feilhåndtering" icon="code" >}}
  {{< card link="reference/sip" title="SIP-spesifikasjoner" subtitle="E-ARK pakkestruktur, METS.xml-krav og eksempler" icon="archive" >}}
  {{< card link="reference/sip/1.1/descriptive-metadata" title="Krav til metadata" subtitle="Metadataelementer som leveres med hver pakke" icon="tag" >}}
  {{< card link="reference/preservation-events" title="PREMIS-eventer" subtitle="Event-elementer, agenter og eventtyper" icon="collection" >}}
{{< /cards >}}
