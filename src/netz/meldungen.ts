import { PUSH, SERVER } from './adresse';
import { einstellungen } from '../einstellungen';
import { laeuftAlsApp, istApfelgeraet } from '../aktuell';

/** Meldungen von Android, iPhone oder PC, wenn man eingeladen wird und das Spiel gerade zu ist. */
export type Meldelage = 'an' | 'aus' | 'gesperrt' | 'erstApp' | 'nie';

class Meldungen {
  lage: Meldelage = 'nie';
  fehler = false;
  /** Das erste Anmelden beim Push-Dienst kann eine halbe Minute dauern. */
  wartet = false;
  private abo: PushSubscription | null = null;

  /** Kann das Gerät Meldungen, und sind sie an? */
  async pruefe(): Promise<void> {
    if (!SERVER) return;
    // iPhone und iPad erlauben Meldungen nur in der installierten App
    if (istApfelgeraet() && !laeuftAlsApp()) { this.lage = 'erstApp'; return; }
    if (!('PushManager' in window) || !('Notification' in window)) return;
    const r = await navigator.serviceWorker?.getRegistration();
    if (!r) return;
    this.abo = await r.pushManager.getSubscription();
    this.lage = Notification.permission === 'denied' ? 'gesperrt' : this.abo && Notification.permission === 'granted' ? 'an' : 'aus';
  }

  /** Nur nach einem Antippen, sonst fragt der Browser nicht. */
  async schalteEin(): Promise<void> {
    this.fehler = false;
    try {
      if (await Notification.requestPermission() === 'granted') {
        const r = await navigator.serviceWorker.ready;
        this.abo = await r.pushManager.getSubscription() ?? await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH });
      }
    } catch { this.fehler = true; }
    await this.pruefe();
  }
  async schalteAus(): Promise<void> {
    await this.abo?.unsubscribe().catch(() => false);
    await this.pruefe();
  }
  /** Für den Server: wohin die Meldung soll und in welcher Sprache. */
  get nachricht(): object | null { return this.lage === 'an' && this.abo ? { art: '#abo', abo: this.abo.toJSON(), sprache: einstellungen.sprache } : null; }
}
export const meldungen = new Meldungen();
