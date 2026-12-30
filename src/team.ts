import { istTeam } from './clan-name';
import { konto } from './netz/konto';

/** Gehört man zum Clan der Entwickler? Einmal gefragt, dann gemerkt. `?spieler` in der Adresse zeigt alles so, wie es jeder andere sieht. */
let team: Promise<boolean> | null = null;
export function imTeam(): Promise<boolean> {
  if (new URLSearchParams(location.search).has('spieler')) return Promise.resolve(false);
  if (import.meta.env.DEV) return Promise.resolve(true);
  if (!konto.angemeldet) return Promise.resolve(false);
  return team ??= konto.clan().then((s) => !!s.clan && istTeam(s.clan.name)).catch(() => { team = null; return false; });
}
