# XUSCORD

XUSCORD is a derivative work of [Fluxer](https://github.com/fluxerapp/fluxer)
(Copyright Fluxer Platform AB and contributors), modified and rebranded.

## Licensing

- Source code: **AGPL-3.0-or-later**, same as upstream. See [LICENSE](./LICENSE).
  Original copyright notices and SPDX headers are kept. If you run a modified
  XUSCORD as a network service, you must offer its complete source to its users.
- XUSCORD artwork (logo, wordmark, web icons in `fluxer_static/web` and
  `fluxer_static/marketing/branding`) was created for this project and is
  offered under CC BY-SA 4.0, like the files it replaced.
- The "Fluxer" name and logo are not licensed for use (see `fluxer_static/LICENSE`).
  The original Fluxer logo and artwork were removed from the web app.
- Third-party components keep their own licenses (`fluxer_static/THIRD_PARTY_LICENSES.md`).

## Changes so far (phase 1, web app)

- Product name `XUSCORD` (`ProductConstants.ts`, `index.html`, web manifest).
- Brand color `#5865F2` (default accent, theme hue, setup wizard, admin preview).
- New logo, wordmark and favicons: blue X mark on black.
- Not yet changed: translated strings that mention "Fluxer" literally, desktop
  (Electron) icons and `appId`, docs site, Linux packaging, Android client
  (separate upstream repo `fluxerapp/flutter_client`), badges, API avatar defaults.

## Phase 2

- The word "Fluxer" in app UI strings and in all translation catalogs
  (`fluxer_app/src`) is now "XUSCORD". Kept on purpose: "Fluxer Platform AB"
  (copyright holder), "Fluxer Labs" (upstream community), and the font family
  names "Fluxer Sans/Symbols/Math/Fallback/Mono".
- Desktop: display names, installer product names, window/tray/app icons.
  Kept for now: bundle/app IDs (`app.fluxer*`), the `fluxer://` protocol,
  package names and macOS compiled icons (`AppIcon.icns`, `Assets.car`),
  because changing them touches signing, auto-update and deep links.

## Own domain (no dependency on Fluxer servers)

All addresses that used to point at Fluxer's servers (API, web app, media,
invite/gift/theme links, trusted domains, desktop download and package
origins, feedback link) now derive from one line:

    packages/instance_bootstrap/src/XuscordDomain.ts  ->  XUSCORD_DOMAIN

It defaults to `xuscord.invalid` (a reserved name that can never be
registered), so an unconfigured build cannot talk to anyone's server. When you
have a domain, change that single value, rebuild, and run your own instance
(see `deploy/docker`). Fluxer's old-domain migration lists were emptied.

Still pointing at upstream text/links, to review later: help-center and docs
links in the UI, `fluxer_docs`, release/update feeds in the desktop packaging.

## Try it from a phone (GitHub Codespaces)

The repository already ships a complete dev environment (Postgres, Valkey,
NATS, LiveKit, Meilisearch, Mailpit) in `.devcontainer/`. In your fork:

1. Open `github.com/<you>/Xuscord`, tap **Code** > **Codespaces** > **Create
   codespace on main**. Choose a machine with at least 4 cores / 8 GB.
2. Wait for the first build (it can take 10 to 20 minutes).
3. Open the **Ports** tab and open port **8088** ("XUSCORD dev proxy").
4. Stop the codespace when done (**Codespaces** list > **...** > **Stop**) to save
   your free monthly hours.

Not verified: this was configured without being able to run it.

## Not verified

The build tooling (pnpm, Rust) could not be run in the environment where these
changes were made. Run `pnpm install && pnpm typecheck` and `pnpm dev` before relying on them.
