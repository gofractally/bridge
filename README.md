# Token Bridge

Send tokens to an account on another network.

The bridge accepts deposits, records transfers and handles proven refunds. Use test balances on isolated networks. The browser fixtures never transfer assets.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/bridge** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. Choose **Tests** → **Run all** or run `psidk test .` from this checkout. Both runners use [tests/suite.json](tests/suite.json) and local fixtures. Use `psidk test . --list` for exact names to pass to `--suite` or `--case`.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [app.toml](app.toml) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @bridge and all its companion accounts in [network.json](network.json) before approving installation.

## Reproduce the build

Install the [PsiSDK](https://github.com/gofractally/psisdk) matching [pside.lock](pside.lock) and put `psidk` on your PATH. Choose a fresh output directory outside the checkout.

```sh
# On first use, point these at the directories holding the pinned CIDs.
psidk platform install . --source "$PLATFORMS"
psidk deps fetch . --source "$PROVIDERS"
psidk deps check .
psidk build . --profile release --out ../bridge-build
psidk verify ../bridge-build
```

## Native Rust tests

The native workspace uses the same locked Tokens service as the Wasm build. Plain Cargo cannot fetch Files CIDs. From the matching Psinet checkout, prepare a new directory with Psinet's platform sources and the verified library. Put the matching `psidk` on PATH and set `PSIO` to the PSIO repository containing the revision in Psibase's `libraries/psibase/kit.toml`.

```sh
git submodule update --init psibase apps/bridge apps/ipfs apps/relay apps/tokens
python3 tools/native-workspace.py apps/bridge ../bridge-native --psio "$PSIO"
cd ../bridge-native/app/rust
cargo build --locked --workspace
cargo test --locked --workspace -- --include-ignored
```

The last command includes the 4 GiB streaming hash test. The workspace covers the client, CLI and shared libraries. Use the PsiSDK build above for the deployed service and query.

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.
