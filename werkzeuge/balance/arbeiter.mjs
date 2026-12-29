// Ein Rechenknecht: bekommt Kämpfe in Päckchen und schickt nur die Ergebnisse zurück.
import { parentPort, workerData } from 'node:worker_threads';
const { kampf, kombo, setze } = await import(workerData.kern);
parentPort.on('message', (n) => {
  if (n.setze) return setze(n.setze);
  parentPort.postMessage({ aus: n.auftraege.map((q) => (q.kombo ? kombo(...q.kombo) : kampf(q))) });
});
