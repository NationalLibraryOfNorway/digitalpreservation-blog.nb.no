---
title: Submission metadata and validation
weight: 1
draft: true
---

> [!IMPORTANT]
> **Draft NB-SIP-1.1.** For submissions today, follow the [current SIP specifications](/docs/reference/sip/), [metadata requirements](/docs/reference/descriptive-metadata/) and [Submission API](/docs/reference/api/).

The [current request fields](/docs/reference/api/#create-submission) and [descriptive metadata requirements](/docs/reference/descriptive-metadata/) still apply except for the changes to `type`, `digitalOrigin` and `source` described here.

Submit the following fields under `metadata` when creating a submission. Use vocabulary values exactly as written. The resource identifier (1..n) and title (1..1) remain mandatory. Each resource identifier MUST include both `type` and `value`.

| Field | Requirement | Cardinality | Form |
|---|---|---|---|
| `type` | MUST | 1..1 | Resource type string |
| `digitalOrigin` | MUST | 1..1 | `Født digitalt` or `Digitalisert` |
| `source` | MUST for `Digitalisert` | 1..n | Array of source objects |
| `source` | SHOULD for `Født digitalt` when a source is applicable | 0..n | Array of source objects |
| `source[].medium` | MUST | 1..1 per source | Source medium string |
| `source[].identifier` | SHOULD when available | 0..n per source | Array of identifiers, each with `type` and `value` |
| `source[].description` | MAY | 0..1 per source | Free text |
| `source[].uri` | MAY | 0..1 per source | Link to further information |

The proposed vocabularies use Norwegian values.

- [Resource types](/docs/reference/sip/1.1/types/) (`type`)
- [Digital origin and source medium](/docs/reference/sip/1.1/origin/) (`digitalOrigin`, `source[].medium`)

## Create a submission

The following is an example request body for `POST /v1/contracts/{contractId}/submissions`. Identifiers in these examples are illustrative.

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

## Validation at submission creation

Under the proposal, DPS would check classification when you create the submission, before you upload files. Existing request checks would still apply.

| Rule | Check |
|---|---|
| V1 | Require one supported resource type. |
| V2 | Require one supported digital origin. |
| V3 | For `Digitalisert`, require a non-empty source array. |
| V4 | For `Født digitalt`, permit omission of Source. Validate any entries supplied. |
| V5 | Require one supported `medium` value on every source. |
| V6 | Require both type and value on every supplied source identifier. |

There is no allowed-combinations table. Audio transferred from a film soundtrack and a born-digital photograph of a tape are both legitimate. Unusual combinations may warrant review. They do not by themselves invalidate a submission.

[Classification and metadata examples](/docs/reference/sip/1.1/examples/)
