---
title: NB-SIP-1.1 (utkast)
weight: 6
draft: true
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt dagens [SIP-spesifikasjoner](/nb/docs/reference/sip/), [metadatakrav](/nb/docs/reference/descriptive-metadata/) og [API-spesifikasjon](/nb/docs/reference/api/).

I forslaget til NB-SIP-1.1 får alle medietyper én felles METS-profil. Du klassifiserer ressursen i innleverings-API-et før du laster opp filene. En film overført fra VHS har for eksempel ressurstypen `Film`, digitalt opphav `Digitalisert` og kildemediet `Videobånd`. METS-filene angir hvilken profil pakka følger.

## Én ressurs per informasjonspakke

En innleveringspakke (SIP) MÅ beskrive nøyaktig én intellektuell entitet, også kalt en ressurs. Ressursen beskrives én gang i feltet `metadata` i innleverings-API-et. En informasjonspakke kan inneholde flere representasjoner av samme ressurs. Undertekster, kommentarer, miniatyrbilder og dokumentasjon kan følge med uten at det har betydning for hvilken type ressursen er.

1. Velg den mest spesifikke ressurstypen som passer, i `type`. DPS utleder medietypen fra vokabularet.
2. Oppgi digitalt opphav for hovedressursen i `digitalOrigin`.
3. Oppgi minst ett kildeobjekt i `source` for digitaliserte ressurser. For digitalt skapte ressurser bør du oppgi kilder når det er relevant. Oppgi én verdi i `medium` per kildeobjekt.
4. Følg de felles kravene til METS.xml både i pakkas rotmappe og i hver representasjonsmappe.

## Felles krav til METS.xml

Kravene nedenfor gjelder rotelementet i alle METS.xml-filer i en informasjonspakke som følger NB-SIP-1.1. De erstatter de mediespesifikke kravene til innholdskategori og innholdsinformasjonstype for lyd, bilder, levende bilder, tekst, datasett og nettarkiv.

| Attributt på `mets:mets` | Verdi | Krav | Kardinalitet | Krav i E-ARK |
|---|---|---|---|---|
| `TYPE` | `OTHER` | MÅ | 1..1 | CSIP2 |
| `csip:OTHERTYPE` | `OTHER` | MÅ | 1..1 | CSIP3 |
| `csip:CONTENTINFORMATIONTYPE` | `OTHER` | MÅ | 1..1 | CSIP4 |
| `csip:OTHERCONTENTINFORMATIONTYPE` | `NB-SIP-1.1` | MÅ | 1..1 | CSIP5 |

I `PROFILE` oppgis fortsatt URI-en til SIP-profilen i E-ARK. Identifikatoren for Nasjonalbibliotekets spesifikasjon oppgis i `csip:OTHERCONTENTINFORMATIONTYPE`. Eksempelet viser bare rotelementet.

```xml
<mets:mets xmlns:mets="http://www.loc.gov/METS/"
           xmlns:csip="https://DILCIS.eu/XML/METS/CSIPExtensionMETS"
           OBJID="diskett_001"
           LABEL="Diskett 001"
           TYPE="OTHER"
           csip:OTHERTYPE="OTHER"
           csip:CONTENTINFORMATIONTYPE="OTHER"
           csip:OTHERCONTENTINFORMATIONTYPE="NB-SIP-1.1"
           PROFILE="https://earksip.dilcis.eu/profile/E-ARK-SIP-v2-2-0.xml">
  <!-- Øvrig påkrevd innhold i METS-fila er utelatt. -->
</mets:mets>
```

Øvrige [krav til strukturen i en SIP](/nb/docs/reference/sip/structure-requirements/) og [de generelle kravene til METS.xml](/nb/docs/reference/sip/mets/) gjelder fortsatt. Verdien i `OBJID` MÅ være lik navnet på mappa som METS-fila ligger i. METS-fila i rotmappa skal vise til representasjonene. Deskriptive metadatafiler skal ligge på pakkenivå. Kravet om disse filene gjelder også når metadata leveres via API-et. Se [CSIP2–6](https://earkcsip.dilcis.eu/#CSIP2) og [SIP-spesifikasjonen fra E-ARK](https://earksip.dilcis.eu/).

I alternativ A i [eksempelet med diskbildet](/nb/docs/reference/sip/1.1/personal-archives/) har de tre METS-filene ulike verdier i `OBJID`. Bruk `diskett_001` på pakkenivå, `primary_20270115` for diskbildet og `extracted_20270115` for de uthentede filene. Alle tre bruker de samme fire verdiene i tabellen ovenfor.

## Metadata og eksempler

- [Metadata og validering ved innlevering](/nb/docs/reference/sip/1.1/metadata/)
- [Ressurstyper](/nb/docs/reference/sip/1.1/types/)
- [Digitalt opphav og kildemedium](/nb/docs/reference/sip/1.1/origin/)
- [Eksempler på klassifisering og metadata](/nb/docs/reference/sip/1.1/examples/)
- [Diskbilder i personarkiv](/nb/docs/reference/sip/1.1/personal-archives/)
