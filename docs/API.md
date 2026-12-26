# Token Bridge service API

The authoritative interface is the schema embedded in the compiled service. The SDK checks the action annotations against that schema and binds the documentation to the exact schema bytes by SHA-256.

| Service | Action reference | Generated files under `schema/` |
| --- | --- | --- |
| @bridge | [bridge.rs](bridge.rs) | `bridge.json` and `bridge.docs.json` |
| @bridge+1 | [bridge-rpc.rs](bridge-rpc.rs) | `bridge-rpc.json` and `bridge-rpc.docs.json` |

## Queries

* [r-bridge](../rust/r-bridge/query.graphql)

On this app’s host, `GET /graphql` returns the schema. Send a query to `POST /graphql` as `application/graphql` text or as an `application/json` object with a `query` field. Check the JSON response for `errors` even on HTTP 200.

@bridge+1 serves the [bridge schema](../rust/r-bridge/query.graphql). Use `wrapped` and `home` to look up token identities, `channel` to check the route to a peer and `vault` to inspect backing. `deposit`, `deposits` and `sentBy` require the requested user’s session on the bridge’s own host. A request forwarded through another app cannot read them.

## Development network

This bridge connects Psibase networks. Review the [package](../network.json) and check relay endorsements on each test network before trying a transfer. Installing the app alone does not establish a channel or fund a deposit.

## Changing the interface

Update the Rust implementation and the matching action annotations. Document who may call each action, each argument and the result. Regenerate affected client queries and update their tests. Check service schemas and imported dependencies before publishing a new revision.
