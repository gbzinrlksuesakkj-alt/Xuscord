// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * The one place to set the domain of your own XUSCORD instance.
 *
 * Replace the value below with a domain you own (no protocol, no path), for
 * example 'chat.example.com'. The web app, API, media, invite links and the
 * desktop app all derive their addresses from it:
 *
 *   https://<domain>            web app and marketing pages
 *   https://<domain>/api        API
 *   https://canary.<domain>     canary channel
 *   https://pkgs.<domain>       desktop packages
 *
 * The default is a reserved placeholder ('.invalid' can never be registered),
 * so an unconfigured build cannot send anyone's data to a stranger's server.
 */
export const XUSCORD_DOMAIN = 'xuscord.invalid';
