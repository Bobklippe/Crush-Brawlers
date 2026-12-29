"""Gemeinsame Hilfen: Formen aus Ringen bauen, Farben, Verschattung, Export und Prüfbilder.

Jeder Punkt trägt eine Farbe (COLOR_0) und in UV0 zwei Werte für den Shader im Spiel:
u = Verschattung (1 = offen), v = Material (0 matt, 0.5 glänzend, 1 leuchtend).
"""
import math, os, random
import bpy
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELLE = os.path.join(WURZEL, "public", "modelle")
BILDER = os.path.join(WURZEL, "pruefbilder")
MATT, GLANZ, LICHT = 0.0, 0.5, 1.0


def farbe(hexwert, hell=1.0):
    h = hexwert.lstrip("#")
    lin = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        lin.append((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) * hell)
    return tuple(lin)


def misch(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def catmull(P, je):
    """Glatte Zwischenwerte durch alle Stützstellen."""
    aus = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for k in range(je):
            t = k / je
            aus.append(tuple(.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t ** 3) for p, q, r, s in zip(a, b, c, d)))
    return aus + [tuple(P[-1])]


def leeren():
    bpy.ops.wm.read_factory_settings(use_empty=True)


class Form:
    """Sammelt Punkte und Flächen vieler Einzelteile zu einem Netz."""

    messen, kosten = False, {}

    def __init__(self):
        self.p, self.f, self.c, self.m, self.w = [], [], [], [], []

    def teil(self, punkte, flaechen, farben, material=MATT, gewichte=None):
        """Fügt ein geschlossenes Teil hinzu und dreht die Flächen nach außen."""
        P = [Vector(q) for q in punkte]
        vol = 0.0
        for fl in flaechen:
            for i in range(1, len(fl) - 1):
                vol += P[fl[0]].dot(P[fl[i]].cross(P[fl[i + 1]]))
        if vol < 0:
            flaechen = [tuple(reversed(fl)) for fl in flaechen]
        if Form.messen:
            import traceback
            z = [f.lineno for f in traceback.extract_stack() if f.filename.endswith(("tilda.py", "onno.py"))][-1]
            Form.kosten[z] = Form.kosten.get(z, 0) + sum(len(fl) - 2 for fl in flaechen)
        n = len(self.p)
        self.p += P
        self.f += [tuple(i + n for i in fl) for fl in flaechen]
        if isinstance(farben, tuple):
            farben = [farben] * len(P)
        self.c += list(farben)
        self.m += [material] * len(P)
        if gewichte is None:
            gewichte = {}
        self.w += [gewichte] * len(P) if isinstance(gewichte, dict) else list(gewichte)
        return n, len(self.p)

    def ringe(self, ringe, farben, material=MATT, gewichte=None, deckel=(True, True)):
        """Haut über gleich große Punktringe. Farben und Gewichte je Ring oder je Punkt."""
        k = len(ringe[0])
        punkte = [q for r in ringe for q in r]
        fl = []
        for i in range(len(ringe) - 1):
            for j in range(k):
                a, b = i * k + j, i * k + (j + 1) % k
                fl.append((a, b, b + k, a + k))
        if deckel[0]:
            fl.append(tuple(reversed(range(k))))
        if deckel[1]:
            fl.append(tuple(range((len(ringe) - 1) * k, len(ringe) * k)))
        if not isinstance(farben, tuple) and len(farben) == len(ringe):
            farben = [c for c in farben for _ in range(k)]
        if isinstance(gewichte, list) and len(gewichte) == len(ringe):
            gewichte = [g for g in gewichte for _ in range(k)]
        return self.teil(punkte, fl, farben, material, gewichte)

    def schlauch(self, bahn, radien, farben, seg=10, material=MATT, gewichte=None, quer=None,
                 eck=2.0, spitz=False, rippen=None):
        """Schlauch entlang einer Bahn. radien: Zahl oder (breit, tief). quer: Richtung der Breite."""
        B = [Vector(b) for b in bahn]
        ringe, farb = [], []
        q = Vector(quer) if quer else None
        for i, b in enumerate(B):
            t = (B[min(i + 1, len(B) - 1)] - B[max(i - 1, 0)]).normalized()
            if q is None:
                q = t.cross(Vector((0, 1, 0.01))).normalized()
            qi = (q - t * q.dot(t)).normalized()
            if not quer:
                q = qi
            ti = t.cross(qi)
            r = radien[i] if isinstance(radien, list) else radien
            rx, ry = r if isinstance(r, tuple) else (r, r)
            ring = []
            for j in range(seg):
                a = 2 * math.pi * j / seg
                ca, sa = math.cos(a), math.sin(a)
                e = 2 / eck
                x = math.copysign(abs(ca) ** e, ca) * rx
                y = math.copysign(abs(sa) ** e, sa) * ry
                ring.append(b + qi * x + ti * y)
                if rippen is not None:
                    c = farben if isinstance(farben, tuple) else farben[i]
                    farb.append(misch(c, (0, 0, 0), rippen if j % 2 else 0))
            ringe.append(ring)
        return self.ringe(ringe, farb if rippen is not None else farben, material, gewichte)

    def wurst(self, bahn, radien, farben, seg=10, je=4, material=MATT, gewichte=None, quer=None, eck=2.0):
        """Wie `schlauch`, aber rund geführt: Bahn, Dicke und Farbe laufen weich durch alle Stützstellen."""
        n = len(bahn)
        r = [radien[i] if isinstance(radien, list) else radien for i in range(n)]
        Q = catmull([(*b, *(q if isinstance(q, tuple) else (q, q))) for b, q in zip(bahn, r)], je)
        if not isinstance(farben, tuple):
            farben = [misch(farben[min(i // je, n - 1)], farben[min(i // je + 1, n - 1)], i % je / je) for i in range(len(Q))]
        return self.schlauch([q[:3] for q in Q], [(max(q[3], .002), max(q[4], .002)) for q in Q], farben, seg, material, gewichte, quer, eck)

    def tuch(self, P, farbe_, m, n, dick=.008, material=MATT, gewichte=None):
        """Gewölbte Stoffbahn aus P(u, v), von beiden Seiten sichtbar."""
        G = [[Vector(P(a / m, b / n)) for b in range(n + 1)] for a in range(m + 1)]
        k = n + 1
        for s in (1, -1):
            pk, fa = [], []
            for a in range(m + 1):
                for b in range(k):
                    u = G[min(a + 1, m)][b] - G[max(a - 1, 0)][b]
                    v = G[a][min(b + 1, n)] - G[a][max(b - 1, 0)]
                    pk.append(G[a][b] + u.cross(v).normalized() * dick * s / 2)
                    fa.append(farbe_(a / m, b / n) if callable(farbe_) else farbe_)
            fl = [(a * k + b, (a + 1) * k + b, (a + 1) * k + b + 1, a * k + b + 1) for a in range(m) for b in range(n)]
            o = len(self.p)
            self.p += pk
            self.f += [tuple(i + o for i in (f if s > 0 else reversed(f))) for f in fl]
            self.c += fa
            self.m += [material] * len(pk)
            self.w += [gewichte(a / m, b / n) if gewichte else {} for a in range(m + 1) for b in range(k)]

    def guss(self, ab=0, feld=.03, runden=6, dreiecke=3000):
        """Verschmilzt alle Teile ab Punkt `ab` zu einer einzigen glatten Haut, wie aus Ton geformt.

        Farben, Gewichte und Schuppenlage (`s`) kommen von der nächsten Stelle der alten Oberfläche."""
        p, c, w = self.p[ab:], self.c[ab:], self.w[ab:]
        s = self.s[ab:] if hasattr(self, "s") else None
        fl = [tuple(i - ab for i in f) for f in self.f if f[0] >= ab]
        mat = self.m[ab]
        del self.p[ab:], self.c[ab:], self.w[ab:], self.m[ab:]
        if s is not None:
            del self.s[ab:]
        self.f = [f for f in self.f if f[0] < ab]
        me = bpy.data.meshes.new("guss")
        me.from_pydata(p, [], fl)
        ob = bpy.data.objects.new("guss", me)
        bpy.context.scene.collection.objects.link(ob)
        q = ob.modifiers.new("a", "REMESH"); q.mode = "VOXEL"; q.voxel_size = feld; q.adaptivity = 0
        q = ob.modifiers.new("b", "SMOOTH"); q.factor = .5; q.iterations = runden
        q = ob.modifiers.new("c", "TRIANGULATE")
        dg = bpy.context.evaluated_depsgraph_get()
        voll = len(ob.evaluated_get(dg).data.polygons)
        q = ob.modifiers.new("d", "DECIMATE"); q.ratio = min(1, dreiecke / max(1, voll))
        dg = bpy.context.evaluated_depsgraph_get()
        neu = ob.evaluated_get(dg).data
        np_ = [v.co.copy() for v in neu.vertices]
        nf = [tuple(f.vertices) for f in neu.polygons]
        baum = BVHTree.FromPolygons(p, fl)
        nc, nw, ns = [], [], []
        for v in np_:
            ort, _, f, _ = baum.find_nearest(v)
            g = [(i, 1 / ((p[i] - ort).length + feld * .15) ** 2) for i in fl[f]]
            su = sum(x for _, x in g)
            nc.append(tuple(sum(c[i][k] * x for i, x in g) / su for k in range(3)))
            z = {}
            for i, x in g:
                for k, y in w[i].items():
                    z[k] = z.get(k, 0) + y * x / su
            nw.append(z)
            if s is not None:
                ns.append(tuple(sum(s[i][k] * x for i, x in g) / su for k in range(2)))
        bpy.data.objects.remove(ob)
        self.p += np_
        self.f += [tuple(i + ab for i in f) for f in nf]
        self.c += nc
        self.w += nw
        self.m += [mat] * len(np_)
        if s is not None:
            self.s += ns

    def kugel(self, mitte, r, farben, seg=14, ringe=9, material=MATT, gewichte=None, verform=None):
        M = Vector(mitte)
        rx, ry, rz = r if isinstance(r, tuple) else (r, r, r)
        R = []
        for i in range(ringe + 1):
            a = math.pi * min(max(i / ringe, 0.004), 0.996)
            R.append([])
            for j in range(seg):
                b = 2 * math.pi * j / seg
                d = Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))
                q = Vector((d.x * rx, d.y * ry, d.z * rz))
                if verform:
                    q = verform(d, q)
                R[-1].append(M + q)
        return self.ringe(R, farben, material, gewichte)

    def kasten(self, mitte, masse, farben, fase=0.0, material=MATT, gewichte=None, dreh=None, wackel=0.0,
               rnd=random):
        """Quader mit abgeschrägten Kanten; wackel verschiebt Ecken für einen handgemachten Eindruck."""
        M = Vector(mitte)
        x, y, z = (m / 2 for m in masse)
        f = min(fase, x * .9, y * .9, z * .9)
        dr = dreh if isinstance(dreh, Matrix) else (Matrix.Rotation(dreh, 3, "Z") if dreh else Matrix.Identity(3))
        ecken = {}
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    ecken[sx, sy, sz] = Vector([rnd.uniform(-wackel, wackel) for _ in range(3)])
        def ring(zz, ein, sz):
            r = []
            for sx, sy, erst in ((1, 1, 0), (-1, 1, 1), (-1, -1, 0), (1, -1, 1)):
                e = ecken[sx, sy, sz]
                a = Vector((sx * (x - ein), sy * (y - ein - f), zz)) + e
                b = Vector((sx * (x - ein - f), sy * (y - ein), zz)) + e
                r += [b, a] if erst else [a, b]
            return [M + dr @ q for q in r]
        if f > 0:
            R = [ring(-z, f, -1), ring(-z + f, 0, -1), ring(z - f, 0, 1), ring(z, f, 1)]
        else:
            R = [ring(-z, 0, -1), ring(z, 0, 1)]
        return self.ringe(R, farben, material, gewichte)

    def spiegeln(self, von, bis):
        """Spiegelt Punkte von..bis an der Körpermitte und tauscht .L gegen .R."""
        n = len(self.p)
        self.p += [Vector((-q.x, q.y, q.z)) for q in self.p[von:bis]]
        self.c += self.c[von:bis]
        self.m += self.m[von:bis]
        self.w += [{k.replace(".L", ".R"): g for k, g in w.items()} for w in self.w[von:bis]]
        for fl in [fl for fl in self.f if von <= fl[0] < bis]:
            self.f.append(tuple(reversed([i - von + n for i in fl])))

    def netz(self, name, kante=40, schatten=0.35, strahlen=40, boden=None, glatt=True, ao=None, ruhig=0.0):
        me = bpy.data.meshes.new(name)
        me.from_pydata(self.p, [], self.f)
        me.update()
        ao = np.array(ao) if ao is not None else verschattung(self.p, me, self.f, schatten, strahlen, boden, ruhig)
        ca = me.color_attributes.new("Farbe", "FLOAT_COLOR", "POINT")
        ca.data.foreach_set("color", np.array([(*c, 1.0) for c in self.c], dtype=np.float32).ravel())
        me.color_attributes.active_color = ca
        me.color_attributes.render_color_index = 0
        uv = me.uv_layers.new(name="Werte")
        li = np.zeros(len(me.loops), dtype=np.int32)
        me.loops.foreach_get("vertex_index", li)
        werte = np.stack([ao, np.array(self.m)], 1).astype(np.float32)
        uv.data.foreach_set("uv", werte[li].ravel())
        if glatt:
            me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
            me.set_sharp_from_angle(angle=math.radians(kante))
        ob = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(ob)
        me.materials.append(material())
        if any(self.w):
            gruppen = {}
            for i, w in enumerate(self.w):
                s = sum(w.values()) or 1
                for k, g in w.items():
                    gruppen.setdefault(k, []).append((i, g / s))
            for k, l in gruppen.items():
                vg = ob.vertex_groups.new(name=k)
                for i, g in l:
                    vg.add([i], g, "REPLACE")
        me.calc_loop_triangles()
        print(f"{name}: {len(me.vertices)} Punkte, {len(me.loop_triangles)} Dreiecke")
        return ob


def beruhigt(punkte, normalen, ao, r):
    """Mittelt die Verschattung mit nahen Punkten gleicher Richtung. Sonst zeichnen sich einzelne Dreiecke als Zacken ab."""
    from mathutils.kdtree import KDTree
    kd = KDTree(len(punkte))
    for i, p in enumerate(punkte): kd.insert(p, i)
    kd.balance()
    aus = np.empty(len(punkte))
    for i, p in enumerate(punkte):
        su = ge = 0.0
        for _, j, d in kd.find_range(p, r):
            w = max(0.0, normalen[i].dot(normalen[j])) ** 2 * (1 - (d / r) ** 2) + (1e-6 if i == j else 0)
            su += w * ao[j]; ge += w
        aus[i] = su / ge
    return aus


def verschattung(punkte, me, flaechen, weite, strahlen, boden=None, ruhig=0.0):
    """Wie frei jeder Punkt liegt, mit Strahlen in die Umgebung gemessen."""
    tree = BVHTree.FromPolygons(punkte, flaechen)
    rnd = np.random.default_rng(7)
    d = rnd.normal(size=(strahlen, 3))
    d /= np.linalg.norm(d, axis=1)[:, None]
    richt = [Vector(x) for x in d]
    aus = np.ones(len(punkte))
    for i, v in enumerate(me.vertices):
        n, summe, ges = v.normal, 0.0, 0.0
        o = v.co + n * max(weite * 0.012, 0.0015)
        for r in richt:
            c = r.dot(n)
            if c < 0:
                r, c = -r, -c
            ges += c
            treffer = tree.ray_cast(o, r, weite)
            t = treffer[3] if treffer[0] is not None else None
            if boden is not None and r.z < 0:
                tb = (o.z - boden) / -r.z
                if tb < weite and (t is None or tb < t):
                    t = tb
            if t is not None:
                summe += c * (1 - t / weite) ** 0.6
        aus[i] = 1 - summe / ges if ges else 1
    return beruhigt([v.co for v in me.vertices], [v.normal.copy() for v in me.vertices], aus, ruhig) if ruhig else aus


_mat = None


def material():
    """Nur für die Prüfbilder in Blender. Im Spiel gilt der eigene Shader."""
    global _mat
    try:
        if _mat and _mat.name:
            return _mat
    except ReferenceError:
        pass
    m = bpy.data.materials.new("Gemaelde")
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    vc = nt.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "Farbe"
    nt.links.new(vc.outputs["Color"], b.inputs["Base Color"])
    uv = nt.nodes.new("ShaderNodeUVMap"); uv.uv_map = "Werte"
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(uv.outputs["UV"], sep.inputs[0])
    gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.75
    nt.links.new(sep.outputs[1], gt.inputs[0])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 3
    nt.links.new(gt.outputs[0], mul.inputs[0])
    nt.links.new(vc.outputs["Color"], b.inputs["Emission Color"])
    nt.links.new(mul.outputs[0], b.inputs["Emission Strength"])
    b.inputs["Roughness"].default_value = 0.6
    _mat = m
    return m


def studio(breite, hoehe, proben=40):
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    pr = bpy.context.preferences.addons["cycles"].preferences
    try:
        pr.compute_device_type = "OPTIX"
        pr.get_devices()
        for g in pr.devices:
            g.use = g.type == "OPTIX"
        s.cycles.device = "GPU"
    except Exception:
        s.cycles.device = "CPU"
    s.cycles.samples = proben
    s.cycles.use_denoising = True
    s.render.resolution_x, s.render.resolution_y = breite, hoehe
    s.view_settings.view_transform = "AgX"
    w = bpy.data.worlds.new("Welt"); s.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (0.16, 0.24, 0.42, 1)
    bg.inputs[1].default_value = 1.0
    def sonne(name, richt, staerke, col, w=0.05):
        l = bpy.data.lights.new(name, "SUN"); l.energy = staerke; l.color = col; l.angle = w
        o = bpy.data.objects.new(name, l); s.collection.objects.link(o)
        o.rotation_euler = Vector(richt).to_track_quat("-Z", "Y").to_euler()
    sonne("Haupt", (-0.7, 0.75, -0.55), 4.2, (1, 0.78, 0.52))
    sonne("Rand", (0.8, -0.9, -0.3), 3.0, (1, 0.6, 0.35))


def kamera(auge, ziel, brenn=70):
    s = bpy.context.scene
    if not s.camera:
        c = bpy.data.objects.new("Kamera", bpy.data.cameras.new("Kamera"))
        s.collection.objects.link(c); s.camera = c
    s.camera.data.lens = brenn
    s.camera.location = auge
    s.camera.rotation_euler = (Vector(ziel) - Vector(auge)).to_track_quat("-Z", "Y").to_euler()


def bild(name):
    os.makedirs(BILDER, exist_ok=True)
    s = bpy.context.scene
    s.render.filepath = os.path.join(BILDER, name + ".png")
    bpy.ops.render.render(write_still=True)


def bogen(namen, ziel, spalten=None):
    """Klebt Prüfbilder nebeneinander."""
    from PIL import Image
    ims = [Image.open(os.path.join(BILDER, n + ".png")).convert("RGB") for n in namen]
    k = spalten or len(ims)
    b, h = ims[0].size
    z = (len(ims) + k - 1) // k
    aus = Image.new("RGB", (b * k, h * z))
    for i, im in enumerate(ims):
        aus.paste(im, (b * (i % k), h * (i // k)))
    aus.save(os.path.join(BILDER, ziel + ".png"))
    for n in namen:
        os.remove(os.path.join(BILDER, n + ".png"))


def ausgeben(name, animation=False):
    os.makedirs(MODELLE, exist_ok=True)
    pfad = os.path.join(MODELLE, name + ".glb")
    bpy.ops.export_scene.gltf(
        filepath=pfad, export_format="GLB", export_yup=True, export_apply=not animation,
        export_vertex_color="ACTIVE", export_animations=animation,
        export_animation_mode="ACTIONS", export_force_sampling=True, export_optimize_animation_size=True,
        export_skins=animation, export_materials="EXPORT", export_meshopt_compression_enable=True, export_cameras=False, export_lights=False,
    )
    print(pfad, os.path.getsize(pfad) // 1024, "KB")
