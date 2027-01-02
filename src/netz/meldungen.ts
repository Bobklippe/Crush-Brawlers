import { PUSH, SERVER } from './adresse';
import { einstellungen } from '../einstellungen';
import { laeuftAlsApp, istApfelgeraet } from '../aktuell';

/** Meldungen von Android, iPhone oder PC, wenn man eingeladen wird und das Spiel gerade zu ist. */
export type Meldelage = 'an' | 'aus' | 'gesperrt' | 'erstApp' | 'nie';

const MERKER = 'crush-brawlers-meldungen';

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

  /** Meldungen sind von selbst an. Nur wer sie ausschaltet oder ablehnt, bekommt keine. Das merkt sich das Gerät. */
  get will(): 'ja' | 'nein' | null {
    try { const w = localStorage.getItem(MERKER); return w === 'ja' || w === 'nein' ? w : null; } catch { return null; }
  }
  merke(w: 'ja' | 'nein'): void { try { localStorage.setItem(MERKER, w); } catch { /* dann eben nicht */ } }
  /** Der Browser hat es schon erlaubt: ohne Nachfrage einschalten. */
  get vonSelbst(): boolean { return this.lage === 'aus' && this.will !== 'nein' && Notification.permission === 'granted'; }
  /** Der Browser muss einmal um Erlaubnis fragen, und das darf er nur nach einem Antippen. */
  get fragt(): boolean { return this.lage === 'aus' && !this.wartet && this.will === null && Notification.permission === 'default'; }

  /** Nach einem Antippen, oder wenn der Browser es schon erlaubt hat. */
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
