/**
 * Builds the REST base URL for a Discord API version. The version is a path
 * segment, so bot (v10) and user (v9) profiles share one code path.
 *
 * @example
 * restBaseUrl(10) // => 'https://discord.com/api/v10'
 */
export const restBaseUrl = (apiVersion: number) => `https://discord.com/api/v${apiVersion}`
