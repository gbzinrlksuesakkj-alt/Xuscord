// SPDX-License-Identifier: AGPL-3.0-or-later

import {
	type CanonicalNetworkEndpointRule,
	HTTP_NETWORK_PROTOCOLS,
	normalizeCanonicalNetworkEndpoint,
} from '@fluxer/instance_bootstrap/src/NetworkOrigin';
import {XUSCORD_DOMAIN as D} from '@fluxer/instance_bootstrap/src/XuscordDomain';

export const OFFICIAL_INSTANCE_NAME = 'XUSCORD';

export const OFFICIAL_INSTANCE_DISPLAY_HOST = D;

export const OFFICIAL_INSTANCE_DISPLAY_NAME = D;

export const OFFICIAL_STABLE_MARKETING_ORIGIN = `https://${OFFICIAL_INSTANCE_DISPLAY_HOST}`;

export const OFFICIAL_CLIENT_API_ENDPOINTS = Object.freeze({
	stable: `https://${D}/api`,
	canary: `https://canary.${D}/api`,
} as const);

export type OfficialReleaseChannel = keyof typeof OFFICIAL_CLIENT_API_ENDPOINTS;

const OFFICIAL_CLIENT_API_TRANSPORT_ENDPOINTS = Object.freeze({
	stable: `https://${D}/api`,
	canary: `https://canary.${D}/api`,
} as const) satisfies Record<OfficialReleaseChannel, string>;

export function officialClientApiTransportEndpoint(apiEndpoint: string): string | null {
	for (const channel of Object.keys(OFFICIAL_CLIENT_API_ENDPOINTS) as Array<OfficialReleaseChannel>) {
		if (OFFICIAL_CLIENT_API_ENDPOINTS[channel] === apiEndpoint) {
			return OFFICIAL_CLIENT_API_TRANSPORT_ENDPOINTS[channel];
		}
	}
	return null;
}

export const OFFICIAL_MARKETING_ORIGINS = Object.freeze({
	stable: OFFICIAL_STABLE_MARKETING_ORIGIN,
	canary: `https://canary.${D}`,
} as const) satisfies Record<OfficialReleaseChannel, string>;

export function officialMarketingOrigin(releaseChannel: string | null | undefined): string {
	return releaseChannel === 'stable' ? OFFICIAL_MARKETING_ORIGINS.stable : OFFICIAL_MARKETING_ORIGINS.canary;
}

const OFFICIAL_MIGRATED_WEB_APP_HOSTS = Object.freeze({
	stable: D,
	canary: `canary.${D}`,
} as const) satisfies Record<OfficialReleaseChannel, string>;

const OFFICIAL_CLIENT_API_PATH = '/api';

const OFFICIAL_RELEASE_CHANNELS: ReadonlyArray<OfficialReleaseChannel> = Object.freeze(['stable', 'canary']);

const OFFICIAL_CLIENT_API_HOST_CHANNELS: ReadonlyMap<string, OfficialReleaseChannel> = new Map(
	OFFICIAL_RELEASE_CHANNELS.flatMap(
		(channel): Array<[string, OfficialReleaseChannel]> => [
			[new URL(OFFICIAL_CLIENT_API_ENDPOINTS[channel]).host, channel],
			[OFFICIAL_MIGRATED_WEB_APP_HOSTS[channel], channel],
		],
	),
);

export function officialClientApiEndpointForAlias(apiEndpoint: string): string | null {
	let url: URL;
	try {
		url = new URL(apiEndpoint.trim());
	} catch {
		return null;
	}
	if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
		return null;
	}
	if (url.pathname.replace(/\/+$/u, '') !== OFFICIAL_CLIENT_API_PATH) {
		return null;
	}
	const channel = OFFICIAL_CLIENT_API_HOST_CHANNELS.get(url.host);
	return channel === undefined ? null : OFFICIAL_CLIENT_API_ENDPOINTS[channel];
}

export const OFFICIAL_LEGACY_WEB_ORIGINS: Readonly<Record<string, string>> = Object.freeze({});

export const OFFICIAL_HOSTED_MEDIA_BASE_URL = `https://${D}/static/img`;

export const OFFICIAL_PASSKEY_LEGACY_RP_ID = D;

export const OFFICIAL_PASSKEY_MIGRATION_RP_ID = D;

export const OFFICIAL_LINK_ALIASES = Object.freeze({
	invite: Object.freeze([
		`https://${D}/invite`,
		`https://canary.${D}/invite`,
	]),
	gift: Object.freeze([
		`https://${D}/gift`,
		`https://canary.${D}/gift`,
	]),
	theme: Object.freeze([
		`https://${D}/theme`,
		`https://canary.${D}/theme`,
	]),
});

export const OFFICIAL_TRUSTED_DOMAINS: ReadonlyArray<string> = Object.freeze([
	D,
	`*.${D}`,
]);

export const OFFICIAL_FEEDBACK_URL = `https://${D}/feedback`;

export const OFFICIAL_LEGACY_APP_HOSTS: ReadonlyArray<string> = Object.freeze([]);

export const OFFICIAL_INSTANCE_HOSTS: ReadonlyArray<string> = Object.freeze([
	OFFICIAL_INSTANCE_DISPLAY_HOST,
	`canary.${D}`,
]);

const OFFICIAL_HOST_LOOKUP_RULE: CanonicalNetworkEndpointRule = Object.freeze({
	protocols: HTTP_NETWORK_PROTOCOLS,
	allowPath: true,
	allowRelative: false,
});

export function isOfficialInstanceHost(value: string): boolean {
	const endpoint = normalizeCanonicalNetworkEndpoint(value, OFFICIAL_HOST_LOOKUP_RULE);
	if (endpoint == null) {
		return false;
	}
	const authority = endpoint.slice(endpoint.indexOf('//') + 2);
	const pathStart = authority.indexOf('/');
	const host = (pathStart === -1 ? authority : authority.slice(0, pathStart)).toLowerCase();
	return OFFICIAL_INSTANCE_HOSTS.some((officialHost) => officialHost === host);
}
