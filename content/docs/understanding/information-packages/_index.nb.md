---
title: Informasjonspakker
weight: 2
aliases:
  - /docs/dps/sip/scope/
  - /docs/dps/sip/1.0/scope/
  - /docs/dps/understanding/information-packages/
---

DPS er et system utviklet for å motta, sikkert bevare og tilgjengeliggjøre bevarte **digitale objekter.**
I vår terminologi brukes uttrykket "digitalt objekt" synonymt med en digital **representasjon** av en **intellektuell entitet**.

DPS mottar, forvalter og utleverer slike representasjoner gjennom utveksling av informasjonspakker.
Enhver informasjonspakke kan inneholde én eller flere representasjoner.
For å kunne opprette og levere en pakke til DPS må det først defineres hvilket innhold pakken skal omfatte.
Hver pakke har et **intellektuelt omfang**, som legger føringer for hvilke **data** den skal inneholde.

## Hva en pakke inneholder

En innleveringspakke (SIP) har en fast struktur, basert på [E-ARK-spesifikasjonene](https://dilcis.eu/specifications) og Nasjonalbibliotekets egne krav. Strukturen har to nivåer: **pakken** som helhet, som beskriver den intellektuelle entiteten, og én eller flere **representasjoner**, som inneholder de tilhørende filene.

{{< filetree/container legend=true >}}
  {{< filetree/folder name="root_folder" required=true >}}
    {{< filetree/file name="METS.xml" required=true >}}
    {{< filetree/folder name="metadata" required=true >}}
      {{< filetree/folder name="descriptive" required=true >}}
      {{< /filetree/folder >}}
      {{< filetree/folder name="preservation" >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="representations" required=true >}}
      {{< filetree/folder name="primary_YYYYMMDD" required=true >}}
        {{< filetree/file name="METS.xml" required=true >}}
        {{< filetree/folder name="data" required=true >}}
        {{< /filetree/folder >}}
        {{< filetree/folder name="metadata" >}}
          {{< filetree/folder name="source" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="technical" >}}
          {{< /filetree/folder >}}
          {{< filetree/folder name="preservation" >}}
          {{< /filetree/folder >}}
        {{< /filetree/folder >}}
      {{< /filetree/folder >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="schemas" required=true >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="documentation" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

- **`METS.xml` i rotmappa** identifiserer pakken og inneholder referanser til METS-filene for pakkens representasjoner.
- **`metadata/`** inneholder metadata som beskriver pakken som helhet. Deskriptive metadata skal kun plasseres her.
- **`representations/`** inneholder én eller flere representasjoner. Hver representasjon har sin egen `METS.xml`. Den inneholder også to mapper: `data/` med innholdsfiler og `metadata/` med metadata om disse filene.
- **`schemas/`** inneholder XML-skjemaene til de strukturerte metadataene i pakken.
- **`documentation/`** inneholder eventuell tilleggsdokumentasjon som er nødvendig for å forstå og/eller nyttiggjøre seg av innholdet i pakken.

De nøyaktige kravene er listet i [Krav til SIP-struktur](/nb/docs/reference/sip/1.1/structure-requirements/) og [Krav til METS.xml](/nb/docs/reference/sip/1.1/mets/).

## Typer metadata

En pakke inneholder fire typer metadata, som beskriver ulike aspekter ved innholdet.

- **Deskriptive metadata** beskriver det intellektuelle objektet som pakken representerer, typisk et eksemplar av et verk. Metadataene brukes til identifikasjon og gjenfinning av det intellektuelle *innholdet* i pakken. De hører hjemme på pakkenivå, og beskriver ikke filer.
- **Tekniske metadata** dokumenterer målbare, systemgenererte tekniske egenskaper ved filene i en representasjon, basert på filanalyse. De beskriver hva filene faktisk er, ikke det intellektuelle innholdet eller hva som er gjort med dem.
- **Bevaringsmetadata** (digital proveniens) beskriver opphavet til pakkens innhold, og hvordan de er blitt til. Dette omfatter digitale prosesser, handlinger og hendelser, og resultatene av disse. På pakkenivå beskriver bevaringsmetadata opphavet til pakken, mens de på representasjonsnivå beskriver opphavet til filene. Noen typer bevaringsmetadata bør leveres i form av [PREMIS-eventer](/nb/docs/understanding/metadata-management/preservation-events/) via API-et.
- **Kildemetadata** beskriver objektet en representasjon er utledet fra. Typisk er dette metadata om et fysisk informasjonsmedium (for eksempel en bok, et fotografi eller en filmrull) som er digitalisert, inkludert informasjon om mediets tilstand på digitaliseringstidspunktet. Kildemetadata kan også beskrive et digitalt objekt som har blitt brukt som utgangspunkt til å utlede et annet digitalt objekt.

> [!TIP]
> **Kort huskeregel:**
> - **Deskriptive metadata:** hva pakken representerer
> - **Tekniske metadata:** hvilke tekniske egenskaper filene har
> - **Bevaringsmetadata:** hvordan pakken og filene ble skapt og hvilke prosesser de har gjennomgått
> 
> Når representasjonen er utledet fra en kilde:
>  - **Kildemetadata:** metadata om kildeobjektet, fysisk eller digitalt

Hvor hver type metadata plasseres, og hvilket METS-element som refererer til den, er oppsummert i [Plassering av metadata i korte trekk](/nb/docs/reference/sip/1.1/structure-requirements/#plassering-av-metadata-i-korte-trekk).

## Representasjoner

Representasjonsbegrepet er definert i PREMIS:

> A **Representation** is the set of all file objects needed to render an Intellectual Entity.
> For example, a journal article may be complete in one PDF file; this single file constitutes the Representation.
> Another journal article may consist of one SGML file and two image files; these three files constitute the Representation.
> A third article may be represented by one TIFF image for each of 12 pages plus an XML file of structural metadata showing the order of the pages; these 13 files constitute the Representation. 

Representasjoner kan dermed være enten **enkle objekter** som består av enkeltstående filer, eller **sammensatte objekter** som består av grupper av filer som er ment brukt sammen.

Et eksempel på et enkelt digitalt objekt kan være ett enkelt bilde i TIFF-format, mens et eksempel på et sammensatt digitalt objekt kan være det nevnte eksemplet over med artikkelen representert av 12 TIFF-bilder og en XML-fil, eller en DCP (som er en mappe som inneholder bilde- og lydstrømmer i MXF-containere sammen med XML-filer).

## Intellektuelle entiteter og innhold

Følgende definisjon stammer fra PREMIS data dictionary:
> An **Intellectual Entity** is a distinct intellectual or artistic creation that is considered relevant to a designated community in the context of digital preservation: for example, a particular book, map, photograph, database, or hardware or software.

Intellektuelle entiteter beskriver gjerne **intellektuelt innhold**.
For å holde kompleksiteten nede, anbefaler vi at enkle, håndfaste intellektuelle entiteter brukes til å definere pakkeomfanget (for eksempel **items** eller **eksemplarer**), snarere enn overordnede, abstrakte intellektuelle entiteter (for eksempel **verk**).

> [!WARNING]
> Vi **anbefaler sterkt** å begrense det intellektuelle omfanget i en pakke til ett bestemt digitalt **eksemplar**.

Dette innebærer at den intellektuelle entiteten som definerer pakkens omfang er nært knyttet til dens primære representasjon. De deskriptive metadataene beskriver det intellektuelle innholdet i dette **spesifikke** eksemplaret.
De fleste pakker vil bestå av én enkelt representasjon.

Noen eksempler på hva som utgjør en pakke for digitalt født materiale:
- Ett bestemt digitalt bilde
- Ett bestemt digitalt eksemplar av en bok
- Én bestemt digital masterfil for ett lydspor
- Én bestemt digital masterfil for en spillefilm

Noen eksempler på hva som utgjør en pakke for digitalisert materiale:
- Én bestemt skanning av ett fotografisk bilde
- Én bestemt digitalisering av én bok
- Én bestemt digitalisering av ett videobånd
- Én bestemt skanning av én filmrull

En pakke inneholder ett bestemt digitalt eksemplar, ikke alle digitaliserte versjoner eller digitale utgaver av det samme verket.
Hvert av disse eksemplarene regnes som en egen intellektuell entitet og utgjør en egen pakke.
Det samme gjelder når et fysisk kildeobjekt digitaliseres på nytt. Den nye digitaliseringen behandles som en egen intellektuell entitet og pakke.

## Ny pakke eller ny representasjon?

Definisjonen av pakkeomfang legger føringer for om man skal lage flere representasjoner eller flere pakker.
Enkelt forklart er en ny representasjon i vårt regelsett en **alternativ teknisk versjon** av den primære representasjonen.
Hvis det intellektuelle omfanget i en pakke er ett bestemt eksemplar, vil representasjonene være ulike digitale versjoner av **dette** eksemplaret.

I Nasjonalbiblioteket opprettes det typisk en ny pakke når et nytt digitalt eksemplar opprettes i metadatasystemene og tildeles en URN. URN-en identifiserer eksemplaret i metadatasystemet og pakken i DPS. Den primære representasjonen er typisk det som vil være beskrevet i et metadatasystem. 

Ytterligere representasjoner i samme pakke er tekniske varianter av den primære representasjonen. De er vanligvis ikke beskrevet i metadatasystemene. Alle representasjonene i pakken identifiseres av den samme URN-en. Hvis man bare har én URN for å beskrive et digitalt innhold, men ønsker å ta vare på flere varianter av dette, opprettes en ny representasjon i samme pakke som den primære digitale representasjonen.

> [!TIP]
> Intern huskeregel:
> - Én URN = én enkelt pakke
> - Flere URN-er = flere pakker

### Én diskett, én eller fire pakker? {#en-diskett}

I et personarkiv finnes en diskett med et brev og to manuskripter. Arkivet bevarer et diskbilde og de tre filene som er hentet ut fra diskbildet. Antallet pakker avhenger av hva arkivet gir en egen beskrivelse og identifikator.

Hvis katalogen beskriver disketten som en helhet, er diskbildet og de uthentede filene to representasjoner av én ressurs. Diskbildet bevarer strukturen på disketten, mens de uthentede filene gir direkte tilgang til dokumentene. Hvis det krevde spesialkompetanse å hente ut filene fra et eldre filsystem, kan det være god grunn til å bevare begge representasjonene i **én pakke**.

Hvis arkivet også katalogiserer brevet og de to manuskriptene hver for seg, får hvert dokument en egen beskrivelse og identifikator. Sammen med diskbildet blir det **fire pakker**. Kildeopplysningene for hvert dokument viser tilbake til diskbildet.

[Sammenlign pakkestrukturene og metadataene i de to eksemplene](/nb/docs/reference/sip/1.1/examples/#diskbilder-i-personarkiv).

## Eksempler på representasjoner

De fleste av våre internt produserte informasjonspakker inneholder kun én enkelt representasjon. Dette er fordi vi fraråder å bevare derivater som lett og maskinelt kan gjenskapes fra primærrepresentasjonen. Komprimerte tilgangsfiler og lignende bevares typisk ikke.

Vi har to typer representasjoner:
 
### Primærrepresentasjon
Primærrepresentasjonen er den som inneholder det opprinnelige digitale objektet. Vanligvis det digitale eksemplaret som har definert pakken.
 
### Derivater av primærrepresentasjonen
Opprettelse av flere representasjoner i en pakke er kun relevant hvis det er ønskelig å bevare både primærrepresentasjonen og noe som er utledet fra den, i samme informasjonspakke. 
Dette kan være en prosessert, normalisert, formatmigrert eller reparert variant av primærrepresentasjonen. 
Komprimerte tilgangsrepresentasjoner vil kun være aktuelle for forvaltning i DPS, hvis de er et resultat av betydelig arbeid og/eller ikke kan utledes maskinelt fra den primære representasjonen. Typisk for derivatrepresentasjoner er at de ikke er representert i metadatasystemene utenfor DPS.

Formålet med et derivat, hvordan det er fremstilt, og hvilken relasjon det har til primærrepresentasjonen bør dokumenteres i bevaringsmetadata i pakken. 

> [!IMPORTANT]
> Vi fraråder å bevare derivater som lett og maskinelt kan gjenskapes fra primærrepresentasjonen. 

### Eksempler:

#### Eksempel som viser en typisk pakke med én representasjon

{{< filetree/container >}}
  {{< filetree/folder name="Filmskanning" description="Intellektuell entitet (URN)" >}}
    {{< filetree/folder name="DPX-sekvens" description="1 · Primærrepresentasjon" >}}
      {{< filetree/file name="000001.dpx" description="Første fil i sekvensen" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

#### Eksempel med to representasjoner
Ved intern digitalisering av fotonegativer produseres det i dag to filer. En stor TIFF-fil for bevaring og en invertert og etterbehandlet JP2-fil for tilgang.
Kun TIFF-fila er beskrevet i metadatasystemet, men begge digitale objekter bevares i DPS.
JP2-fila er resultatet av omfattende manuelt arbeid og kan ikke automatisk eller enkelt reproduseres fra den primære TIFF-fila.

TIFF-fila ligger i den primære representasjonen i pakken, mens JP2-fila ligger i en tilgangsrepresentasjon.

{{< filetree/container >}}
  {{< filetree/folder name="Digitalisert negativ" description="Intellektuell entitet (URN)" >}}
    {{< filetree/folder name="TIFF" description="1 · Primærrepresentasjon" >}}
      {{< filetree/file name="image.tiff" description="Fil" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="JP2" description="2 · Brukskopi avledet fra 1" >}}
      {{< filetree/file name="image.jp2" description="Fil" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

#### Eksempel som viser tre representasjonstyper
Et eksempel som viser en videomaster, med en tilgangsrepresentasjon og en bevaringsrepresentasjon som inneholder et digitalt objekt (som et resultat av en hypotetisk formatmigrering/normalisering av primærrepresentasjonen).

{{< filetree/container >}}
  {{< filetree/folder name="Videomaster" description="Intellektuell entitet (URN)" >}}
    {{< filetree/folder name="FFV1/MKV" description="1 · Primærrepresentasjon" >}}
      {{< filetree/file name="video.mkv" description="Fil" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="H.264/MP4" description="2 · Brukskopi avledet fra 1" >}}
      {{< filetree/file name="video.mp4" description="Fil" >}}
    {{< /filetree/folder >}}
    {{< filetree/folder name="Nytt format" description="3 · Bevaringskopi avledet fra 1" >}}
      {{< filetree/file name="video.*" description="Fil" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}
