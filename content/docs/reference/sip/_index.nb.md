---
title: SIP-spesifikasjoner
weight: 2
aliases:
  - /docs/dps/sip/
  - /docs/dps/reference/sip/
---

> [!IMPORTANT]
> **Utkast til NB-SIP-1.1.** Ved innlevering gjelder fortsatt [de publiserte kravene](https://digitalpreservation.no/nb/docs/reference/sip/).

[E-ARK standarden](https://dilcis.eu/) er en felles europeisk spesifikasjon for strukturering, pakking og overføring av digitale objekter. Standarden bygger på etablerte rammeverk og standarder for digital bevaring, som OAIS-modellen, PREMIS og METS. E-ARK definerer felles krav til struktur, innhold og metadata for informasjonspakker (SIP, AIP og DIP), og legger til rette for samhandling mellom systemleverandører, dataprodusenter og bevaringsinstitusjoner.

I E-ARK er Common Specification for Information Packages (CSIP) en kjernespesifikasjon som inneholder krav som er felles for alle informasjonspakker. I tillegg til CSIP er det underspesifikasjoner for pakker ment for avlevering til bevaringsomgivelsene (SIP), arkivering i bevaringsomgivelsene (AIP) og utlevering fra bevaringsomgivelsene (DIP).

De gjeldende spesifikasjonene for avlevering av Submission Information Packages (SIP) til Nasjonalbiblioteket bygger på E-ARK og har interne tilpasninger og presiseringer. Dokumentene i denne spesifikasjonen definerer hvordan informasjonspakker skal struktureres og beskrives ved levering til Nasjonalbiblioteket.

> [!NOTE]
> Du kan lage og validere innleveringspakker med Nasjonalbibliotekets DPS E-ARK SIP Generator. Generatoren kontrollerer pakken mot E-ARK. Kontroller også at pakken oppfyller Nasjonalbibliotekets tilleggskrav. Se [Verktøy for E-ARK-pakker](/nb/docs/how-to/prepare-content/#verktøy-for-e-ark-pakker).

Spesifikasjonen består av kravene til pakkestruktur, kravene til METS.xml og eksempler. Hva en pakke inneholder og hvordan omfanget avgjøres, er forklart under [Informasjonspakker](/nb/docs/understanding/information-packages/). En trinnvis veiledning finnes under [Klargjøre materiale for levering](/nb/docs/how-to/prepare-content/).

I forslaget til NB-SIP-1.1 får alle medietyper én felles METS-profil. Du klassifiserer ressursen i innleverings-API-et før du laster opp filene. En film overført fra VHS har for eksempel ressurstypen `Film`, digitalt opphav `Digitalisert` og kildemediet `Videobånd`. METS-filene angir hvilken profil pakka følger.

## Én ressurs per informasjonspakke

En innleveringspakke (SIP) MÅ beskrive nøyaktig én intellektuell entitet, også kalt en ressurs. Ressursen beskrives én gang i feltet `metadata` i innleverings-API-et. En informasjonspakke kan inneholde flere representasjoner av samme ressurs. Undertekster, kommentarer, miniatyrbilder og dokumentasjon kan følge med uten at det har betydning for hvilken type ressursen er.

1. Velg den mest spesifikke ressurstypen som passer, i [`type`](/nb/docs/reference/descriptive-metadata/#type). DPS utleder medietypen fra vokabularet.
2. Oppgi digitalt opphav for hovedressursen i [`digitalOrigin`](/nb/docs/reference/descriptive-metadata/#digitalorigin).
3. Oppgi minst ett kildeobjekt i [`source`](/nb/docs/reference/descriptive-metadata/#source) for digitaliserte ressurser. For digitalt skapte ressurser bør du oppgi kilder når det er relevant. Oppgi én verdi i `medium` per kildeobjekt.
4. Følg de felles kravene til METS.xml både i pakkas rotmappe og i hver representasjonsmappe.

Se [eksempler på klassifisering](/nb/docs/reference/sip/examples/) og [kontroller før opplasting](/nb/docs/reference/api/#nb-sip-11).

{{< cards >}}
  {{< card link="../../understanding/information-packages" title="Informasjonspakker" subtitle="Hva en pakke inneholder, typer metadata og pakkens omfang" icon="document-text">}}
  {{< card link="structure-requirements" title="Krav til pakkestruktur" icon="document-text" >}}
  {{< card link="mets" title="Krav til METS.xml" icon="document-text" >}}
  {{< card link="examples" title="Eksempler" icon="document-text">}}
  {{< card link="1.0" title="Versjon 1.0" icon="document-text" >}}
{{< /cards >}}
