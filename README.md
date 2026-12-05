# Protobuf Trust Source

This repository is the single source of truth for protobuf schemas used by:

- NodeJS applications (e.g. demo-bff)
- Golang applications (e.g. go-api)

## Menu contract update

Local version `0.0.45` adds optional `MenuItemData.description` at field 8
and `MenuService.ReorderMenuItems(parent_id, menu_ids, user_id)`. Existing
field numbers and RPCs are retained. An omitted description on update
preserves the stored value; an explicitly empty value clears it.
Reordering sends all undeleted siblings, including inactive ones, and does
not move menus between parents. Consumers need go-api migration `000018`
and the regenerated Go/Node artifacts. The BFF's local `file:../protobuf`
dependency can be refreshed with
`yarn upgrade @lamquangmanh/protobuf --offline --ignore-scripts` from its
directory; package publishing is not needed for local testing.

## Current local consumers

Game, permission/default-VIEW and menu contracts are implemented in both
consumers: BFF uses `file:../protobuf`, Go replaces the generated module with
`../protobuf/gen/go`. A changed local package is not automatically refreshed
in the BFF's installed copy. Restart consumers after updating generated
contracts; frontend operations/types must match the BFF schema.

The public/admin game RPCs separate public fields from administrative
audit/revision data. Menu reorder keeps existing RPC/field numbering and
reuses `updateMenuItem` authorization at BFF.

See [architecture](../ai/context/architecture.md) and
[local runbook](../ai/context/local-development.md). Existing Buf response
naming/reuse lint issues are recorded in
[menu tasks](../ai/tasks/permission-based-menu/tasks.md); generation/build
success is not a claim that the full lint baseline is clean.

## Directory layout

- `proto/`: protobuf schema definitions
- `build/`: generated TypeScript protobuf output
- `dist/`: generated TypeScript protobuf output for NodeJS application
- `gen/go/`: generated Go protobuf output
- `docs/`: generated protocol documentation and working notes
- `.github/workflows/`: CI and publish workflows

## Documentation

This repository includes documentation files under `docs/`:

- `docs/proto-docs.md`: generated protocol reference (messages, enums, services)
- `docs/working-process.md`: internal workflow and process notes
- `docs/scripts.md`: generated build proto for NodeJS and Golang

Quick links:

- [Protocol reference](docs/proto-docs.md)
- [Working process](docs/working-process.md)
- [Scripts](docs/scripts.md)

To refresh generated documentation after updating proto files:

```bash
yarn build:proto:node
```

This command regenerates both Node artifacts and `docs/proto-docs.md`.

## Local setup

1. Install dependencies

```bash
yarn install
```

2. Install Go plugins (required for Go generation)

```bash
go install google.golang.org/protobuf/cmd/protoc-gen-go@latest
go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@latest
```

3. Install Buf

```bash
brew install bufbuild/buf/buf
```

## Build commands

- Build Node protobuf only:

```bash
yarn build:proto:node
```

- Build Go protobuf only:

```bash
yarn build:proto:go
```

- Build both Node + Go protobuf:

```bash
yarn build:proto
```

- Build publishable Node package (TypeScript dist):

```bash
yarn build:ts
```

## Publishing

### Node package

- Package is published to GitHub Packages via workflow `publish.yml` when pushing tags `v*`.
- Ensure package scope and registry are configured in `.npmrc`.

Example:

```bash
git tag v0.0.38
git push origin v0.0.38
```

### Go artifacts

- Go protobuf artifacts are generated in `gen/go/` and attached to GitHub Release on tag push.
- Consumers can pull generated Go files from the release artifact or from repository source.

## CI

Workflow `proto-ci.yml` runs on push/PR to `main` and verifies:

- `buf lint`
- Node protobuf generation
- Go protobuf generation

## Notes

- Proto files are imported using `proto/...` paths, so generation scripts use include root `.`.
- `buf.yaml` excludes `node_modules`, `build`, `dist`, and `docs` to avoid duplicate proto symbols.
