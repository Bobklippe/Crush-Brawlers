// Erzeugt von klang/rufe.py, nicht von Hand ändern. Je Figur und Anlass: Beginn, Länge in Sekunden und Lautstärke von 0 bis 1.
export type Packruf = 'schreck' | 'lustig';
type Stellen = readonly (readonly [number, number, number])[];
export const FIGURENRUFE: Readonly<Record<string, Readonly<Record<Packruf, Stellen>>>> = {
  tilda: { schreck: [[0.0000, 0.3352, 0.9], [0.3952, 0.4398, 0.9], [0.8950, 0.4338, 0.9]], lustig: [[1.3888, 0.4400, 0.75], [1.8888, 0.5512, 0.75]] },
  onno: { schreck: [[2.5000, 0.4162, 0.9], [2.9761, 0.6929, 0.9], [3.7290, 0.4154, 0.9]], lustig: [[4.2044, 1.0950, 0.75], [5.3594, 0.9990, 0.75]] },
  kai: { schreck: [[6.4184, 0.5000, 0.9], [6.9784, 0.3297, 0.9], [7.3681, 0.4720, 0.9]], lustig: [[7.9001, 0.9350, 0.75], [8.8951, 0.5670, 0.75]] },
  sojina: { schreck: [[9.5220, 0.4254, 0.9], [10.0074, 0.3439, 0.9], [10.4113, 0.3984, 0.9]], lustig: [[10.8697, 0.7486, 0.75], [11.6783, 0.6049, 0.75]] },
};
