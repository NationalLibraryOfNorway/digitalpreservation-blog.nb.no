---
title: PREMIS events
weight: 1
aliases:
  - /docs/dps/understanding/metadata-management/preservation-events/
---

PREMIS events are a type of preservation metadata. An event documents an action or occurrence that has affected a digital object, such as its creation, migration, validation, or transfer. Together, the events form a record of what has been done to an object throughout its lifecycle, by whom, and with what result. [Metadata management](/docs/understanding/metadata-management/) describes how events enter DPS, both from the Producer and from DPS itself. This page explains how events are modelled, why we recommend submitting them through the API, and how much to document.

## How events are modelled

DPS bases its events on the [PREMIS data model](https://www.loc.gov/standards/premis/) for preservation metadata. Each event connects:

- **The object** the event concerns: either the whole information package (the Intellectual Entity) or a single file within it.
- **The event**: what kind of action it was, when it happened, what was done, and what the outcome was.
- **The agent** that performed it: software, hardware, an organization, or a person.

PREMIS leaves room for different ways of recording preservation metadata. The National Library has chosen a simple model that can be extended over time. The background to these choices is described in the blog post [PREMIS without a single right answer](/blog/2026-03-24-premis-without-a-single-right-answer-our-approach-to-preservation-metadata-and-events/).

The National Library uses a subset of the Library of Congress list of [event types](https://id.loc.gov/vocabulary/preservation/eventType.html) and has defined how to use them for its material and preservation environments.

## Events in the API and in the SIP

Events submitted through the API are stored in the preservation metadata database. This makes it possible to add new events throughout the lifetime of an object. Events submitted by the Producer are preserved in the same way as the events DPS records itself, so the complete history of an object is available in one place when it is retrieved.

The SIP can also contain preservation metadata in other forms, such as documentation from digitisation. The [SIP specifications](/docs/reference/sip/1.1/structure-requirements/#metadata-placement-at-a-glance) shows where to place these files. Such files are preserved as part of the package, but they are not available as events through the API. Relevant events should be submitted through the API. If practical or technical constraints prevent this, it is still better to include the information in the SIP than to leave it out.

Provenance information can be recorded in the [Provenance](/docs/reference/sip/1.1/descriptive-metadata/#provenance) field in the core metadata.

## What to document {#documenting-deliberately}

More events do not necessarily mean better documentation. Unnecessary or overlapping events can make the history harder to read and increase the amount of metadata that must be managed over time. As a general rule, events should be linked to the information package as a whole. Use file-level events when an action or deviation affecting a specific file needs to be documented.

Decide what to document, why it matters, and at which level to link the event. The documentation should be clear and verifiable for the people who will manage and use the material later.

## Read more

- [Add preservation events](/docs/how-to/add-preservation-events/): which events to record for your workflow, and how to submit them.
- [Preservation events reference](/docs/reference/preservation-events/): event elements, event types, and examples.
