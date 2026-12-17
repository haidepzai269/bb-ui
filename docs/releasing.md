# Releasing

`@pp-techs/bb-ui` is published to GitHub Packages (`https://npm.pkg.github.com`), as a public package by `.github/workflows/release.yml`.

1. Each change that a consumer can notice adds a changeset: `vp run changeset`.
2. To release, on a branch run `vp run changeset version`. It bumps `packages/ui/package.json` and writes `CHANGELOG.md`. Merge the branch into `main`.
3. The Release workflow builds the package and runs `changeset publish`, which publishes only versions the registry does not have yet, then pushes the tags.

The workflow publishes with the job's own `GITHUB_TOKEN` (`packages: write`), so no personal token is stored. To publish by hand, use a token with `write:packages` in `~/.npmrc` and run `vp run release`.

## Installing it

The package and this repository are public, so nothing needs to be granted per repo. GitHub Packages still asks for a token to install, even for a public package: use a personal access token with `read:packages` locally and `${{ github.token }}` in GitHub Actions, as `NODE_AUTH_TOKEN`.
