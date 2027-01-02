// Erzeugt von klang/rufe.py, nicht von Hand ändern. Je Figur und Anlass: Beginn, Länge in Sekunden und Lautstärke von 0 bis 1.
export type Packruf = 'schreck' | 'lustig' | 'verlust';
type Stellen = readonly (readonly [number, number, number])[];
export const FIGURENRUFE: Readonly<Record<string, Readonly<Record<Packruf, Stellen>>>> = {
  tilda: { schreck: [[0.0000, 0.3352, 0.9], [0.3952, 0.4398, 0.9], [0.8950, 0.4338, 0.9]], lustig: [[1.3888, 0.4400, 0.75], [1.8888, 0.5512, 0.75]], verlust: [[2.5000, 1.4456, 1], [4.0055, 0.9447, 1], [5.0102, 1.4250, 1]] },
  onno: { schreck: [[6.4952, 0.4162, 0.9], [6.9714, 0.6929, 0.9], [7.7243, 0.4154, 0.9]], lustig: [[8.1997, 1.0950, 0.75], [9.3547, 0.9990, 0.75]], verlust: [[10.4137, 1.6990, 1], [12.1726, 1.7661, 1], [13.9987, 1.3975, 1]] },
  kai: { schreck: [[15.4562, 0.5000, 0.9], [16.0162, 0.3297, 0.9], [16.4059, 0.4720, 0.9]], lustig: [[16.9379, 0.9350, 0.75], [17.9329, 0.5670, 0.75]], verlust: [[18.5599, 1.6285, 1], [20.2483, 1.7000, 1], [22.0083, 1.4178, 1]] },
  sojina: { schreck: [[23.4861, 0.4254, 0.9], [23.9715, 0.3439, 0.9], [24.3754, 0.3984, 0.9]], lustig: [[24.8338, 0.7486, 0.75], [25.6424, 0.6049, 0.75]], verlust: [[26.3073, 1.5549, 1], [27.9222, 1.3248, 1], [29.3070, 1.4887, 1]] },
};
