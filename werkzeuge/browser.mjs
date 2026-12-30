// Startet einen unsichtbaren Browser mit Grafikkarte für Prüfbilder und Vorberechnungen.
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';

const WEGE = [
  process.env.PRUEF_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
];

export function starteBrowser(schnell = false, ungebremst = false, mehr = []) {
  const executablePath = WEGE.find((w) => w && existsSync(w));
  return chromium.launch({
    executablePath,
    args: ['--headless=new', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files', ...(process.env.TON_GESPERRT ? [] : ['--autoplay-policy=no-user-gesture-required']), ...(schnell ? ['--force_high_performance_gpu'] : []),
      // Zum Messen: nicht auf den Bildschirm warten
      ...(ungebremst ? ['--disable-gpu-vsync', '--disable-frame-rate-limit'] : []), ...mehr],
    ignoreDefaultArgs: ['--disable-gpu'],
  });
}
