// SPDX-License-Identifier: AGPL-3.0-or-later

import {XUSCORD_DOMAIN as D} from '@fluxer/instance_bootstrap/src/XuscordDomain';

export const OFFICIAL_WEB_APP_HOSTS = [D, `canary.${D}`] as const;
