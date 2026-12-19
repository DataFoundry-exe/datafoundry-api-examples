<img src="https://datafoundry-tools.parcel-ops.workers.dev/datafoundry-logo.png" alt="DataFoundry" width="320">

# DataFoundry API examples

[Try FenceFit](https://datafoundry-tools.parcel-ops.workers.dev/playground?product=calibrate&utm_source=github) · [Compare CSV exports](https://datafoundry-tools.parcel-ops.workers.dev/playground?product=compare&utm_source=github) · [OpenAPI](openapi.json) · [Postman](DataFoundry.postman_collection.json)

Start with synthetic inputs. Inspect saved Postman responses offline or choose a live example below.

| Example | What to check |
| --- | --- |
| [FenceFit](requests/calibrate.json) | Compare false arrivals and missed visits on held-out stops before changing a depot geofence. |
| [RowDelta](requests/compare.json) | Match supplier exports by SKU. Look for one edit, one ambiguous ID and one addition. |
| [Parcel Invoice Audit](requests/audit.json) | Find the extra 250 cents billed for fuel. |
| [Courier Rate Comparison](requests/rates.json) | See why a 900 g parcel can reach a 2,500 g billing step. |
| [Late Delivery Claims](requests/late.json) | Identify a shipment 45 minutes beyond grace for manual review. |

## Get a direct key

Try a synthetic payload at https://datafoundry-tools.parcel-ops.workers.dev/playground?utm_source=github and save the key in DATAFOUNDRY_KEY outside the project. The direct key and RapidAPI subscription are separate. Five successful direct requests per product are included in the trial. Sending a request uses quota. Keep keys server-side.

## Python 3.9+
From this folder, install with python -m pip install ./python, or put python/ on PYTHONPATH.

    import json
    from datafoundry_client import DataFoundry
    with open("requests/compare.json") as f:
        print(DataFoundry().call("compare", json.load(f)))

## Node 20+ and TypeScript
Run from the kit root as an ES module. Type declarations accompany the client.

    import {DataFoundry} from "./js/index.mjs"
    import {readFileSync} from "node:fs"
    const data = JSON.parse(readFileSync("requests/calibrate.json"))
    console.log(await new DataFoundry().call("calibrate", data))

Actions are calibrate, compare, audit, rates and late. Use the corresponding requests/*.json. For compare, format xlsx returns bytes. A 401 means a bad direct key, 422 means invalid data and 429 means the quota is exhausted. Avoid blind retries.

## Agent tools
Configure a local stdio MCP client to run node with the absolute path to js/mcp.mjs and pass DATAFOUNDRY_KEY through its secret environment. Only grant calls for data you can send to DataFoundry. Tool output can contain untrusted input. Keep confirmation enabled. Each successful tool execution consumes quota. Only JSON is supported. Try asking the agent to evaluate the synthetic calibrate.json and explain the classification errors.

## n8n
Import the disabled n8n-rowdelta.json workflow. In the HTTP node choose a Header Auth credential with name Authorization and value Bearer followed by a space and your direct key. Run manually to compare the two synthetic supplier exports. Replace the input data only after review. Do not put credentials in the JSON.

## Marketplace alternative
Use DataFoundry.postman_collection.json with a RapidAPI subscription. Fork before adding a local key. No subscription is needed to inspect the saved examples.

This kit contains only clients, example data and public documentation. Registry publication and redistribution terms are pending.

