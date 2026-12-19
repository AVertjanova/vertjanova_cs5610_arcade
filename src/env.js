import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    CLIENT_ID: {},
    CLIENT_SECRET: {}
});