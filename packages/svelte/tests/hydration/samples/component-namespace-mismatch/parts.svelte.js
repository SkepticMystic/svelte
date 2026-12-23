import Item from './Item.svelte';

const server = import.meta.url.includes('_output/server');

export const ClientOnly = server ? null : Item;
export const ServerOnly = server ? Item : null;
