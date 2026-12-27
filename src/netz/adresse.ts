/** Der Vermittlungsserver (Ordner `server/`). Leer heißt: noch keiner da, dann fehlt der Knopf „Online“. */
const ONLINE = 'wss://raum.crush-brawlers.workers.dev';

export const SERVER: string = ['localhost', '127.0.0.1'].includes(location.hostname) ? 'ws://localhost:8787' : ONLINE;
