# Token Bridge

Send tokens to an account on another network.

The bridge accepts deposits, records transfers and handles proven refunds. Use test balances on isolated networks. The browser fixtures never transfer assets.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/bridge** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. In **Tests**, run all cases, filter by suite, or rerun a single case. Tests are discovered from [tests/pside.json](tests/pside.json) in this checkout. They run in a browser with local fixtures.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [pside.json](pside.json) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @bridge and all its companion accounts in [network.json](network.json) before approving installation.

## Reproduce the build

Set `PSIDE_SDK` to the directory containing the matching kit’s `pside.mjs`. Choose a fresh output directory outside the checkout.

```sh
node "$PSIDE_SDK/pside.mjs" deps check .
node "$PSIDE_SDK/pside.mjs" build . --out ../bridge-build
node "$PSIDE_SDK/pside.mjs" verify ../bridge-build
```

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.
