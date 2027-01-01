"""Durchschnitt vieler erzeugter Frauen- und Männerköpfe aus GNM Head (Apache 2.0) -> blender/kopfbasis.npz"""
import numpy as np
d=np.load(".werkzeuge/gnm/gnm_head.npz"); s=np.load(".werkzeuge/gnm/identity_decoder_model.npz")
B=d["vertex_identity_basis"]; T=d["template_vertex_positions"]; rng=np.random.default_rng(4)
def deko(x):
    for i in range(5):
        x=x@s[f"kernel_{i}"]+s[f"bias_{i}"]
        if i<4: x=np.maximum(x,0)
    return x
def mittel(ge,n=1500):
    c=np.zeros((n,6),np.float32); c[:,ge]=1; c[np.arange(n),2+np.arange(n)%4]=1
    k=deko(np.concatenate([rng.normal(size=(n,64)).astype(np.float32),c],1)); k[:,170:]=0
    return T+np.tensordot(k.mean(0),B,1)
F,M=mittel(0),mittel(1); mi=d["mirror_indices"]
def sym(V): W=V[mi].copy(); W[:,0]*=-1; return (V+W)/2
F,M=sym(F),sym(M); print("Breite F/M",np.ptp(F[:,0]),np.ptp(M[:,0]))
N=list(d["vertex_group_names"]); G=d["vertex_groups"]
nimm=["skin_exterior","upper_lip","lower_lip","ears","mouth_sock","eye_sockets","left_eye","right_eye","scleras","irises","nose_region","chin_region","left_orbital_region","right_orbital_region","left_cheek_region","right_cheek_region","left_zygomatic_region","right_zygomatic_region"]
np.savez_compressed("blender/kopfbasis.npz",frau=F.astype(np.float32),mann=M.astype(np.float32),vier=d["quads"].astype(np.uint16),spiegel=mi.astype(np.uint16),namen=np.array(nimm),gruppen=np.stack([G[N.index(n)] for n in nimm]).astype(np.float16),marken=np.array([[float(x) for x in l.split()] for l in open(".werkzeuge/gnm/head_sparse_68.txt") if l.strip()]))
e=np.load(".werkzeuge/gnm/expression_decoder_model.npz"); print({k:e[k].shape for k in e.files}, e["condition_dim"],e["latent_dim"])
cd,ld=int(np.ravel(e["condition_dim"])[0]),int(np.ravel(e["latent_dim"])[0])
def deko2(x):
    n=len(e["activations"])
    for i in range(n):
        x=x@e[f"kernel_{i}"]+e[f"bias_{i}"]
        if i<n-1: x=np.maximum(x,0)
    return x
c=np.zeros((800,cd),np.float32); c[:,5]=1; k=deko2(np.concatenate([rng.normal(size=(800,ld)).astype(np.float32),c],1)).mean(0)
n=np.array([str(q) for q in d["expression_names"]]); print(k.shape, sorted({q.rsplit("_",1)[0] for q in n}))
k[[("lower_face" not in q) for q in n]]=0
froh=sym(T+np.tensordot(k,d["expression_basis"],1))-sym(T)
print("Lachen größte Bewegung", np.linalg.norm(froh,axis=1).max())
z=dict(np.load("blender/kopfbasis.npz")); z["froh"]=froh.astype(np.float32); np.savez_compressed("blender/kopfbasis.npz",**z)
