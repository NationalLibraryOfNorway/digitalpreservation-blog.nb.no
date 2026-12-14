---
title: Versjon 1.1 (utkast)
weight: 5
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt [de publiserte kravene](/nb/docs/reference/sip/1.0/).

I forslaget til NB-SIP-1.1 får alle medietyper én felles METS-profil. Du klassifiserer ressursen i innleverings-API-et før du laster opp filene. En film overført fra VHS har for eksempel ressurstypen `Film`, digitalt opphav `Digitalisert` og kildemediet `Videobånd`. METS-filene angir hvilken profil pakka følger.

## Én ressurs per informasjonspakke

En innleveringspakke (SIP) MÅ beskrive nøyaktig én intellektuell entitet, også kalt en ressurs. Ressursen beskrives én gang i feltet `metadata` i innleverings-API-et. En informasjonspakke kan inneholde flere representasjoner av samme ressurs. Undertekster, kommentarer, miniatyrbilder og dokumentasjon kan følge med uten at det har betydning for hvilken type ressursen er.

1. Velg den mest spesifikke ressurstypen som passer, i [`type`](/nb/docs/reference/sip/1.1/descriptive-metadata/#type). DPS utleder medietypen fra vokabularet.
2. Oppgi digitalt opphav for hovedressursen i [`digitalOrigin`](/nb/docs/reference/sip/1.1/descriptive-metadata/#digitalorigin).
3. Oppgi minst ett kildeobjekt i [`source`](/nb/docs/reference/sip/1.1/descriptive-metadata/#source) for digitaliserte ressurser. For digitalt skapte ressurser bør du oppgi kilder når det er relevant. Oppgi én verdi i `medium` per kildeobjekt.
4. Følg de felles kravene til METS.xml både i pakkas rotmappe og i hver representasjonsmappe.

Se [eksempler på klassifisering](/nb/docs/reference/sip/1.1/examples/) og [kontroller før opplasting](/nb/docs/reference/api/#nb-sip-11).

## Krav og eksempler

- [Pakkestruktur](/nb/docs/reference/sip/1.1/structure-requirements/)
- [Krav til METS.xml](/nb/docs/reference/sip/1.1/mets/)
- [Deskriptive metadata](/nb/docs/reference/sip/1.1/descriptive-metadata/)
- [Eksempler](/nb/docs/reference/sip/1.1/examples/)
