# Psibase integration

The hosted build uses workspace entry points and integration tests. The plugin, core, UI implementation and the portable tests use the same sources in both environments.

Edit and commit all app changes in this repository. Use PsiDE for the standalone build and tests. Run workspace-specific tests through the linked package in Psibase. Files in platform/ rely on those workspace paths and dependencies. When changing shared behavior, run both test suites before updating the Psibase pin.
