---
title: Versjon 1.1 (utkast)
weight: 5
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt [de publiserte kravene](/nb/docs/reference/sip/1.0/).

## Hva er nytt siden versjon 1.0?

Forslaget erstatter seks mediespesifikke METS-profiler med én felles profil for pakka og alle representasjonene. [Innleverings-API-et](/nb/docs/reference/api/#nb-sip-11) skal kontrollere klassifiseringen før filene lastes opp.

- **Ressurstype.** DPS utleder medietypen fra [`type`](/nb/docs/reference/sip/1.1/descriptive-metadata/#type). De 25 eksisterende verdiene suppleres med `Fotografi`, `Podkast`, `Nettarkiv` og `Diskbilde`.
- **Digitalt opphav.** I det nye feltet [`digitalOrigin`](/nb/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin) må du oppgi enten `Født digitalt` eller `Digitalisert`.
- **Kilder.** For digitaliserte ressurser må du oppgi minst én kilde i [`source`](/nb/docs/reference/sip/1.1/descriptive-metadata/#source). Hver kilde må ha en verdi i `medium`. Kildeidentifikatorer blir valgfrie, men bør oppgis når de finnes.

## Krav og eksempler

- [Pakkestruktur](/nb/docs/reference/sip/1.1/structure-requirements/)
- [Krav til METS.xml](/nb/docs/reference/sip/1.1/mets/)
- [Deskriptive metadata](/nb/docs/reference/sip/1.1/descriptive-metadata/)
- [Eksempler](/nb/docs/reference/sip/1.1/examples/)
