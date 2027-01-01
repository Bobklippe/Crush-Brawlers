/** Der Vermittlungsserver (Ordner `server/`). Leer heißt: noch keiner da, dann fehlt der Knopf „Online“. */
const ONLINE = 'wss://raum.crush-brawlers.workers.dev';

export const SERVER: string = ['localhost', '127.0.0.1'].includes(globalThis.location?.hostname) ? 'ws://localhost:8787' : ONLINE;

/** Öffentlicher Schlüssel für Meldungen (Web Push). Gehört zum geheimen auf dem Server, siehe `server/push.js`. */
export const PUSH = 'BBZQUtS68rUBWWFock83IEcc4Wtmpaov52GiVvbjW_O9-AB6QoSpmMubX1j4dauy48ugqLvap7DY4EHHjXbOZaw';
