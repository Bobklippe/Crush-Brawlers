import{$t as g,A as S,Bt as C,Ct as si,F as i,Gt as a,Ht as o,J as s,K as c,N as l,Qt as u,U as d,Vt as f,W as p,Wt as m,Y as h,_n as e,en as _,g as v,tn as y,xn as b,zt as x}from"./konto-BJMjXtac.js";var t={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},w=`attached`,T=1e3,E=1001,D=1002,O=1003,k=1004,A=1005,j=1006,M=1007,N=1008,ee=1009,te=1010,P=1011,ne=1012,F=1013,re=1014,I=1015,ie=1016,ae=1017,oe=1018,se=1020,ce=35902,le=35899,ue=1021,de=1022,fe=1023,pe=1026,me=1027,he=1028,ge=1029,_e=1030,ve=1031,ye=1033,be=33776,xe=33777,Se=33778,Ce=33779,we=35840,Te=35841,Ee=35842,et=35843,tt=36196,nt=37492,rt=37496,it=37488,at=37489,ot=37490,st=37491,ct=37808,L=37809,lt=37810,ut=37811,dt=37812,R=37813,ft=37814,pt=37815,mt=37816,ht=37817,gt=37818,_t=37819,vt=37820,yt=37821,bt=36492,xt=36494,St=36495,Ct=36283,wt=36284,Tt=36285,Et=36286,en=2201,tn=2202,nn=2300,rn=2301,an=2302,on=2303,sn=2400,cn=2401,ln=2402,un=2500,dn=2501,fn=3200,pn=`srgb`,mn=`srgb-linear`,hn=`linear`,gn=`srgb`,_n=7680,vn=35044,yn=35048,bn=2e3;function xn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Sn={};function Cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tn(...e){let t=e.join(` `);t in Sn||(Sn[t]=!0,z(...e))}var En={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nr=1234567,rr=Math.PI/180,ir=180/Math.PI;function ar(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tr[e&255]+tr[e>>8&255]+tr[e>>16&255]+tr[e>>24&255]+`-`+tr[t&255]+tr[t>>8&255]+`-`+tr[t>>16&15|64]+tr[t>>24&255]+`-`+tr[n&63|128]+tr[n>>8&255]+`-`+tr[n>>16&255]+tr[n>>24&255]+tr[r&255]+tr[r>>8&255]+tr[r>>16&255]+tr[r>>24&255]).toLowerCase()}function or(e,t,n){return Math.max(t,Math.min(n,e))}function sr(e,t){return(e%t+t)%t}function cr(e,t,n){return(1-n)*e+n*t}function lr(e){return 2**Math.floor(Math.log2(e))}function ur(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V={DEG2RAD:rr,RAD2DEG:ir,generateUUID:ar,clamp:or,euclideanModulo:sr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cr,damp:function(e,t,n,r){return cr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nr=e);let t=nr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rr},radToDeg:function(e){return e*ir},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:lr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fr,denormalize:dr},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(or(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mr.copy(this).projectOnVector(e),this.sub(mr)}reflect(e){return this.sub(mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new U,hr=new pr,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gr.makeScale(e,t)),this}rotate(e){return Tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gr.makeRotation(-e)),this}translate(e,t){return Tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gr=new W,_r=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yr=function(){let e={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=br(e.r),e.g=br(e.g),e.b=br(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xr(e.r),e.g=xr(e.g),e.b=xr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mn]:{primaries:t,whitePoint:r,transfer:hn,toXYZ:_r,fromXYZ:vr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:_r,fromXYZ:vr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),e}();function br(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sr,Cr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=xn(`canvas`)),Sr.width=e.width,Sr.height=e.height;let t=Sr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=br(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(br(t[e]/255)*255):t[e]=br(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wr=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Er(r[t].image)):e.push(Er(r[t]))}else e=Er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ei=0,ti=new U,ni=class e extends er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=E,i=E,a=j,o=N,s=fe,c=ee,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=ar(),this.name=``,this.source=new Tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ti).x}get height(){return this.source.getSize(ti).y}get depth(){return this.source.getSize(ti).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case T:e.x-=Math.floor(e.x);break;case E:e.x=e.x<0?0:1;break;case D:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case T:e.y-=Math.floor(e.y);break;case E:e.y=e.y<0?0:1;break;case D:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null,ni.DEFAULT_MAPPING=300,ni.DEFAULT_ANISOTROPY=1;var ri=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=or(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this.w=or(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this.w=or(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ii=class extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:j,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ri(0,0,e,t),this.scissorTest=!1,this.viewport=new ri(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ni({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:j,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ai=class extends ii{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oi=class extends ni{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends ni{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ci.setFromMatrixColumn(e,0).length(),i=1/ci.setFromMatrixColumn(e,1).length(),a=1/ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ui,e,di)}lookAt(e,t,n){let r=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),fi.crossVectors(n,mi),fi.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),fi.crossVectors(n,mi)),fi.normalize(),pi.crossVectors(mi,fi),r[0]=fi.x,r[4]=pi.x,r[8]=mi.x,r[1]=fi.y,r[5]=pi.y,r[9]=mi.y,r[2]=fi.z,r[6]=pi.z,r[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ci.set(r[0],r[1],r[2]).length(),o=ci.set(r[4],r[5],r[6]).length(),s=ci.set(r[8],r[9],r[10]).length();i<0&&(a=-a),li.copy(this);let c=1/a,l=1/o,u=1/s;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=l,li.elements[5]*=l,li.elements[6]*=l,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ci=new U,li=new G,ui=new U(0,0,0),di=new U(1,1,1),fi=new U,pi=new U,mi=new U,hi=new G,gi=new pr,_i=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(or(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-or(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(or(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-or(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(or(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-or(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gi.setFromEuler(this),this.setFromQuaternion(gi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER=`XYZ`;var vi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yi=0,bi=new U,xi=new pr,Si=new G,Ci=new U,wi=new U,Ti=new U,Ei=new pr,ea=new U(1,0,0),ta=new U(0,1,0),na=new U(0,0,1),ra={type:`added`},ia={type:`removed`},aa={type:`childadded`,child:null},oa={type:`childremoved`,child:null},sa=!0,ca=!0,la=class e extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=ar(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new _i,r=new pr,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=sa,this.matrixWorldAutoUpdate=ca,this.matrixWorldNeedsUpdate=!1,this.layers=new vi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(ea,e)}rotateY(e){return this.rotateOnAxis(ta,e)}rotateZ(e){return this.rotateOnAxis(na,e)}translateOnAxis(e,t){return bi.copy(e).applyQuaternion(this.quaternion),this.position.add(bi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ea,e)}translateY(e){return this.translateOnAxis(ta,e)}translateZ(e){return this.translateOnAxis(na,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ci.copy(e):Ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(wi,Ci,this.up):Si.lookAt(Ci,wi,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),xi.setFromRotationMatrix(Si),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ia),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,e,Ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,Ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ca=e}};la.DEFAULT_UP=new U(0,1,0);var ua=class extends la{constructor(){super(),this.isGroup=!0,this.type=`Group`}},da={type:`move`},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ua,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ua,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ua,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(da)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ua;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ma={h:0,s:0,l:0},ha={h:0,s:0,l:0};function ga(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yr.workingColorSpace){return this.r=e,this.g=t,this.b=n,yr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yr.workingColorSpace){if(e=sr(e,1),t=or(t,0,1),n=or(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ga(i,r,e+1/3),this.g=ga(i,r,e),this.b=ga(i,r,e-1/3)}return yr.colorSpaceToWorking(this,r),this}setStyle(e,t=pn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=pa[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return yr.workingToColorSpace(_a.copy(this),e),Math.round(or(_a.r*255,0,255))*65536+Math.round(or(_a.g*255,0,255))*256+Math.round(or(_a.b*255,0,255))}getHexString(e=pn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yr.workingColorSpace){yr.workingToColorSpace(_a.copy(this),t);let n=_a.r,r=_a.g,i=_a.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yr.workingColorSpace){return yr.workingToColorSpace(_a.copy(this),t),e.r=_a.r,e.g=_a.g,e.b=_a.b,e}getStyle(e=pn){yr.workingToColorSpace(_a.copy(this),e);let t=_a.r,n=_a.g,r=_a.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ma),this.setHSL(ma.h+e,ma.s+t,ma.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ma),e.getHSL(ha),ma.s===0&&(ma.h=ha.h),ha.s===0&&(ha.h=ma.h);let n=cr(ma.h,ha.h,t),r=cr(ma.s,ha.s,t),i=cr(ma.l,ha.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_a=new K;K.NAMES=pa;var va=class extends la{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ya=new U,ba=new U,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=new U,to=new U,no=new ri,ro=new ri,io=new ri,ao=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ya.subVectors(e,t),r.cross(ya);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ya.subVectors(r,t),ba.subVectors(n,t),xa.subVectors(e,t);let a=ya.dot(ya),o=ya.dot(ba),s=ya.dot(xa),c=ba.dot(ba),l=ba.dot(xa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sa)!==null&&Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sa.x),s.addScaledVector(a,Sa.y),s.addScaledVector(o,Sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return no.setScalar(0),ro.setScalar(0),io.setScalar(0),no.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,n),io.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(no,i.x),a.addScaledVector(ro,i.y),a.addScaledVector(io,i.z),a}static isFrontFacing(e,t,n,r){return ya.subVectors(n,t),ba.subVectors(e,t),ya.cross(ba).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ya.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),ya.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ca.subVectors(r,n),wa.subVectors(i,n),Ea.subVectors(e,n);let s=Ca.dot(Ea),c=wa.dot(Ea);if(s<=0&&c<=0)return t.copy(n);eo.subVectors(e,r);let l=Ca.dot(eo),u=wa.dot(eo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ca,a);to.subVectors(e,i);let f=Ca.dot(to),p=wa.dot(to);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ca,a).addScaledVector(wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oo=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(co.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(co.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=co.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,co):co.fromBufferAttribute(r,t),co.applyMatrix4(e.matrixWorld),this.expandByPoint(co);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,co),co.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_o),vo.subVectors(this.max,_o),uo.subVectors(e.a,_o),fo.subVectors(e.b,_o),po.subVectors(e.c,_o),!So(xo,uo,fo,po,vo)))return!1;mo.subVectors(fo,uo),ho.subVectors(po,fo),go.subVectors(uo,po);let t=[0,-mo.z,mo.y,0,-ho.z,ho.y,0,-go.z,go.y,mo.z,0,-mo.x,ho.z,0,-ho.x,go.z,0,-go.x,-mo.y,mo.x,0,-ho.y,ho.x,0,-go.y,go.x,0];return So(t,uo,fo,po,vo)?(yo.crossVectors(mo,ho),t=[yo.x,yo.y,yo.z],So(t,uo,fo,po,vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,co).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(co).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(so[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),so[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),so[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),so[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),so[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),so[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),so[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),so[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(so)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},so=[new U,new U,new U,new U,new U,new U,new U,new U],co=new U,lo=new oo,uo=new U,fo=new U,po=new U,mo=new U,ho=new U,go=new U,_o=new U,vo=new U,yo=new U,bo=new U,xo=[1,0,0,0,1,0,0,0,1];function So(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bo.fromArray(e,a);let o=i.x*Math.abs(bo.x)+i.y*Math.abs(bo.y)+i.z*Math.abs(bo.z),s=t.dot(bo),c=n.dot(bo),l=r.dot(bo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Co=new U,wo=new H,To=0,Eo=class extends er{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:To++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vn,this.updateRanges=[],this.gpuType=I,this.version=0,this._normalizationScale=e===void 0?void 0:ur(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.round(e*t)}},es=class extends Eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ts=class extends Eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ns=class extends Eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},rs=new oo,is=new U,as=new U,os=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(is,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(as.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(as)),this.expandByPoint(is.copy(e.center).sub(as)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ss=0,cs=new G,ls=new la,us=new U,ds=new oo,fs=new oo,ps=new U,ms=new U,hs=new U,gs=class e extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=ar(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ts:es)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cs.makeRotationFromQuaternion(e),this.applyMatrix4(cs),this}rotateX(e){return cs.makeRotationX(e),this.applyMatrix4(cs),this}rotateY(e){return cs.makeRotationY(e),this.applyMatrix4(cs),this}rotateZ(e){return cs.makeRotationZ(e),this.applyMatrix4(cs),this}translate(e,t,n){return cs.makeTranslation(e,t,n),this.applyMatrix4(cs),this}scale(e,t,n){return cs.makeScale(e,t,n),this.applyMatrix4(cs),this}lookAt(e){return ls.lookAt(e),ls.updateMatrix(),this.applyMatrix4(ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ns(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ds.setFromBufferAttribute(n),this.morphTargetsRelative?(ms.addVectors(this.boundingBox.min,ds.min),hs.addVectors(this.boundingBox.max,ds.max),this.boundingBox.expandByPoint(ms),this.boundingBox.expandByPoint(hs)):(this.boundingBox.expandByPoint(ds.min),this.boundingBox.expandByPoint(ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ds.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fs.setFromBufferAttribute(n),this.morphTargetsRelative?(ms.addVectors(ds.min,fs.min),hs.addVectors(ds.max,fs.max),ds.expandByPoint(ms),ds.expandByPoint(hs)):(ds.expandByPoint(fs.min),ds.expandByPoint(fs.max))}ds.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ps.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ps));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ps.fromBufferAttribute(a,t),o&&(us.fromBufferAttribute(e,t),ps.add(us)),r=Math.max(r,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vn,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ar()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ys=new U,bs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ur(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Cn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.data.array):Math.round(e*t)}},xs=new U,Ss=new U,Cs=new W,ws=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xs.subVectors(n,t).cross(Ss.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cs.getNormalMatrix(e),r=this.coplanarPoint(xs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ts=0,Es=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ts++}),this.uuid=ar(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_n,this.stencilZFail=_n,this.stencilZPass=_n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ws().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ec=new U,tc=new U,nc=new U,rc=new U,ic=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ec)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ec.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ec.copy(this.origin).addScaledVector(this.direction,t),ec.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tc.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(tc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nc),o=rc.dot(this.direction),s=-rc.dot(nc),c=rc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tc).addScaledVector(nc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ec.subVectors(e.center,this.origin);let n=ec.dot(this.direction),r=ec.dot(ec)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ec)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,P=1/w,ne=T-ee*D,F=E-te*D,re=O-ee*A,I=k-te*A,ie=j-ee*N,ae=M-te*N,oe=ie*I-ae*re,se=ne*ae-F*ie,ce=re*F-I*ne;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=P*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ac=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oc=new G,sc=new ic,cc=new os,lc=new U,uc=new U,dc=new U,fc=new U,pc=new U,mc=new U,hc=new U,gc=new H,_c=new H,vc=new H,yc=new ri,bc=new ri,xc=new U,Sc=new U,Cc=class extends la{constructor(e=new gs,t=new ac){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yc.fromBufferAttribute(a[e],t),o?bc.addScaledVector(yc,r):bc.addScaledVector(yc.sub(n),r))}n.add(bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(i),sc.copy(e.ray).recast(e.near),cc.containsPoint(sc.origin)===!1&&(sc.intersectSphere(cc,lc)===null||sc.origin.distanceToSquared(lc)>(e.far-e.near)**2)||(oc.copy(i).invert(),sc.copy(e.ray).applyMatrix4(oc),(n.boundingBox===null||sc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uc),e.getVertexAttribute(`position`,c,dc),e.getVertexAttribute(`position`,l,fc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sc.copy(s),Sc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sc);return c<n.near||c>n.far?null:{distance:c,point:Sc.clone(),object:e}}(e,t,n,r,uc,dc,fc,xc);if(u){let t=new U;ao.getBarycoord(xc,uc,dc,fc,t),i&&(e.getVertexAttribute(`uv`,s,gc),e.getVertexAttribute(`uv`,c,_c),e.getVertexAttribute(`uv`,l,vc),u.uv=new H().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gc),e.getVertexAttribute(`uv1`,c,_c),e.getVertexAttribute(`uv1`,l,vc),u.uv1=new H().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),o&&(e.getVertexAttribute(`normal`,s,pc),e.getVertexAttribute(`normal`,c,mc),e.getVertexAttribute(`normal`,l,hc),u.normal=new U().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ao.getNormal(uc,dc,fc,n.normal),u.face=n,u.barycoord=t}return u}var Tc=new ri,Ec=new ri,el=new ri,tl=new ri,nl=new ri,rl=new U,il=new os,al=new G,ol=new ic,sl=class extends Cc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=w,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oo),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new os),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(r),e.ray.intersectsSphere(il)!==!1&&(al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al),this.boundingBox===null||ol.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ol))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(nl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,nl),n.x=nl.x,n.y=nl.y,n.z=nl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ri,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ec.fromBufferAttribute(r.attributes.skinIndex,e),el.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Tc.copy(t),t.set(0,0,0,0)):(Tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=el.getComponent(e);if(r!==0){let i=Ec.getComponent(e);tl.copy(Tc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(tl,r)}}return t.isVector4&&(t.w=Tc.w),t.applyMatrix4(this.bindMatrixInverse)}},cl=class extends la{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ll=class extends ni{constructor(e=null,t=1,n=1,r,i,a,o,s,c=O,l=O,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ul=new G,dl=new G,fl=class e{constructor(e=[],t=[]){this.uuid=ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:dl;ul.multiplyMatrices(i,t[r]),ul.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ll(t,e,e,fe,I);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new cl),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pl=class extends Eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ml=new G,hl=new G,gl=[],_l=new oo,vl=new G,yl=new Cc,bl=new os,xl=class extends Cc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),_l.copy(e.boundingBox).applyMatrix4(ml),this.boundingBox.union(_l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),bl.copy(e.boundingSphere).applyMatrix4(ml),this.boundingSphere.union(bl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),e.ray.intersectsSphere(bl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ml),hl.multiplyMatrices(n,ml),yl.matrixWorld=hl,yl.raycast(e,gl);for(let e=0,n=gl.length;e<n;e++){let n=gl[e];n.instanceId=i,n.object=this,t.push(n)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(r*this.count),r,this.count,he,I));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sl=new os,Cl=new H(.5,.5),wl=new U,Tl=class{constructor(e=new ws,t=new ws,n=new ws,r=new ws,i=new ws,a=new ws){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sl)}intersectsSprite(e){return Sl.center.set(0,0,0),Sl.radius=.7071067811865476+Cl.distanceTo(e.center),Sl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},El=new G,eu=class e{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];El.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tl),n[e].setFromProjectionMatrix(El,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tu=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new U,ru=new U,iu=new G,au=new ic,ou=new os,su=new U,cu=new U,lu=class extends la{constructor(e=new gs,t=new tu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nu.fromBufferAttribute(t,e-1),ru.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nu.distanceTo(ru);e.setAttribute(`lineDistance`,new ns(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),ou.radius+=i,e.ray.intersectsSphere(ou)===!1)return;iu.copy(r).invert(),au.copy(e.ray).applyMatrix4(iu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uu(this,e,au,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uu(this,e,au,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uu(this,e,au,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uu(this,e,au,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nu.fromBufferAttribute(s,i),ru.fromBufferAttribute(s,a),n.distanceSqToSegment(nu,ru,su,cu)>r)return;su.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var du=new U,fu=new U,pu=class extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)du.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+du.distanceTo(fu);e.setAttribute(`lineDistance`,new ns(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mu=class extends lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},hu=class extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new G,_u=new ic,vu=new os,yu=new U,bu=class extends la{constructor(e=new gs,t=new hu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),vu.radius+=i,e.ray.intersectsSphere(vu)===!1)return;gu.copy(r).invert(),_u.copy(e.ray).applyMatrix4(gu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yu.fromBufferAttribute(l,n),xu(yu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yu.fromBufferAttribute(l,a),xu(yu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xu(e,t,n,r,i,a,o){let s=_u.distanceSqToPoint(e);if(s<n){let n=new U;_u.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Su=class extends ni{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends ni{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wu=class extends ni{constructor(e,t,n=re,r,i,a,o=O,s=O,c,l=pe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tu=class extends wu{constructor(e,t=re,n=301,r,i,a=O,o=O,s,c=pe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eu=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ed=class e extends gs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ns(c,3)),this.setAttribute(`normal`,new ns(l,3)),this.setAttribute(`uv`,new ns(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},td=class e extends gs{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ns(a,3)),this.setAttribute(`normal`,new ns(o,3)),this.setAttribute(`uv`,new ns(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nd=class e extends gs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ns(u,3)),this.setAttribute(`normal`,new ns(d,3)),this.setAttribute(`uv`,new ns(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends nd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},id=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(or(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(or(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ad=class extends id{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},od=class extends ad{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cd=new U,ld=new U,ud=new sd,dd=new sd,fd=new sd,pd=class extends id{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ld.subVectors(n[0],n[1]).add(n[0]),s=ld);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ud.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),dd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),fd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ud.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),dd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),fd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ud.calc(o),dd.calc(o),fd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function gd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var _d=class extends id{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gd(e,n.x,r.x,i.x,a.x),gd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vd=class extends id{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gd(e,n.x,r.x,i.x,a.x),gd(e,n.y,r.y,i.y,a.y),gd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends id{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends id{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends id{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(hd(e,n.x,r.x,i.x),hd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends id{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(hd(e,n.x,r.x,i.x),hd(e,n.y,r.y,i.y),hd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=Object.freeze({__proto__:null,ArcCurve:od,CatmullRomCurve3:pd,CubicBezierCurve:_d,CubicBezierCurve3:vd,EllipseCurve:ad,LineCurve:yd,LineCurve3:bd,QuadraticBezierCurve:xd,QuadraticBezierCurve3:Sd,SplineCurve:class extends id{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(md(a,o.x,s.x,c.x,l.x),md(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),wd=class e extends gs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ns(p,3)),this.setAttribute(`normal`,new ns(m,3)),this.setAttribute(`uv`,new ns(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Td=class e extends gs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ns(p,3)),this.setAttribute(`normal`,new ns(m,3)),this.setAttribute(`uv`,new ns(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ed=class e extends gs{constructor(e=new Sd(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ns(u,3)),this.setAttribute(`normal`,new ns(d,3)),this.setAttribute(`uv`,new ns(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ef(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nf(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tf(e){let t={};for(let n=0;n<e.length;n++){let r=ef(e[n]);for(let e in r)t[e]=r[e]}return t}function nf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yr.workingColorSpace}var af={clone:ef,merge:tf},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cf=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ef(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ri().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lf=class extends cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},uf=class extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},df=class extends uf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return or(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ff=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function gf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function _f(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var vf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},yf=class extends vf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sn,endingEnd:sn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cn:i=e,o=2*t-n;break;case ln:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case cn:a=e,s=2*n-t;break;case ln:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bf=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xf=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sf=class extends vf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Tf(n,t,g,y,r);i[p]=Cf(x,o,_,b,m)}return i}};function Cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Tf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mf(t,this.TimeBufferType),this.values=mf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mf(e.times,Array),values:mf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hf(e.settings)&&(n.settings={inTangents:mf(e.settings.inTangents,Array),outTangents:mf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nn:t=this.InterpolantFactoryMethodDiscrete;break;case rn:t=this.InterpolantFactoryMethodLinear;break;case an:t=this.InterpolantFactoryMethodSmooth;break;case on:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nn;case this.InterpolantFactoryMethodLinear:return rn;case this.InterpolantFactoryMethodSmooth:return an;case this.InterpolantFactoryMethodBezier:return on}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hf(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hf(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===an,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ep(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ef.prototype.ValueTypeName=``,Ef.prototype.TimeBufferType=Float32Array,Ef.prototype.ValueBufferType=Float32Array,Ef.prototype.DefaultInterpolation=rn;var np=class extends Ef{constructor(e,t,n){super(e,t,n)}};np.prototype.ValueTypeName=`bool`,np.prototype.ValueBufferType=Array,np.prototype.DefaultInterpolation=nn,np.prototype.InterpolantFactoryMethodLinear=void 0,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};rp.prototype.ValueTypeName=`color`;var ip=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`number`;var ap=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pr.slerpFlat(i,0,a,c-o,a,c,s);return i}},op=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ap(this.times,this.values,this.getValueSize(),e)}};op.prototype.ValueTypeName=`quaternion`,op.prototype.InterpolantFactoryMethodSmooth=void 0;var sp=class extends Ef{constructor(e,t,n){super(e,t,n)}};sp.prototype.ValueTypeName=`string`,sp.prototype.ValueBufferType=Array,sp.prototype.DefaultInterpolation=nn,sp.prototype.InterpolantFactoryMethodLinear=void 0,sp.prototype.InterpolantFactoryMethodSmooth=void 0;var cp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};cp.prototype.ValueTypeName=`vector`;var lp=class{constructor(e=``,t=-1,n=[],r=un){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ar(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(up(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ef.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=gf(o);o=_f(o,1,c),s=_f(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ip(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function up(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ip;case`vector`:case`vector2`:case`vector3`:case`vector4`:return cp;case`color`:return rp;case`quaternion`:return op;case`bool`:case`boolean`:return np;case`string`:return sp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),hf(e.settings)&&(n.settings={inTangents:mf(e.settings.inTangents,Float32Array),outTangents:mf(e.settings.outTangents,Float32Array)}),n}var dp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(fp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!fp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function fp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var pp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},mp=class{constructor(e){this.manager=e===void 0?pp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var hp={},gp=class extends Error{constructor(e,t){super(e),this.response=t}},_p=class extends mp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=dp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(hp[e]!==void 0){hp[e].push({onLoad:t,onProgress:n,onError:r});return}hp[e]=[],hp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=hp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new gp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{dp.add(`file:${e}`,t);let n=hp[e];delete hp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=hp[e];if(n===void 0)throw this.manager.itemError(e),t;delete hp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vp=new WeakMap,yp=class extends mp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=dp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=vp.get(a);e===void 0&&(e=[],vp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xn(`img`);function s(){l(),t&&t(this);let n=vp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}vp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),dp.remove(`image:${e}`);let n=vp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}vp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},bp=class extends mp{constructor(e){super(e)}load(e,t,n,r){let i=new ni,a=new yp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},xp=class extends la{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sp=new G,Cp=new U,wp=new U,Tp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=ee,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ri(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ep=new U,em=new pr,tm=new U,nm=class extends la{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ep,em,tm),tm.x===1&&tm.y===1&&tm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ep,em,tm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ep,em,tm),tm.x===1&&tm.y===1&&tm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ep,em,tm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rm=new U,im=new H,am=new H,om=class extends nm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rm.x,rm.y).multiplyScalar(-e/rm.z),rm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rm.x,rm.y).multiplyScalar(-e/rm.z)}getViewSize(e,t){return this.getViewBounds(e,im,am),t.subVectors(am,im)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sm=class extends Tp{constructor(){super(new om(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ir*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cm=class extends xp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.target=new la,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lm=class extends Tp{constructor(){super(new om(90,1,.5,500)),this.isPointLightShadow=!0}},um=class extends xp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dm=class extends nm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fm=class extends Tp{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pm=class extends xp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.target=new la,this.shadow=new fm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hm=class extends gs{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gm=new WeakMap,_m=class extends mp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=dp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{gm.has(a)===!0?(r&&r(gm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return dp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),gm.set(s,t),dp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});dp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vm=-90,ym=1,bm=class extends la{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new om(vm,ym,e,t);r.layers=this.layers,this.add(r);let i=new om(vm,ym,e,t);i.layers=this.layers,this.add(i);let a=new om(vm,ym,e,t);a.layers=this.layers,this.add(a);let o=new om(vm,ym,e,t);o.layers=this.layers,this.add(o);let s=new om(vm,ym,e,t);s.layers=this.layers,this.add(s);let c=new om(vm,ym,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xm=class extends om{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sm=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){pr.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;pr.multiplyQuaternionsFlat(e,a,e,t,e,n),pr.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Cm=RegExp(`[\\[\\]\\.:\\/]`,`g`),wm=`[^\\[\\]\\.:\\/]`,Tm=`((?:WC+[\\/:])*)`.replace(`WC`,wm),Em=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wm),eh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wm),th=RegExp(`^`+Tm+`([^\\[\\]:\\/]+)?`+Em+eh+`$`),nh=[`material`,`materials`,`bones`,`map`],rh=[`__proto__`,`constructor`,`prototype`],ih=class{constructor(e,t,n){let r=n||ah.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ah=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cm,``)}static parseTrackName(e){let t=th.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rh.includes(r)||rh.includes(n.objectIndex)||rh.includes(i)||rh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ah.Composite=ih,ah.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ah.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ah.prototype.GetterByBindingType=[ah.prototype._getValue_direct,ah.prototype._getValue_array,ah.prototype._getValue_arrayElement,ah.prototype._getValue_toArray],ah.prototype.SetterByBindingTypeAndVersioning=[[ah.prototype._setValue_direct,ah.prototype._setValue_direct_setNeedsUpdate,ah.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_array,ah.prototype._setValue_array_setNeedsUpdate,ah.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_arrayElement,ah.prototype._setValue_arrayElement_setNeedsUpdate,ah.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_fromArray,ah.prototype._setValue_fromArray_setNeedsUpdate,ah.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:sn,endingEnd:sn};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=en,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case dn:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case un:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===tn;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=cn,r.endingEnd=cn):(r.endingStart=e?this.zeroSlopeAtStart?cn:sn:ln,r.endingEnd=t?this.zeroSlopeAtEnd?cn:sn:ln),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},sh=new Float32Array(1),ch=class extends er{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Sm(ah.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new bf(new Float32Array(2),new Float32Array(2),1,sh),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?lp.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?un:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new oh(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?lp.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},lh=new G,uh=class{constructor(e,t,n=0,r=1/0){this.ray=new ic(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(dh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fh(e[r],this,n,t);return n.sort(dh),n}};function dh(e,t){return e.distance-t.distance}function fh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fh(r[e],t,n,!0)}}var ph=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=or(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(or(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var mh=class extends er{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hh(e,t,n,r){let i=function(e){switch(e){case ee:case te:return{byteLength:1,components:1};case ne:case P:case ie:return{byteLength:2,components:1};case ae:case oe:return{byteLength:2,components:4};case re:case F:case I:return{byteLength:4,components:1};case ce:case le:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ue:return e*t;case he:case ge:return e*t/i.components*i.byteLength;case _e:case ve:return e*t*2/i.components*i.byteLength;case de:return e*t*3/i.components*i.byteLength;case fe:case ye:return e*t*4/i.components*i.byteLength;case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:case et:return Math.max(e,16)*Math.max(t,8)/4;case we:case Ee:return Math.max(e,8)*Math.max(t,8)/2;case tt:case nt:case it:case at:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rt:case ot:case st:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case lt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case dt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case R:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ft:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _t:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bt:case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ct:case wt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tt:case Et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _h(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var vh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yh=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ed(5,5,5),i=new cf({name:`CubemapFromEquirect`,uniforms:ef(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=j),new bm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bm(1,10,null),this._boxMesh=new Cc(new ed(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xh(e,t,n){return new yh(e,{minFilter:N,generateMipmaps:t,type:ie,colorSpace:mn,depthBuffer:n})}function Sh(e,t,n){return new cf({name:e,uniforms:t,vertexShader:vh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ch(e){return Sh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wh(e){return Sh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Th=256,Eh=256,eg=512,tg=class{constructor(e){this._cubeMapGenerator=new bh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(lr(6/i),16),Th),o=Math.min(2*a,Eh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xh(a,!1,!1),n.texture.minFilter=j);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lr(n),Eh),eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},ng={basic:{uniforms:tf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:vh.meshbasic_vert,fragmentShader:vh.meshbasic_frag},lambert:{uniforms:tf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:vh.meshlambert_vert,fragmentShader:vh.meshlambert_frag},phong:{uniforms:tf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vh.meshphong_vert,fragmentShader:vh.meshphong_frag},standard:{uniforms:tf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vh.meshphysical_vert,fragmentShader:vh.meshphysical_frag},toon:{uniforms:tf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:vh.meshtoon_vert,fragmentShader:vh.meshtoon_frag},matcap:{uniforms:tf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:vh.meshmatcap_vert,fragmentShader:vh.meshmatcap_frag},points:{uniforms:tf([q.points,q.fog]),vertexShader:vh.points_vert,fragmentShader:vh.points_frag},dashed:{uniforms:tf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vh.linedashed_vert,fragmentShader:vh.linedashed_frag},depth:{uniforms:tf([q.common,q.displacementmap]),vertexShader:vh.depth_vert,fragmentShader:vh.depth_frag},normal:{uniforms:tf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:vh.meshnormal_vert,fragmentShader:vh.meshnormal_frag},sprite:{uniforms:tf([q.sprite,q.fog]),vertexShader:vh.sprite_vert,fragmentShader:vh.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vh.background_vert,fragmentShader:vh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:vh.backgroundCube_vert,fragmentShader:vh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vh.cube_vert,fragmentShader:vh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vh.equirect_vert,fragmentShader:vh.equirect_frag},distance:{uniforms:tf([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vh.distance_vert,fragmentShader:vh.distance_frag},shadow:{uniforms:tf([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:vh.shadow_vert,fragmentShader:vh.shadow_frag}};ng.physical={uniforms:tf([ng.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:vh.meshphysical_vert,fragmentShader:vh.meshphysical_frag};var rg={r:0,b:0,g:0},ig=new G,ag=new W;ag.set(-1,0,0,0,1,0,0,0,1);function og(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rg,rf(e)),n.buffers.color.setClear(rg.r,rg.g,rg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cc(new ed(1,1,1),new cf({name:`BackgroundCubeMaterial`,uniforms:ef(ng.backgroundCube.uniforms),vertexShader:ng.backgroundCube.vertexShader,fragmentShader:ng.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ag),l.material.toneMapped=yr.getTransfer(i.colorSpace)!==gn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cc(new wd(2,2),new cf({name:`BackgroundMaterial`,uniforms:ef(ng.background.uniforms),vertexShader:ng.background.vertexShader,fragmentShader:ng.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yr.getTransfer(i.colorSpace)!==gn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ug(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ws,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dg=256,fg=3,pg=20,mg=256,hg=16,gg=3,_g=new U,vg=new K,yg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_g}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vg));let h=new bm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dg,lr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-fg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new yg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ts:es)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tg(e,t,n){let r=new WeakMap,i=new ri;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new oi(h,p,m,u);g.type=I,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Eg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var e_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function t_(e,t,n,r,i,a){let o=new ai(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gs;u.setAttribute(`position`,new ns([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ns([0,2,0,0,2,0],2));let d=new lf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Cc(u,d),p=new dm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ai(t,n,{type:ie,depthBuffer:!1,stencilBuffer:!1}),c=new ai(t,n,{type:ie,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wu(t,n),a===!0&&(l.format=me,l.type=se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=e_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var n_=new ni,r_=new wu(1,1),i_=new Tu(1),a_=new oi,o_=new r,s_=new Su,c_=[],l_=[],u_=new Float32Array(16),d_=new Float32Array(9),f_=new Float32Array(4);function p_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=c_[i];if(a===void 0&&(a=new Float32Array(i),c_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function m_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function h_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function g_(e,t){let n=l_[t];n===void 0&&(n=new Int32Array(t),l_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function __(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2fv(this.addr,t),h_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(m_(n,t))return;e.uniform3fv(this.addr,t),h_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4fv(this.addr,t),h_(n,t)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;f_.set(r),e.uniformMatrix2fv(this.addr,!1,f_),h_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;d_.set(r),e.uniformMatrix3fv(this.addr,!1,d_),h_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;u_.set(r),e.uniformMatrix4fv(this.addr,!1,u_),h_(n,r)}}function w_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2iv(this.addr,t),h_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m_(n,t))return;e.uniform3iv(this.addr,t),h_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4iv(this.addr,t),h_(n,t)}}function t1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2uiv(this.addr,t),h_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m_(n,t))return;e.uniform3uiv(this.addr,t),h_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4uiv(this.addr,t),h_(n,t)}}function a1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?a1(r_):n_,n.setTexture2D(t||a,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||o_,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?a1(i_):s_,n.setTextureCube(t||a,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||a_,i)}function u1(e,t){e.uniform1fv(this.addr,t)}function d1(e,t){let n=p_(t,this.size,2);e.uniform2fv(this.addr,n)}function f1(e,t){let n=p_(t,this.size,3);e.uniform3fv(this.addr,n)}function p1(e,t){let n=p_(t,this.size,4);e.uniform4fv(this.addr,n)}function m1(e,t){let n=p_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function h1(e,t){let n=p_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g1(e,t){let n=p_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _1(e,t){e.uniform1iv(this.addr,t)}function v1(e,t){e.uniform2iv(this.addr,t)}function y1(e,t){e.uniform3iv(this.addr,t)}function b1(e,t){e.uniform4iv(this.addr,t)}function x1(e,t){e.uniform1uiv(this.addr,t)}function S1(e,t){e.uniform2uiv(this.addr,t)}function C1(e,t){e.uniform3uiv(this.addr,t)}function w1(e,t){e.uniform4uiv(this.addr,t)}function T1(e,t,n){let r=this.cache,i=t.length,a=g_(n,i),o;m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?a1(r_):n_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=g_(n,i);m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||o_,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=g_(n,i),o;m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?a1(i_):s_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=g_(n,i);m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||a_,a[e])}var n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return b_;case 35674:return x_;case 35675:return S_;case 35676:return C_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return r1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}(t.type)}},r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return h1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return b1;case 5125:return x1;case 36294:return S1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}(t.type)}},i0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a0=/(\w+)(\])?(\[|\.)?/g;function o0(e,t){e.seq.push(t),e.map[t.id]=t}function s0(e,t,n){let r=e.name,i=r.length;for(a0.lastIndex=0;;){let a=a0.exec(r),o=a0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o0(n,l===void 0?new n0(s,e,t):new r0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i0(s),o0(n,e)),n=e}}}var c0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u0=37297,d0=0,f0=new W;function p0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var m0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h0=new U;function g0(e){return e!==``}function _0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function b0(e){return e.replace(y0,x0)}function x0(e,t){let n=vh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b0(n)}var S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(e){return e.replace(S0,w0)}function w0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var E0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ev={302:`ENVMAP_MODE_REFRACTION`},tv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ev[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:tv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(g+=`
`)):(h=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g0).join(`
`),g=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vh.colorspace_pars_fragment,function(e,t){let n=function(e){yr._getMatrix(f0,yr.workingColorSpace,e);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(yr.getTransfer(e)){case hn:return[t,`LinearTransferOETF`];case gn:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yr.getLuminanceCoefficients(h0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h0.x.toFixed(4)}, ${h0.y.toFixed(4)}, ${h0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g0).join(`
`)),o=b0(o),o=_0(o,n),o=v0(o,n),s=b0(s),s=_0(s,n),s=v0(s,n),o=C0(o),s=C0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l0(i,i.VERTEX_SHADER,v),x=l0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p0(i,b,`vertex`),n=p0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rv=0,iv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new av(e),t.set(e,n)),n}},av=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function ov(e,t,n,r,i,a){let o=new vi,s=new iv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ng[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ut.length-1:null,envMapSize:F?ut[0].width:null,aoMap:re,lightMap:I,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&yr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&yr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ng[t];n=af.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new nv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cv),r.length>1&&r.sort(t||lv),i.length>1&&i.sort(t||lv)}}}function dv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uv,e.set(t,[i])):n>=r.length?(i=new uv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var pv=0;function mv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hv(e){let t=new fv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(mv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gv(e){let t=new hv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _v(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gv(e),t.set(n,[a])):r>=i.length?(a=new gv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],xv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sv=new G,Cv=new U,wv=new U;function Tv(e,t,n){let r=new Tl,i=new H,a=new H,o=new ri,s=new ff,c=new pf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:vv,fragmentShader:yv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gs;m.setAttribute(`position`,new Eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ai(i.x,i.y,{format:_e,type:ie,minFilter:j,magFilter:j,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wu(i.x,i.y,I),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O}else l.isPointLight?(d.map=new yh(i.x),d.map.depthTexture=new Tu(i.x,re)):(d.map=new ai(i.x,i.y),d.map.depthTexture=new wu(i.x,i.y,re)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=j,d.map.depthTexture.magFilter=j):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cv.setFromMatrixPosition(l.matrixWorld),e.position.copy(Cv),wv.copy(e.position),wv.add(bv[t]),e.up.copy(xv[t]),e.lookAt(wv),e.updateMatrixWorld(),n.makeTranslation(-Cv.x,-Cv.y,-Cv.z),Sv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Sv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ai(i.x,i.y,{format:_e,type:ie}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ev(e,t){let n=new function(){let t=!1,n=new ri,r=null,i=new ri(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=En[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new ri().fromArray(te),F=new ri().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ey(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xn(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hn:yr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function P(e){F(e.target)}function ne(e){re(e.target)}function F(e){e.removeEventListener(`dispose`,P),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(t){t.removeEventListener(`dispose`,ne),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=yr.getPrimaries(yr.workingColorSpace),r=o.colorSpace===``?null:yr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===me,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let se={[T]:e.REPEAT,[E]:e.CLAMP_TO_EDGE,[D]:e.MIRRORED_REPEAT},ce={[O]:e.NEAREST,[k]:e.NEAREST_MIPMAP_NEAREST,[A]:e.NEAREST_MIPMAP_LINEAR,[j]:e.LINEAR,[M]:e.LINEAR_MIPMAP_NEAREST,[N]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=O,s=s!==1003&&s!==1006&&a.mipmaps.length>0?k:O),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=yr.getPrimaries(yr.workingColorSpace),r=o.colorSpace===``?null:yr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===me,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):F(t))}m.clear(),d.clear()}}function ty(e,t){return{convert:function(n,r=``){let i,a=yr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,iy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cf({vertexShader:ny,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cc(new wd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ay=class extends er{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new iy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new om;T.viewport=new ri;let E=new om;E.viewport=new ri;let D=[T,E],O=new xm,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?me:pe,a=_.stencil?se:re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:fe,type:ee,depthTexture:new wu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ai(f.framebufferWidth,f.framebufferHeight,{format:fe,type:ee,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ir*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,ne=new gh;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new om,o.layers.enable(n),o.viewport=new ri,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Eu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},oy=new G,sy=new W;sy.set(-1,0,0,0,1,0,0,0,1);function cy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ly(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dy=null,fy=class{constructor(e={}){let{canvas:t=function(){let e=xn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ee}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ye,ve,ge]),g=new Set([ee,re,ne,se,ae,oe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,O=null,k=null,A=null,M=null;this._outputColorSpace=pn;let te=0,P=0,F=null,I=-1,ce=null,le=new ri,ue=new ri,de=null,fe=new K(0),pe=0,me=t.width,he=t.height,be=1,xe=null,Se=null,Ce=new ri(0,0,me,he),we=new ri(0,0,me,he),Te=!1,Ee=new Tl,et=new eu,tt=!1,nt=!1,rt=new G,it=new U,at=new ri,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return F===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){ut=new xg(L),ut.init(),nn=new ty(L,ut),dt=new lg(L,ut,e,nn),R=new Ev(L,ut),dt.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),k=L.createFramebuffer(),A=L.createFramebuffer(),M=L.createFramebuffer(),ft=new wg(L),pt=new sv,mt=new ey(L,ut,R,pt,dt,nn,ft),ht=new bg(T),gt=new _h(L),rn=new sg(L,gt),_t=new Sg(L,gt,ft,rn),vt=new Eg(L,_t,gt,rn,ft),Et=new Tg(L,dt,mt),Ct=new ug(pt),yt=new ov(T,ht,ut,dt,rn,Ct),bt=new cy(T,pt),xt=new dv,St=new _v(ut),Tt=new og(T,ht,R,vt,p,s),wt=new Tv(T,vt,dt),an=new ly(L,ft,dt,R),en=new cg(L,ut,ft),tn=new Cg(L,ut,ft),ft.programs=yt.programs,T.capabilities=dt,T.extensions=ut,T.properties=pt,T.renderLists=xt,T.shadowMap=wt,T.state=R,T.info=ft}m!==1009&&(w=new t_(m,t.width,t.height,o,r,i));let sn=new ay(T,L);function cn(e){e.preventDefault(),Cn(`WebGLRenderer: Context Lost.`),D=!0}function ln(){Cn(`WebGLRenderer: Context Restored.`),D=!1;let e=ft.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),ft.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}function fn(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),tt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=sn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*be,he*be).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(le.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(ue.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,hn),sn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:yr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=pt.get(r),b=x.state.lights;if(tt===!0&&(nt===!0||e!==ce)){let t=e===ce&&r.id===I;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):er(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,w,v));let D=!1,k=!1,A=!1,M=w.getUniforms(),N=v.uniforms;if(R.useProgram(w.program)&&(A=k=D=!0),r.id!==I&&(I=r.id,k=!0),D||ce!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(L,`projectionMatrix`,e.projectionMatrix),M.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&M.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,A=k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(L,`sunShadowMap`,b.state.sunShadowMap,mt),b.state.directionalShadowMap.length>0&&M.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&M.setValue(L,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&M.setValue(L,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){M.setOptional(L,i,`bindMatrix`),M.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(M.setOptional(L,i,`batchingTexture`),M.setValue(L,`batchingTexture`,i._matricesTexture,mt),M.setOptional(L,i,`batchingIdTexture`),M.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),M.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(k||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(dy===null&&(dy=new ll(uy,16,16,_e,ie),dy.name=`DFG_LUT`,dy.minFilter=j,dy.magFilter=j,dy.wrapS=E,dy.wrapT=E,dy.generateMipmaps=!1,dy.needsUpdate=!0),dy)),k){if(M.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,A),a&&r.fog===!0&&bt.refreshFogUniforms(N,a),bt.refreshMaterialUniforms(N,r,be,he,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}c0.upload(L,tr(v),N,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c0.upload(L,tr(v),N,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(L,`center`,i.center),M.setValue(L,`modelViewMatrix`,i.modelViewMatrix),M.setValue(L,`normalMatrix`,i.normalMatrix),M.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),nt=this.localClippingEnabled,(tt=Ct.init(this.clippingPlanes,nt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),O!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new gh;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,at.z,s,t)}}else a.visible&&b.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),tt===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&R.viewport(le.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ai(1,1,{generateMipmaps:!0,type:e?ie:ee,minFilter:N,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(fe),(pe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),st&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),tt===!0&&Ct.setGlobalState(T.clippingPlanes,r),wn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=yt.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,sn.setAnimationLoop(e),e===null?_n.stop():_n.start()},sn.addEventListener(`sessionstart`,hn),sn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(F===null||n)&&w.begin(T,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,F),x=St.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,bn,t.reversedDepth),nt=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,nt),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),O!==null&&O.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,Se),(st=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),tt===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&Tt.render(e),yn(b,e,t)}F!==null&&P===0&&(mt.updateMultisampleRenderTarget(F),mt.updateRenderTargetMipmap(F)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),I=-1,ce=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),tt===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,te=t,P=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,R.viewport(le),R.scissor(ue),R.setScissorTest(de),I=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(Ce).multiplyScalar(be).round(),ue.copy(we).multiplyScalar(be).round(),de=Te;if(n!==0&&(r=k),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(le),R.scissor(ue),R.setScissorTest(de),i){let r=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=pt.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}I=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,A),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){te=0,P=0,F=null,R.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yr._getDrawingBufferColorSpace(e),t.unpackColorSpace=yr._getUnpackColorSpace()}},py={glut:[4.4,1.2,.22],gold:[4.4,2.8,.55],eis:[.7,2.3,4.6],gruen:[.6,3.8,.9],violett:[2.6,.75,4.6],rosa:[4.3,1,2.5],weiss:[4,4.2,4.6],tuerkis:[.35,3.8,3.4],rot:[4.6,.45,.32],nacht:[.6,.7,3.6],kupfer:[3.9,1.6,.7],moos:[1.6,3.2,.5]},J=(e,t,n)=>({haupt:new K(...py[e]),zweite:new K(...py[t]),beigabe:n}),my={tilda:{Spur:[J(`glut`,`gold`,`funken`),J(`weiss`,`eis`,`blatt`),J(`kupfer`,`tuerkis`,`funken`),J(`rosa`,`violett`,`stern`),J(`eis`,`nacht`,`tropfen`)],Wurf:[J(`glut`,`gold`,`rauch`),J(`eis`,`weiss`,`schnee`),J(`gold`,`weiss`,`stern`),J(`moos`,`gruen`,`blatt`),J(`violett`,`rosa`,`funken`)],Strahl:[J(`glut`,`gold`,`funken`),J(`eis`,`weiss`,`schnee`),J(`gold`,`weiss`,`stern`),J(`gruen`,`moos`,`blatt`),J(`violett`,`rosa`,`stern`)]},onno:{Spur:[J(`gold`,`glut`,`funken`),J(`tuerkis`,`eis`,`tropfen`),J(`weiss`,`eis`,`schnee`),J(`gruen`,`violett`,`stern`),J(`rot`,`glut`,`rauch`)],Wurf:[J(`eis`,`violett`,`funken`),J(`gruen`,`gold`,`funken`),J(`rot`,`gold`,`rauch`),J(`gruen`,`violett`,`stern`),J(`gold`,`moos`,`stern`)],Strahl:[J(`eis`,`weiss`,`funken`),J(`gruen`,`tuerkis`,`stern`),J(`rot`,`gold`,`rauch`),J(`violett`,`eis`,`stern`),J(`tuerkis`,`eis`,`tropfen`)]},adnaya:{Spur:[J(`gold`,`weiss`,`stern`),J(`rosa`,`weiss`,`blatt`),J(`tuerkis`,`eis`,`tropfen`),J(`violett`,`nacht`,`stern`),J(`gruen`,`gold`,`blatt`)],Wurf:[J(`gold`,`weiss`,`stern`),J(`rosa`,`violett`,`blatt`),J(`eis`,`weiss`,`schnee`),J(`violett`,`tuerkis`,`stern`),J(`glut`,`rosa`,`funken`)],Strahl:[J(`gold`,`weiss`,`stern`),J(`rosa`,`weiss`,`blatt`),J(`eis`,`weiss`,`schnee`),J(`gruen`,`tuerkis`,`stern`),J(`rot`,`glut`,`funken`)]},kai:{Spur:[J(`rot`,`glut`,`funken`),J(`violett`,`eis`,`stern`),J(`gruen`,`moos`,`funken`),J(`weiss`,`eis`,`schnee`),J(`gold`,`glut`,`funken`)],Wurf:[J(`rot`,`gold`,`rauch`),J(`violett`,`rosa`,`stern`),J(`gruen`,`moos`,`rauch`),J(`eis`,`weiss`,`schnee`),J(`gold`,`weiss`,`funken`)],Strahl:[J(`rot`,`glut`,`funken`),J(`violett`,`rosa`,`stern`),J(`gruen`,`moos`,`rauch`),J(`weiss`,`eis`,`schnee`),J(`gold`,`glut`,`funken`)]},sojina:{Spur:[J(`gruen`,`tuerkis`,`blatt`),J(`eis`,`weiss`,`schnee`),J(`glut`,`gold`,`funken`),J(`violett`,`nacht`,`stern`),J(`gold`,`weiss`,`stern`)],Wurf:[J(`gruen`,`tuerkis`,`blatt`),J(`eis`,`weiss`,`schnee`),J(`rot`,`glut`,`rauch`),J(`violett`,`rosa`,`stern`),J(`gold`,`weiss`,`funken`)],Strahl:[J(`gruen`,`moos`,`blatt`),J(`eis`,`weiss`,`schnee`),J(`glut`,`rot`,`rauch`),J(`violett`,`nacht`,`stern`),J(`gold`,`weiss`,`funken`)]}};function hy(e,t,n){let r=/^idee([0-4])$/.exec(n??``);return r?my[e][t][Number(r[1])]:null}var gy=e=>Math.max(e.r,e.g,e.b,.001);function _y(e,t,n,r=!1){if(!e)return n.copy(t);let i=r?e.zweite:e.haupt,a=gy(t)/gy(i),o=Math.min(t.r,t.g,t.b)/gy(t)*.55;return n.setRGB((i.r*(1-o)+gy(i)*o)*a,(i.g*(1-o)+gy(i)*o)*a,(i.b*(1-o)+gy(i)*o)*a)}var vy=new Map;function yy(e,t){let n=e.userData.grund??=e.geometry;if(!t)return n;let r=`${n.uuid} ${t.haupt.toArray().join()} ${t.zweite.toArray().join()}`,i=vy.get(r);if(i)return i;let a=n.clone(),o=n.getAttribute(`color`),s=new Float32Array(o.count*3),c=new K,l=new K;for(let e=0;e<o.count;e++)c.setRGB(o.getX(e),o.getY(e),o.getZ(e)),l.copy(t.haupt).multiplyScalar(Math.min(1,gy(c)*1.25)/gy(t.haupt)),c.lerp(l,.72).toArray(s,e*3);return a.setAttribute(`color`,new ns(s,3)),vy.set(r,a),a}var by=new U(-.78,.56,.36).normalize(),xy=new U(-.305,.158,-1).normalize(),Y={uZeit:{value:0},uWind:{value:.35},uBoe:{value:0},uNass:{value:0},uWeg:{value:0},uSonne:{value:by},uSonneHimmel:{value:xy},uSonnenfarbe:{value:new K(2.55,1.16,.42)},uHimmelslicht:{value:new K(.115,.19,.55)},uBodenlicht:{value:new K(.2,.075,.15)},uRand:{value:new K(3.2,1.45,.55)},uDunstWarm:{value:new K(1.02,.34,.13)},uDunstKalt:{value:new K(.06,.07,.225)},uBlitz:{value:0},uKampf:{value:0},uOrt:{value:0},uGrau:{value:0},uStrahl:{value:new U(0,1,0)},uKnall:{value:[new ri,new ri,new ri]},uKnallfarbe:{value:[new K,new K,new K]},uPinsel:{value:null},uSchattenFest:{value:null},uSchattenFestM:{value:new G},uSchattenNah:{value:null},uSchattenNahM:{value:new G},uSchattenPixel:{value:new H(1/2048,1/512)}},Sy=`uniform float uKampf; vec3 ruhig(vec3 c,float k){ return mix(c,mix(vec3(dot(c,vec3(.3,.55,.15))),c,.66)*vec3(.60,.60,.68),k*uKampf); }`,Cy={dachgarten:{am:xy.toArray(),sonne:[2.55,1.16,.42],himmel:[.115,.19,.55],boden:[.2,.075,.15],rand:[3.2,1.45,.55],warm:[1.02,.34,.13],kalt:[.06,.07,.225]},leuchtturm:{am:[-.27,.245,-1],sonne:[.74,1.02,1.72],himmel:[.135,.215,.5],boden:[.045,.1,.17],rand:[1,1.7,3.1],warm:[.125,.225,.4],kalt:[.018,.045,.11]},traummond:{am:[-.42,.4,-1],sonne:[2.15,2.05,1.9],himmel:[.105,.12,.17],boden:[.07,.068,.072],rand:[2.1,2.1,2.4],warm:[.066,.062,.062],kalt:[.05,.05,.056]},traeger:{am:[-.42,.4,-1],sonne:[1.75,1.72,1.7],himmel:[.12,.17,.27],boden:[.055,.11,.2],rand:[1.5,1.9,2.6],warm:[.03,.05,.095],kalt:[.02,.034,.07]},burgruine:{am:[-.42,.2,-1],sonne:[2.25,1.62,1.02],himmel:[.22,.3,.52],boden:[.15,.13,.11],rand:[2.4,1.8,1.2],warm:[.95,.72,.48],kalt:[.3,.38,.52]}};function wy(e){let t=Cy[e];xy.fromArray(t.am).normalize(),Y.uSonnenfarbe.value.fromArray(t.sonne),Y.uHimmelslicht.value.fromArray(t.himmel),Y.uBodenlicht.value.fromArray(t.boden),Y.uRand.value.fromArray(t.rand),Y.uDunstWarm.value.fromArray(t.warm),Y.uDunstKalt.value.fromArray(t.kalt),Y.uOrt.value=e===`dachgarten`?0:1,Y.uGrau.value=e===`traummond`?1:e===`traeger`?.49:e===`burgruine`?.3:0,e!==`dachgarten`&&e!==`leuchtturm`&&(Y.uStrahl.value.z=0)}var Ty=new U(0,1,0).cross(by).normalize(),Ey=by.clone().cross(Ty);function e2(e){let t=new ai(e,e,{minFilter:O,magFilter:O}),n=new wu(e,e,re);return n.compareFunction=515,n.minFilter=j,n.magFilter=j,t.depthTexture=n,t}var t2=new G().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n2=class{fest;nah;kFest=new dm(-13,13,10,-10,1,60);kNah=new dm(-1.7,1.7,1.7,-1.7,1,60);hilf=new U;mitte=new U;material=new ac({colorWrite:!1,side:2});constructor(e,t){this.fest=e2(e),this.nah=e2(t),Y.uSchattenPixel.value.set(1/e,1/t),Y.uSchattenFest.value=this.fest.depthTexture,Y.uSchattenNah.value=this.nah.depthTexture,this.kFest.layers.set(0),this.kNah.layers.set(1)}zeichne(e,t,n,r,i,a){n.position.copy(a).addScaledVector(by,30),n.lookAt(a),n.updateMatrixWorld();let o=t.overrideMaterial;t.overrideMaterial=this.material,e.setRenderTarget(r),e.clear(),e.render(t,n),e.setRenderTarget(null),t.overrideMaterial=o,i.copy(t2).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse)}arena(e,t){this.zeichne(e,t,this.kFest,this.fest,Y.uSchattenFestM.value,new U(0,.5,0))}figur(e,t,n){let r=this.kNah,i=this.mitte.copy(n[0]),a=0,o=0,s=0,c=0;for(let e of n){let t=this.hilf.copy(e).sub(n[0]),r=t.dot(Ty),i=t.dot(Ey);a=Math.min(a,r),o=Math.max(o,r),s=Math.min(s,i),c=Math.max(c,i)}i.addScaledVector(Ty,(a+o)/2).addScaledVector(Ey,(s+c)/2);let l=Math.min(9,(o-a)/2+1.7),u=Math.min(9,(c-s)/2+1.7);r.left=-l,r.right=l,r.bottom=-u,r.top=u,r.updateProjectionMatrix(),this.zeichne(e,t,this.kNah,this.nah,Y.uSchattenNahM.value,i)}leere(e){for(let t of[this.fest,this.nah])e.setRenderTarget(t),e.clear();e.setRenderTarget(null)}weg(){for(let e of[this.fest,this.nah])e.depthTexture?.dispose(),e.dispose()}},X={Weich:0,Blatt:1,Funke:2,Staub:3,Ring:4,Saeule:5,Feuer:6},r2={blending:5,blendEquation:100,blendSrc:201,blendDst:205,transparent:!0,depthWrite:!1},i2=class{netz;liste=[];ort;farbe;art;geo=new hm;stil=null;ton=new K;grenze;constructor(e){this.grenze=e;let t=new wd(1,1);this.geo.index=t.index,this.geo.setAttribute(`position`,t.getAttribute(`position`)),this.geo.setAttribute(`uv`,t.getAttribute(`uv`));let n=t=>new pl(new Float32Array(e*t),t).setUsage(yn);this.ort=n(4),this.farbe=n(4),this.art=n(4),this.geo.setAttribute(`aOrt`,this.ort),this.geo.setAttribute(`aFarbe`,this.farbe),this.geo.setAttribute(`aArt`,this.art),this.geo.instanceCount=0,this.netz=new Cc(this.geo,new cf({...r2,uniforms:{uPinsel:Y.uPinsel},vertexShader:`attribute vec4 aOrt, aFarbe, aArt; varying vec2 vU; varying vec4 vF; varying vec4 vA;
        void main(){ vU=uv*2.-1.; vF=aFarbe; vA=aArt; float c=cos(aArt.y), s=sin(aArt.y); vec2 p=position.xy*vec2(aArt.x>5.5?1.:aArt.z,1.); p=mat2(c,s,-s,c)*p;
          vec4 v=viewMatrix*vec4(aOrt.xyz,1.); v.xy+=p*aOrt.w; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 vU; varying vec4 vF; varying vec4 vA; uniform sampler2D uPinsel;
        void main(){ float f=vA.x, d=length(vU), a=0.; vec3 c=vF.rgb; float n=texture2D(uPinsel,vU*.22+vA.y*.13).r;
          if(f<.5) a=pow(max(1.-d,0.),1.6);
          else if(f<1.5){ float b=1.-pow(abs(vU.x),2.); a=smoothstep(0.,.18,b*.62-abs(vU.y)); c*=.75+.5*step(0.,vU.y)-.25*smoothstep(.08,.0,abs(vU.y)); }
          else if(f<2.5) a=pow(max(1.-abs(vU.x),0.),.7)*pow(max(1.-abs(vU.y),0.),2.);
          else if(f<3.5){ float r=d+(n-.5)*1.5; a=smoothstep(.92,.35,r); c*=.7+.6*smoothstep(.7,-.8,vU.y*.8+vU.x*.5+(n-.5)); }
          else if(f<4.5) a=smoothstep(.13,.0,abs(d-.84))*(.5+n);
          else if(f>5.5){ // Feuer: Rauschen frisst sich mit dem Alter (vA.z) durch den Ball, die Farbe kühlt von Weiß zu Rauch ab
            float al=vA.z; vec2 w=vU*.30+vA.y*.17; float m=texture2D(uPinsel,w+vec2(0.,-al*.22)).r, k=texture2D(uPinsel,w*2.3+vec2(al*.12,-al*.4)).r;
            float dicht=1.-d*(.82+.25*al)+(m-.5)*1.7+(k-.5)*.9-al*al*1.05; a=smoothstep(.0,.22,dicht)*smoothstep(1.,.78,d);
            float heiss=clamp(dicht*1.05+.36-al*.95,0.,1.); vec3 rauch=vec3(.15,.09,.17)*(.6+1.1*k); vec3 ton=vF.rgb/max(vF.r,max(vF.g,vF.b));
            c=mix(rauch,ton*ton*vec3(.85,.62,.62),smoothstep(.06,.26,heiss)); c=mix(c,ton*(1.05+m*.8),smoothstep(.26,.58,heiss)); c=mix(c,ton*1.3+vec3(1.5,1.35,1.1),smoothstep(.70,1.,heiss)*(1.-al)); a*=mix(.62,1.,smoothstep(.0,.3,heiss)); }
          else a=pow(max(1.-abs(vU.x),0.),2.)*smoothstep(-1.,-.8,vU.y)*smoothstep(1.,.1,vU.y);
          a*=vF.a; if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-vA.w)); }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=80}neu(e,t,n=1){let r=this.stil;for(r&&((e.glut??0)>=.4||e.form===X.Feuer||e.form===X.Blatt)&&(t=_y(r,t,this.ton,Math.random()<.3),Math.random()<.3&&(this.stil=null,this.beigabe(r,e.x,e.y,(e.z??0)+.05),this.stil=r));this.liste.length>=this.grenze;)this.liste.shift();this.liste.push({z:0,vx:0,vy:0,vz:0,alter:0,dauer:.6,g0:.2,g1:.4,dreh:Math.random()*6.28,vd:0,zug:2,schwer:0,streck:1,glut:0,r:t.r,g:t.g,b:t.b,a:n,...e})}beigabe(e,t,n,r=.1){let i=()=>Math.random()-.5,a={x:t+i()*.3,y:n+i()*.3,z:r,vx:i()*1.6,vy:i()*1.6},o=Math.random()<.5?e.haupt:e.zweite;e.beigabe===`blatt`?this.neu({...a,form:X.Blatt,zug:1.2,schwer:1.2,g0:.17,g1:.12,vd:i()*12,dauer:.55+Math.random()*.4,glut:.35},o,.95):e.beigabe===`schnee`?this.neu({...a,form:X.Weich,zug:1.6,schwer:.9,g0:.11,g1:.05,dauer:.6+Math.random()*.4,glut:.6},o,.9):e.beigabe===`stern`?this.neu({...a,form:X.Funke,streck:1,zug:2.2,g0:.24,g1:.02,dauer:.4+Math.random()*.35,glut:1},o,1):e.beigabe===`rauch`?this.neu({...a,z:r-.4,vy:.9,form:X.Staub,zug:1.5,g0:.22,g1:.75,vd:1.5,dauer:.55,glut:.15},o,.22):e.beigabe===`tropfen`?this.neu({...a,vy:1+Math.random(),form:X.Funke,streck:3,zug:.4,schwer:9,g0:.11,g1:.04,dauer:.5,glut:.7},o,.95):this.neu({...a,vy:a.vy+.8,form:X.Funke,streck:4,zug:1.6,schwer:3,g0:.09,g1:.02,dauer:.45,glut:1},o,1)}schritt(e){let t=0;for(let t=this.liste.length-1;t>=0;t--){let n=this.liste[t];n.alter+=e,n.alter>=n.dauer&&this.liste.splice(t,1)}for(let n of this.liste){let r=Math.exp(-n.zug*e);n.vx*=r,n.vy=n.vy*r-n.schwer*e,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.dreh+=n.vd*e;let i=n.alter/n.dauer,a=n.g0+(n.g1-n.g0)*(1-(1-i)**2.2);this.ort.setXYZW(t,n.x,n.y,n.z,a);let o=n.form===X.Feuer?Math.min(1,(1-i)*3):n.form===X.Staub?(1-i)**1.3*Math.min(1,i*14):1-i*i;this.farbe.setXYZW(t,n.r,n.g,n.b,n.a*o),this.art.setXYZW(t,n.form,n.form===X.Funke?Math.atan2(n.vy,n.vx):n.dreh,n.form===X.Feuer?i:n.streck,n.glut),t++}this.geo.instanceCount=t,this.ort.needsUpdate=this.farbe.needsUpdate=this.art.needsUpdate=!0}staub(e,t,n,r,i=0){let a=new K(1,.56,.34),o=new K(.36,.22,.34);for(let s=0;s<n;s++){let n=i||(s%2?1:-1),c=(.5+Math.random())*r;this.neu({x:e+n*Math.random()*.25,y:t+.08+Math.random()*.1,z:(Math.random()-.35)*.9,vx:n*c*3.4,vy:(.25+Math.random()*.8)*r,vz:(Math.random()-.4)*1.4,form:X.Staub,zug:4.2,dauer:.38+Math.random()*.4,g0:.16,g1:.42+Math.random()*.55*r,vd:(Math.random()-.5)*3},a.clone().lerp(o,Math.random()),.62)}}ring(e,t,n,r=.35,i=1){this.neu({x:e.x,y:e.y,z:e.z,form:X.Ring,g0:n*.25/i,g1:n/i,streck:i,dreh:0,dauer:r,glut:.9},t,i>1?.55:.8)}einschlag(e,t,n,r,i,a,o){let s=new K(3.4,2.9,2.2),c=Math.hypot(r,i)||1,l=Math.atan2(i,r),u=.9+n*2.6;o||this.neu({x:e,y:t,z:.5,form:X.Weich,g0:u*.6,g1:u*.95,dauer:.1,glut:1},a,.55-n*.25);let d=6+Math.round(n*5);for(let r=0;r<d;r++){let i=r/d*6.283+Math.random()*.5,o=3+n*5;this.neu({x:e+Math.cos(i)*u*.34,y:t+Math.sin(i)*u*.34,z:.55,vx:Math.cos(i)*o,vy:Math.sin(i)*o,form:X.Funke,zug:9,streck:7,g0:.08+n*.07,g1:.02,dauer:.16+n*.1,glut:1},r%2?a:s,1)}for(let r=0;r<8+n*26;r++){let r=l+(Math.random()-.5)*1.5,i=(4+n*13)*(.35+Math.random());this.neu({x:e,y:t,z:.3,vx:Math.cos(r)*i,vy:Math.sin(r)*i,vz:(Math.random()-.5)*3,form:X.Funke,zug:3.2,schwer:9,streck:5,g0:.07+n*.05,g1:.02,dauer:.28+Math.random()*.4,glut:1},Math.random()<.3?s:a,1)}if(this.neu({x:e,y:t,z:.4,form:X.Ring,g0:.3,g1:1.4+n*3.4,dreh:0,dauer:.2+n*.12,glut:.9},a,.8),n>.45)for(let n=0;n<7;n++)this.neu({x:e,y:t,z:-.3,vx:r/c*-2+(Math.random()-.5)*5,vy:(Math.random()-.3)*4,form:X.Staub,zug:4,g0:.4,g1:1.5,dauer:.5},new K(1,.6,.42),.5)}feuer(e,t,n,r,i=.6,a=6){this.neu({x:e,y:t,z:-.75,vy:n*.7,form:X.Feuer,zug:3,g0:n*1.2,g1:n*2.8,dauer:i,vd:.4},r,1);for(let o=0;o<a;o++){let s=o/a*6.283+Math.random()*.8,c=n*(2.2+Math.random()*2.6);this.neu({x:e+Math.cos(s)*n*.3,y:t+Math.sin(s)*n*.3,z:-.55-Math.random()*.3,vx:Math.cos(s)*c,vy:Math.sin(s)*c+n*1.1,form:X.Feuer,zug:4,schwer:-1.6,g0:n*.6,g1:n*(1.3+Math.random()*.7),dauer:i*(.65+Math.random()*.5),vd:Math.random()-.5},r,1)}}glut(e,t,n,r,i=1){for(let a=0;a<n;a++){let n=Math.random()*6.283,a=(1+Math.random()*4)*i;this.neu({x:e,y:t,z:(Math.random()-.3)*1.4,vx:Math.cos(n)*a+.8,vy:Math.sin(n)*a+1.6,vz:(Math.random()-.5)*1.5,form:X.Weich,zug:1.5,schwer:-.5-Math.random()*.9,g0:.13+Math.random()*.1,g1:.05,dauer:.8+Math.random()*1.1,glut:1},r,1)}}streifen(e,t,n,r,i=1,a=.2,o=Math.PI/2){this.neu({x:e,y:t,z:.6,form:X.Funke,vx:Math.sin(o)*.001,vy:Math.cos(o)*.001,zug:0,streck:n/.42,g0:.42,g1:.1,dauer:a,glut:1},r,i)}rauswurf(e,t,n,r,i,a){let o=Math.atan2(r,n)-Math.PI/2,s=new K(5,4.6,3.8);for(let[c,l,u,d]of[[.22,i,.9,.85],[.085,s,a?.4:1,.6]])this.neu({x:e+n*7,y:t+r*7,z:.2,form:X.Saeule,dreh:o,streck:c,g0:15,g1:19,dauer:d,glut:1},l,u);for(let a=0;a<3;a++)this.neu({x:e+n*a*1.8,y:t+r*a*1.8,z:.3,form:X.Ring,dreh:0,g0:1,g1:7-a*1.4,dauer:.5+a*.12,glut:.9},i,.8);for(let a=0;a<46;a++){let o=Math.atan2(r,n)+(Math.random()-.5)*1.1,c=6+Math.random()*22;this.neu({x:e,y:t,z:.4,vx:Math.cos(o)*c,vy:Math.sin(o)*c,form:X.Funke,zug:2,schwer:5,streck:6,g0:.17,g1:.03,dauer:.5+Math.random()*.6,glut:1},a%3?i:s,1)}}scherben(e,t,n){for(let r=0;r<34;r++){let i=r/34*6.283+Math.random()*.3,a=4+Math.random()*7;this.neu({x:e+Math.cos(i)*.8,y:t+Math.sin(i)*.9,z:.3,vx:Math.cos(i)*a,vy:Math.sin(i)*a+2,vz:(Math.random()-.5)*4,form:X.Funke,zug:2.4,schwer:13,streck:2.2,g0:.2,g1:.06,dauer:.55+Math.random()*.5,glut:1},n,1)}this.neu({x:e,y:t,z:.4,form:X.Ring,dreh:0,g0:1.2,g1:6,dauer:.42,glut:.9},n,.9)}funken(e,t,n,r,i=5){for(let a=0;a<n;a++){let n=Math.random()*6.28,a=i*(.4+Math.random());this.neu({x:e,y:t,z:.2,vx:Math.cos(n)*a,vy:Math.sin(n)*a,vz:(Math.random()-.5)*a*.4,form:X.Funke,zug:3.5,schwer:7,streck:5,g0:.09,g1:.02,dauer:.3+Math.random()*.3,glut:1},r,1)}}};function a2(e){let t=new wd(1,1),n=new hm;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),n.setAttribute(`uv`,t.getAttribute(`uv`));let r=new Float32Array(e*4);for(let e=0;e<r.length;e++)r[e]=Math.random();n.setAttribute(`aD`,new pl(r,4)),n.instanceCount=e;let i=new Cc(n,new cf({...r2,uniforms:{uZeit:Y.uZeit,uWeg:Y.uWeg},vertexShader:`attribute vec4 aD; varying vec2 vU; varying vec4 vF; varying float vArt; uniform float uZeit,uWeg;
      void main(){ vU=uv*2.-1.; vArt=step(.42,aD.w); float v=mix(.5,1.3,aD.y);
        vec3 p; p.x=mod(aD.x*38.+uWeg*v,38.)-19.; p.z=mix(-7.,4.6,aD.z);
        p.y=mod(aD.y*61.+aD.x*13.-uZeit*mix(.10,.42,aD.w)*vArt+uZeit*.12*(1.-vArt),14.)-3.5+sin(uZeit*2.3*v+aD.x*40.)*.45;
        p.z+=sin(uZeit*.9+aD.y*30.)*.5;
        float t=uZeit*(1.5+aD.x*3.)+aD.z*50.; float flach=abs(cos(t*.8))*.85+.15; vec2 q=position.xy*vec2(1.,flach); float c=cos(t),s=sin(t); q=mat2(c,s,-s,c)*q;
        float gr=mix(mix(.025,.055,aD.y),mix(.09,.19,aD.x),vArt);
        vec3 bl=aD.x<.35?vec3(1.4,.30,.38):aD.x<.6?vec3(1.6,.70,.16):aD.x<.8?vec3(.35,.45,.12):vec3(1.4,.95,.85);
        vF=mix(vec4(3.2,1.9,.8,.75*(.5+.5*sin(uZeit*2.+aD.x*90.))),vec4(bl*(.45+.6*flach),1.),vArt);
        vF.a*=smoothstep(-19.,-15.,p.x)*smoothstep(19.,15.,p.x);
        vec4 e=viewMatrix*vec4(p,1.); e.xy+=q*gr; gl_Position=projectionMatrix*e; }`,fragmentShader:`varying vec2 vU; varying vec4 vF; varying float vArt;
      void main(){ float a=vArt>.5?smoothstep(0.,.2,(1.-vU.x*vU.x)*.62-abs(vU.y)):pow(max(1.-length(vU),0.),2.); a*=vF.a; if(a<.01) discard; gl_FragColor=vec4(vF.rgb*a,a*step(.5,vArt)); }`}));return i.frustumCulled=!1,i.renderOrder=75,i}function o2(e,t){[t,26+(t>>3)].forEach((t,n)=>{e.children[n].geometry.instanceCount=t})}function s2(e){let t=new ua,n={uZeit:Y.uZeit,uBoe:Y.uBoe},r=(e,r,i,a)=>{let o=new hm,s=new Float32Array(r*4);o.index=e.index,o.setAttribute(`position`,e.getAttribute(`position`)),o.setAttribute(`uv`,e.getAttribute(`uv`));for(let e=0;e<s.length;e++)s[e]=Math.random();o.setAttribute(`aD`,new pl(s,4)),o.instanceCount=r;let c=new Cc(o,new cf({...r2,uniforms:n,vertexShader:i,fragmentShader:a}));c.frustumCulled=!1,c.renderOrder=76,t.add(c)},i=`attribute vec4 aD; varying vec2 vU; varying float vA; varying vec3 vC; uniform float uZeit,uBoe;`;return r(new wd(1,1),e,`${i}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(24.,36.,aD.y); vec2 d=normalize(vec2(r,-.34-.12*aD.w));
      float z=mix(-9.,5.,aD.z); float x=mod(aD.x*52.+uZeit*v,52.)-26.; float y=mod(aD.w*19.-uZeit*v*.38,19.)-6.;
      vec4 e=viewMatrix*vec4(x*r,y,z,1.); float l=mix(.7,1.9,aD.y); e.xy+=d*position.x*l+vec2(-d.y,d.x)*position.y*.032;
      vA=smoothstep(.15+.6*aD.x,.4+.6*aD.x,st)*mix(.28,.70,aD.y); vC=vec3(.85,1.15,1.75); gl_Position=projectionMatrix*e; }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*smoothstep(-1.,.8,vU.x)*smoothstep(1.,.85,vU.x)*vA; gl_FragColor=vec4(vC*a,a*.35); }`),r(new wd(1,1),26+(e>>3),`${i}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(10.,17.,aD.y); float w=mod(aD.x*40.+uZeit*v,40.);
      vec3 p=vec3((w-20.)*r, mix(-1.,8.5,aD.w)+sin(w*.5+aD.z*30.)*.8+sin(w*1.3+aD.x*9.)*.25, mix(-5.,3.4,aD.z));
      float t=uZeit*(7.+aD.x*8.)+aD.z*50., f=abs(cos(t*.8))*.8+.2, c=cos(t), s=sin(t); vec2 q=mat2(c,s,-s,c)*(position.xy*vec2(1.25,f));
      vA=smoothstep(.1+.5*aD.y,.3+.5*aD.y,st)*smoothstep(0.,3.,w)*smoothstep(40.,37.,w);
      vC=(aD.x<.4?vec3(.95,.30,.10):aD.x<.7?vec3(1.15,.62,.12):vec3(.30,.42,.12))*(.45+.7*f);
      vec4 e=viewMatrix*vec4(p,1.); e.xy+=q*mix(.16,.34,aD.y); gl_Position=projectionMatrix*e; }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=smoothstep(0.,.15,(1.-vU.x*vU.x)*.62-abs(vU.y))*vA; if(a<.01) discard; float rippe=1.-.35*smoothstep(.08,.0,abs(vU.y)); gl_FragColor=vec4(vC*rippe*a,a); }`),r(new wd(1,1,40,1),9,`${i}
    vec2 bahn(float s,float l){ float a=smoothstep(.45,.80,s)*6.2832*step(.35,aD.y); float r=.30+.35*aD.x; return vec2(s*l+sin(a)*r,(1.-cos(a))*r+sin(s*5.+aD.z*20.)*.22); }
    void main(){ float r=sign(uBoe), st=abs(uBoe); float takt=uZeit*mix(.55,.9,aD.w)+aD.x*7.; float lauf=fract(takt), nr=floor(takt); float h=fract(sin(nr*12.9+aD.y*78.)*4375.5);
      float s=uv.x, l=mix(4.5,8.,aD.w); vec2 p=bahn(s,l), n=normalize(bahn(s+.01,l)-p); n=vec2(-n.y,n.x);
      vec3 w=vec3((mix(-19.,12.,fract(h*7.3))+lauf*5.)*r+p.x*r, mix(-.6,7.5,h)+p.y, -1.4); w.xy+=vec2(n.x*r,n.y)*position.y*.075*sin(s*3.1416);
      vU=vec2(s,uv.y*2.-1.); float k=lauf*1.7; vA=smoothstep(k-.75,k-.25,s)*smoothstep(k,k-.08,s)*smoothstep(.3,.8,st); vC=vec3(1.05,1.15,1.5);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*vA*.62; gl_FragColor=vec4(vC*a,a*.5); }`),t}function c2(e,t){let n=new wd(1,1),r=new hm;r.index=n.index,r.setAttribute(`position`,n.getAttribute(`position`)),r.setAttribute(`uv`,n.getAttribute(`uv`));let i=[],a=[...e].sort((e,t)=>e.z-t.z);for(let e of a)for(let n=0;n<t;n++)i.push(e.x,e.y,e.z,n/t+e.x*7.3%1);r.setAttribute(`aO`,new pl(new Float32Array(i),4)),r.instanceCount=i.length/4;let o=new Cc(r,new cf({...r2,uniforms:{uZeit:Y.uZeit,uBoe:Y.uBoe,uPinsel:Y.uPinsel,uDunstWarm:Y.uDunstWarm,uDunstKalt:Y.uDunstKalt},vertexShader:`attribute vec4 aO; varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform float uZeit,uBoe;
      void main(){ float gr=clamp(-aO.z*.045,.42,2.6); float l=fract(aO.w+uZeit*.085); vU=uv*2.-1.; vS=aO.w; 
        vec3 p=aO.xyz; p.y+=l*4.2*gr; p.x+=(l*l*4.6+sin(l*7.+aO.x+uZeit*.4)*.28*l+uBoe*l*5.5)*gr; p.y-=abs(uBoe)*l*2.6*gr; 
        vA=smoothstep(0.,.12,l)*pow(1.-l,1.4); vW=clamp(.5-p.x*.012,0.,1.);
        vec4 e=viewMatrix*vec4(p,1.); e.xy+=position.xy*mix(.35,2.7,pow(l,.75))*gr; gl_Position=projectionMatrix*e; }`,fragmentShader:`varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform sampler2D uPinsel; uniform vec3 uDunstWarm,uDunstKalt;
      void main(){ float n=texture2D(uPinsel,vU*.17+vS*1.7).r; float d=length(vU)+(n-.5)*1.25; float a=smoothstep(.95,.1,d)*vA*.40; if(a<.004) discard;
        float li=smoothstep(.5,-.7,vU.x*.8-vU.y*.55+(n-.5)*1.4); vec3 c=mix(vec3(.12,.09,.22),mix(vec3(.62,.27,.27),uDunstWarm*1.2,vW),li); gl_FragColor=vec4(c*a,a); }`}));return o.frustumCulled=!1,o.renderOrder=60,o}var l2=`
attribute vec4 aDaten;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
uniform float uZeit; uniform float uWind; uniform float uBoe;
#ifdef FARBPLAETZE
uniform vec3 uPlaetze[FARBPLAETZE];
#endif
#include <common>
#include <skinning_pars_vertex>
#ifdef WAFFE
  uniform mat4 uWaffeM; uniform vec2 uWaffenkn; varying vec4 vWaffe;
#endif
void main() {
  vFarbe = color.rgb;
  #ifdef FARBPLAETZE
    // Entwürfe in der Dia-Show: Die Punkte tragen nur die Nummer ihres Farbplatzes und eine Helligkeit
    // (Blau genau 0). Haut und Haare tragen echte Farben.
    if (color.b < 0.004) vFarbe = uPlaetze[int(color.r * 16.0)] * color.g * 2.0;
  #endif
  vWerte = vec2(uv.x, 1.0 - uv.y);
  vRuhe = position;
  #ifdef WAFFE
    // Ort im Raum des Waffenknochens und wie fest der Punkt an der Waffe hängt
    #ifdef USE_SKINNING
      vWaffe = vec4((uWaffeM * vec4(position, 1.0)).xyz, dot(skinWeight, step(uWaffenkn.x - 0.5, skinIndex) * step(skinIndex, vec4(uWaffenkn.y + 0.5))));
    #else
      vWaffe = vec4(0.0);
    #endif
  #endif
  vFenster = fract(dot(color.rgb, vec3(391.7, 723.1, 1187.9)));
  vDaten = vec4(0.0);
  vec3 objectNormal = normal;
  #include <skinbase_vertex>
  #ifdef USE_SKINNING
    #include <skinnormal_vertex>
  #endif
  vec3 transformed = position;
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix;
    #if defined(ART_STADT) || defined(ART_VOGEL)
      vDaten = aDaten;
    #endif
  #endif
  #ifdef ART_VOGEL
    float schlag = sin(uZeit * aDaten.x + aDaten.y) * aDaten.z;
    transformed.y += abs(transformed.z) * schlag * 1.1;
    transformed.z *= mix(0.22, 1.0, min(1.0, aDaten.z * 1.6));
  #endif
  vec4 w = M * vec4(transformed, 1.0);
  #ifdef ART_LAUB
    float ph = dot(w.xyz, vec3(1.7, 2.3, 1.1));
    float boe = 0.6 + 0.4 * sin(uZeit * 0.7 - w.x * 0.35);
    w.xyz += vec3(sin(uZeit * 2.1 + ph) + 0.5 * sin(uZeit * 5.3 + ph * 2.0), 0.45 * sin(uZeit * 2.7 + ph * 1.3), 0.6 * cos(uZeit * 1.9 + ph)) * 0.045 * abs(uWind) * boe * (2.0 - abs(uBoe) * 0.8);
    w.x += 0.05 * uWind * boe + uBoe * (0.19 + 0.07 * sin(uZeit * 6.0 + ph * 0.6));
    w.y -= abs(uBoe) * 0.05;
  #endif
  #ifdef ART_STOFF
    float tief = -position.y;
    float phs = uZeit * 2.4 + modelMatrix[3].x * 1.9;
    float well = sin(phs - tief * 3.2 + position.x * 2.2) + 0.45 * sin(phs * 2.1 - tief * 5.0 - position.x * 3.0);
    w.z += well * tief * 0.16 * (0.4 + abs(uWind) * (1.0 - 0.4 * abs(uBoe))) + tief * tief * 0.12 * abs(uWind);
    w.x += tief * tief * 0.30 * uWind * (1.0 + 0.4 * sin(uZeit * 0.9 + modelMatrix[3].x));
    // Im Sturm steht die Wäsche fast waagerecht und knattert
    w.x += uBoe * tief * (0.42 + 0.10 * sin(uZeit * 13.0 + position.x * 4.0 - tief * 5.0));
    w.y += abs(uBoe) * tief * (0.36 + 0.10 * sin(uZeit * 11.0 - tief * 6.0 + modelMatrix[3].x));
    objectNormal = normalize(vec3(-0.35 * cos(phs - tief * 3.2 + position.x * 2.2), 0.25 * cos(phs - tief * 3.2), 1.0));
  #endif
  vWelt = w.xyz;
  vN = normalize(mat3(M) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,u2=`
precision highp sampler2DShadow;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
#ifdef METALL
  uniform float uGlut; uniform vec3 uLaufOrt, uLaufRichtung;
#endif
#ifdef WAFFE
  uniform vec3 uWaffe; varying vec4 vWaffe;
#endif
uniform float uZeit, uBlitz, uBoe, uNass, uOrt, uGrau; uniform vec3 uStrahl, uSonne, uSonneHimmel, uSonnenfarbe, uHimmelslicht, uBodenlicht, uRand, uDunstWarm, uDunstKalt;
uniform sampler2D uPinsel;
uniform float uTreffer;
${Sy}
#ifndef ART_STADT
uniform vec4 uKnall[3]; uniform vec3 uKnallfarbe[3];
#endif
#ifdef ART_FIGUR
uniform vec3 uKante;
#endif
#ifndef ART_STADT
uniform sampler2DShadow uSchattenFest, uSchattenNah; uniform mat4 uSchattenFestM, uSchattenNahM; uniform vec2 uSchattenPixel;
float schattenprobe(sampler2DShadow s, mat4 m, vec3 p, float px, float bias) {
  vec3 q = (m * vec4(p, 1.0)).xyz;
  if (q.x < 0.002 || q.x > 0.998 || q.y < 0.002 || q.y > 0.998 || q.z > 1.0) return 1.0;
  q.z -= bias;
  #if SCHATTEN > 2
    // 4 x 4 Proben: breite, samtige Ränder
    float s16 = 0.0;
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) s16 += texture(s, q + vec3((float(i) - 1.5) * px * 1.5, (float(j) - 1.5) * px * 1.5, 0.0));
    return s16 * 0.0625;
  #elif SCHATTEN > 1
    // 3 x 3 Proben mit Gewicht zur Mitte: weiche, ruhige Schattenränder
    vec3 x = vec3(px * 1.35, 0., 0.), y = vec3(0., px * 1.35, 0.);
    return 0.25 * texture(s, q) + 0.125 * (texture(s, q + x) + texture(s, q - x) + texture(s, q + y) + texture(s, q - y))
      + 0.0625 * (texture(s, q + x + y) + texture(s, q + x - y) + texture(s, q - x + y) + texture(s, q - x - y));
  #elif SCHATTEN < 1
    vec3 x = vec3(px * .6, px * .6, 0.);
    return 0.5 * (texture(s, q + x) + texture(s, q - x));
  #else
    vec3 x = vec3(px * .85, px * .85, 0.), y = vec3(px * .85, -px * .85, 0.);
    return 0.25 * (texture(s, q + x) + texture(s, q - x) + texture(s, q + y) + texture(s, q - y));
  #endif
}
#endif
// Wie hell das Leuchtfeuer hier gerade ist. Drei Strahlen: Kosinus des dreifachen Winkels
float leuchtfeuer(vec3 p) {
  vec2 d = p.xz - vec2(0.0, -5.0); float weg = length(d); float k = dot(d / (weg + 0.01), uStrahl.xy);
  k = max(0.0, 4.0 * k * k * k - 3.0 * k); k *= k; k *= k; k *= k;
  float h = (p.y - 7.4) * 0.13;
  return k * uStrahl.z * exp(-h * h) * smoothstep(1.5, 4.0, weg);
}
float h1(vec3 p) { return fract(sin(dot(p, vec3(12.989, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 N = normalize(vN);
  #ifdef BEIDSEITIG
    if (!gl_FrontFacing) N = -N;
  #endif
  vec3 V = normalize(cameraPosition - vWelt);
  // Pinselstrich auf der jeweils größten Seite
  vec3 a = abs(N);
  #ifdef ART_FIGUR
    vec2 puv = vRuhe.xy * vec2(1.5, 1.1) + vRuhe.z * 0.7;
  #else
    vec2 puv = (a.y > a.x && a.y > a.z) ? vWelt.xz * vec2(0.5, 0.22) : (a.x > a.z ? vWelt.zy : vWelt.xy) * 0.36;
  #endif
  #ifdef ART_STADT
    puv *= 0.45;
  #endif
  float strich = texture2D(uPinsel, puv).r - 0.5;
  float ao = vWerte.x;
  float mat = vWerte.y;
  #ifdef ART_FIGUR
    vec3 basis = vFarbe * (1.0 + strich * 0.30);
  #else
    vec3 basis = vFarbe * (1.0 + strich * 0.62);
  #endif
  #ifdef ART_LAUB
    basis *= vec3(0.66, 0.74, 0.70);
  #endif
  #ifdef ART_STOFF
    basis *= vec3(0.50, 0.50, 0.56);
  #endif

  #ifdef ART_FEST
    // Mondboden: unzählige kleine Krater und Körnung statt Pinselstrichen
    float bunt = max(vFarbe.r, max(vFarbe.g, vFarbe.b)) - min(vFarbe.r, min(vFarbe.g, vFarbe.b));
    if (uGrau > 0.5 && bunt < 0.05) {
      bool flach = N.y > 0.55, quer = !flach && abs(N.x) > abs(N.z); vec2 q = flach ? vWelt.xz : quer ? vWelt.zy : vWelt.xy; vec2 kipp = vec2(0.0); float hell = 1.0, weg = length(cameraPosition - vWelt);
      // Jede Lage ist anders gedreht, die meisten Zellen bleiben leer, und wenige große stehen neben vielen winzigen. Sonst sähe es aus wie Tapete
      float dicht = smoothstep(0.38, 0.62, texture2D(uPinsel, q * 0.043 + 0.17).r);
      for (int i = 0; i < 3; i++) {
        float g = i == 0 ? 0.36 : i == 1 ? 0.95 : 2.7, nah = i == 0 ? 1.0 : smoothstep(i == 1 ? 95.0 : 40.0, i == 1 ? 45.0 : 18.0, weg), dreh = 0.5 + float(i) * 1.1;
        mat2 M = mat2(cos(dreh), sin(dreh), -sin(dreh), cos(dreh)); vec2 o = M * q * g + float(i) * 13.7, z = floor(o), f = o - z;
        float w = h1(vec3(z, float(i))), r = 0.06 + 0.32 * pow(h1(vec3(z, 5.0)), 1.9), alt = 0.30 + 0.70 * h1(vec3(z, 7.0));
        vec2 m = vec2(h1(vec3(z, 2.0)), h1(vec3(z, 3.0))) * (1.0 - 2.5 * r) + 1.25 * r, d = f - m; float ri = atan(d.y, d.x);
        // Kein Krater ist ganz rund, und alte sind flach und verwaschen
        float l = length(d) / (r * (1.0 + 0.09 * sin(ri * 2.0 + w * 40.0) + 0.05 * sin(ri * 5.0 + w * 90.0)));
        if (w < mix(0.34, 0.74, dicht) && l < 1.2) {
          float innen = smoothstep(0.12, 0.55, l) * smoothstep(1.02, 0.78, l), rand = smoothstep(0.84, 1.0, l) * smoothstep(1.2, 1.04, l);
          kipp += (d * M) / (r * max(l, 0.05)) * (rand * 0.55 - innen * 0.95) * nah * alt; hell *= 1.0 + nah * alt * (rand * 0.22 - smoothstep(0.95, 0.30, l) * 0.26);
        }
      }
      float korn = texture2D(uPinsel, q * 1.9).g - 0.5, korn2 = h1(vec3(floor(q * 34.0), 1.0)) - 0.5;
      basis = vFarbe * hell * (1.0 + korn * 0.34 + korn2 * 0.16 * smoothstep(26.0, 10.0, weg)); strich *= 0.22;
      // Eine Kraterwand neigt sich zur Mitte: Die zur Sonne gewandte Seite leuchtet, die andere liegt im Schatten
      N = normalize(N + (flach ? vec3(kipp.x, 0.0, kipp.y) : quer ? vec3(0.0, kipp.y, kipp.x) : vec3(kipp, 0.0)) * 0.95);
    } else if (uGrau > 0.5) {
      // Spielzeug: lackiert und satt, die weiße Sonne bleicht es sonst aus
      basis = vFarbe * (1.0 + strich * 0.22); basis = max(vec3(0.0), mix(vec3(dot(basis, vec3(0.30, 0.59, 0.11))), basis, 1.22)) * 0.86; strich *= 0.35;
    }
  #endif

  #if defined(FARBPLAETZE) || defined(METALL)
    // Panzerfugen: schmale Linien in unregelmäßigen Abständen, dazu kleine Wartungsklappen
    if (mat > 0.25 && mat < 0.75) {
      vec3 g = abs(vRuhe); vec2 q = a.x > a.y ? vRuhe.zy : vec2(vRuhe.y, g.x); if (a.x > 0.55) q = vRuhe.zy;
      vec2 z = q * vec2(9.0, 7.0); z.x += floor(z.y) * 0.37; vec2 zelle = floor(z), f = fract(z), fw = fwidth(z) + 0.012;
      float w = h1(vec3(zelle, 3.0)), fuge = 1.0;
      if (w > 0.62) fuge *= smoothstep(0.0, fw.y * 1.6, abs(f.y - 0.5 * w));
      if (w < 0.07) { vec2 k = abs(f - 0.5) - vec2(0.24, 0.16); float r = max(k.x, k.y); fuge *= smoothstep(0.0, max(fw.x, fw.y) * 1.6, abs(r)); basis *= r < 0.0 ? 0.86 : 1.0; }
      basis *= mix(1.0, 0.55, (1.0 - fuge) * smoothstep(0.35, 0.10, max(fw.x, fw.y))) * (0.94 + 0.12 * w);
    }
  #endif

  float ndl = dot(N, uSonne);
  #if defined(ART_LAUB) || defined(ART_STOFF)
    float durch = max(0.0, dot(-V, normalize(uSonneHimmel + vec3(0., .3, 0.))));
    ndl = mix(abs(ndl), 0.55, 0.35);
  #endif
  // Auf Figuren bleibt die Grenze zwischen Licht und Schatten glatt, sonst wirkt sie gestrichelt
  #ifdef ART_FIGUR
    float licht = smoothstep(-0.16, 0.66, ndl + strich * 0.10);
  #else
    float licht = smoothstep(-0.12, 0.62, ndl + strich * 0.55);
  #endif
  #ifndef ART_STADT
    vec3 sp = vWelt + N * 0.035;
    float sch = schattenprobe(uSchattenFest, uSchattenFestM, sp, uSchattenPixel.x, 0.0012);
    #ifndef ART_FIGUR
      sch = min(sch, schattenprobe(uSchattenNah, uSchattenNahM, sp, uSchattenPixel.y, 0.0012));
    #else
      sch = mix(1.0, sch, 0.62);
    #endif
    licht *= sch;
  #endif
  #ifdef ART_STADT
    // Die Stadt versinkt schon im Schatten, nur Giebel und Firste fangen noch Licht
    licht *= mix(0.10, 0.62, smoothstep(-6.0, 9.0, vWelt.y)) * mix(1.0, 0.55, smoothstep(-30.0, 40.0, vWelt.x));
  #endif
  vec3 schattenton = mix(mix(vec3(0.30, 0.17, 0.42), vec3(0.24), uGrau), vec3(1.0), smoothstep(0.0, 0.95, ao));
  #ifdef ART_FEST
    // Mond: Die Sonne steht tief, Hügel und Kraterränder werfen lange harte Schatten über das Gelände. Nur auf Gestein, hinter der Kampffläche
    if (uGrau > 0.9 && vWelt.z < -5.5) {
      float grauton = smoothstep(0.10, 0.04, max(basis.r, max(basis.g, basis.b)) - min(basis.r, min(basis.g, basis.b)));
      vec2 lang = vec2(vWelt.x * 0.80 + vWelt.z * 0.60, vWelt.z * 0.80 - vWelt.x * 0.60);
      float wurf = texture2D(uPinsel, lang * vec2(0.0075, 0.0125) + 0.21).r * 0.88 + texture2D(uPinsel, lang * vec2(0.045, 0.06)).r * 0.12;
      licht *= 1.0 - 0.88 * grauton * smoothstep(0.485, 0.525, wurf) * smoothstep(-5.5, -8.0, vWelt.z);
    }
  #endif
  float hoch = N.y * 0.5 + 0.5;
  vec3 umgebung = mix(uBodenlicht, uHimmelslicht, hoch) * schattenton;
  umgebung += vec3(0.8, 0.9, 1.6) * uBlitz * (0.25 + 0.5 * hoch) * ao;
  vec3 c = basis * (uSonnenfarbe * licht * mix(0.55, 1.0, ao) + umgebung);
  #if defined(ART_LAUB)
    c += basis * uSonnenfarbe * vec3(0.9, 1.0, 0.35) * pow(durch, 2.0) * 0.40 * ao;
  #endif
  #if defined(ART_STOFF)
    c += basis * uSonnenfarbe * pow(durch, 2.0) * 0.22;
  #endif

  #ifndef ART_STADT
    // Warmer Schein aus dem Gewächshaus und von den Lichterketten
    float ls = 0.0;
    if (uOrt < 0.5) {
      vec3 gh = vWelt - vec3(-4.2, 1.0, -2.3);
      c += basis * vec3(1.9, 0.78, 0.20) * exp(-dot(gh, gh) * 0.22) * (0.4 + 0.6 * ao);
      c += basis * vec3(0.55, 0.24, 0.07) * smoothstep(2.5, 6.0, vWelt.y) * smoothstep(4.0, 0.0, abs(vWelt.z + 1.4)) * ao;
    } else if (uGrau < 0.25) {
      // Laternen auf den Klippen, Onnos Tür und Fenster. Links und rechts stehen sie gleich
      vec3 s = vec3(abs(vWelt.x), vWelt.yz), l1 = s - vec3(3.91, 1.43, -1.55), l2 = s - vec3(7.45, 2.28, -1.5), l3 = vWelt - vec3(-0.6, 1.6, -2.3);
      float fl = 0.92 + 0.08 * sin(uZeit * 6.0 + vWelt.x) * sin(uZeit * 2.7);
      c += basis * vec3(2.9, 1.18, 0.30) * (exp(-dot(l1, l1) * 0.36) + exp(-dot(l2, l2) * 0.36) + 0.85 * exp(-dot(l3, l3) * 0.17)) * fl * (0.4 + 0.6 * ao);
      ls = leuchtfeuer(vWelt);
      c += basis * vec3(3.1, 1.85, 0.72) * ls * (0.55 + 0.45 * max(0.0, dot(N, normalize(vec3(0.0, 7.4, -5.0) - vWelt)))) * ao;
    } else if (uGrau > 0.5) {
      // Traummond: Pilzlampen am hinteren Rand der Flächen, links und rechts gleich, und der Schimmer der Lichterkette
      vec3 s = vec3(abs(vWelt.x), vWelt.yz), l1 = s - vec3(4.55, 0.95, -3.7), l2 = s - vec3(11.35, 1.65, -3.7);
      float fl = 0.96 + 0.04 * sin(uZeit * 2.1 + vWelt.x * 0.3);
      c += basis * vec3(3.4, 1.55, 0.50) * (exp(-dot(l1, l1) * 0.30) + exp(-dot(l2, l2) * 0.30)) * fl * (0.35 + 0.65 * ao);
      // Erdlicht: Die blaue Erde hellt auf, was die Sonne nicht trifft. Sonst wären die Schatten nur schwarz
      c += basis * vec3(0.13, 0.30, 0.74) * (1.0 - clamp(licht, 0.0, 1.0)) * (0.25 + 0.75 * max(0.0, dot(N, normalize(vec3(0.25, 0.55, 0.80))))) * (0.30 + 0.70 * ao);
      c += basis * vec3(0.55, 0.34, 0.26) * exp(-(vWelt.z + 4.75) * (vWelt.z + 4.75) * 0.22) * smoothstep(-2.0, 0.6, vWelt.y) * smoothstep(13.5, 11.0, s.x) * ao;
    }
  #endif

  #ifndef ART_STADT
    // Treffer und Explosionen beleuchten für einen Augenblick alles ringsum
    for (int i = 0; i < 3; i++) if (uKnall[i].w > 0.0) {
      vec3 hin = uKnall[i].xyz - vWelt; float weg2 = dot(hin, hin);
      #if defined(ART_LAUB) || defined(ART_STOFF)
        float trifft = 0.65;
      #else
        float trifft = 0.25 + 0.75 * max(0.0, dot(N, hin / sqrt(weg2 + 0.01)));
      #endif
      c += (basis + 0.03) * uKnallfarbe[i] * (uKnall[i].w * trifft / (1.0 + weg2 * 0.55)) * mix(0.4, 1.0, ao);
    }
  #endif

  // Heller Rand gegen den Hintergrund
  float rand = clamp(1.0 - dot(N, V), 0.0, 1.0);   // nie unter null, sonst rechnen manche Handys schwarze Punkte
  float zurSonne = smoothstep(-0.5, 0.7, dot(N, normalize(vec3(-0.75, 0.55, -0.35))));
  #ifdef ART_FIGUR
    c = c * 1.12 + basis * mix(vec3(0.46, 0.38, 0.42), vec3(0.62, 0.50, 0.40), uOrt);
    float r = smoothstep(0.52, 0.86, rand + strich * 0.12);
    c += (uRand * zurSonne * 0.95 + uKante * (1.0 - zurSonne)) * r * mix(0.35, 1.0, ao) * (0.30 + basis * 0.55);
  #elif !defined(ART_STADT)
    c += uRand * basis * zurSonne * pow(rand, 3.0) * 0.55 * ao;
  #endif

  #if !defined(ART_FIGUR) && !defined(ART_STADT)
    // Alles hinter der Kampffläche tritt zurück, damit die Figuren vorn klar bleiben
    float hinten = smoothstep(-1.0, -2.4, vWelt.z);
    c = mix(c, c * mix(vec3(0.58, 0.55, 0.80), vec3(0.80), uGrau), hinten * (mat > 0.75 ? 0.0 : 1.0));
    // Auf dem Mond gibt es keinen Dunst, der die Ferne staffelt. Das Licht übernimmt das: Mulden versinken im Blau, Kuppen fangen die Sonne
    if (uGrau > 0.9 && mat < 0.75) {
      float weit = smoothstep(-7.0, -34.0, vWelt.z), kuppe = smoothstep(-1.5, 5.5, vWelt.y + strich * 1.2);
      c *= mix(vec3(1.0), mix(vec3(0.34, 0.40, 0.62), vec3(1.12, 1.06, 0.98), kuppe), weit);
    }
  #endif

  #if defined(ART_LAUB)
    // Wachsglanz auf den Blättern, nach dem Regen funkeln sie
    c += uSonnenfarbe * pow(max(dot(N, normalize(uSonne + V)), 0.0), mix(18.0, 46.0, uNass)) * (0.10 + 0.55 * uNass) * licht * ao;
  #endif
  #ifdef ART_FEST
    // Geöltes Holz schimmert im Gegenlicht. Im Regen wird es dunkel und spiegelt den Himmel, zuerst in den Pfützen.
    if (uGrau < 0.5 && N.y > 0.6 && vWelt.z > -4.0 && mat < 0.25) {
      float nass = 0.0;
      vec2 kraus = vec2(0.0);
      if (uNass > 0.01) {
      float senke = texture2D(uPinsel, vWelt.xz * vec2(0.085, 0.16) + 0.37).r + 0.35 * strich;
      nass = uNass * smoothstep(0.66 - 0.23 * uNass, 0.74 - 0.21 * uNass, senke);
      kraus = vec2(texture2D(uPinsel, vWelt.xz * 0.55 + uZeit * vec2(0.05, 0.03)).r, texture2D(uPinsel, vWelt.zx * 0.62 - uZeit * vec2(0.04, 0.06)).r) - 0.5;
      }
      vec3 Nn = normalize(N + vec3(kraus.x, 0.0, kraus.y) * mix(strich * 0.5, 0.16 + 0.30 * abs(uBoe), nass));
      vec3 R = reflect(-V, Nn);
      float so = max(dot(R, uSonneHimmel), 0.0), fr = 0.08 + 0.62 * pow(1.0 - max(dot(Nn, V), 0.0), 4.0);
      vec3 himmel = (uOrt < 0.5 ? mix(vec3(0.30, 0.16, 0.42), vec3(0.95, 0.42, 0.26), pow(so, 5.0)) : mix(vec3(0.06, 0.12, 0.26), vec3(0.30, 0.48, 0.80), pow(so, 5.0)) + vec3(1.5, 0.8, 0.28) * ls) + uSonnenfarbe * (pow(so, 40.0) * 0.6 + pow(so, 200.0) * 2.5);
      if (uOrt < 0.5) himmel *= mix(1.0, 0.35, smoothstep(0.55, 0.0, R.y) * smoothstep(2.0, 0.0, abs(vWelt.x + R.x * 3.0 + 4.2)));
      if (uOrt < 0.5 && uNass > 0.01) {
        // Die Lichterketten ziehen auf den nassen Dielen lange warme Streifen, die Wellen zerreißen sie
        float px = vWelt.x + R.x / max(-R.z, 0.2) * max(vWelt.z + 1.42, 0.0) + kraus.x * 0.9;
        float birne = pow(0.5 + 0.5 * cos(px * 6.2832 / 0.86), 5.0) * smoothstep(6.9, 6.0, abs(px));
        himmel += vec3(5.2, 2.2, 0.55) * birne * exp(-abs(vWelt.z + 0.6) * 0.42) * (0.35 + 1.3 * abs(kraus.y)) * uNass;
      }
      c *= 1.0 - uNass * (0.36 + 0.26 * smoothstep(0.0, 0.5, nass));
      c += himmel * fr * mix(0.10 * (0.5 + strich) + 0.12 * uNass, 0.95, nass) * mix(0.45, 1.0, sch) * ao;
    }
  #endif
  #ifdef ART_FIGUR
    // Feiner Flaum auf Stoff und Haar: ein samtiger Schein, wo die Fläche wegkippt
    if (mat < 0.25) c += (basis * 0.75 + 0.02) * mix(uHimmelslicht * 1.6, uSonnenfarbe * 0.75, zurSonne) * pow(rand, 2.2) * 0.55 * ao;
  #endif
  if (mat > 0.25 && mat < 0.75) {
    vec3 H = normalize(uSonne + V);
    float g = pow(max(dot(N, H), 0.0), 42.0);
    #if defined(FARBPLAETZE) || defined(METALL)
      // Blankes Metall: fast kein eigenes Licht, dafür spiegelt es Lampe, Himmel, Horizont und dunklen Boden, längs gebürstet
      vec3 S = reflect(-V, normalize(N + vec3(0.0, strich * 0.10, 0.0)));
      vec3 e = mix(vec3(0.10, 0.09, 0.12), vec3(0.62, 0.70, 0.86), smoothstep(-0.05, 0.85, S.y)) * mix(0.30, 1.0, smoothstep(-0.30, 0.04, S.y));
      e += vec3(2.3, 1.85, 1.4) * smoothstep(0.62, 0.90, dot(S, normalize(vec3(-0.62, 0.42, 0.66))));
      e += vec3(0.55, 0.85, 1.15) * smoothstep(0.70, 0.93, dot(S, normalize(vec3(0.86, 0.18, 0.42))));
      e += uDunstWarm * 0.7 * smoothstep(0.22, 0.0, abs(S.y - 0.04));
      float fr = pow(rand, 4.0);
      #ifdef METALL
        // Im Kampf heller gebürstet, sonst verschwindet er vor dunklem Hintergrund
        basis = basis * 1.28 + vec3(0.012, 0.015, 0.020);
        e += vec3(0.07, 0.09, 0.12);
      #endif
      c = c * 0.24 + mix(basis * 1.25 + 0.012, vec3(0.75), fr * 0.6) * e * mix(0.16, 1.0, ao) * (1.0 + strich * 0.5) + uSonnenfarbe * g * 0.30 * basis;
      #ifdef METALL
        c += vec3(0.30, 0.50, 0.62) * pow(rand, 3.0) * smoothstep(-0.5, 0.5, N.y + 0.2) * 0.55;
      #endif
    #elif defined(ART_FIGUR)
      c = c * 0.72 + uSonnenfarbe * g * 0.35;
      // Metall und Leder spiegeln Himmel, Horizont und Boden als drei weiche Bänder
      vec3 S = reflect(-V, N);
      vec3 band = mix(uBodenlicht * 1.6, uDunstWarm * 1.35, smoothstep(-0.35, 0.02, S.y));
      band = mix(band, uHimmelslicht * 1.5, smoothstep(0.10, 0.55, S.y));
      c += (basis * 0.8 + 0.12) * band * (0.35 + 0.9 * pow(rand, 1.5)) * ao;
    #else
      c += uSonnenfarbe * g * 0.55;
      c += mix(uDunstWarm, uHimmelslicht, hoch) * pow(rand, 2.5) * 0.35;
    #endif
  }
  if (mat > 0.75) {
    #ifdef ART_STADT
      // Fenster gehen nach und nach an, im Sturm machen mehr Leute Licht
      float z = fract(vFenster + vDaten.x * 7.0 + vDaten.y * 3.0);
      float an = smoothstep(0.0, 0.6, uZeit + 58.0 + uNass * 34.0 - z * 120.0);
      c = mix(vec3(0.03, 0.05, 0.13) + uDunstWarm * 0.10, vFarbe * vec3(4.2, 2.3, 1.1) * (1.0 + 0.6 * z), an);
    #else
      float fl = 0.93 + 0.07 * sin(uZeit * 7.0 + vWelt.x * 9.0) * sin(uZeit * 3.1 + vWelt.x * 5.0);
      #ifdef ART_FIGUR
        #if defined(FARBPLAETZE) || defined(METALL)
          c = vFarbe * 2.0;
        #else
          c = vFarbe * 1.25;
        #endif
      #else
        if (uGrau > 0.25) c = vFarbe * vec3(2.5, 2.2, 1.75) * (0.80 + 0.28 * max(dot(N, V), 0.0)) * (0.96 + 0.04 * fl);
        else c = vFarbe * vec3(2.0, 1.05, 0.55) * fl * (0.8 + strich * 1.3) * mix(0.35, 1.0, ao) * (uOrt > 0.5 ? 1.15 : 0.45 + 0.75 * exp(-pow((vWelt.x + 4.2) * 0.62, 2.0) - pow(vWelt.y - 1.2, 2.0) * 0.5 + (vWelt.y < 0.0 ? 1.4 : 0.0)) + (vWelt.y < -0.6 ? 0.25 + 1.8 * uNass : 0.0));
      #endif
    #endif
  }

  // Dunst: warm zur Sonne hin, violett auf der anderen Seite, unten dichter
  #ifndef ART_FIGUR
    vec3 blick = -V;
    float sonnenseite = pow(max(dot(blick, uSonneHimmel), 0.0), 13.0);
    vec3 dunst = mix(uDunstKalt, uDunstWarm, clamp(sonnenseite * 0.95 + 0.06, 0.0, 1.0));
    float weit = length(cameraPosition - vWelt);
    float tiefe = 1.0 - exp(-max(-vWelt.z - 3.0, 0.0) * 0.0105);
    float unten = smoothstep(-1.5, -15.0, vWelt.y);
    unten *= 1.0 - 0.75 * uOrt;
    float d = clamp(tiefe + unten * mix(0.80, 0.55, step(-6.0, vWelt.z)) * (1.0 - tiefe), 0.0, 0.97);
    c = mix(c, dunst + vec3(0.3, 0.35, 0.8) * uBlitz * 0.5, d);
  #endif
  #ifndef ART_FIGUR
    #ifdef ART_LAUB
      c = ruhig(c, mix(0.62, 1.0, smoothstep(-0.6, -2.2, vWelt.z)));
    #else
      c = ruhig(c, smoothstep(-0.9, -2.6, vWelt.z) * (uGrau > 0.5 ? 0.55 : 1.0));
    #endif
  #endif
  #ifdef METALL
    // Heißgeschossen: Der Lauf glüht von der Mündung her, je heißer, desto weiter nach hinten
    vec3 lo = vRuhe - uLaufOrt;
    float ld = dot(lo, uLaufRichtung), heiss = uGlut * smoothstep(-0.16 - 0.72 * uGlut, -0.10 * uGlut, ld) * smoothstep(0.27, 0.19, length(lo - uLaufRichtung * ld));
    c = mix(c, c * 0.30 + mix(vec3(0.85, 0.03, 0.01), vec3(3.0, 0.15, 0.03), heiss * heiss) * (0.9 + strich * 0.35), min(1.0, heiss * 1.35) * 0.95);
  #endif
  #ifdef WAFFE
    // Waffen reagieren auf das Gespielte, siehe waffenglut.ts. uWaffe: Wert, Ausklingen, Schein nach dem Super
    if (vWaffe.w > 0.5 && uWaffe.x + uWaffe.z > 0.0) {
      vec3 wo = vWaffe.xyz; float h = uWaffe.x;
      #if WAFFE == 1
        // Laterne: Das Licht wird von Gelb tief glutrot, das Glas rußt, das Eisen glüht mit und die Hitze kriecht die Kette hinauf
        if (mat > 0.75) {
          float russ = smoothstep(0.075, 0.0, wo.y - 0.15 + strich * 0.06) + smoothstep(0.255, 0.33, wo.y + strich * 0.06);
          c = mix(c, mix(vec3(2.7, 0.85, 0.08), vec3(1.9, 0.045, 0.01), h) * (0.92 + 0.08 * sin(uZeit * 17.0)), min(1.0, h * 1.5)) * (1.0 - 0.80 * h * clamp(russ, 0.0, 1.0));
        } else {
          float nah = smoothstep(-0.10 - 0.34 * h, 0.06, wo.y) * h, glueht = nah * smoothstep(0.25, 0.95, h + strich * 0.5) * (wo.y < 0.05 ? 1.0 : 0.78);
          c = mix(c, c * 0.12 + mix(vec3(0.70, 0.04, 0.01), vec3(1.7, 0.10, 0.02), glueht) * (0.9 + strich * 0.4), glueht);
        }
      #elif WAFFE == 2
        // Klinge: zwei geflochtene Bänder wachsen von der Parierstange zur Spitze
        if (wo.y > 0.10) {
          float s = wo.y * 46.0, schmal = 0.021 * smoothstep(1.08, 0.80, wo.y), z1 = sin(s) * schmal, z2 = -z1, d = min(abs(wo.z - z1), abs(wo.z - z2));
          float d3 = abs(length(vec2((fract(wo.y * 7.32) - 0.5) * 0.1366, wo.z)) - 0.013), fein = fwidth(wo.z) + 0.0022;
          float band = max(smoothstep(fein * 1.5, fein * 0.4, d), 0.7 * smoothstep(fein * 1.3, fein * 0.3, d3));
          float voll = smoothstep(0.0, 0.05, 0.10 + h * 1.02 - wo.y), kopf = exp(-pow((wo.y - 0.08 - h * 0.98) * 16.0, 2.0)) * step(h, 0.97);
          float loest = smoothstep(uWaffe.y * 1.3 - 0.15, uWaffe.y * 1.3 + 0.15, h1(floor(vec3(wo.y * 90.0, wo.z * 260.0, 1.0))) + 0.15);
          float summt = 1.0 + 0.22 * step(0.92, h) * sin(uZeit * 38.0 - wo.y * 24.0);
          c += (vec3(3.2, 1.45, 0.16) * band * 1.1 - c * (0.42 - 0.42 * band)) * voll * loest * summt * smoothstep(0.0, 0.12, h) + vec3(3.0, 2.0, 0.8) * kopf * h * 0.8;
          c = mix(c, vec3(0.50, 0.85, 1.15) * (0.75 + strich) + c * 0.35, 0.55 * uWaffe.z);
        } else if (mat > 0.75) c *= 1.0 + h * (1.4 + 0.8 * sin(uZeit * 9.0));
      #elif WAFFE == 3
        // Hammer: blanke Kratzer, Ziegelstaub legt sich darauf, zuletzt glühen die Kanten der Schlagflächen matt orange
        if (mat > 0.25 && wo.y > 0.42) {
          float kratz = smoothstep(0.93, 0.99, sin(wo.z * 210.0 + wo.y * 95.0 + strich * 9.0)) * step(0.45, h1(floor(vec3(wo * 24.0))));
          c += vec3(0.95, 0.85, 0.75) * kratz * min(1.0, h * 1.6) * 1.1;
          float staub = smoothstep(0.36, 0.72, h) * (1.0 - 0.9 * uWaffe.y) * smoothstep(-0.30, 0.05, strich + N.y * 0.12);
          c = mix(c, vec3(0.62, 0.13, 0.06) * (0.45 + 0.75 * licht + strich * 0.6), staub * 0.92);
          float kante = smoothstep(0.030, 0.085, abs(wo.x + 0.025)), heiss = smoothstep(0.62, 1.0, h) * kante;
          c = mix(c, c * 0.3 + vec3(2.0, 0.30, 0.03) * (0.85 + strich * 0.6), heiss * 0.85);
        }
      #elif WAFFE == 4
        // Backen und Ohren: nur auf Haut, Haare und Stoff sind dunkler oder bunter
        if (mat < 0.25 && vFarbe.r > 0.55 && vFarbe.g > 0.22 && vFarbe.b > 0.10) {
          vec3 seite = vec3(abs(wo.x), wo.yz), b = (seite - vec3(0.098, 0.088, 0.125)) / vec3(0.052, 0.040, 0.075), o = (seite - vec3(0.175, 0.115, -0.015)) / vec3(0.045, 0.065, 0.06);
          float rot = clamp(exp(-dot(b, b)) * 1.15 + exp(-dot(o, o)) * 1.2, 0.0, 1.0) + 0.16 * smoothstep(0.24, 0.05, wo.y);
          c = mix(c, c * vec3(1.18, 0.30, 0.28), min(0.95, rot * h * 1.15));
        }
      #elif WAFFE == 5
        // Laserklinge: flackert mit jedem Hieb heller bis fast weiß, beim Abkühlen knistert sie stückweise zurück
        float flacker = 0.86 + 0.14 * sin(uZeit * 63.0 + wo.y * 9.0) * sin(uZeit * 41.0);
        float knistert = uWaffe.y > 0.0 ? mix(1.0, step(0.38, h1(floor(vec3(wo.y * 13.0, uZeit * 16.0, 2.0)))), min(1.0, uWaffe.y * 2.0)) : 1.0;
        if (mat > 0.75) c = mix(c, vec3(3.3, 3.9, 4.0) * flacker, 0.94 * h * h * knistert) * (1.0 + 0.5 * h * flacker);
        else c += c * vec3(0.7, 1.5, 1.5) * h * h * flacker * knistert * smoothstep(0.10, -0.02, wo.z);
      #endif
    }
  #endif
  c = mix(c, vec3(4.0), uTreffer);
  #ifdef ART_FIGUR
    // Im Sturm kippt das Bild ins Blaue. Die Kämpfer behalten ihre Farben und heben sich ab.
    c *= mix(vec3(1.0), vec3(2.0, 1.42, 1.02), abs(uBoe));
  #endif
  gl_FragColor = vec4(c, 1.0);
}`;function d2(e,t,n={}){let r=e===`laub`||e===`stoff`||e===`vogel`;return new cf({vertexShader:l2,fragmentShader:u2,uniforms:{...Y,uTreffer:{value:0},...n},defines:{[`ART_${e.toUpperCase()}`]:1,SCHATTEN:t,...r?{BEIDSEITIG:1}:{}},vertexColors:!0,side:r?2:0})}var f2=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})();function p2(e){let t=new Map,n=new Map,r=e.clone();return m2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function m2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)m2(e.children[r],t.children[r],n)}function h2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gs;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?I:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function _2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var v2=class extends mp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new T2(e)}),this.register(function(e){return new E2(e)}),this.register(function(e){return new e4(e)}),this.register(function(e){return new l4(e)}),this.register(function(e){return new u4(e)}),this.register(function(e){return new d4(e)}),this.register(function(e){return new n4(e)}),this.register(function(e){return new r4(e)}),this.register(function(e){return new i4(e)}),this.register(function(e){return new a4(e)}),this.register(function(e){return new w2(e)}),this.register(function(e){return new o4(e)}),this.register(function(e){return new t4(e)}),this.register(function(e){return new c4(e)}),this.register(function(e){return new s4(e)}),this.register(function(e){return new S2(e)}),this.register(function(e){return new f4(e,x2.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new f4(e,x2.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new p4(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=mm.extractUrlBase(e);a=mm.resolveURL(t,this.path)}else a=mm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new _p(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===m4){try{a[x2.KHR_BINARY_GLTF]=new _4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[x2.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new m3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case x2.KHR_MATERIALS_UNLIT:a[t]=new C2;break;case x2.KHR_DRACO_MESH_COMPRESSION:a[t]=new v4(i,this.dracoLoader);break;case x2.KHR_TEXTURE_TRANSFORM:a[t]=new y4;break;case x2.KHR_MESH_QUANTIZATION:a[t]=new b4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function y2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function b2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var x2={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},S2=class{constructor(e){this.parser=e,this.name=x2.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],mn);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new pm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new um(s),o.distance=c;break;case`spot`:o=new cm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),c3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},C2=class{constructor(){this.name=x2.KHR_MATERIALS_UNLIT}getMaterialType(){return ac}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],mn),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pn))}return Promise.all(r)}},w2=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},T2=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},E2=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},e4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_DISPERSION}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},t4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},n4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_SHEEN}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},r4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},i4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_VOLUME}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],mn),Promise.all(r)}},a4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_IOR}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},o4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_SPECULAR}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],mn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pn)),Promise.all(r)}},s4=class{constructor(e){this.parser=e,this.name=x2.EXT_MATERIALS_BUMP}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},c4=class{constructor(e){this.parser=e,this.name=x2.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return b2(this.parser,e,this.name)===null?null:df}extendMaterialParams(e,t){let n=b2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},l4=class{constructor(e){this.parser=e,this.name=x2.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},u4=class{constructor(e){this.parser=e,this.name=x2.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},d4=class{constructor(e){this.parser=e,this.name=x2.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},f4=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},p4=class{constructor(e){this.name=x2.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==w4.TRIANGLES&&e.mode!==w4.TRIANGLE_STRIP&&e.mode!==w4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new U,a=new pr,s=new U(1,1,1),c=new xl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new pl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new gs,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new pl(t.array,t.itemSize,t.normalized))}la.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},m4=`glTF`,h4=12,g4={JSON:0x4e4f534a,BIN:5130562},_4=class{constructor(e){this.name=x2.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,h4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-h4,i=new DataView(e,h4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===g4.JSON){let r=new Uint8Array(e,h4+a,t);this.content=n.decode(r)}else if(r===g4.BIN){let n=h4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},v4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=x2.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=n3[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=n3[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=T4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,mn,n)})})}},y4=class{constructor(){this.name=x2.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},b4=class{constructor(){this.name=x2.KHR_MESH_QUANTIZATION}},x4=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},S4=new pr,C4=class extends x4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return S4.fromArray(i).normalize().toArray(i),i}},w4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},T4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},E4={9728:O,9729:j,9984:k,9985:M,9986:A,9987:N},e3={33071:E,33648:D,10497:T},t3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},n3={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},r3={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},i3={CUBICSPLINE:void 0,LINEAR:rn,STEP:nn},a3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function o3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new uf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function s3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function c3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function l3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function u3(e){let t,n=e.extensions&&e.extensions[x2.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+d3(n.attributes):e.indices+`:`+d3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+d3(e.targets[n]);return t}function d3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function f3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var p3=new G,m3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new bp(this.options.manager):new _m(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _p(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return s3(i,a,r),c3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[x2.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(mm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=t3[r.type],t=T4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Eo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=t3[r.type],o=T4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new _s(f,u/s),t.cache.add(n,c)),p=new bs(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Eo(f,a,d);if(r.sparse!==void 0){let t=t3.SCALAR,n=T4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Eo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=E4[n.magFilter]||1006,t.minFilter=E4[n.minFilter]||1008,t.wrapS=e3[n.wrapS]||1e3,t.wrapT=e3[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ni(e);t.needsUpdate=!0,n(t)}),t.load(mm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),c3(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[x2.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[x2.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[x2.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hu,Es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tu,Es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return uf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[x2.KHR_MATERIALS_UNLIT]){let e=r[x2.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],mn),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pn)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||a3.OPAQUE;if(l===a3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===a3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ac&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ac&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ac){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],mn)}return i.emissiveTexture!==void 0&&a!==ac&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pn)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),c3(n,i),t.associations.set(n,{materials:e}),i.extensions&&s3(r,n,i),n})}createUniqueName(e){let t=ah.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[x2.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return h3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=u3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[x2.KHR_DRACO_MESH_COMPRESSION]?i(o):h3(new gs,o,t),o.mode===w4.TRIANGLE_STRIP?e=e.then(e=>_2(e,1)):o.mode===w4.TRIANGLE_FAN&&(e=e.then(e=>_2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?o3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===w4.TRIANGLES||u.mode===w4.TRIANGLE_STRIP||u.mode===w4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new sl(l,f):new Cc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===w4.LINES)d=new pu(l,f);else if(u.mode===w4.LINE_STRIP)d=new lu(l,f);else if(u.mode===w4.LINE_LOOP)d=new mu(l,f);else if(u.mode===w4.POINTS)d=new bu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&l3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),c3(d,i),u.extensions&&s3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&s3(r,c[0],i),c[0];let l=new ua;i.extensions&&s3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new om(V.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new dm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),c3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new fl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new lp(i,void 0,l);return c3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,p3)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new cl:t.length>1?new ua:t.length===1?t[0]:new la)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),c3(o,i),i.extensions&&s3(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ua;n.name&&(i.name=r.createUniqueName(n.name)),c3(i,n),n.extensions&&s3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(p2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Es||e instanceof ni)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(r3[i.path]===r3.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),r3[i.path]){case r3.weights:c=ip;break;case r3.rotation:c=op;break;case r3.translation:case r3.scale:c=cp;break;default:c=n.itemSize===1?ip:cp}let u=r.interpolation===void 0?rn:i3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+r3[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=f3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof op?C4:x4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function h3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=n3[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return yr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yr.workingColorSpace}" not supported.`),c3(e,t),function(e,t,n){let r=t.attributes,i=new oo;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=f3(T4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=f3(T4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new os;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var g3=[[.62,.14,.42],[.09,.1,1.75],[.055,.45,.55],[.975,.62,.85],[.12,.85,1.35],[.07,.2,.75]];function _3(e,t,n=1,r=0){let i=n>1?g3[(n-2)%g3.length]:null;e.traverse(e=>{if(!(e instanceof sl))return;let a=e.geometry.getAttribute(`color`),o=e.geometry.getAttribute(`skinIndex`),s=e.geometry.getAttribute(`skinWeight`),c=a.itemSize,l=new Float32Array(a.count*c),u=new K,d={h:0,s:0,l:0},f=e.geometry.userData.bemalt;for(let p=0;p<a.count;p++){if(f?.[p]){for(let e=0;e<c;e++)l[p*c+e]=e>2?1:a.getComponent(p,e);continue}u.setRGB(a.getX(p),a.getY(p),a.getZ(p)).getHSL(d,pn);let m=0;for(let e=1;e<4;e++)s.getComponent(p,e)>s.getComponent(p,m)&&(m=e);let h=e.skeleton.bones[o.getComponent(p,m)]?.name??``,g=d.h<.016||d.h>.93;if(t===`adnaya`){let e=/^(kopf|hals|haar|mund|lid|braue)/.test(h);/^haar|^kopf/.test(h)&&i&&d.h>.03&&d.h<.13&&d.s>.72&&d.l<.54?u.setHSL(i[0],i[1],Math.min(.86,d.l*i[2]),pn):!e&&d.h>.66&&d.h<.78&&d.s>.3?u.setHSL(n>1?r:.44,n>1?.6:.52,d.l*.86,pn):!e&&d.h>.52&&d.h<.63&&d.s>.3?u.setHSL(n>1?r+.5:.86,.34,d.l*.92,pn):!e&&g&&d.s>.45&&u.setHSL(n>1?r+.12:.125,.86,d.l*1.02,pn),l[p*c]=u.r,l[p*c+1]=u.g,l[p*c+2]=u.b,c>3&&(l[p*c+3]=1)}else if(t===`kai`){let e=d.h>.44&&d.h<.56&&d.s>.45,t=d.l<.17;!e&&n===1?u.setHSL(.58,.05,t?d.l*1.1:Math.min(.82,d.l*1.9),pn):e||u.setHSL(r,t?.1:.24,d.l*(t?1:.92),pn),l[p*c]=u.r,l[p*c+1]=u.g,l[p*c+2]=u.b,c>3&&(l[p*c+3]=1)}else if(t===`sojina`)!/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(h)&&d.h>.42&&d.h<.54&&d.s>.35&&u.setHSL(n>1?r:.965,n>1?.58:.66,d.l*(n>1?1.02:1),pn),n>1&&r>.42&&r<.52&&!/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(h)&&d.h>.42&&d.h<.54&&d.s>.35&&u.setHSL(.12,.22,Math.min(.9,.42+d.l*1.1),pn),l[p*c]=u.r,l[p*c+1]=u.g,l[p*c+2]=u.b,c>3&&(l[p*c+3]=1);else if(t===`onno`){let e=n===2,t=!/^(hammer|horn|mund|lid|braue)/.test(h);t&&d.h>.078&&d.h<.14&&d.s>.6?u.setHSL(e?.64:n>1?r:.545,e?.2:n>1?.72:.62,d.l*(e?.42:.72),pn):t&&d.h>.57&&d.h<.64&&d.s>.4&&u.setHSL(e?.125:n>1?r+.45:.005,e?.75:n>1?.4:.62,d.l*(e?1.5:1.15),pn),l[p*c]=u.r,l[p*c+1]=u.g,l[p*c+2]=u.b,c>3&&(l[p*c+3]=1)}else/^(kopf|zopf|pony|locke)/.test(h)&&!g&&d.h<.09&&d.s>.6&&d.l<.6?i?u.setHSL(i[0],i[1],Math.min(.86,d.l*i[2]+(i[2]>1?.15:.02)),pn):u.setHSL(.105+d.h*.3,.72,Math.min(.8,.22+d.l*1.05),pn):g&&d.s>.6&&!/^(kopf|mund|lid|braue)/.test(h)?u.setHSL(n>1?r:.575,.88,d.l*1.06,pn):d.h>.47&&d.h<.57&&d.s>.5?u.setHSL(n>1?r+.04:.95,n>1?.5:.62,d.l*(n>1?.8:1.12),pn):d.h>.57&&d.h<.68&&d.s>.35&&!/^(kopf|mund|lid|braue)/.test(h)&&u.setHSL(.07,.24,d.l*1.05,pn),l[p*c]=u.r,l[p*c+1]=u.g,l[p*c+2]=u.b,c>3&&(l[p*c+3]=1)}e.geometry=e.geometry.clone(),e.userData.eigen=!0,e.geometry.setAttribute(`color`,new Eo(l,c))})}var v3=`float h(float n){ return fract(sin(n)*43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
// Ein Stern je Zelle, manche fehlen. Jeder funkelt in seinem eigenen Takt und hat seine eigene Farbe
vec3 sterne(vec2 q,float dichte,float gr){
  vec2 z=floor(q), f=fract(q)-.5; float a=h2(z), b=h2(z+7.3), c=h2(z+19.1);
  if(a>dichte) return vec3(0.);
  float d=length(f-(vec2(b,c)-.5)*.5), hell=pow(b,5.)*1.7+.16, r=gr*(.45+hell*.55);
  float funkeln=.72+.28*sin(uZeit*(1.5+c*4.)+a*90.);
  vec3 t=mix(vec3(.62,.78,1.5),vec3(1.5,1.05,.68),smoothstep(.55,.95,c));
  return t*hell*funkeln*smoothstep(.5,.36,max(abs(f.x),abs(f.y)))*(smoothstep(r,0.,d)*2.4+.30*pow(max(1.-d/(r*3.4),0.),2.)*step(.55,hell));
}
`,y3=`
varying vec3 vR; ${Sy}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uBlitz, uBlitzArt; uniform vec3 uSonneHimmel, uBlitzOrt, uDunstWarm, uDunstKalt;
${v3}vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float maz=atan(uSonneHimmel.x,-uSonneHimmel.z), mel=asin(uSonneHimmel.y);
  vec2 m=vec2((az-maz)*cos(el),el-mel); float dm=length(m);
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5, e=el+p*.05, nah=exp(-dm*2.1);
  vec3 c=mix(vec3(.050,.135,.235),vec3(.022,.052,.165),smoothstep(-.02,.24,e));
  c=mix(c,vec3(.010,.018,.082),smoothstep(.18,.80,e));
  c+=vec3(.030,.065,.14)*nah;
  // Milchstraße: ein schräges Band mit dunklen Staubwolken
  float quer=dot(R,normalize(vec3(.62,.60,.36))), n=texture2D(uPinsel,vec2(az*.8,el*1.3)).r, n2=texture2D(uPinsel,vec2(az*2.1+.4,el*2.8)).r;
  float band=exp(-quer*quer*34.)*smoothstep(.02,.30,el), staub=smoothstep(.34,.66,n*.6+n2*.4);
  c+=mix(vec3(.10,.10,.30),vec3(.38,.24,.40),exp(-quer*quer*190.))*band*staub*.95;
  // Nordlicht über dem Meer, wie ein Vorhang gefaltet
  float falte=az*3.2+sin(az*5.+uZeit*.11)*.5+sin(az*11.-uZeit*.17)*.16, saum=.13+.045*sin(falte*1.7+uZeit*.06)+.02*sin(falte*4.1);
  float vorhang=smoothstep(saum-.012,saum+.02,el)*exp(-max(el-saum,0.)*8.5)*(.45+.55*texture2D(uPinsel,vec2(falte*.42,uZeit*.006)).r)*(.55+.45*sin(falte*15.+p*4.));
  vorhang*=smoothstep(-.15,.30,az-maz-.18)*smoothstep(1.55,.95,az-maz);
  c+=mix(vec3(.07,.62,.36),vec3(.34,.14,.62),smoothstep(.02,.24,el-saum))*max(vorhang,0.)*.62;
  // Sterne in zwei Größen, dichter in der Milchstraße, blasser am Mond und am Horizont
  float frei=smoothstep(.015,.16,el)*(1.-exp(-dm*5.)*.92);
  vec2 q=vec2(az*cos(el*.8),el);
  c+=(sterne(q*46.,.30+band*.3,.095)*1.5+sterne(q*105.+31.,.34+band*.45,.13)*.62)*frei;
  // Sternschnuppe, alle paar Sekunden an anderer Stelle
  float takt=uZeit/6.5, nr=floor(takt), l=fract(takt)*7.;
  if(l<1.&&h(nr)>.25){ vec2 a=vec2(maz+.12+h(nr+3.)*.75,.30+h(nr+5.)*.20), r=normalize(vec2(-1.,-.42-.3*h(nr+9.))); vec2 s=q-a-r*l*.34; float lang=dot(s,-r), ab=abs(dot(s,vec2(-r.y,r.x)));
    c+=vec3(1.6,1.9,2.6)*smoothstep(.0028,.0,ab)*smoothstep(.15,.0,lang)*step(0.,lang)*sin(l*3.1416)*1.6; }
  // Mond mit Meeren und Kratern
  float r=.066, scheibe=smoothstep(r,r-.0035,dm); vec2 mu=m/r;
  float flecken=texture2D(uPinsel,mu*.16+.31).r*.65+texture2D(uPinsel,mu*.42+.7).r*.35;
  vec3 mond=mix(vec3(.62,.80,1.10),vec3(1.75,1.80,1.72),smoothstep(.34,.60,flecken))*(1.-.30*dot(mu,mu));
  float klar=1.;
  c=mix(c,mond,scheibe);
  c+=vec3(.42,.62,1.05)*(exp(-max(dm-r,0.)*20.)*.42+exp(-dm*4.2)*.09)*(1.-scheibe);
  c+=vec3(.20,.26,.36)*smoothstep(.012,.0,abs(dm-.215))*.18;
  float blitzNah=uBlitz*exp(-dot((R-uBlitzOrt)*vec3(4.6,5.6,4.6),(R-uBlitzOrt)*vec3(4.6,5.6,4.6)));
  // Wolkenbänke tief über dem Meer, vom Mond gesäumt
  for(int i=0;i<2;i++){
    vec2 uv=i==0?vec2(az*.78+.62-uWeg*.00022,(el+.045)*3.7):vec2(az*.50+.33-uWeg*.0005,(el+.085)*2.7);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.10,1.,w.z)*(i==0?.80:.90);
    float st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5, hoehe=clamp(uv.y*1.7,0.,1.);
    vec3 wc=mix(vec3(.045,.085,.19),vec3(.24,.40,.72),nah)*w.x*w.x*(1.+st*.5)+mix(vec3(.016,.030,.085),vec3(.030,.052,.13),nah)*w.y*(1.+st*.35);
    wc+=vec3(.55,.80,1.25)*A*(1.-A)*4.*exp(-dm*6.);
    wc+=vec3(.02,.16,.13)*(1.-w.y)*max(0.,1.-hoehe)*A;
    wc+=mix(vec3(1.3,1.45,3.),vec3(1.7,1.5,2.9),h(uBlitzArt))*blitzNah*(w.y*.9+.1)*A;
    wc=mix(wc,mix(vec3(.045,.10,.20),vec3(.16,.27,.45),nah)*A,(i==0?.50:.16)+.4*smoothstep(.12,-.02,el));
    c=c*(1.-A)+wc;
  }
  vec3 dunst=mix(uDunstKalt,uDunstWarm,clamp(pow(max(dot(R,uSonneHimmel),0.),13.)*.95+.06,0.,1.));
  c=mix(c,dunst*1.15+vec3(.012,.030,.045),smoothstep(.040,-.012,el)*.94);
  gl_FragColor=vec4(ruhig(min(c,vec3(12.)),1.),1.);
}`,b3=si.hell+si.daemmert+si.nacht,x3={uZenit:{value:new K},uMitte:{value:new K},uHorizont:{value:new K},uWolkenhell:{value:new K},uWolkendunkel:{value:new K},uSonnenort:{value:new U},uMondort:{value:new U(.33,.235,0)},uNachtanteil:{value:0}},S3={sonne:[2.3,1.1,.62],himmel:[.2,.2,.42],boden:[.17,.1,.13],rand:[2.9,1.45,.95],warm:[1.05,.46,.32],kalt:[.2,.17,.32],zenit:[.1,.2,.52],mitte:[.62,.34,.5],horizont:[1.65,.72,.36],hell:[2,.85,.62],dunkel:[.36,.22,.42],nacht:0},C3={sonne:[.52,.82,1.5],himmel:[.105,.17,.42],boden:[.05,.085,.13],rand:[.9,1.6,3],warm:[.13,.22,.36],kalt:[.03,.06,.125],zenit:[.01,.022,.085],mitte:[.03,.07,.19],horizont:[.11,.2,.34],hell:[.34,.5,.8],dunkel:[.022,.04,.095],nacht:1},w3=[{um:0,...S3},{um:420,sonne:[2.25,1.62,1.02],himmel:[.22,.3,.52],boden:[.15,.13,.11],rand:[2.4,1.8,1.2],warm:[.85,.62,.42],kalt:[.21,.3,.46],zenit:[.09,.28,.72],mitte:[.36,.56,.84],horizont:[1.18,.86,.6],hell:[1.75,1.42,1.1],dunkel:[.46,.46,.62],nacht:0},{um:1150,sonne:[2.45,2.02,1.38],himmel:[.2,.33,.62],boden:[.14,.16,.11],rand:[2,1.95,1.7],warm:[.46,.62,.72],kalt:[.17,.33,.5],zenit:[.045,.21,.68],mitte:[.13,.42,.95],horizont:[.5,.76,1.02],hell:[1.15,1.2,1.25],dunkel:[.36,.5,.74],nacht:0},{um:1850,sonne:[2.4,1.62,.86],himmel:[.21,.28,.52],boden:[.17,.13,.11],rand:[2.7,1.8,.95],warm:[1,.66,.36],kalt:[.28,.32,.48],zenit:[.06,.2,.6],mitte:[.42,.48,.7],horizont:[1.35,.86,.46],hell:[2,1.35,.85],dunkel:[.42,.36,.52],nacht:0},{um:2330,sonne:[2.7,.98,.34],himmel:[.17,.17,.46],boden:[.2,.08,.12],rand:[3.3,1.3,.55],warm:[1.25,.4,.16],kalt:[.17,.1,.28],zenit:[.055,.1,.36],mitte:[.68,.24,.34],horizont:[2.1,.68,.16],hell:[2.5,.85,.36],dunkel:[.3,.13,.3],nacht:0},{um:2500,sonne:[1.1,.52,.72],himmel:[.14,.15,.44],boden:[.1,.07,.14],rand:[1.7,1,1.7],warm:[.52,.2,.3],kalt:[.09,.08,.22],zenit:[.025,.04,.18],mitte:[.22,.12,.34],horizont:[.8,.28,.32],hell:[.85,.4,.55],dunkel:[.1,.07,.2],nacht:.45},{um:si.hell+si.daemmert+60,...C3},{um:b3-si.kraeht-60,...C3},{um:b3-60,sonne:[1.25,.72,.85],himmel:[.16,.17,.42],boden:[.11,.08,.14],rand:[1.9,1.2,1.7],warm:[.72,.32,.36],kalt:[.13,.12,.27],zenit:[.04,.08,.3],mitte:[.34,.19,.42],horizont:[1.15,.46,.38],hell:[1.3,.6,.62],dunkel:[.18,.12,.3],nacht:.35},{um:b3,...S3}];function T3(e){let t=0;for(;t<w3.length-2&&e>=w3[t+1].um;)t++;let n=w3[t],r=w3[t+1],i=Math.min(1,Math.max(0,(e-n.um)/(r.um-n.um))),a=i*i*(3-2*i),o=(e,t)=>e.setRGB(n[t][0]+(r[t][0]-n[t][0])*a,n[t][1]+(r[t][1]-n[t][1])*a,n[t][2]+(r[t][2]-n[t][2])*a);o(Y.uSonnenfarbe.value,`sonne`),o(Y.uHimmelslicht.value,`himmel`),o(Y.uBodenlicht.value,`boden`),o(Y.uRand.value,`rand`),o(Y.uDunstWarm.value,`warm`),o(Y.uDunstKalt.value,`kalt`),o(x3.uZenit.value,`zenit`),o(x3.uMitte.value,`mitte`),o(x3.uHorizont.value,`horizont`),o(x3.uWolkenhell.value,`hell`),o(x3.uWolkendunkel.value,`dunkel`);let s=n.nacht+(r.nacht-n.nacht)*a,c=si.hell+si.daemmert;x3.uNachtanteil.value=s;let l=e>b3-si.kraeht?(e-b3)/c:e/(c-60),u=x3.uSonnenort.value;u.set(-.6+1.16*l,.012+.21*Math.sin(Math.PI*Math.min(1.1,Math.max(-.1,l))),Math.max(0,1-s*1.6)*(1-.72*Math.sin(Math.PI*Math.min(1,Math.max(0,l)))));let d=x3.uMondort.value,f=(e-c)/si.nacht;d.set(-.015-.12*f,.095+.045*Math.sin(Math.PI*Math.min(1,Math.max(0,.1+f*.8))),s);let p=s>.5?d:u;return xy.set(Math.sin(p.x)*Math.cos(p.y),Math.sin(Math.max(.03,p.y)),-Math.cos(p.x)*Math.cos(p.y)).normalize(),s}var E3=`
varying vec3 vR; ${Sy}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uNachtanteil; uniform vec3 uZenit, uMitte, uHorizont, uWolkenhell, uWolkendunkel, uSonnenort, uMondort, uDunstWarm, uDunstKalt;
${v3}vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5, e=el+p*.04;
  vec2 zs=vec2(az-uSonnenort.x,el-uSonnenort.y); float ds=length(zs*vec2(1.,1.2));
  vec2 zm=vec2((az-uMondort.x)*cos(el),el-uMondort.y); float dm=length(zm);
  float seite=mix(.55,1.,exp(-abs(zs.x)*1.3)*uSonnenort.z+uNachtanteil*.6);
  vec3 c=mix(uHorizont*seite,uMitte,smoothstep(-.02,.19,e)); c=mix(c,uZenit,smoothstep(.10,.52,e));
  // Sterne und ein Band der Milchstraße
  if(uNachtanteil>.02){
    vec2 q=vec2(az,el*1.15); float band=exp(-pow((el-.34+az*.38)*4.2,2.))*(.55+.9*texture2D(uPinsel,vec2(az*.8,el*1.6)).r);
    vec3 st=sterne(q*46.,.30+.22*band,.16)+sterne(q*88.+9.1,.24+.34*band,.20)*.6;
    c+=(st*1.15+vec3(.10,.10,.24)*band*.75)*uNachtanteil*smoothstep(.02,.20,el)*smoothstep(.07,.16,dm);
  }
  // Sonne: Scheibe, Hof und Glut
  c+=(uWolkenhell*exp(-ds*5.)*.55+uWolkenhell*exp(-ds*15.)*1.1)*uSonnenort.z;
  // Mond mit Meeren und Hof im Dunst
  float scheibe=smoothstep(.0535,.0505,dm);
  if(uMondort.z>.01){
    float meer=smoothstep(.40,.66,texture2D(uPinsel,zm*5.5+.31).r*.6+texture2D(uPinsel,zm*13.+.7).r*.4), kugel=sqrt(max(0.,1.-dm*dm/.0029));
    vec3 mond=mix(vec3(1.75,1.72,1.50),vec3(.92,1.0,1.10),meer)*(.62+.38*kugel);
    c=mix(c,mond,scheibe*uMondort.z);
    c+=vec3(.42,.62,.98)*(exp(-dm*7.)*.55+exp(-dm*24.)*.75)*uMondort.z*(1.-scheibe);
  }
  float klar=1.;
  // Zwei Lagen Wolken, hoch und locker am Tag, nachts silbern gerändert
  for(int i=0;i<2;i++){
    vec2 uv=i==0?vec2(az*.70+.62-uWeg*.0004,(el-.015)*1.9):vec2(az*.46+.22-uWeg*.0008,(el+.055)*1.22);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.02,.98,w.z)*mix(i==0?.42:.70,i==0?.75:.80,uNachtanteil)*(1.-.55*exp(-dm*7.)*uMondort.z);
    float nah=mix(exp(-ds*2.6)*uSonnenort.z,exp(-dm*4.5),uNachtanteil), st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5;
    vec3 wc=uWolkenhell*w.x*w.x*(.62+.75*nah)*(1.+st*.4)+uWolkendunkel*(.55+.45*w.y)*(1.+st*.3);
    wc+=mix(uWolkenhell*1.5,vec3(1.0,1.3,1.8),uNachtanteil)*A*(1.-A)*3.*nah;
    wc=mix(wc,mix(uHorizont,uMitte,.4),smoothstep(.17,-.01,el)*.7+(i==0?.22:.05));
    A*=smoothstep(-.02,.05,el); c=mix(c,wc,A*(1.-scheibe*uMondort.z*.55)); klar*=1.-A*.7;
  }
  c+=vec3(1.)*uWolkenhell*11.*smoothstep(.034,.027,length(zs*vec2(cos(el),1.)))*(klar*.85+.15)*uSonnenort.z*smoothstep(-.02,.015,el);
  vec3 dunst=mix(uDunstKalt,uDunstWarm,.45+.5*exp(-min(ds,dm*1.4)*3.));
  c=mix(c,dunst,smoothstep(.05,-.05,el)*.92);
  gl_FragColor=vec4(ruhig(min(c,vec3(24.)),.85),1.);
}`,e6=`
varying vec3 vR; ${Sy}
uniform sampler2D uPinsel, uErde; uniform float uZeit, uRoll; uniform vec3 uSonne2;
${v3}
void main(){
  vec3 R=normalize(vR); float co=cos(uRoll), si=sin(uRoll); R.xy=mat2(co,si,-si,co)*R.xy;
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.)); vec2 q=vec2(az*cos(el*.8),el);
  vec3 c=vec3(.0022,.0028,.0075), S=normalize(vec3(uSonne2.xy,-1.));
  float p=texture2D(uPinsel,vec2(az*.8,el*1.7)).r, band=exp(-pow(dot(R,normalize(vec3(.5,-.8,.1))),2.)*22.);
  c+=(vec3(.030,.030,.075)+vec3(.09,.06,.05)*smoothstep(.45,.7,p))*band*.8;
  c+=(sterne(q*34.,.14,.030)*3.6+sterne(q*62.+9.,.30,.055)*2.2+sterne(q*120.+31.,.34+band*.4,.10)*1.5)*(1.-.75*uSonne2.z);
  // Der Mond zieht ab und zu vorbei
  vec2 M=vec2(-.75+fract(uZeit/150.+.42)*1.5,.33), m=q-M; float dm=length(m);
  if(dm<.030){ vec2 u=m/.030; float z=sqrt(max(1.-dot(u,u),0.)); c=vec3(.62,.61,.58)*(.65+.7*texture2D(uPinsel,u*.25+.3).r)*clamp(dot(vec3(u,z),vec3(-.6,.45,.66)),.02,1.)*1.3; }
  // Die Erde: Kugel unter dem Schiff, der Blick geht über ihren Rand hinaus
  vec3 E=vec3(-.095,-.864,-1.037); float ab=dot(E,E), nah=dot(R,E), k=nah*nah-ab+1., tief=sqrt(max(ab-nah*nah,0.));
  if(k>0.){
    vec3 N=normalize(R*(nah-sqrt(k))-E);
    // Sie dreht sich langsam unter dem Schiff durch, Europa und Afrika zuerst
    vec3 P=-normalize(E), T=normalize(vec3(.16,0.,-1.)-P*dot(vec3(.16,0.,-1.),P)), A=.22*P+.975*T, F=.975*P-.22*T, O=cross(A,F);
    float br=asin(clamp(dot(N,A),-1.,1.)), la=atan(dot(N,O),dot(N,F))+uZeit*.004+.20; vec2 uv=vec2(la/6.28318+.5,br/3.14159+.5);
    vec3 karte=texture2D(uErde,uv).rgb; float f=texture2D(uPinsel,uv*vec2(9.,5.)).r, g=texture2D(uPinsel,uv*vec2(23.,13.)).r, land=smoothstep(.42,.58,karte.r+(g-.5)*.10);
    vec3 wald=mix(vec3(.030,.150,.030),vec3(.165,.225,.050),f), wueste=mix(vec3(.34,.180,.055),vec3(.50,.310,.120),g), meer=mix(vec3(.004,.040,.170),vec3(.008,.095,.27),f);
    vec3 e=mix(meer,mix(wald,wueste,smoothstep(.2,.75,karte.g+(f-.5)*.4)),land);
    e+=vec3(.02,.13,.17)*smoothstep(.22,.45,karte.r)*(1.-land)*.6;
    e=mix(e,vec3(.80,.86,.92),smoothstep(1.10,1.25,abs(br)+(f-.5)*.2));
    // Wolken in Bändern und Wirbeln, mit Schatten auf dem Boden
    vec2 wu=uv+vec2(uZeit*.0004,0.), wirbel=vec2(texture2D(uPinsel,wu*vec2(3.,2.)).r,texture2D(uPinsel,wu*vec2(2.,3.)+.4).r)*.09;
    float w1=texture2D(uPinsel,(wu+wirbel)*vec2(6.,7.)).r, w2=texture2D(uPinsel,(wu+wirbel*.6)*vec2(17.,21.)).r, w4=texture2D(uPinsel,(wu+wirbel*.4)*vec2(47.,53.)).r,
      feld=smoothstep(.42,.60,texture2D(uPinsel,wu*vec2(2.3,3.1)+.7).r), wo=smoothstep(.50,.62,w1*.46+w2*.32+w4*.22+.03*sin(br*9.)+feld*.10-.035);
    e*=1.-.40*smoothstep(.50,.66,texture2D(uPinsel,(wu+wirbel+vec2(.004,-.003))*vec2(6.,7.)).r); float w3=texture2D(uPinsel,(wu+wirbel+vec2(-.003,.0025))*vec2(6.,7.)).r;
    e=mix(e,mix(vec3(.42,.52,.72),vec3(1.02,1.0,.97),smoothstep(-.05,.07,w1-w3+(w2-.5)*.18)),wo*.92);
    float glanz=pow(max(dot(reflect(R,N),normalize(vec3(-.45,.75,-.5))),0.),22.); e+=vec3(.20,.18,.14)*glanz*(1.-land)*(1.-wo);
    float rand=1.-max(dot(N,-R),0.); e=e*mix(.95,1.12,uSonne2.z)+vec3(.07,.25,.82)*pow(rand,6.)*.80+vec3(.004,.012,.038);
    // Direkt unter dem Schiff liegt die Erde schon im Abendschatten, so bleiben Deck und Kämpfer klar davor
    float dunkel=smoothstep(-.02,-.30,R.y)*(1.-.35*uSonne2.z); e=mix(e,e*vec3(.20,.27,.46)+vec3(.004,.010,.030),dunkel*.85);
    // In der Dämmerung gehen auf dem Land die Lichter der Städte an
    e+=vec3(1.5,.85,.32)*land*(1.-wo)*dunkel*smoothstep(.60,.78,texture2D(uPinsel,uv*vec2(61.,37.)).r)*smoothstep(.48,.66,f)*1.2;
    c=mix(e,vec3(.24,.52,1.05),smoothstep(.90,1.,rand)*.80);
  } else {
    // Lufthülle: hauchdünn und strahlend blau, bei Sonnenaufgang glüht sie
    float h=tief-1.; vec3 luft=mix(vec3(.22,.55,1.35),vec3(2.6,1.15,.40),uSonne2.z*exp(-pow(length(R.xy-S.xy)*1.9,2.)));
    c+=luft*(exp(-h*55.)*1.1+exp(-h*14.)*.16);
  }
  // Die Sonne
  float ds=length(R-S); vec2 ws=R.xy-S.xy; float w=atan(ws.y,ws.x);
  c+=(vec3(16.,12.,7.)*smoothstep(.036,.028,ds)+vec3(2.4,1.4,.6)*exp(-ds*15.)+vec3(.42,.20,.07)*exp(-ds*3.6)+vec3(1.4,1.1,.7)*exp(-ds*7.)*pow(abs(sin(w*3.+.5)),18.))*uSonne2.z;
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),.9),1.);
}`,t6=`
varying vec3 vR; ${Sy}
uniform sampler2D uPinsel; uniform float uZeit;
${v3}
vec2 bahn(float t,float hoch){ return vec2(1.15-2.3*t,-.10+hoch*sin(3.1416*t)); }
void main(){
  vec3 R=normalize(vR); float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.)); vec2 q=vec2(az*cos(el*.8),el);
  float p=texture2D(uPinsel,vec2(az*1.1,el*2.6)).r-.5, quer=dot(R,normalize(vec3(.66,-.74,.05))), laengs=dot(R,normalize(vec3(.74,.66,.0))), p2=texture2D(uPinsel,vec2(quer*1.5+uZeit*.0008,laengs*.42)).r, p3=texture2D(uPinsel,vec2(quer*3.1+.4,laengs*.95-uZeit*.0011)).r;
  // Ohne Luft ist der Himmel schwarz, bis hinunter zum Horizont. Nur ein Hauch Blau
  vec3 c=mix(vec3(.0035,.0040,.0100),vec3(.0015,.0016,.0050),smoothstep(0.,.5,el));
  // Milchstraße: schräges Band aus kaltem und warmem Sternenstaub mit dunklen Wolken darin
  float breit=exp(-quer*quer*30.), kern=exp(-quer*quer*190.), wol=p2*.6+p3*.4;
  float staub=smoothstep(.36,.62,wol), riss=smoothstep(.56,.34,texture2D(uPinsel,vec2(quer*3.6+.1,laengs*.8+.2)).r)*kern;
  c+=(vec3(.018,.025,.066)*breit*(.4+staub)+mix(vec3(.055,.055,.12),vec3(.20,.145,.10),staub)*kern*(.35+.9*staub))*(1.-riss*.6);
  c+=vec3(.10,.025,.06)*smoothstep(.60,.78,p3)*breit*.5;
  float frei=1.-riss*.7;
  // Alles zieht ganz langsam vorbei. Wenige große Sterne, dazwischen Ruhe, die feinen sammeln sich in der Milchstraße
  vec2 zug=q+vec2(uZeit*.0022,0.);
  c+=(sterne(zug*24.,.15,.042)*6.0+sterne(zug*46.+9.,.20+breit*.25,.075)*2.6+sterne(zug*110.+31.,.30+breit*.6,.13)*1.3)*frei;
  // Sonne: steigt alle anderthalb Minuten auf und blendet kurz
  float ts=fract(uZeit/96.+.30); vec2 S=bahn(clamp((ts-.05)/.5,0.,1.),.31); float da=smoothstep(.05,.12,ts)*smoothstep(.55,.48,ts), ds=length(q-S);
  c+=(vec3(2.2,2.0,1.8)*exp(-ds*26.)+vec3(.07,.068,.075)*exp(-ds*6.))*da+vec3(24.,20.,15.)*smoothstep(.040,.033,ds)*da;
  float w=atan(q.y-S.y,q.x-S.x); c+=vec3(.95,.90,.85)*exp(-ds*10.)*pow(abs(sin(w*4.+.4)),22.)*da*.8;
  // Die kleine Erde, dreht sich unter ihren Wolken
  vec2 E=vec2(-.13+.07*sin(uZeit*.011),.185+.015*sin(uZeit*.017)), m=q-E; float r=.066, d=length(m);
  if(d<r*1.02){ vec2 u=m/r; float z=sqrt(max(1.-dot(u,u),0.)); vec2 k=vec2(atan(u.x,z)+uZeit*.035,asin(clamp(u.y,-1.,1.)));
    float land=smoothstep(.50,.56,texture2D(uPinsel,k*vec2(.23,.34)+.13).r*.7+texture2D(uPinsel,k*vec2(.7,.9)).r*.3), wo=smoothstep(.52,.68,texture2D(uPinsel,k*vec2(.42,.95)+vec2(uZeit*.003,.6)).r);
    vec3 e=mix(vec3(.05,.24,.72),mix(vec3(.16,.44,.16),vec3(.52,.42,.18),smoothstep(.2,.7,abs(k.y+.2))),land); e=mix(e,vec3(.95,1.,1.08),max(wo,smoothstep(1.12,1.3,abs(k.y))));
    float l=clamp(dot(vec3(u,z),normalize(vec3(.62,.45,.55)))*1.25+.12,0.,1.); e=e*(l*1.65+.045)+vec3(.25,.55,1.2)*pow(1.-z,2.6)*(.25+l); c=mix(c,e,smoothstep(r*1.01,r*.985,d)); }
  c+=vec3(.16,.38,.95)*exp(-max(d-r,0.)*24.)*.36*step(r,d);
  // Ringplanet in Bonbonfarben
  vec2 P=vec2(.56,.215+.015*sin(uZeit*.02)), n=q-P; n=mat2(.94,-.34,.34,.94)*n; float pr=.040, pd=length(n), ring=length(n*vec2(1.,3.6));
  float r1=smoothstep(.052,.055,ring)*smoothstep(.088,.083,ring)*(.55+.45*sin(ring*420.)); bool vorn=n.y<0.;
  if(!vorn) c=mix(c,vec3(1.05,.72,.42),r1*.8);
  if(pd<pr){ vec2 u=n/pr; float z=sqrt(max(1.-dot(u,u),0.)); vec3 e=mix(vec3(.95,.42,.50),vec3(1.05,.74,.44),smoothstep(-.3,.3,sin(u.y*9.+p*2.))); c=mix(c,e*(clamp(dot(vec3(u,z),normalize(vec3(.5,.5,.6))),0.,1.)*1.1+.06),smoothstep(pr,pr*.96,pd)); }
  if(vorn) c=mix(c,vec3(1.15,.80,.48),r1*.8);
  // Sternschnuppen, mal einzeln, mal zwei kurz hintereinander
  for(int i=0;i<2;i++){ float takt=uZeit/(5.1+float(i)*2.3)+float(i)*.37, nr=floor(takt)+float(i)*50., l=fract(takt)*6.; if(l<1.&&h(nr)>.2){
    vec2 a=vec2(-.8+h(nr+3.)*1.9,.20+h(nr+5.)*.30), g=normalize(vec2(-1.,-.35-.4*h(nr+9.))), s=q-a-g*l*.42; float lang=dot(s,-g), ab=abs(dot(s,vec2(-g.y,g.x)));
    c+=mix(vec3(1.7,1.9,2.8),vec3(2.8,1.7,2.2),h(nr+1.))*smoothstep(.0032,.0,ab)*smoothstep(.19,.0,lang)*step(0.,lang)*sin(l*3.1416)*1.7; } }
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),1.),1.);
}`,n6=`
varying vec3 vR; ${Sy}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uBlitz, uBlitzArt; uniform vec3 uSonneHimmel, uBlitzOrt;
float h(float n){ return fract(sin(n)*43758.5453); }
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h(i),h(i+1.),f); }
// drei Graubilder untereinander: Sonne, Himmel, Deckkraft
vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float saz=atan(uSonneHimmel.x,-uSonneHimmel.z), sel=asin(uSonneHimmel.y);
  vec2 zs=vec2(az-saz,el-sel);
  float ds=length(zs*vec2(1.,1.25));
  // Himmel in gemalten Farbbändern
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5;
  float e=el+p*.035;
  float warm=exp(-abs(zs.x)*1.9);
  vec3 tief=mix(vec3(.022,.055,.20),vec3(.045,.075,.25),warm);
  vec3 mitte=mix(vec3(.13,.09,.32),vec3(.58,.19,.24),warm);
  vec3 rand=mix(vec3(.26,.09,.22),vec3(1.75,.62,.17),warm);
  vec3 c=mix(rand,mitte,smoothstep(-.02,.20,e));
  c=mix(c,tief,smoothstep(.12,.62,e));
  // hohe Schleier, vom Wind gezogen
  float s1=texture2D(uPinsel,vec2(az*.55+uZeit*.0016,el*2.4-az*.25)).r;
  float s2=texture2D(uPinsel,vec2(az*1.1+uZeit*.0026,el*5.5-az*.5+.3)).r;
  float schleier=smoothstep(.46,.78,s1*.62+s2*.42)*smoothstep(.05,.22,el);
  c=mix(c,mix(vec3(.44,.17,.32),vec3(1.7,.66,.28),warm),schleier*.5);
  // Sonne
  c+=vec3(2.2,.80,.20)*exp(-ds*5.)*.75+vec3(3.,1.6,.6)*exp(-ds*17.);
  float klar=1.;
  float blitzNah=uBlitz*exp(-dot((R-uBlitzOrt)*vec3(4.6,5.6,4.6),(R-uBlitzOrt)*vec3(4.6,5.6,4.6)));
  // Zwei Lagen Wolkentürme, die hintere blasser und langsamer
  for(int i=0;i<2;i++){
    float nah=float(i);
    vec2 uv=i==0?vec2(az*.78+.37-uWeg*.00028,(el+.035)*1.75):vec2(az*.50+.115-uWeg*.0006,(el+.075)*1.08);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.02,.98,w.z);
    float hoehe=clamp(uv.y*1.7,0.,1.);
    vec3 sonnig=mix(mix(vec3(.95,.24,.18),vec3(1.32,.45,.22),hoehe),vec3(2.5,1.12,.40),warm*.75);
    vec3 schatten=mix(mix(vec3(.070,.040,.16),vec3(.028,.048,.17),hoehe),vec3(.34,.10,.20),warm*.65);
    float st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5;
    vec3 wc=sonnig*w.x*w.x*1.12*(1.+st*.5)+schatten*w.y*(1.+st*.35);
    // Glut von innen und leuchtende Ränder zur Sonne hin
    float puls=.75+.25*sin(uZeit*.35+az*4.);
    wc+=vec3(1.25,.30,.09)*pow(max(1.-hoehe,0.),2.2)*(1.-w.y)*puls*A*(.35+warm*.8);
    wc+=vec3(5.,2.4,.9)*A*(1.-A)*4.*exp(-ds*3.4);
    wc+=mix(vec3(1.3,1.25,3.),vec3(2.4,1.3,2.8),h(uBlitzArt))*blitzNah*(w.y*.9+.1)*A*.95;
    vec3 luft=mix(vec3(.16,.085,.24),vec3(1.2,.40,.14),warm);
    wc=mix(wc,luft*A,mix(.52,.16,nah)+.5*smoothstep(.16,-.02,el)*(1.-.3*nah));
    c=c*(1.-A)+wc; klar*=1.-A*.62;
  }
  // Die Sonne brennt sich durch die Wolken
  c+=vec3(26.,13.,4.2)*smoothstep(.030,.021,length(zs*vec2(cos(el),1.)))*(klar*.8+.2)+vec3(2.6,1.05,.26)*exp(-ds*8.)*(.35+klar*.65);
  // Verästelter Blitz weit hinten
  if(uBlitz>.25&&uBlitzArt>.45){
    float baz=atan(uBlitzOrt.x,-uBlitzOrt.z); float y=el*42.+uBlitzArt*90.;
    float x=baz+(n1(y)-.5)*.045+(n1(y*3.1)-.5)*.016+(n1(y*.35)-.5)*.10;
    float b=smoothstep(.0032,.0,abs(az-x))+.25*exp(-abs(az-x)*130.);
    float ast=baz+(n1(y*1.4+7.)-.5)*.05+(uBlitzOrt.y-el)*.55;
    b+=.6*smoothstep(.0020,.0,abs(az-ast))*step(el,uBlitzOrt.y-.03);
    c+=vec3(3.5,3.2,7.)*b*uBlitz*smoothstep(uBlitzOrt.y+.03,uBlitzOrt.y-.03,el);
  }
  vec3 dunst=mix(vec3(.060,.070,.225),vec3(1.02,.34,.13),clamp(pow(max(dot(R,uSonneHimmel),0.),13.)*.95+.06,0.,1.));
  c=mix(c,dunst,smoothstep(.055,-.05,el)*.92);
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),1.),1.);
}`,r6=class{netz;tag;nacht=null;all=null;erde=null;burg=null;unruhig=!0;u;naechster=2.2;staerke=0;rest=0;flackern=0;constructor(e){this.u={uZeit:Y.uZeit,uWeg:Y.uWeg,uPinsel:Y.uPinsel,uSonneHimmel:Y.uSonneHimmel,uDunstWarm:Y.uDunstWarm,uDunstKalt:Y.uDunstKalt,uErde:{value:null},uRoll:{value:0},uSonne2:{value:new U},...x3,uWolken:{value:e},uBlitz:{value:0},uBlitzArt:{value:0},uBlitzOrt:{value:new U(.4,.15,-1).normalize()}},this.tag=this.material(n6),this.netz=new Cc(new Td(100,24,16),this.tag),this.netz.frustumCulled=!1,this.netz.renderOrder=50}material(e){return new cf({uniforms:this.u,side:1,depthWrite:!1,vertexShader:`varying vec3 vR; void main(){ vR=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:e})}zeige(e){if(e===`traeger`&&!this.u.uErde.value){let e=new bp().load(`./erde.webp`);e.wrapS=T,e.generateMipmaps=!1,e.minFilter=j,this.u.uErde.value=e}this.netz.material=e===`burgruine`?this.burg??=this.material(E3):e===`traeger`?this.erde??=this.material(e6):e===`traummond`?this.all??=this.material(t6):e===`leuchtturm`?this.nacht??=this.material(y3):this.tag,this.unruhig=e===`dachgarten`}lage(e,t,n){this.u.uRoll.value=e,this.u.uSonne2.value.set(t*.5,.15+.05*(1-t*t),n)}schritt(e,t){if(this.naechster-=e*(1+3*Math.abs(Y.uBoe.value)),this.naechster<=0&&this.unruhig){this.naechster=3+Math.random()*6,this.rest=.35+Math.random()*.5,this.staerke=.6+Math.random()*.4,this.u.uBlitzArt.value=Math.random();let e=-.1+Math.random()*.75,t=.12+Math.random()*.1;this.u.uBlitzOrt.value.set(Math.sin(e),Math.tan(t),-Math.cos(e)).normalize()}this.rest-=e;let n=this.rest>0?this.staerke*(.35+.65*Math.random()):0;this.flackern+=(n-this.flackern)*Math.min(1,e*(n>this.flackern?40:7)),this.u.uBlitz.value=this.flackern*(t?.25:1),Y.uBlitz.value=this.u.uBlitz.value*.16}einschlag(){this.rest=.22,this.naechster=Math.max(this.naechster,1.2),this.staerke=1.5,this.u.uBlitzArt.value=Math.random()*.4}blitz(){this.rest=.5,this.naechster=5,this.staerke=1,this.u.uBlitzArt.value=.7,this.u.uBlitzOrt.value.set(.2,.2,-1).normalize()}};async function i6(e){let t=await new bp().loadAsync(e);return t.colorSpace=``,t.format=he,t.wrapS=T,t.minFilter=N,t.magFilter=j,t.anisotropy=2,t}var a6=.45,o6=34,s6=new class{liste=[];stoss(e,t,n,r){this.liste.length>7&&this.liste.shift(),this.liste.push({x:e,y:t,kraft:n,weite:r,alter:0})}schritt(e){if(this.liste.length){for(let t of this.liste)t.alter+=e;this.liste=this.liste.filter(e=>e.alter<a6)}}wehe(e,t){for(let n of this.liste){let r=e.x-n.x,i=e.y-n.y,a=Math.hypot(r,i),o=n.alter-a/o6;if(o<0||a>n.weite)continue;let s=n.kraft*(1-a/n.weite)*Math.exp(-o*8),c=Math.max(a,.15);t.x+=r/c*s,t.y+=i/c*s*.7+s*.18,t.z+=Math.sin(o*31+e.y*5)*s*.22}}leere(){this.liste=[]}},c6=`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`;function l6(e,t){return new cf({vertexShader:c6,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var u6=.55,d6=class{r;szene=null;stufen=[];strahl=null;kamera=new dm(-1,1,1,-1,0,1);flaeche=new Cc(new wd(2,2));buehne=new va;sonne=new U;hell=l6(`varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); vec3 s=min(texture2D(t,u+o*px).rgb,vec3(12.)); c+=s/(1.+max(s.r,max(s.g,s.b))*.25); }
      c*=.25; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.85,2.2,l); gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new H}});runter=l6(`varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=texture2D(t,u).rgb*4.; c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new H}});hoch=l6(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float s;
    void main(){ vec3 c=vec3(0.); c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb;
      c=c*2.+texture2D(t,u+px*vec2(2,0)).rgb+texture2D(t,u-px*vec2(2,0)).rgb+texture2D(t,u+px*vec2(0,2)).rgb+texture2D(t,u-px*vec2(0,2)).rgb; gl_FragColor=vec4(c/12.*s,1.); }`,{t:{value:null},px:{value:new H},s:{value:.8}});strahlen=l6(`varying vec2 u; uniform sampler2D t; uniform vec2 ort; uniform float an;
    void main(){ vec2 d=(ort-u)/22.; vec2 p=u+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); vec3 c=vec3(0.); float w=1.;
      for(int i=0;i<20;i++){ c+=min(texture2D(t,p).rgb,vec3(2.5))*w; w*=.94; p+=d; } gl_FragColor=vec4(c*an/13.,1.); }`,{t:{value:null},ort:{value:new H},an:{value:0}});schluss;wellen=[new ri,new ri,new ri];einschlag=new ri;einschlagFarbe=new K(1,1,1);fahrt=[];kulisse=new Cc(new wd(2,2),new cf({vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D t,alt; uniform float misch; uniform vec3 wo;
      vec3 weich(sampler2D b){ vec2 r=vec2(.0016/wo.z,.0016); vec3 c=min(texture2D(b,u).rgb,vec3(8.)); for(int i=0;i<8;i++){ float w=float(i)*2.4; c+=min(texture2D(b,u+r*sqrt(float(i)+.7)*.62*vec2(cos(w),sin(w))).rgb,vec3(8.)); } return c/9.; }
      void main(){ vec3 c=weich(t); if(misch<1.) c=mix(weich(alt),c,misch); vec2 d=(u-wo.xy)*vec2(wo.z,1.); c*=mix(.24,.40,exp(-dot(d,d)*4.)); gl_FragColor=vec4(c,1.); }`,uniforms:{t:{value:null},alt:{value:null},misch:{value:1},wo:{value:new U(.75,.5,16/9)}},depthTest:!1,depthWrite:!1}));constructor(e){this.r=e,this.kulisse.frustumCulled=!1,this.kulisse.renderOrder=-1e3,this.kulisse.layers.set(3),this.schluss=l6(`varying vec2 u; uniform sampler2D t,g,s; uniform float scharf,glanz; uniform vec2 px; uniform float mitStrahl,zeit,dunkel,boe,nacht,uOrt,uGrau; uniform vec2 aus; uniform vec4 wellen[3]; uniform vec4 einschlag; uniform vec3 einschlagFarbe;
      vec3 film(vec3 x){ x*=.80; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){
        vec2 zug=vec2(0.); float kante=0.;
        for(int i=0;i<3;i++) if(wellen[i].w>0.){ vec2 r=(u-wellen[i].xy)*vec2(aus.x,1.); float d=length(r), b=(d-wellen[i].z)/.055, e=exp(-b*b)*wellen[i].w; zug-=normalize(r+1e-5)/vec2(aus.x,1.)*e; b=(d-wellen[i].z-.025)/.012; kante+=exp(-b*b)*wellen[i].w; }
        vec3 c=texture2D(t,u+zug).rgb;
        // Am Rand der Welle zerfällt das Licht in Farben, wie in dickem Glas
        if(dot(zug,zug)>1e-7){ c.r=texture2D(t,u+zug*1.45).r; c.b=texture2D(t,u+zug*.55).b; c+=c*kante*14.; }
        // Rechnet das Bild gröber, als der Bildschirm ist, werden Kanten nachgeschärft, nie über die Helligkeit der Nachbarn hinaus
        if(scharf>0.){ vec3 a=texture2D(t,u+vec2(px.x,0.)).rgb,b=texture2D(t,u-vec2(px.x,0.)).rgb,d=texture2D(t,u+vec2(0.,px.y)).rgb,e=texture2D(t,u-vec2(0.,px.y)).rgb;
          c=clamp(c+(c-(a+b+d+e)*.25)*scharf,min(c,min(min(a,b),min(d,e))),max(c,max(max(a,b),max(d,e)))); }
        c+=texture2D(g,u).rgb*glanz;
        if(mitStrahl>.5) c+=texture2D(s,u).rgb*mix(vec3(1.,.72,.45)*.55,vec3(.62,.85,1.15)*.16,uOrt)*(1.-.45*uGrau);
        // Randabdunklung ins Violette
        vec2 q=(u-.5)*vec2(1.,.92); float v=smoothstep(.28,.80,length(q));
        c=mix(c,c*mix(vec3(.34,.27,.56),vec3(.34),uGrau),v*.9);
        // Sturmböe: Das Gold kippt in kaltes Stahlblau, nur die Lichter glühen weiter
        if(boe>0.){ float hell=smoothstep(.9,2.6,max(c.r,max(c.g,c.b))); float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.86)*mix(vec3(.36,.60,1.02),vec3(.92,.90,1.),hell),boe*.9); c*=1.-boe*.22*v; }
        // Adnaya holt den Mond: Es wird Nacht, nur Lichter glühen weiter
        if(nacht>0.){ float hell=smoothstep(1.1,2.8,max(c.r,max(c.g,c.b))); float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(mix(vec3(g),c,.5)*vec3(.24,.33,.86),c*vec3(.62,.66,1.),hell),nacht); }
        c*=1.-dunkel*.7;
        if(einschlag.z>0.){ // Einschlagbild: zwei Farben und Strahlen, die alle auf den Treffer zeigen
          vec2 r=(u-einschlag.xy)*vec2(aus.x,1.); float d=length(r), w=atan(r.y,r.x)*21., n=floor(w), z=fract(sin(n*91.7+einschlag.w*37.)*4375.5), f=abs(fract(w)-.5);
          float strahl=step(.38,z)*smoothstep(.5*z,.0,f)*smoothstep(.16+z*.22,.62,d);
          float h=smoothstep(.10,.42,dot(c,vec3(.3,.59,.11))*.5); vec3 e=mix(vec3(.035,.012,.07),einschlagFarbe,h);
          e=mix(e,vec3(1.9,1.75,1.5),max(strahl,smoothstep(.17,.05,d)*.55)); c=mix(c,e,einschlag.z); }
        c=film(c);
        float l=dot(c,vec3(.25,.62,.13));
        c=mix(vec3(l),c,1.10);
        // Schatten kühl, Lichter warm
        c+=vec3(-.012,-.004,.030)*(1.-.85*uGrau)*(1.-smoothstep(0.,.45,l))+vec3(.022,.008,-.018)*smoothstep(.45,1.,l);
        c=pow(max(c,0.),vec3(1./2.2));
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(zeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;
        gl_FragColor=vec4(c,1.);
      }`,{scharf:{value:0},glanz:{value:u6},px:{value:new H},uOrt:Y.uOrt,uGrau:Y.uGrau,t:{value:null},g:{value:null},s:{value:null},mitStrahl:{value:0},zeit:{value:0},dunkel:{value:0},nacht:{value:0},boe:{value:0},aus:{value:new H(16/9,1)},wellen:{value:this.wellen},einschlag:{value:this.einschlag},einschlagFarbe:{value:this.einschlagFarbe}}),this.buehne.add(this.flaeche),this.flaeche.frustumCulled=!1}groesse(e,t,n,r=1){this.weg();let i=n.sparfarben&&this.r.extensions.has(`EXT_color_buffer_float`),a={type:i?le:ie,format:i?de:fe,minFilter:j,magFilter:j,depthBuffer:!1};this.schluss.uniforms.scharf.value=r<.9?Math.min(.9,(1-r)*1.6):0,this.schluss.uniforms.px.value.set(1/e,1/t),this.schluss.uniforms.aus.value.set(e/t,1),this.szene=new ai(e,t,{...a,depthBuffer:!0,resolveDepthBuffer:!1,samples:n.kantenglaettung});let o=Math.max(2,e>>2),s=Math.max(2,t>>2);for(let e=0;e<n.glanzStufen;e++)this.stufen.push(new ai(o,s,a)),o=Math.max(2,o>>1),s=Math.max(2,s>>1);n.strahlen&&(this.strahl=new ai(Math.max(2,Math.floor(e/n.strahlen)),Math.max(2,Math.floor(t/n.strahlen)),a))}male(e,t,n=!1){this.flaeche.material=e,e.blending=n?2:0,e.transparent=n,this.r.setRenderTarget(t),this.r.render(this.buehne,this.kamera)}async probe(e,t,n,r){let i=this.r,a=e=>new Promise(t=>setTimeout(t,e));if(!this.szene||!n())return;i.setRenderTarget(this.szene);let o=i.compileAsync(e,t);i.setRenderTarget(null),r(),await o,await a(900);for(let e of[...i.info.programs??[]]){if(!n())return;r(),e.getUniforms(),await a(30)}this.szene&&n()&&(i.setRenderTarget(this.szene),i.render(e,t),i.setRenderTarget(null),r())}schneide(){this.fahrt.reverse()}ohneFahrt(){this.fahrt.forEach(e=>e.dispose()),this.fahrt=[]}zeichneFahrt(e,t,n){let r=this.szene;this.fahrt.length||(this.fahrt=[0,1].map(()=>new ai(r.width,r.height,{type:r.texture.type,format:r.texture.format,minFilter:j,magFilter:j,depthBuffer:!0,resolveDepthBuffer:!1,samples:r.samples})));let[i,a]=this.fahrt,o=this.kulisse.material.uniforms;this.r.setRenderTarget(i),this.r.clear(),this.r.render(e,t),o.t.value=i.texture,o.alt.value=a.texture,o.misch.value=n,o.wo.value.set(t.aspect>1.2?.75:.5,.52,t.aspect)}zeichne(e,t,n,r,i=0,a=null){let o=this.szene;if(!o)return;let s=this.r;a&&this.zeichneFahrt(e,t,a.misch),s.setRenderTarget(o),s.clear(),s.render(e,a?.kamera??t);let[c]=this.stufen;if(!c)return;let l=(e,t,n=1)=>{e.uniforms.t.value=t.texture,(e.uniforms.px?.value)?.set(n/t.width,n/t.height)};l(this.hell,o,1),this.male(this.hell,c);for(let e=1;e<this.stufen.length;e++)l(this.runter,this.stufen[e-1]),this.male(this.runter,this.stufen[e]);if(this.strahl){this.sonne.copy(xy).multiplyScalar(500).add(t.position).project(t);let e=this.strahlen.uniforms;e.ort.value.set(this.sonne.x*.5+.5,this.sonne.y*.5+.5),e.an.value=Math.max(0,1-Math.max(0,Math.abs(this.sonne.x)-.9)*1.2)*+(this.sonne.z<1),e.t.value=(this.stufen[1]??c).texture,this.male(this.strahlen,this.strahl)}for(let e=this.stufen.length-1;e>0;e--)l(this.hoch,this.stufen[e],.5),this.male(this.hoch,this.stufen[e-1],!0);let u=this.schluss.uniforms;u.glanz.value=u6/(a?.nah??1),u.t.value=o.texture,u.g.value=c.texture,u.s.value=this.strahl?.texture??c.texture,u.mitStrahl.value=+!!this.strahl,u.zeit.value=n,u.dunkel.value=r,u.nacht.value=i<.01?0:i,u.boe.value=Math.abs(Y.uBoe.value),this.male(this.schluss,null)}foto(e,t,n,r){let i=this.r,a={type:ie,format:fe,minFilter:j,magFilter:j,depthBuffer:!1},o=new ai(n,r,{...a,depthBuffer:!0,samples:4}),s=new ai(n,r,{depthBuffer:!1}),c=[2,3,4].map(e=>new ai(Math.max(2,n>>e),Math.max(2,r>>e),a)),l=this.schluss.uniforms,u=Object.entries(l).map(([e,t])=>[e,t.value instanceof H?t.value.clone():t.value]),d=this.einschlag.z,f=(e,t,n=1)=>{e.uniforms.t.value=t.texture,(e.uniforms.px?.value)?.set(n/t.width,n/t.height)};i.setRenderTarget(o),i.clear(),i.render(e,t),f(this.hell,o),this.male(this.hell,c[0]);for(let e of[1,2])f(this.runter,c[e-1]),this.male(this.runter,c[e]);for(let e of[2,1])f(this.hoch,c[e],.5),this.male(this.hoch,c[e-1],!0);let p=this.wellen.map(e=>e.w);this.wellen.forEach(e=>{e.w=0}),this.einschlag.z=0;for(let e of[`scharf`,`mitStrahl`,`zeit`,`dunkel`,`nacht`,`boe`])l[e].value=0;l.glanz.value=u6,l.aus.value.set(n/r,1),l.t.value=o.texture,l.g.value=l.s.value=c[0].texture,this.male(this.schluss,s);for(let[e,t]of u)t instanceof H?l[e].value.copy(t):l[e].value=t;this.wellen.forEach((e,t)=>{e.w=p[t]}),this.einschlag.z=d,i.setRenderTarget(null);let m=new Uint8Array(n*r*4);return i.readRenderTargetPixelsAsync(s,0,0,n,r,m).then(()=>m).finally(()=>{for(let e of[o,s,...c])e.dispose()})}weg(){[this.szene,this.strahl,...this.stufen].forEach(e=>e?.dispose()),this.szene=this.strahl=null,this.stufen=[],this.ohneFahrt()}};function f6(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#808080`,t.fillRect(0,0,256,256);let n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<620;e++){let e=r()*256,n=r()*256,i=(r()-.5)*1.1+.5,a=24+r()*52,o=3+r()*11,s=r()>.5;for(let r of[-256,0,256])for(let c of[-256,0,256])if(!(e+r<-90||e+r>346||n+c<-90||n+c>346)){t.save(),t.translate(e+r,n+c),t.rotate(i);for(let e=0;e<5;e++)t.fillStyle=s?`rgba(255,255,255,${.05+e%3*.02})`:`rgba(0,0,0,${.05+e%3*.02})`,t.beginPath(),t.ellipse(e*2-4,(e-2)*o*.4,a*(.4+.12*(e*7%4)),o*.28,0,0,7),t.fill();t.restore()}}let i=new Cu(e);return i.colorSpace=``,i.wrapS=i.wrapT=T,i.minFilter=N,i.anisotropy=4,i}var p6=[`niedrig`,`mittel`,`hoch`,`sehrhoch`],m6={niedrig:{aufloesung:1,feiner:0,kantenglaettung:2,sparfarben:!0,schatten:0,schattenFest:1024,schattenNah:512,strahlen:0,glanzStufen:3,teilchen:130,regen:200,treibgut:38,stadt:.55,dreiecke:.5},mittel:{aufloesung:1.5,feiner:0,kantenglaettung:2,sparfarben:!0,schatten:1,schattenFest:2048,schattenNah:1024,strahlen:8,glanzStufen:4,teilchen:260,regen:480,treibgut:67,stadt:.8,dreiecke:.7},hoch:{aufloesung:2,feiner:0,kantenglaettung:4,sparfarben:!1,schatten:2,schattenFest:2048,schattenNah:2048,strahlen:8,glanzStufen:5,teilchen:420,regen:900,treibgut:109,stadt:1,dreiecke:1},sehrhoch:{aufloesung:3,feiner:1.4,kantenglaettung:4,sparfarben:!1,schatten:3,schattenFest:4096,schattenNah:2048,strahlen:4,glanzStufen:6,teilchen:640,regen:1400,treibgut:109,stadt:1,dreiecke:1}},h6=`crush-brawlers-stufe`,g6=864e5;function _6(){try{let e=JSON.parse(localStorage.getItem(h6)??`null`);return e&&p6.includes(e.stufe)&&e.bis>Date.now()?e:null}catch{return null}}function v6(e){try{localStorage.setItem(h6,JSON.stringify(e))}catch{}}var y6=()=>matchMedia(`(pointer: coarse)`).matches;function b6(e){let t=p6[p6.indexOf(e)-1];if(!t)return null;let n=_6(),r=n?.zuviel===e?Math.min(3,(n.mal??0)+1):1;return v6({stufe:t,bis:Date.now()+30*g6,zuviel:e,mal:r,wieder:Date.now()+[0,g6/96,g6,7*g6][r]}),t}function x6(e){let t=p6[p6.indexOf(e)+1],n=_6();return!t||t===`sehrhoch`&&y6()||n?.zuviel===t&&(n.wieder??0)>Date.now()?null:(v6({...n,stufe:t,bis:Date.now()+30*g6}),t)}function S6(){let e=_6();if(e)return e.stufe;let t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??4;return y6()?t<=4&&n<=3?`niedrig`:`mittel`:t>=6?`hoch`:`mittel`}var C6=7,w6=16,T6=class{runter;neu;faktor=1;summe=0;anzahl=0;schonzeit=2;gut=0;voll=0;geduld=C6;probe=-1;ziel=1/54;vorher=0;versuche=0;constructor(e,t){this.runter=e,this.neu=t}get reif(){return this.voll>=w6&&this.ziel===1/54}setze(e){this.faktor=e,this.schonzeit=.8,this.neu()}bild(e){if(e>.25)return;if(this.schonzeit>0){this.schonzeit-=e;return}if(this.summe+=e,this.anzahl++,this.summe<1.5)return;let t=this.summe/this.anzahl;if(this.summe=this.anzahl=0,t<=this.ziel)this.vorher=this.versuche=0,this.probe>=0&&++this.probe>6&&(this.probe=-1,this.geduld=Math.max(C6,this.geduld>>1)),this.faktor>.97?this.voll++:++this.gut>this.geduld&&(this.gut=this.probe=0,this.setze(this.faktor>.88?1:this.faktor*1.12));else{if(this.gut=this.voll=0,this.probe>=0&&(this.probe=-1,this.geduld=Math.min(160,this.geduld*3)),this.vorher===0)this.vorher=t;else if(++this.versuche>=2&&t>this.vorher*.94){this.ziel=t*1.12,this.vorher=this.versuche=0,this.setze(1);return}this.faktor>.66?this.setze(Math.max(.6,this.faktor*Math.max(.75,1/60/t))):this.runter()?this.setze(.9):this.faktor>.45&&this.setze(this.faktor*.85)}}zurueck(){this.faktor=1,this.schonzeit=2,this.ziel=1/54,this.geduld=C6,this.probe=-1,this.summe=this.anzahl=this.gut=this.voll=this.vorher=this.versuche=0}},E6=13,eb=2.5,tb=class{gelenke;zaeh=20;frisch=!0;q=new pr;v=new U;constructor(e){this.gelenke=[...e].map(e=>({knochen:e,roh:e.quaternion.clone(),rohOrt:e.position.clone(),sicht:e.quaternion.clone(),sichtOrt:e.position.clone(),dreht:new U,rutscht:new U,weit:new U,weitV:new U,ort:new U,ortV:new U}))}vorher(){for(let e of this.gelenke)e.knochen.quaternion.copy(e.roh),e.knochen.position.copy(e.rohOrt)}loslassen(){this.frisch=!0}nachher(e,t,n,r){t&&(this.zaeh=n);let i=this.zaeh,a=Math.exp(-i*e),{q:o,v:s}=this;for(let n of this.gelenke){let c=n.knochen;n.roh.copy(c.quaternion),n.rohOrt.copy(c.position),this.frisch?(n.weit.set(0,0,0),n.weitV.set(0,0,0),n.ort.set(0,0,0),n.ortV.set(0,0,0)):t&&(rb(o.copy(n.roh).invert().premultiply(n.sicht),n.weit),n.weitV.copy(n.dreht).clampLength(0,E6).multiplyScalar(r),n.ort.copy(n.sichtOrt).sub(n.rohOrt),n.ortV.copy(n.rutscht).clampLength(0,eb).multiplyScalar(r)),e>0&&(nb(n.weit,n.weitV,i,a,e,s),nb(n.ort,n.ortV,i,a,e,s));let l=n.weit.length();l>1e-4&&c.quaternion.premultiply(o.setFromAxisAngle(s.copy(n.weit).divideScalar(l),l)),n.ort.lengthSq()>1e-9&&c.position.add(n.ort),e>0&&(this.frisch?(n.dreht.set(0,0,0),n.rutscht.set(0,0,0)):(rb(o.copy(n.sicht).invert().premultiply(c.quaternion),n.dreht).divideScalar(e),n.rutscht.copy(c.position).sub(n.sichtOrt).divideScalar(e))),n.sicht.copy(c.quaternion),n.sichtOrt.copy(c.position)}this.frisch=!1}};function nb(e,t,n,r,i,a){a.copy(e).multiplyScalar(n).add(t),e.addScaledVector(a,i).multiplyScalar(r),t.addScaledVector(a,-n*i).multiplyScalar(r)}function rb(e,t){let n=e.w<0?-1:1,r=Math.hypot(e.x,e.y,e.z);return r<1e-7?t.set(0,0,0):t.set(e.x,e.y,e.z).multiplyScalar(n*2*Math.atan2(r,e.w*n)/r)}var ib=30,ab=.42,ob=class{breit;netz;punkte=[];ort=new Eo(new Float32Array(180),3).setUsage(yn);wert=new Eo(new Float32Array(240),4).setUsage(yn);geo=new gs;weg=0;constructor(e,t){this.breit=t,this.geo.setAttribute(`position`,this.ort),this.geo.setAttribute(`wert`,this.wert);let n=[];for(let e=0;e<29;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);this.geo.setIndex(n),this.netz=new Cc(this.geo,new cf({uniforms:{f:{value:e},uPinsel:Y.uPinsel},side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 wert; varying vec4 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 w; uniform vec3 f; uniform sampler2D uPinsel;
        void main(){ float n=texture2D(uPinsel,vec2(w.z*.10,w.x*.42+.3)).r, borste=texture2D(uPinsel,vec2(w.z*.05+.5,w.x*1.7)).r;
          float rand=smoothstep(1.,.45,abs(w.x)+(n-.5)*.9), faser=smoothstep(.30+w.w*.36,.62+w.w*.30,borste*.55+n*.45+.12);
          float a=rand*faser*w.y*(1.-w.w)*.66; if(a<.004) discard;
          gl_FragColor=vec4(f*(.42+.40*smoothstep(.5,.0,abs(w.x)))*a,a*.72); }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=61,this.netz.matrixAutoUpdate=!1,this.netz.visible=!1,this.netz.layers.set(2)}schritt(e,t,n){let r=this.punkte;for(let t of r)t.alter+=e;for(;r[0]&&r[0].alter>ab;)r.shift();let i=r[r.length-1],a=i?Math.hypot(t.x-i.x,t.y-i.y):1;if(i&&a>2.4&&(r.length=0),a>.1&&(n>0||i&&i.kraft>0)){let e=r.length>=ib?r.shift():{x:0,y:0,kraft:0,alter:0,weg:0};this.weg+=Math.min(a,1),e.x=t.x,e.y=t.y,e.kraft=n,e.alter=0,e.weg=this.weg,r.push(e)}let o=r.length;if(this.netz.visible=o>2,!(o<3)){for(let e=0;e<o;e++){let t=r[Math.max(0,e-2)],n=r[Math.min(o-1,e+2)],i=r[e],a=Math.hypot(n.x-t.x,n.y-t.y)||1,s=i.alter/ab,c=this.breit*(1-.55*s),l=-(n.y-t.y)/a*c,u=(n.x-t.x)/a*c,d=i.kraft*Math.min(1,e/3);this.ort.setXYZ(e*2,i.x+l,i.y+u,-.35),this.ort.setXYZ(e*2+1,i.x-l,i.y-u,-.35),this.wert.setXYZW(e*2,1,d,i.weg,s),this.wert.setXYZW(e*2+1,-1,d,i.weg,s)}this.geo.setDrawRange(0,(o-1)*6),this.ort.needsUpdate=this.wert.needsUpdate=!0}}leere(){this.punkte.length=0,this.netz.visible=!1}raeumeAuf(){this.geo.dispose(),this.netz.material.dispose()}},sb={schuesse:5,super:2,pause:.85,kuehlt:.24},cb=class{zeigt=0;nach=0;wert=0;still=9;seitNach=0;einsatz(){this.still<.09||(this.wert=Math.min(1,this.wert+1/sb.schuesse),this.feuert())}feuert(){this.still=0,this.nach=0}schritt(e,t,n){let r=this.still;this.still+=e,this.seitNach+=e,t&&(this.wert=Math.min(1,this.wert+e/sb.super),this.feuert());let i=n?.18:sb.pause;r<i&&this.still>=i&&this.wert>0&&(this.nach=this.wert,this.seitNach=0),this.still>sb.pause*1.5&&(this.wert=Math.max(0,this.wert-e*sb.kuehlt)),this.zeigt+=(this.wert-this.zeigt)*(1-Math.exp(-e*9)),this.zeigt<.01&&(this.zeigt=0)}rest(e){return this.nach>0?Math.max(0,1-this.seitNach/e):0}get seit(){return this.seitNach}ruhe(){this.zeigt=this.nach=this.wert=0,this.still=9}},lb=new K(.8,.84,.92),ub=new K(1.05,.62,.5),db=new K(3.4,.3,.05),fb=new K(4.4,2.9,.8),pb=new K(.62,.86,1.1),mb=new K(.8,.27,.15),hb=new K(1.05,.5,.32),gb=new K(4.4,2,.5),_b=new K(2.7,3,5),vb=new K(4.6,3.5,1.5),yb=new K(1.8,4.2,4);function bb(e,t,n,r,i,a=!1){let o=.5+n*.6;e.neu({x:t.x+(Math.random()-.5)*.1,y:t.y+.04,z:t.z+.12,vx:Math.sin(i*5)*.35+(Math.random()-.5)*.4,vy:1.3+Math.random()*(.6+n*1.3),form:Math.random()<.45?X.Staub:X.Weich,zug:.7,g0:.1*o,g1:(.45+Math.random()*.45)*o,dauer:.7+n*.6+Math.random()*.4,vd:1.2},a?ub:lb,(.13+n*.09)*(.4+.6*r))}var xb={onno:{art:1,knochen:`kette6`,bis:`kette3`,zaehlt:`treffer`},sojina:{art:2,knochen:`griff`,zaehlt:`treffer`},tilda:{art:3,knochen:`hammer`,zaehlt:`treffer`},adnaya:{art:4,knochen:`kopf`,zaehlt:`schlag`},kai:{art:5,knochen:`klinge`,zaehlt:`schlag`}},Sb=class{figur;teilchen;ort;hitze=new cb;art;werte=new U;uniforms={uWaffe:{value:this.werte},uWaffeM:{value:new G},uWaffenkn:{value:new H(-1,-1)}};zauber=0;imSuper=!1;takt=0;atem=0;gezaehlt=0;p=new U;constructor(e,t,n){this.figur=e,this.teilchen=t,this.ort=n,this.art=xb[e]}miss(e){let t=t=>e.skeleton.bones.findIndex(e=>e.name===t),n=t(this.art.knochen),r=this.art.bis?t(this.art.bis):n;n<0||r<0||(this.uniforms.uWaffeM.value.multiplyMatrices(e.skeleton.boneInverses[n],e.bindMatrix),this.uniforms.uWaffenkn.value.set(Math.min(n,r),Math.max(n,r)))}treffer(){this.art.zaehlt===`treffer`&&this.zaehle()}schlag(e){this.art.zaehlt===`schlag`&&(e||this.figur===`adnaya`)&&this.zaehle()}zaehle(){this.hitze.einsatz(),this.gezaehlt++}ruhe(){this.hitze.ruhe(),this.zauber=0,this.imSuper=!1,this.werte.set(0,0,0)}streue(e,t,n){this.takt+=t*e*(v.ruhig?.5:1);for(let e=Math.min(4,Math.floor(this.takt));e>0;e--)n();this.takt%=1}schritt(e,t,n,r,i){if(e<=0)return 0;let a=this.hitze,o=this.werte,s=this.teilchen,c=this.p,l=()=>Math.random()-.5,u=this.gezaehlt>0;this.gezaehlt=0;let f=this.figur!==`kai`&&(n.lage===S.Angriff&&n.angriff===y.Super||this.figur===`adnaya`&&d(n));if(this.imSuper&&!f&&(this.zauber=4.5),a.schritt(e,f,this.imSuper&&!f||this.figur===`onno`&&a.zeigt>.95),this.imSuper=f,this.zauber=f?0:Math.max(0,this.zauber-e),o.set(a.zeigt,a.nach>0?Math.min(1,a.seit/2.6):0,Math.min(1,this.zauber/1.2)),a.zeigt===0&&a.nach===0&&this.zauber===0)return 0;let p=a.zeigt,m=a.nach;s.stil=null;let h=0;if(this.figur===`onno`){p>.05&&(this.ort(`kette6`,.24,c),s.neu({x:c.x,y:c.y,z:c.z+.13,form:X.Weich,g0:.7+p*.7,g1:.7+p*.7,dauer:.03,glut:.6},db,.16*p));let t=a.rest(.6+m*2.8);t>0&&this.streue((4+m*30)*(.3+.7*t),e,()=>{this.ort(`kette6`,.05+Math.random()*.06,c),bb(s,c,m,t,a.seit,Math.random()<.45)})}else if(this.figur===`sojina`){let n=a.rest(1.2+m*1.4);n>0&&this.streue(10+m*34*n,e,()=>{this.ort(`griff`,.12+Math.random()*m*.92,c),s.neu({x:c.x+l()*.06,y:c.y+l()*.06,z:c.z+.1,vx:l()*.7,vy:.35+Math.random()*.7,form:X.Funke,streck:1,zug:1.2,g0:.11+Math.random()*.07,g1:.02,dauer:.6+Math.random()*.6,glut:1},fb,.9)}),p>.92&&(u||Math.sin(t*5)>.995)&&(this.ort(`griff`,.08,c),s.neu({x:c.x,y:c.y,z:c.z+.2,form:X.Funke,streck:1,g0:.62,g1:.05,dauer:.32,glut:1},fb,1)),this.zauber>0&&this.streue(26*Math.min(1,this.zauber/1.5),e,()=>{this.ort(`griff`,.1+Math.random()*.95,c),s.neu({x:c.x,y:c.y,z:c.z-.05+l()*.3,vx:l()*.4,vy:.15+Math.random()*.3,form:X.Staub,zug:.8,g0:.14,g1:.5+Math.random()*.25,dauer:.9,vd:l()*2,glut:.35},pb,.17)})}else if(this.figur===`tilda`){if(u){this.ort(`hammer`,.62,c);for(let e=0;e<3+p*9;e++){let e=Math.random()*6.283,t=2+Math.random()*4;s.neu({x:c.x,y:c.y,z:c.z+.15,vx:Math.cos(e)*t,vy:Math.sin(e)*t+1,form:X.Funke,streck:6,zug:2.5,schwer:11,g0:.08,g1:.02,dauer:.3+Math.random()*.2,glut:1},gb,1)}}let t=(e,t,n,r,i,a,o)=>s.neu({x:e,y:t,z:n,vx:r,vy:i,form:X.Staub,zug:2.6,schwer:.8,g0:.12*a,g1:(.4+Math.random()*.35)*a,dauer:.45+Math.random()*.4,vd:l()*3},Math.random()<.4?hb:mb,o);if(r&&p>.5&&this.streue(60*p,e,()=>{this.ort(`hammer`,.55+Math.random()*.12,c),t(c.x+l()*.15,c.y+l()*.15,c.z-.1,l(),.2+l(),.9,.42)}),m>.3&&!r)for(let n=0;n<Math.round(m*3);n++){let r=.15+n*.34;if(a.seit-e<r&&a.seit>=r){this.ort(`hammer`,.6,c),h=Math.max(h,.5);for(let e=0;e<9;e++)t(c.x+l()*.2,c.y-.03,c.z+.1,l()*2.6,-.5-Math.random()*1.2,.85,.5*(1-n*.2))}}}else if(this.figur===`adnaya`){let t=Math.round(1+m*4);if(this.atem=m>0?this.atem-e:.1,m>0&&this.atem<=0&&a.rest(t*.62)>0&&n.lage!==S.Angriff){this.atem=.42+a.seit*.07,h=.4+m*.6,this.ort(`mund`,0,c);for(let e=0;e<4;e++)s.neu({x:c.x+n.blick*(.06+e*.03),y:c.y-.01,z:c.z+.14,vx:n.blick*(.9+Math.random()*.6),vy:.15+l()*.4,form:e%2?X.Staub:X.Weich,zug:2.4,schwer:-.5,g0:.07,g1:.24+m*.16,dauer:.55,vd:1,glut:.2},lb,.34)}this.zauber>0&&this.streue(22*Math.min(1,this.zauber/1.5),e,()=>{this.ort(`kopf`,.24+Math.random()*.2,c),s.neu({x:c.x+l()*.42,y:c.y,z:c.z+.2,vx:l()*.2,vy:-.15-Math.random()*.3,form:X.Funke,streck:1,zug:.5,g0:.05+Math.random()*.09,g1:.01,dauer:.35+Math.random()*.5,glut:1},Math.random()<.35?vb:_b,1)})}else p>.15&&(s.stil=i,this.streue((m>0?5:3+p*13)*p,e,()=>{this.ort(`klinge`,Math.random()*.16,c);let e=c.x,t=c.y,n=Math.random()*6.283;for(let r=0;r<4;r++){let r=.035+Math.random()*.03*(1+p);n+=l()*2.2,s.neu({x:e+Math.cos(n)*r,y:t+Math.sin(n)*r,z:c.z+.2,vx:Math.cos(n)*.001,vy:Math.sin(n)*.001,form:X.Funke,streck:6,zug:0,g0:r*.36,g1:r*.25,dauer:.07+Math.random()*.05,glut:1},yb,1),e+=Math.cos(n)*r*1.7,t+=Math.sin(n)*r*1.7}}),this.ort(`klinge`,.66,c),s.neu({x:c.x,y:c.y,z:c.z-.1,form:X.Weich,g0:1.5,g1:1.5,dauer:.03,glut:1},yb,.1*p*(.75+.25*Math.sin(t*53))),s.stil=null);return h}},Cb=new K(.1,2.3,2),wb=new K(1.5,4,3.7),Tb=[[`fa3`,64],[`fb3`,36],[`fc3`,8],[`fd3`,-22]],Eb=new U(0,1,0),e8=new U(0,0,-1),t8=new U(0,0,1),n8=Math.PI/180,r8=new K(3.4,.2,.04),i8=x.kai.spezial[y.Super-y.SpezialStand],a8=class{b;ruhe;welt=new pr;constructor(e){this.b=e,this.ruhe=e.quaternion.clone(),e.getWorldQuaternion(this.welt)}dreh(e){this.b.quaternion.copy(this.welt).invert().multiply(e).multiply(this.welt).premultiply(this.ruhe)}},o8=class{teilchen;glut;federn=[];wurzeln=[];duesen;k;stile={wurf:null,strahl:null};auf=0;schub=0;schlag=0;takt=0;hitze=new cb;dampfTakt=0;folgt=0;zielt;klappen=[];klafft=0;a=new pr;c=new pr;p=new U;r=new U;constructor(e,t,n){this.teilchen=t,this.glut=n;let r=this.k=t=>{let n=e.get(t);if(!n)throw Error(`Knochen fehlt: ${t}`);return n};for(let[e,t]of[[`L`,1],[`R`,-1]]){this.wurzeln.push({g:new a8(r(`fluegel${e}`)),q:t});for(let[n,i]of Tb)this.federn.push({g:new a8(r(n+e)),q:t,w:i})}this.zielt={b:r(`oberarmR`),vor:new pr,an:!1},this.duesen=[r(`dueseL`),r(`dueseR`)];let i=r(`muendung`),a=new U(0,1,0).transformDirection(i.matrixWorld),o=new U().setFromMatrixPosition(i.matrixWorld);for(let t=1;e.has(`klappe${t}R`);t++){let e=r(`klappe${t}R`),n=new U().setFromMatrixPosition(e.matrixWorld).sub(o);this.klappen.push({g:new a8(e),achse:a.clone().cross(n.addScaledVector(a,-n.dot(a))).normalize()})}}ziele(e,t,n){this.zielt.an=!1;let r=n.lage===S.Angriff&&n.angriff===y.Super&&n.zeit>12&&n.zeit<=i8.anlauf+i8.aktiv;if(this.folgt+=(+!!r-this.folgt)*(1-Math.exp(-e*(r?22:10))),!r&&this.folgt<.01){this.folgt=0;return}this.r.set(0,1,0).transformDirection(this.k(`muendung`).matrixWorld);let i=Math.atan2(this.r.y,this.r.x*n.blick),a=(c(n,x.kai)?Math.sin(t*71)*.012:0)-i;Math.abs(a)<2.2&&this.kippe(this.zielt,a*n.blick*this.folgt)}kippe(e,t){e.vor.copy(e.b.quaternion),e.an=!0,e.b.parent.getWorldQuaternion(this.c),this.a.setFromAxisAngle(t8,t).multiply(this.c),e.b.quaternion.premultiply(this.c.invert().multiply(this.a)),e.b.updateMatrixWorld(!0)}stelle(e,t,n,r){this.zielt.an&&(this.zielt.b.quaternion.copy(this.zielt.vor),this.zielt.an=!1);let i=n.lage===S.Angriff,a=i&&(n.angriff===y.SpezialSturz||n.angriff===y.LuftTief)&&n.boden<0,o=i&&n.angriff===y.SpezialHoch&&n.zeit>=7&&n.zeit<24,s=i&&(n.angriff===y.SpezialSeite||n.angriff===y.Lauf)&&n.zeit>7&&n.zeit<26,c=i&&n.angriff===y.Super&&n.boden<0,l=n.fliegt||o||a&&n.zeit<12||c?1:0;this.auf+=(l-this.auf)*(1-Math.exp(-e*(l?15:9))),l===0&&this.auf<.03&&(this.auf=0);let u=o||a?1.35:n.fliegt?.75+(r>1?.3:0):s?.8:n.boden<0&&r>4?.35:0;this.schub+=(u-this.schub)*(1-Math.exp(-e*24)),this.schlag+=e*(n.fliegt?7.5:3);let d=this.auf,f=Math.sin(this.schlag)*9*d;for(let{g:e,q:t}of this.wurzeln)this.a.setFromAxisAngle(e8,-t*(6+f)*n8*d),this.c.setFromAxisAngle(Eb,t*(16+5*Math.cos(this.schlag))*n8*d),e.dreh(this.c.multiply(this.a));for(let{g:e,q:t,w:n}of this.federn)this.a.setFromAxisAngle(e8,t*(n-(n>20?84:-86))*(1-d)*n8),e.dreh(this.a),e.b.scale.setScalar(d>.02?.52+.48*d:.001);if(this.klappen.length){let t=i&&(n.angriff===y.Super||n.angriff===y.SpezialStand&&n.zeit<24);this.klafft+=(+!!t-this.klafft)*(1-Math.exp(-e*(t?26:9)));for(let{g:e,achse:t}of this.klappen)e.dreh(this.a.setFromAxisAngle(t,30*n8*this.klafft))}let p=.88+.12*Math.sin(t*61)+.08*Math.sin(t*97);this.duesen.forEach(e=>e.scale.set(Math.max(.001,Math.min(1,this.schub)*.9),Math.max(.001,this.schub*p*1.15),Math.max(.001,Math.min(1,this.schub)*.9)))}muendung(e,t=0){return e.set(0,t,0).applyMatrix4(this.k(`muendung`).matrixWorld)}schoss(){this.hitze.einsatz()}heiz(e,t){let n=this.hitze,r=this.teilchen,i=v.ruhig;n.schritt(e,c(t,x.kai),t.lage===S.Angriff&&t.angriff===y.Super||n.zeigt>.95),this.glut.value=n.zeigt,n.zeigt>.05&&(this.muendung(this.p,-.12),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.15,form:X.Weich,g0:.5+n.zeigt*.7,g1:.5+n.zeigt*.7,dauer:.03,glut:.3},r8,.2*n.zeigt));let a=n.nach,o=n.rest(.6+a*2.8);if(!(o<=0))for(this.dampfTakt-=e*(4+a*34)*(.3+.7*o)*(i?.6:1);this.dampfTakt<0;)this.dampfTakt+=1,this.muendung(this.p,-Math.random()*(.05+.42*a)),bb(r,this.p,a,o,n.seit)}glimme(e,t,n){if(e<=0)return;let r=this.teilchen,i=v.ruhig;this.heiz(e,n),this.takt-=e;let a=this.takt<=0;if(a&&(this.takt=.018),this.schub>.2)for(let e of this.duesen)e.getWorldPosition(this.p),this.r.set(0,1,0).transformDirection(e.matrixWorld),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.1,form:X.Weich,g0:.75*this.schub,g1:.7*this.schub,dauer:.03,glut:1},Cb,.32),a&&r.neu({x:this.p.x+this.r.x*.2,y:this.p.y+this.r.y*.2,z:this.p.z-.1,vx:this.r.x*6+(Math.random()-.5),vy:this.r.y*6+(Math.random()-.5),form:X.Funke,zug:3,streck:5,g0:.09*this.schub,g1:.02,dauer:.22,glut:1},wb,.7);let o=n.lage===S.Angriff,s=o&&n.angriff===y.SpezialStand&&n.zeit<13,c=o&&n.angriff===y.Super&&n.zeit>8&&n.zeit<=i8.anlauf;if(s||c){r.stil=c?this.stile.strahl:this.stile.wurf;let e=c?Math.min(1,(n.zeit-8)/17):Math.min(1,.25+n.ladung/40),o=c?.35+e*1.15:.25+e*.5;this.muendung(this.p,c?.15+e*.45:.08);let s=1+.08*Math.sin(t*47);if(r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.2,form:X.Weich,g0:o*1.7*s,g1:o*1.7,dauer:.03,glut:1},Cb,i?.22:.38),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.25,form:X.Weich,g0:o*.75*s,g1:o*.7,dauer:.03,glut:1},wb,.9),a)for(let e=0;e<(c?3:1);e++){let e=Math.random()*6.28,t=.6+o*.8;r.neu({x:this.p.x+Math.cos(e)*t,y:this.p.y+Math.sin(e)*t,z:.35,vx:-Math.cos(e)*t*6,vy:-Math.sin(e)*t*6,form:X.Funke,streck:7,zug:.3,g0:.07,g1:.03,dauer:.15,glut:1},wb,.9)}}r.stil=null;let l=this.k(`klinge`);if(l.scale.y>.3){this.p.set(0,.62,0).applyMatrix4(l.matrixWorld);let e=.9+.05*Math.sin(t*31);r.neu({x:this.p.x,y:this.p.y,z:this.p.z-.1,form:X.Weich,g0:e,g1:e,dauer:.03,glut:1},Cb,.1)}}ruhe(){this.auf=this.schub=this.glut.value=0,this.hitze.ruhe()}},s8={anstrengung:{braue:24,lid:14,mund:.55},schrei:{braue:28,lid:6,mund:1},schmerz:{braue:20,lid:56,mund:.8},schreck:{braue:-24,lid:-14,mund:1},sorge:{braue:-14,lid:4,mund:.18},freude:{braue:-9,lid:26,mund:.5},zugekniffen:{braue:26,lid:62,mund:.12},luftholen:{braue:16,lid:22,mund:.22},lachen:{braue:-14,lid:44,mund:.95},wach:{braue:10,lid:0,mund:0}},c8=null,l8=class{hart;zaeh;w=0;v=0;constructor(e,t){this.hart=e,this.zaeh=t}schritt(e,t=0){let n=Math.max(1,Math.ceil(e/.012)),r=e/n;for(let e=0;e<n;e++)this.v+=((t-this.w)*this.hart-this.v*this.zaeh)*r,this.w+=this.v*r;return this.w}},u8=class{modell;mund;ruecken;gesicht;beuge=new l8(150,13);neige=new l8(150,13);nick=new l8(210,13);halter=new ua;offen;gierKopf=0;nickKopf=0;staerke=0;jetzt={braue:0,lid:0,mund:0};stand=[];mundBasis=new U(1,1,1);mundGesetzt=new U;t={a:new U,quer:new U,hoch:new U,vor:new U,q:new pr,p:new pr,d:new pr};constructor(e,t,n,r){this.modell=t,this.mund=r;let i=(...t)=>{let n=t.map(t=>e.get(t)).find(Boolean);if(!n)throw Error(`Knochen fehlt: ${t[0]}`);return n};t.updateWorldMatrix(!0,!0);let a=i(`kopf`),o=a.matrixWorld.clone().invert().multiply(t.matrixWorld);this.offen=new Cc(function(){if(c8)return c8;let e=new Td(1,20,14),t=e.getAttribute(`position`),n=t.count,r=new Float32Array(n*3),i=new Float32Array(n*2);for(let e=0;e<n;e++){let n=t.getX(e),a=t.getY(e),o=t.getZ(e);t.setY(e,a>0?a*.55:a);let s=a>.42&&o>0,c=a<-.45&&o>0&&Math.abs(n)<.62;r.set(s?[.86,.82,.74]:c?[.55,.1,.12]:[.085,.012,.022],e*3),i.set([s?1:.7,1],e*2)}return e.setAttribute(`color`,new Eo(r,3)),e.setAttribute(`uv`,new Eo(i,2)),c8=e}(),n),this.halter.matrixAutoUpdate=!1,this.halter.matrix.copy(o).multiply(new G().makeTranslation(0,r.y,r.z)).multiply(new G().makeRotationX(r.neigt)),this.offen.layers.set(1),this.offen.frustumCulled=!1,this.offen.visible=!1,this.halter.add(this.offen),a.add(this.halter);let s=t.getWorldQuaternion(new pr).invert(),c=e=>({knochen:e,ruhe:e.quaternion.clone(),raum:s.clone().multiply(e.getWorldQuaternion(new pr))});this.ruecken=[i(`bauch`),i(`brust`),i(`hals`),i(`kopf`)],this.gesicht={lider:[c(i(`lidL`,`lid.L`)),c(i(`lidR`,`lid.R`))],brauen:[[c(i(`braueL`,`braue.L`)),1],[c(i(`braueR`,`braue.R`)),-1]],mund:i(`mund`)};for(let e of[...this.ruecken,...this.gesicht.lider.map(e=>e.knochen),...this.gesicht.brauen.map(e=>e[0].knochen)])this.stand.push({knochen:e,basis:e.quaternion.clone(),gesetzt:new pr(9,9,9,9)})}treffer(e,t,n,r){let i=Math.hypot(e,t)||1,a=5+n*13;this.beuge.v+=e/i*r*-a*.9-t/i*a*.25,this.nick.v+=e/i*r*a*1.1-t/i*a*.8,this.neige.v+=(Math.random()-.5)*a*.7}rueckstoss(e){this.beuge.v-=2+e*5,this.nick.v+=1+e*3}schritt(e,t,n,r,i,a,o,s){let{a:c,quer:l,hoch:u,vor:d,q:f,p,d:m}=this.t;for(let e of this.stand)e.knochen.quaternion.equals(e.gesetzt)?e.knochen.quaternion.copy(e.basis):e.basis.copy(e.knochen.quaternion);let h=this.gesicht.mund.scale;h.equals(this.mundGesetzt)?h.copy(this.mundBasis):this.mundBasis.copy(h),this.ruecken[0].updateMatrixWorld(!0),this.modell.getWorldQuaternion(f),l.set(1,0,0).applyQuaternion(f),u.set(0,1,0),d.set(0,0,1).applyQuaternion(f);let g=V.clamp(n*-.0042,-.3,.3),_=Math.sin(t*(3.1+a*3.4)),v=V.clamp(this.beuge.schritt(e,g),-.75,.75)*s+a*(.17+.05*_),y=V.clamp(this.neige.schritt(e),-.5,.5)*s,b=V.clamp(this.nick.schritt(e,g*.5),-.8,.8)*s+a*(.12-.05*_),x=0,S=0;if(r&&i>0){c.setFromMatrixPosition(this.ruecken[3].matrixWorld).negate().add(r);let e=c.dot(l),t=c.dot(d),n=c.y;t>-.4*Math.abs(e)&&(x=V.clamp(Math.atan2(e,Math.max(t,.05)),-.62,.62)*i,S=V.clamp(-Math.atan2(n,Math.hypot(e,t)+.6),-.55,.45)*i)}let C=1-Math.exp(-e*9);this.gierKopf+=(x-this.gierKopf)*C,this.nickKopf+=(S-this.nickKopf)*C;let w=[[v*.42,y*.4,this.gierKopf*.05],[v*.58,y*.6,this.gierKopf*.15],[b*.45+this.nickKopf*.4,y*.3,this.gierKopf*.35],[b*.55+this.nickKopf*.6-v*.25,y*.3,this.gierKopf*.45]];this.ruecken.forEach((e,t)=>{let[n,r,i]=w[t];Math.abs(n)+Math.abs(r)+Math.abs(i)<1e-4||(m.setFromAxisAngle(l,n).multiply(f.setFromAxisAngle(d,r)).multiply(f.setFromAxisAngle(u,i)),e.parent.getWorldQuaternion(p),e.quaternion.premultiply(f.copy(p).invert().multiply(m).multiply(p)),e.updateMatrix(),e.matrixWorld.multiplyMatrices(e.parent.matrixWorld,e.matrix))}),this.ruecken[0].updateMatrixWorld(!0),this.zeigeMiene(e,o);for(let e of this.stand)e.gesetzt.copy(e.knochen.quaternion);this.mundGesetzt.copy(h)}zeigeMiene(e,t){let{a:n,q:r,d:i}=this.t,a=this.gesicht;if(this.staerke=V.damp(this.staerke,+!!t,16,e),t)for(let n of[`braue`,`lid`,`mund`])this.jetzt[n]=V.damp(this.jetzt[n],t[n],22,e);let o=this.jetzt.mund*this.staerke,s=this.mund;if(this.offen.visible=o>.08,this.offen.scale.set(s.breit*(1.08-.25*o)*Math.min(1,o*4),s.hoch*o,.016),this.offen.position.set(0,-s.hoch*.35*o,0),this.staerke<.01)return;let c=(e,t,a,o,s)=>{i.setFromAxisAngle(n.set(t,a,o),V.degToRad(s)),r.copy(e.raum).invert().multiply(i).multiply(e.raum).premultiply(e.ruhe),e.knochen.quaternion.slerp(r,this.staerke)};for(let e of a.lider)c(e,1,0,0,this.jetzt.lid);for(let[e,t]of a.brauen)c(e,0,0,1,this.jetzt.braue*t);let l=this.jetzt.mund;a.mund.scale.lerp(n.set(1-.2*l,1,1),this.staerke);for(let e of[...a.lider,...a.brauen.map(e=>e[0])])e.knochen.updateMatrixWorld(!0);a.mund.updateMatrixWorld(!0)}},d8=Math.PI,f8={tilda:[{greift:`brust`,bahn:[[.32,.4,.86,0],[.74,.37,.9,-.08],[.9,.38,.88,0]],liegt:[[`haende`,-1,.2],[`handL`,.12,.9],[`handR`,.86,.99]]},{bahn:[[.25,.34,.62,.2],[.48,.1,.52,-.9],[.7,-.16,.56,-1.7],[.9,-.38,.72,-2.4]],liegt:[[`haende`,-1,.72],[`fuesse`,.36,.98]]},{bahn:[[.25,.14,.88,1.5],[.48,.16,1.28,1.5],[.7,.18,1.36,1.5],[.88,.18,1.18,1.5]],liegt:[[`haende`,-1,.46],[`fussR`,.78,.98]]},{bahn:[[.28,.42,.1,0],[.5,.46,.1,0],[.92,.46,.1,0]],liegt:[[`haende`,-1,.32]]}],onno:[{bahn:[[.32,.34,.6,0],[.62,.42,.62,0],[.88,.36,.6,0]],liegt:[[`haende`,-1,.86]]},{greift:`fuesse`,bahn:[[.2,.4,.62,1.2,0],[.32,.42,.58,1.35,.6],[.55,.43,.6,1.45,d8*1.05],[.78,.43,.64,1.45,d8*2.05],[1,.43,.68,1.4,d8*3]],liegt:[[`haende`,-1,.99]]},{bahn:[[.2,.1,.9,1.5],[.42,.24,1.24,1.5],[.6,.3,1.26,1.45],[.88,.3,.98,1.3]],liegt:[[`haende`,-1,.38]]},{bahn:[[.25,.05,.98,1.5],[.58,.04,1.32,1.5],[.72,.14,1.26,1.5],[.92,.4,.16,1.5]],liegt:[[`haende`,-1,.98]]}],adnaya:[{bahn:[[.24,.62,.1,0],[.5,.66,.1,.05],[.8,.66,.1,.18],[.92,.7,.1,-.1]],liegt:[[`haende`,-1,.3]]},{bahn:[[.25,.06,1.04,1.5],[.5,-.1,1.02,1.3],[.85,-.52,.66,.7]],liegt:[[`haende`,-1,.92]]},{bahn:[[.18,.02,.86,1.5],[.3,0,.6,1.5],[.42,0,1.05,1.66],[.54,0,.58,1.5],[.67,0,1.22,1.34],[.8,0,.54,1.5],[.95,0,.84,1.5]],liegt:[[`haende`,-1,.2],[`fuesse`,.2,.36],[`fuesse`,.48,.6],[`fuesse`,.74,.99]]},{bahn:[[.18,.3,.9,1.5],[.34,.62,.1,1.5],[.92,.62,.1,1.5]],liegt:[[`haende`,-1,.26]]}],kai:[{greift:`brust`,bahn:[[.28,.38,.72,0],[.6,.4,.74,0],[.86,.4,.74,.05]],liegt:[[`haende`,-1,.2],[`handL`,.12,.9]]},{greift:`brust`,bahn:[[.28,.4,.74,0,0],[.4,.4,.76,0,.12],[.78,.4,.76,0,d8],[1,.46,.7,0,d8]],liegt:[[`haende`,-1,.98]]},{bahn:[[.4,.05,.93,1.5],[.58,.05,.97,1.5],[.94,.05,1.56,1.5]],liegt:[[`haende`,-1,.98]]},{bahn:[[.18,.28,.84,1.5],[.36,.36,.1,1.5],[.92,.36,.1,1.5]],liegt:[[`haende`,-1,.32],[`fussR`,.85,.99]]}],sojina:[{bahn:[[.18,.34,.66,0,0],[.3,.33,.68,0,.8],[.6,.34,.7,-.1,d8*1.05],[1,.42,.66,-.25,d8*2]],liegt:[[`haende`,-1,.98]]},{bahn:[[.28,.3,.66,0],[.52,.06,.92,-.9],[.72,-.2,.86,-1.8],[.92,-.42,.52,-2.7]],liegt:[[`haende`,-1,.97]]},{bahn:[[.2,.02,1.1,1.5,0],[.4,0,1.12,1.5,d8*.7],[.7,0,1.08,1.5,d8*2.3],[.95,0,1.18,1.5,d8*3.9],[1,0,1.2,1.5,d8*4]],liegt:[[`haende`,-1,.24],[`handR`,.14,.99]]},{greift:`brust`,bahn:[[.2,.34,.74,0],[.34,.34,.72,-.12],[.52,.4,.1,1.5],[.92,.4,.1,1.5]],liegt:[[`haende`,-1,.48]]}]};function p8(e,t){return e===`klein`?(t.taille+t.brust)/2:e===`gleich`?t.taille:t.knie}var m8=.35,h8=(e,t,n)=>V.smoothstep(e,t,n);function g8(e,t,n,r,i,a,o){let s=e.kaempfer[r],c=t.kaempfer[r]??s,l=a[r],d=i[r];if(!l||!d)return null;let f=V.lerp(c.x,s.x,n)/1e3,p=V.lerp(c.y,s.y,n)/1e3;if(s.lage===S.Greifen){let t=-1,o=1750;e.kaempfer.forEach((n,i)=>{let a=(n.x-s.x)*s.blick;i===r||n.leben<=0||n.boden<0||n.boden!==s.boden||n.versteckt>0||h(e,i,r)||a<100||a>o||(o=a,t=i)});let c=e.kaempfer[t],u=i[t],d=a[t];if(!c||!u||!d)return null;let m=g(l,d),_=p8(m,u),v=s.zeit-1+n,y=h8(v,0,C.anlauf)*(1-h8(v,C.anlauf+C.aktiv+3,C.anlauf+C.aktiv+14));return{mit:t,paar:{art:m,hebt:0,x:f+s.blick*Math.min(o/1e3,C.abstand/1e3+.12),y:p+_,stelle:_,winkel:0,dick:u.halb*.8,weit:.2,fest:y,wirft:!1,haltung:y,davor:0,boden:p,rest:0,zerrt:0}}}if(s.lage!==S.Halten&&s.lage!==S.Werfen)return null;let m=e.kaempfer[s.partner],_=i[s.partner],v=a[s.partner];if(!m||!_||!v)return null;let b=g(l,v),x=p8(b,_),w=c.partner===s.partner?c.gehoben:0,T=h8(V.lerp(w,s.gehoben,n)/u.schritte,0,1),E=_.halb*.8,D=b===`gross`?V.lerp(x,_.taille,h8(T,.1,.8)):x,O=b===`klein`?d.arm*.86+.02:.02,k=b===`klein`?d.schulter*.97:d.arm<m8?d.schulter+d.arm*1.62+E*.75:Math.max(d.scheitel+E*.9,d.schulter+d.arm*.93+E*.6),A=b===`klein`?T:h8(T,.35,1),j=b===`klein`?T:h8(T,0,.9),M=f+s.blick*V.lerp(C.abstand/1e3,O,A),N=p+V.lerp(x,k,j),ee=b===`klein`?0:-s.blick*1.5*h8(T,.25,1),te=1,P=b!==`klein`&&d.arm<m8?.2*A:0,ne=0,F=D,re,I=s.lage===S.Werfen;if(I){let e=l.wuerfe[s.angriff-y.WurfVorn]?.anlauf??14,i=Math.min(1,(s.zeit-1+n)/e),a=t.kaempfer[s.partner]??m,c=h8(i,.9,1),u=(f8[o[r]]??f8.tilda)[s.angriff-y.WurfVorn]??f8.tilda[0],h=function(e,t,n,r,i,a){let o=r.scheitel,s=[0,n.vor/o,n.hoch/o,n.kippt,0],c=n=>function(e,t,n,r){let i=[t,...e],a=e=>i[e][r]??0,o=e=>i[e][0],s=i.length-1;if(n>=o(s))return a(s);let c=0;for(;n>o(c+1);)c++;let l=e=>(a(e+1)-a(e))/(o(e+1)-o(e)),u=e=>{if(e<=0)return 0;if(e>=s)return l(s-1);let t=l(e-1),n=l(e);return t*n<=0?0:2*t*n/(t+n)},d=o(c+1)-o(c),f=(n-o(c))/d,p=f*f,m=p*f;return(2*m-3*p+1)*a(c)+(m-2*p+f)*d*u(c)+(3*p-2*m)*a(c+1)+(m-p)*d*u(c+1)}(e.bahn,s,t,n),l=Math.min(1,t/.2),u=l*l*(3-2*l),d=c(3),f=e.greift===`brust`?(i.brust+i.taille)/2:e.greift===`fuesse`?i.knie*.45:i.taille,p=n.stelle+(f-n.stelle)*u,m=c(1)*o,h=Math.abs(m)>.15*o&&e.greift!==`fuesse`?Math.sign(m)*Math.max(0,a-.2)*u:0,g=Math.cos(d),_=Math.min(-p*g,(i.scheitel-p)*g)-a*Math.abs(Math.sin(d));return{vor:m+h,hoch:Math.max(c(2)*o,-_),kippt:d,kreist:c(4),stelle:p}}(u,i,{vor:(M-f)*s.blick,hoch:N-p,kippt:-ee*s.blick,kreist:0,stelle:D},d,_,E);ee=-s.blick*h.kippt,F=h.stelle,ne=h.kreist,M=f+s.blick*h.vor*Math.cos(ne),N=p+h.hoch,P=P*(1-h8(i,0,.3))-s.blick*h.vor*Math.sin(ne);let g=Math.cos(ne)<0?-1:1;M=V.lerp(M,V.lerp(a.x,m.x,n)/1e3+g*Math.sin(ee)*(_.taille-F),c),N=V.lerp(N,V.lerp(a.y,m.y,n)/1e3+V.lerp(_.taille*.6,F,Math.max(0,Math.cos(ee))),c);let v=e=>function(e,t,n){let r=0;for(let[i,a,o]of e.liegt)i===t&&(r=Math.max(r,Math.min(1,Math.max(0,(n-a)/.1))*Math.min(1,Math.max(0,(o-n)/.08))));return r*r*(3-2*r)}(u,e,i);re={haende:v(`haende`),handL:v(`handL`),handR:v(`handR`),fuesse:v(`fuesse`),fussR:v(`fussR`)},te=1-h8(i,0,.28)}return{mit:s.partner,paar:{art:b,hebt:T,x:M,y:N,stelle:F,winkel:ee,dick:E,weit:d.halb+.08,fest:1,wirft:I,haltung:te,davor:P,boden:p,rest:s.halteRest,zerrt:0,kreist:ne,...re&&{liegt:re}}}}var _8=class{mass;arme;beine;huefte;bauch;brust;hals;kopf;waffe;stand;gemerkt=!1;staerke=0;tief=0;t={a:new U,b:new U,c:new U,d:new U,e:new U,f:new U,q:new pr,p:new pr,r:new pr,ziel:new U,pol:new U};fuss=[new U,new U];constructor(e,t,n=``){this.waffe=e.get(n)??null;let r=t=>{let n=e.get(t);if(!n)throw Error(`Knochen fehlt: ${t}`);return n},i=(e,t,n,i)=>({oben:r(e+i),unten:r(t+i),ende:r(n+i)});this.arme=[i(`oberarm`,`unterarm`,`hand`,`L`),i(`oberarm`,`unterarm`,`hand`,`R`)],this.beine=[i(`oberschenkel`,`unterschenkel`,`fuss`,`L`),i(`oberschenkel`,`unterschenkel`,`fuss`,`R`)],this.huefte=r(`huefte`),this.bauch=r(`bauch`),this.brust=r(`brust`),this.hals=r(`hals`),this.kopf=r(`kopf`);let a=e=>new U().setFromMatrixPosition(e.matrixWorld),o=e=>a(e.oben).distanceTo(a(e.unten))+a(e.unten).distanceTo(a(e.ende)),[s]=this.arme,[c]=this.beine;this.mass={huefte:a(this.huefte).y,taille:a(this.bauch).y,brust:a(this.brust).y,knie:a(c.unten).y,schulter:a(s.oben).y,halb:Math.abs(a(s.oben).x),arm:o(s),bein:o(c),scheitel:t},this.stand=[this.huefte,this.bauch,this.brust,...[...this.arme,...this.beine].flatMap(e=>[e.oben,e.unten,e.ende]),...this.waffe?[this.waffe]:[]].map(e=>({b:e,q:new pr,p:new U}))}zurueck(){if(this.gemerkt)for(let e of this.stand)e.b.quaternion.copy(e.q),e.b.position.copy(e.p);this.gemerkt=!1}merke(){if(this.waffe&&this.amGuertel.copy(this.huefte.matrixWorld).invert().multiply(this.waffe.matrixWorld),!this.gemerkt){for(let e of this.stand)e.q.copy(e.b.quaternion),e.p.copy(e.b.position);this.gemerkt=!0}}sinke(e,t,n){if(e<.01)return;this.merke();let r=this.achsen.quer.set(1,0,0).applyQuaternion(t),i=this.mass.halb*.35;this.senke(this.bauch,this.brust,.08*e,n,i*2),this.senke(this.brust,this.hals,.15*e,n,i*2),this.senke(this.hals,this.kopf,.3*e,n,i*2);for(let t of this.beine)this.senke(t.oben,t.unten,.4*e,n,i),this.senke(t.unten,t.ende,.5*e,n,i,r);for(let t of this.arme)this.senke(t.oben,t.unten,1.25*e,n,i),this.senke(t.unten,t.ende,1.1*e,n,i*.7);this.waffe&&this.steckt()}steckt(){let e=this.waffe;this.m.copy(e.parent.matrixWorld).invert().multiply(this.huefte.matrixWorld).multiply(this.amGuertel).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0)}m=new G;amGuertel=new G;senke(e,t,n,r,i,a){let{a:o,b:s,c,d:l}=this.t;o.setFromMatrixPosition(e.matrixWorld),t?s.setFromMatrixPosition(t.matrixWorld).sub(o):s.set(0,1,0).transformDirection(e.matrixWorld);let u=s.length();if(l.set(s.z,0,-s.x),u<1e-4||l.lengthSq()<1e-6*u*u)return;l.normalize();let d=Math.min(n,Math.acos(V.clamp(-s.y/u,-1,1)));a&&(d*=Math.max(0,l.dot(a)),l.copy(a));for(let e=0;e<5;e++,d*=.6){c.copy(s).applyAxisAngle(l,d).add(o);let t=r(c.x)+i;if(c.y>t||c.y<t-.6)break;if(e===4)return}this.drehe(e,l,d)}beuge(e,t,n){if(this.staerke=V.damp(this.staerke,t?t.haltung:0,26,e),!t&&this.staerke<.01){this.staerke=0;return}if(this.merke(),this.staerke<.01)return;let{a:r,b:i,d:a,e:o}=this.t,s=this.mass;t&&!t.wirft&&(this.tief=this.wieTief(t)*(1-V.smoothstep(t.hebt,0,.75)));let c=t?.hebt??0,l=this.tief,u=this.staerke;this.beine.forEach((e,t)=>this.fuss[t].setFromMatrixPosition(e.ende.matrixWorld)),r.setFromMatrixPosition(this.huefte.matrixWorld);for(let e of this.fuss)e.x+=(r.x-e.x)*.8*c*u,e.z+=(r.z-e.z)*.25*c*u;r.setFromMatrixPosition(this.huefte.matrixWorld),i.setFromMatrixPosition(this.hals.matrixWorld).sub(r);let d=Math.atan2(i.x*n,i.y),f=(V.lerp(Math.max(.12,l*1.25),t?.art===`klein`?-.1:-.04,c)-d+(t?.zerrt??0)*.13)*u,[p,m]=this.fuss,h=Math.min(p.y,m.y),g=Math.max(Math.hypot(p.x-r.x,p.z-r.z),Math.hypot(m.x-r.x,m.z-r.z)),_=h+r.y-i.setFromMatrixPosition(this.beine[0].oben.matrixWorld).y+Math.sqrt(Math.max(.01,(s.bein*.995)**2-g*g)),v=V.lerp(Math.min(r.y,h+s.bein*(.95-.42*l)),_,c);a.set(-n*.2*l*s.bein*u,(v-r.y)*u,0),this.schiebe(this.huefte,a),o.set(0,0,1);for(let[e,t]of[[this.huefte,.42],[this.bauch,.26],[this.brust,.32]])this.drehe(e,o,-n*f*t);this.huefte.updateMatrixWorld(!0),this.beine.forEach((e,t)=>this.reiche(e,this.fuss[t],this.t.pol.set(n,.1,0),1,1))}eifer=0;zeigt=0;ruck=0;runde=0;restAlt=-1;wehre(e,t,n){if(!t){this.eifer=this.zeigt=this.ruck=0,this.restAlt=-1;return}let r=this.restAlt<0||t.wirft?0:Math.max(0,Math.floor((this.restAlt-t.rest)/C.strampeln));this.restAlt=t.rest,r>0&&(this.eifer=Math.min(1,this.eifer+.3*r),this.ruck=1),this.eifer*=Math.exp(-e*2),this.ruck*=Math.exp(-e*9);let i=t.wirft?0:1-h8(t.rest,2,26);this.zeigt=V.damp(this.zeigt,t.wirft?.25:Math.min(1.15,.36+.7*this.eifer+.3*i),16,e),this.runde+=e*n.tempo*(.5+.5*this.zeigt);let a=this.runde*Math.PI*2,o=this.zeigt*this.zeigt*n.zerrt*t.fest*+!t.wirft*(t.art===`gross`?1.5:t.art===`klein`?.8:1);t.zerrt=Math.sin(a)*o+this.ruck*.5*n.zerrt*Math.sign(Math.sin(a)||1),t.x+=t.zerrt*.06,t.y+=Math.sin(a*2+.6)*.022*o*t.hebt,t.winkel+=Math.sin(a+1.1)*.1*o*(.3+.7*t.hebt)}zappel(e,t,n,r){this.merke();let i=Math.abs(Math.sin(e.winkel))*h8(e.hebt,.2,1)*(t.schlaff??1)*(1-.6*Math.min(1,this.eifer));this.sinke(i,n,r);let a=this.zeigt*(1+.25*this.ruck),o=this.runde*Math.PI*2,{quer:s,hoch:c,vorn:l}=this.achsen;s.set(1,0,0).applyQuaternion(n),c.set(0,1,0).applyQuaternion(n),l.set(0,0,1).applyQuaternion(n);let u=a*(.35+.65*e.hebt),d=[[this.bauch,.45,.4],[this.brust,.55,.9],[this.hals,.2,1.4]];for(let[e,n,r]of d){let i=Math.sin(o-r);this.drehe(e,c,i*t.windet*n*a),this.drehe(e,s,-Math.sin(o-r+.8)*t.baeumt*n*a),this.drehe(e,l,i*t.schlaengelt*n*a)}this.drehe(this.kopf,c,Math.sin(o-1.9)*t.kopf*a),this.beine.forEach((e,n)=>{let r=o-n*t.versatz*Math.PI*2,i=Math.sin(r)+.18*Math.sin(r*2);this.drehe(e.oben,s,(-i*t.beine-t.hocke)*u),this.drehe(e.unten,s,(.5-.5*Math.cos(r-.5))*t.knie*u+Math.max(0,t.hocke)*1.3*u),this.drehe(e.ende,s,Math.sin(r-1.2)*.3*u)}),this.arme.forEach((e,n)=>{let r=n===0?1:-1,i=o+.7-n*t.armversatz*Math.PI*2;this.drehe(e.unten,s,t.streckt*a),this.drehe(e.oben,s,(-t.heben+Math.sin(i)*t.arme)*a),this.drehe(e.oben,l,r*(.5+.5*Math.cos(i))*t.seit*a)}),this.waffe&&(this.steckt(),this.senke(this.waffe,null,.9*i,r,.03))}achsen={quer:new U,hoch:new U,vorn:new U};wieTief(e){let t=this.mass,n=C.abstand/1e3-e.dick*.3,r=e.stelle,i=t.schulter-t.huefte;for(let e=0;e<1;e+=.05){let a=-.2*e*t.bein+Math.sin(e*1.25)*i,o=t.huefte-.42*e*t.bein+Math.cos(e*1.25)*i;if(Math.hypot(n-a,r-o)<t.arm*1.08)return e}return 1}fasse(e,t){if(!e||e.fest<.01)return;let n=e.liegt,{ziel:r,pol:i}=this.t,a=this.mass,o=n?Math.abs(Math.sin(e.winkel)):e.art===`klein`?0:V.smoothstep(e.hebt,.3,.9),s=Math.sin(-e.winkel),c=Math.cos(e.winkel),l=Math.cos(e.kreist??0),u=Math.sin(e.kreist??0),d=e=>e.set(e.x*l+e.z*u,e.y,e.z*l-e.x*u),f=n&&e.y-e.boden<a.schulter*.7?1:-1;this.arme.forEach((l,u)=>{let p=u===0?1:-1,m=n?u===0?n.handL:n.handR:0,h=n?Math.max(n.haende,m):e.fest;if(h<.01)return;let g=1-m,_=-t*(1-g)*e.dick,v=-p*t*e.dick*.95*g,y=Math.abs(s)*p*e.weit*g,b=c*p*e.weit*Math.sign(s||1)*g+f*e.dick*.75;d(r.set(V.lerp(_,y,o),V.lerp(0,b,o),V.lerp(v,.04,o))),r.x+=e.x,r.y+=e.y,r.z+=e.davor,d(i.set(V.lerp(-t*.4,p,o),V.lerp(-.8,-.1,o),V.lerp(-p*t*.8,-.2,o))),this.reiche(l,r,i,h,a.arm<m8?1.65:1.16)}),n&&this.beine.forEach((o,s)=>{let c=s===0?1:-1,l=Math.max(n.fuesse,s===1?n.fussR:0);l<.01||(r.set(e.x+c*t*.05,e.y,e.davor-(n.fuesse>.01?c*t*Math.min(.12,a.halb*.5):0)),this.von.setFromMatrixPosition(o.oben.matrixWorld).sub(r).normalize(),r.addScaledVector(this.von,e.dick*.8+a.bein*.06),this.reiche(o,r,i.set(t*.7,.7,0),l,1.12))})}von=new U;schiebe(e,t){let{a:n,c:r}=this.t,i=e.parent;n.setFromMatrixPosition(e.matrixWorld).add(t),e.position.copy(i.worldToLocal(r.copy(n))),e.updateMatrixWorld(!0)}drehe(e,t,n){this.t.r.setFromAxisAngle(t,n),this.wende(e,this.t.r)}wende(e,t){let{q:n,p:r}=this.t;e.parent.getWorldQuaternion(r),e.quaternion.premultiply(n.copy(r).invert().multiply(t).multiply(r)),e.updateMatrixWorld(!0)}reiche(e,t,n,r,i){let{a,b:o,c:s,d:c,e:l,f:u,r:d}=this.t;a.setFromMatrixPosition(e.oben.matrixWorld),o.setFromMatrixPosition(e.unten.matrixWorld),s.setFromMatrixPosition(e.ende.matrixWorld);let f=a.distanceTo(o),p=o.distanceTo(s),m=c.copy(s).lerp(t,r).sub(a),h=Math.max(m.length(),.001),g=V.clamp(h/((f+p)*.985),1,i);g>1&&(e.unten.position.multiplyScalar(g),e.ende.position.multiplyScalar(g),e.oben.updateMatrixWorld(!0),f*=g,p*=g,o.setFromMatrixPosition(e.unten.matrixWorld));let _=V.clamp(h,Math.abs(f-p)+.01,(f+p)*.998);m.divideScalar(h);let v=(f*f-p*p+_*_)/(2*_),y=Math.sqrt(Math.max(0,f*f-v*v));l.copy(o).sub(a),l.addScaledVector(m,-l.dot(m)),u.copy(n).normalize().lerp(l.normalize(),1-r),u.addScaledVector(m,-u.dot(m)).normalize();let b=s.copy(a).addScaledVector(m,_),x=u.multiplyScalar(y).addScaledVector(m,v);d.setFromUnitVectors(o.sub(a).normalize(),l.copy(x).normalize()),this.wende(e.oben,d),a.setFromMatrixPosition(e.unten.matrixWorld),o.setFromMatrixPosition(e.ende.matrixWorld).sub(a).normalize(),d.setFromUnitVectors(o,b.sub(a).normalize()),this.wende(e.unten,d)}},v8=1/240,y8=14,b8=24,x8=new U(0,1,0),S8=class{glieder;dick;hindernisse;traeger;p;alt;laenge;leicht;hier=new U;davor=new U;richtung=new U;richtungAlt=new U;neu=!0;stelle=new U;mit=new U;fahrt=new U;t={a:new U,b:new U,s:new U,w:new U,q:new pr,r:new pr,d:new pr};constructor(e,t,n,r,i){this.glieder=e,this.dick=n,this.hindernisse=r,this.traeger=i,this.laenge=e.map((n,r)=>e[r+1]?.position.length()??t),this.p=Array.from({length:e.length+1},()=>new U),this.alt=this.p.map(()=>new U),this.leicht=this.p.map((t,n)=>n===0?0:n===e.length?.1:n===e.length-1?.25:1)}loslassen(){this.neu=!0}schritt(e,t,n,r,i=0){let{a,b:o,s,q:c}=this.t,l=this.glieder[0],u=l.parent;this.davor.copy(this.hier),this.richtungAlt.copy(this.richtung),u.matrixWorld.decompose(a,c,s);let d=s.y;this.hier.copy(l.position).applyMatrix4(u.matrixWorld),this.richtung.copy(x8).applyQuaternion(this.t.d.copy(c).multiply(l.quaternion.identity())),this.hier.distanceToSquared(this.davor)>9&&(this.neu=!0);let f=this.p.length;if(this.neu){this.davor.copy(this.hier),this.richtungAlt.copy(this.richtung);let e=this.hier.y;for(let t=0;t<f;t++)this.p[t].set(this.hier.x,e,this.hier.z),this.alt[t].copy(this.p[t]),e-=(this.laenge[t]??0)*d;this.neu=!1,this.stelle.setFromMatrixPosition(this.traeger.matrixWorld)}a.setFromMatrixPosition(this.traeger.matrixWorld),this.mit.copy(this.hier).sub(this.davor).sub(a).add(this.stelle).multiplyScalar(.88*(1-Math.min(1,t))),this.fahrt.copy(a).sub(this.stelle),this.stelle.copy(a);let p=Math.min(e,1/15),m=Math.ceil(p/v8-.01),h=m>0?p/m:0,g=this.t.w.set(r*.5,0,0);s6.wehe(this.p[f-1],g),g.multiplyScalar(.9);let _=t>0?0:1-Math.exp(-3*h);m>0&&this.fahrt.divideScalar(m);for(let e=1;e<=m;e++){let r=e/m,s=Math.exp(-.5*h);for(let e=1;e<f;e++){let t=this.p[e],n=this.alt[e];a.copy(t).sub(n).multiplyScalar(s),a.lerp(this.fahrt,_),a.clampLength(0,45*h),t.addScaledVector(this.mit,1/m),n.copy(t),t.add(a),t.addScaledVector(g,h*h),t.y-=(b8-i)*h*h}if(this.p[0].lerpVectors(this.davor,this.hier,r),t>0){let e=1-Math.exp(-h*70*t);o.lerpVectors(this.richtungAlt,this.richtung,r).normalize(),a.copy(this.p[0]);for(let t=1;t<f;t++)this.p[t].lerp(a.addScaledVector(o,this.laenge[t-1]*d),e)}for(let e=0;e<y8;e++)for(let e=1;e<f;e++){let t=this.p[e-1],n=this.p[e],r=this.leicht[e-1],i=this.leicht[e];a.copy(n).sub(t);let o=a.length()||1e-6,s=(o-this.laenge[e-1]*d)/o/(r+i);t.addScaledVector(a,s*r),n.addScaledVector(a,-s*i)}for(let e=1;e<f;e++){let r=this.p[e],i=e>=f-2?this.dick*d:.02,o=n(r.x)+i;if(r.y<o&&r.y>o-.6&&(r.y=o-r.y>.25?r.y+6*h:o,this.alt[e].lerp(r,.06)),t<.5)for(let e of this.hindernisse){a.setFromMatrixPosition(e.knochen.matrixWorld);let t=r.distanceTo(a),n=e.r+i*.7;t<n&&t>1e-4&&r.sub(a).multiplyScalar(n/t).add(a)}}}let v=this.t.q,y=this.t.r,b=this.t.d;u.matrixWorld.decompose(a,v,s),this.glieder.forEach((e,t)=>{a.copy(this.p[t+1]).sub(this.p[t]).normalize(),o.copy(x8).applyQuaternion(v),y.copy(b.setFromUnitVectors(o,a)).multiply(v),e.quaternion.copy(v.invert()).multiply(y),e.updateMatrix(),e.updateWorldMatrix(!1,!0),v.copy(y)})}},C8=40,w8=3,T8=.15,E8=class{netz;proben=[];ort=new Eo(new Float32Array(708),3).setUsage(yn);wert=new Eo(new Float32Array(472),2).setUsage(yn);geo=new gs;t=new U;constructor(e,t=null){this.geo.setAttribute(`position`,this.ort),this.geo.setAttribute(`wert`,this.wert);let n=[];for(let e=0;e<117;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);this.geo.setIndex(n),this.geo.setDrawRange(0,0),this.netz=new Cc(this.geo,new cf({uniforms:{f:{value:e},rand:{value:e}},side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,vertexShader:`attribute vec2 wert; varying vec2 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 w; uniform vec3 f, rand; void main(){ float k=pow(clamp(w.x,0.,1.),1.5)*max(w.y,0.); float kante=smoothstep(.80,.97,w.x); gl_FragColor=vec4((f*.75*k+rand*kante*w.y*w.y)*smoothstep(1.,.985,w.x),1.); }`})),this.faerbe(e,t),this.netz.frustumCulled=!1,this.netz.renderOrder=78,this.netz.layers.set(2)}faerbe(e,t){let n=this.netz.material.uniforms;n.f.value=t?.haupt??e,n.rand.value=t?t.zweite.clone().multiplyScalar(.62):e.clone().multiplyScalar(.55).add(new K(1,.9,.8))}schritt(e,t,n,r=1){for(let t of this.proben)t.alter+=e;for(;this.proben[0]&&this.proben[0].alter>T8;)this.proben.shift();if(t&&n){let i=this.proben[this.proben.length-1];if(!i||i.a.distanceToSquared(t)>9e-4){let a=this.proben.length>=C8?this.proben.shift():{a:new U,i:new U,alter:0,kraft:0},o=i&&e>0?i.a.distanceTo(t)/Math.max(e,i.alter):0,s=Math.min(1,Math.max(0,(o-3)/9))*r;a.a.copy(t),a.i.copy(n),a.alter=0,a.kraft=i?i.kraft+(s-i.kraft)*.6:0,this.proben.push(a)}}this.neu=t?this.neu+1:0,this.male()}neu=0;beginne(){this.neu=0}ruecke(e,t){for(let n of this.proben.slice(-Math.max(1,Math.min(this.neu,this.proben.length))))n.a.add(e),n.i.add(t);this.male()}male(){let e=this.proben.length;if(this.netz.visible=e>1,e<2)return;let t=0,n=(t,n,r)=>{let i=n=>this.proben[Math.min(e-1,Math.max(0,n))][t],a=i(n-1),o=i(n),s=i(n+1),c=i(n+2),l=r*r,u=l*r,d=(e,t,n,i)=>.5*(2*t+(n-e)*r+(2*e-5*t+4*n-i)*l+(3*t-e-3*n+i)*u);return this.t.set(d(a.x,o.x,s.x,c.x),d(a.y,o.y,s.y,c.y),d(a.z,o.z,s.z,c.z))};for(let r=0;r<e-1;r++)for(let i=0;i<w8+ +(r===e-2);i++){let e=i/w8,a=this.proben[r].alter*(1-e)+this.proben[r+1].alter*e,o=Math.max(0,1-a/T8)*Math.min(1,(r+e)/1.5)*(this.proben[r].kraft*(1-e)+this.proben[r+1].kraft*e),s=n(`i`,r,e);this.ort.setXYZ(t*2,s.x,s.y,s.z),this.wert.setXY(t*2,0,o);let c=n(`a`,r,e);this.ort.setXYZ(t*2+1,c.x,c.y,c.z),this.wert.setXY(t*2+1,1,o),t++}this.geo.setDrawRange(0,(t-1)*6),this.ort.needsUpdate=this.wert.needsUpdate=!0}leere(){this.proben.length=0,this.netz.visible=!1}},ex=new Td(1,40,28),tx=class{gross;netz;u={uFarbe:{value:new K},uAn:{value:0},uKraft:{value:1},uTreffer:{value:0},uPerfekt:{value:0},uOrt:{value:new U(0,0,1)},uZeit:Y.uZeit};groesse=1;constructor(e,t,n){this.gross=n;let r=Math.max(e.r,e.g,e.b);this.u.uFarbe.value.setRGB((e.r/r)**1.35*2.6,(e.g/r)**1.35*2.6,(e.b/r)**1.35*2.6),this.netz=new Cc(ex,new cf({...r2,uniforms:this.u,vertexShader:`varying vec3 vN; varying vec3 vB; varying vec3 vO;
        void main(){ vO=position; vec4 e=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vB=normalize(-e.xyz); gl_Position=projectionMatrix*e; }`,fragmentShader:`varying vec3 vN; varying vec3 vB; varying vec3 vO; uniform vec3 uFarbe,uOrt; uniform float uAn,uKraft,uTreffer,uPerfekt,uZeit;
        void main(){
          float rand=pow(max(0.,1.-abs(dot(normalize(vN),normalize(vB)))),2.1);
          // Schindeln: versetzte Reihen mit runder Unterkante
          float reihe=(1.-vO.y)*4.6; float zeile=floor(reihe); vec2 q=vec2(fract(atan(vO.x,vO.z)*2.865+mod(zeile,2.)*.5)-.5,fract(reihe));
          float kante=length(vec2(q.x*1.05,max(q.y-.45,0.)))-.52; float linie=smoothstep(.075,.0,abs(kante))*step(.3,q.y)+smoothstep(.05,.0,abs(abs(q.x)-.5))*step(q.y,.55)*.7;
          float weg=distance(vO,uOrt); float welle=exp(-pow((weg-(1.-uTreffer)*2.)*5.,2.))*uTreffer;
          float schwach=smoothstep(.55,.08,uKraft); float flackern=1.-schwach*.35*(.5+.5*sin(uZeit*38.));
          vec3 f=mix(uFarbe,vec3(4.6,.5,.25),schwach*.75); f=mix(f,vec3(5.,3.6,1.5),uPerfekt);
          float glanz=pow(max(dot(normalize(vN),normalize(vec3(-.45,.65,.6))),0.),26.);
          float a=(rand*1.05+linie*(.34+.5*rand+.75*welle)+welle*.42+.05)*flackern;
          vec3 c=f*a+vec3(3.,2.7,2.4)*glanz*.35+f*uTreffer*uTreffer*.22;
          // Deckt etwas ab, damit die Farbe auch vor hellem Himmel satt bleibt
          gl_FragColor=vec4(c*uAn*.42,clamp(a*1.15+.10,0.,.88)*uAn);
        }`})),this.netz.layers.set(2),this.netz.renderOrder=72,this.netz.position.y=t,this.netz.visible=!1}treffer(e,t,n){this.u.uTreffer.value=1,n&&(this.u.uPerfekt.value=1,this.u.uAn.value=1),this.u.uOrt.value.set(e,t,.55).normalize()}weg(){this.u.uAn.value=0}schritt(e,t,n){let r=this.u;r.uAn.value+=(+!!t-r.uAn.value)*(1-Math.exp(-e*(t?38:16))),r.uTreffer.value=Math.max(0,r.uTreffer.value-e*3.4),r.uPerfekt.value=Math.max(0,r.uPerfekt.value-e*3),r.uKraft.value=n;let i=.6+.52*Math.sqrt(n);this.groesse+=(i-this.groesse)*(1-Math.exp(-e*18));let a=this.gross*this.groesse*(.8+.2*r.uAn.value)*(1-.07*r.uTreffer.value*r.uTreffer.value);this.netz.scale.set(a,a*1.04,a),this.netz.visible=r.uAn.value>.02}},nx=(e,t)=>({kette:[1,2,3,4].map(t=>`schal_${e}${t}`),schwer:t,luft:2.7,reibung:4,feder:[26,5,2,1],knick:72,flattern:.6,dick:.03}),rx=e=>({kette:[`pony_${e}1`,`pony_${e}2`],schwer:4,luft:1.8,reibung:9,feder:[520,210],knick:48,flattern:.35,dick:0}),ix=e=>({kette:[1,2,3,4].map(t=>`mantel_${e}${t}`),schwer:20,luft:1.8,reibung:4.5,feder:[80,26,11,6],knick:54,flattern:.45,dick:.03}),ax=e=>({kette:[`haar_${e}1`,`haar_${e}2`],schwer:9,luft:1.8,reibung:8,feder:[260,80],knick:48,flattern:.2,dick:0}),ox=e=>({kette:[`haar_${e}1`,`haar_${e}2`],schwer:10,luft:2.5,reibung:4.5,feder:[150,48],knick:64,flattern:.3,dick:0}),sx=e=>({kette:[`mantel_${e}1`,`mantel_${e}2`],schwer:10,luft:2.9,reibung:5,feder:[120,34],knick:56,flattern:.4,dick:.01}),cx=(e,t)=>({kette:[1,2,3].map(t=>`haar_${e}${t}`),schwer:13,luft:1.7,reibung:6,feder:[t,t*.3,t*.12],knick:55,flattern:.18,dick:.015}),lx=e=>({kette:[1,2,3].map(t=>`rock_${e}${t}`),schwer:15,luft:2,reibung:5,feder:[120,40,16],knick:44,flattern:.28,dick:.03}),ux={tilda:{teile:[{kette:[`zopf1`,`zopf2`,`zopf3`,`zopf4`,`zopf5`],schwer:18,luft:1.75,reibung:5,feder:[120,26,8,4,3],knick:62,flattern:.15,dick:.04},rx(`l`),rx(`r`),{kette:[`locke1`,`locke2`],schwer:6,luft:2,reibung:7,feder:[220,60],knick:60,flattern:.5,dick:0},nx(`a`,17),nx(`b`,19)],koerper:[{knochen:`kopf`,ort:[0,1.617,.005],r:.195},{knochen:`hals`,ort:[0,1.41,-.01],r:.11},{knochen:`brust`,ort:[0,1.24,0],r:.165},{knochen:`bauch`,ort:[0,1.07,0],r:.155},{knochen:`huefte`,ort:[0,.9,0],r:.17}]},onno:{teile:[{kette:[`bart1`,`bart2`,`bart3`],schwer:12,luft:2.3,reibung:7,feder:[150,45,18],knick:58,flattern:.15,dick:.05},ix(`vl`),ix(`vr`),ix(`sl`),ix(`sr`),ix(`hl`),ix(`hr`),ax(`l`),ax(`r`),ax(`h`)],koerper:[{knochen:`kopf`,ort:[0,1.7,0],r:.13,liegt:!0},{knochen:`brust`,ort:[0,1.28,.02],r:.19},{knochen:`huefte`,ort:[0,.82,0],r:.17},{knochen:`oberschenkelL`,ort:[.135,.66,0],r:.17},{knochen:`oberschenkelR`,ort:[-.135,.66,0],r:.17},{knochen:`oberschenkelL`,ort:[.141,.54,.02],r:.17},{knochen:`oberschenkelR`,ort:[-.141,.54,.02],r:.17},{knochen:`unterschenkelL`,ort:[.147,.46,0],r:.165},{knochen:`unterschenkelR`,ort:[-.147,.46,0],r:.165}]},adnaya:{teile:[...[`vl`,`sl`,`hl`,`vr`,`sr`,`hr`].map(ox),...[`v`,`l`,`h`,`r`].map(sx)],koerper:[{knochen:`huefte`,ort:[0,.32,.005],r:.1},{knochen:`kopf`,ort:[0,.74,0],r:.16,liegt:!0},{knochen:`oberschenkelL`,ort:[.055,.25,0],r:.075},{knochen:`oberschenkelR`,ort:[-.055,.25,0],r:.075}]},sojina:{teile:[...[`vl`,`vr`,`sl`,`sr`,`hl`,`hr`].map(lx),cx(`vl`,90),cx(`vr`,90),cx(`hl`,70),cx(`hr`,70),cx(`m`,70),{kette:[`flecht1`,`flecht2`,`flecht3`,`flecht4`],schwer:18,luft:1.2,reibung:5,feder:[70,22,9,5],knick:60,flattern:.08,dick:.03},{kette:[`ohr1`,`ohr2`],schwer:20,luft:.8,reibung:3,feder:[10,6],knick:60,flattern:0,dick:0}],koerper:[{knochen:`brust`,ort:[0,1.36,-.01],r:.15},{knochen:`kopf`,ort:[0,1.66,0],r:.12,liegt:!0},{knochen:`bauch`,ort:[0,1.18,-.01],r:.115},{knochen:`huefte`,ort:[0,.98,-.01],r:.15},{knochen:`oberschenkelL`,ort:[.095,.78,.01],r:.135},{knochen:`oberschenkelR`,ort:[-.095,.78,.01],r:.135},{knochen:`unterschenkelL`,ort:[.1,.52,.02],r:.125},{knochen:`unterschenkelR`,ort:[-.1,.52,.02],r:.125},{knochen:`unterschenkelL`,ort:[.104,.32,0],r:.1},{knochen:`unterschenkelR`,ort:[-.104,.32,0],r:.1}]},kai:{teile:[],koerper:[{knochen:`huefte`,ort:[0,1.13,0],r:.13},{knochen:`brust`,ort:[0,1.62,-.12],r:.2},{knochen:`brust`,ort:[0,1.82,-.06],r:.12},{knochen:`kopf`,ort:[0,2.01,-.01],r:.135},{knochen:`oberschenkelL`,ort:[.165,.98,0],r:.115},{knochen:`oberschenkelR`,ort:[-.165,.98,0],r:.115},{knochen:`oberschenkelL`,ort:[.17,.84,0],r:.115},{knochen:`oberschenkelR`,ort:[-.17,.84,0],r:.115}]}},dx=[...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`mantel_${e}${t}`),schwer:10,luft:2.2,reibung:5,feder:[170,70,30],knick:46,flattern:.3,dick:.05})),...[`l`,`r`].map(e=>({kette:[`vogel_${e}1`,`vogel_${e}2`],schwer:3,luft:1.2,reibung:3.5,feder:[170,120],knick:38,flattern:.1,dick:0})),{kette:[`haenge1`,`haenge2`],schwer:22,luft:.7,reibung:4,feder:[30,14],knick:50,flattern:0,dick:.06}],fx=[...[`L`,`R`].map(e=>({kette:[1,2,3,4].map(t=>`flechte${t}${e}`),schwer:12,luft:1.4,reibung:5.5,feder:[170,70,26,12],knick:50,flattern:.1,dick:.03})),{kette:[1,2,3,4,5].map(e=>`seite${e}`),schwer:13,luft:1.2,reibung:5.5,feder:[200,80,30,14,9],knick:48,flattern:.08,dick:.045},{kette:[1,2,3,4,5].map(e=>`hoch${e}`),schwer:9,luft:1.9,reibung:5,feder:[240,70,24,10,6],knick:55,flattern:.25,dick:.05},...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`umhang_${e}${t}`),schwer:10,luft:2.3,reibung:5,feder:[150,60,26],knick:50,flattern:.35,dick:.05})),...[`L`,`R`].map(e=>({kette:[`ohr1${e}`,`ohr2${e}`],schwer:20,luft:.6,reibung:3,feder:[10,40],knick:55,flattern:0,dick:0})),{kette:[`haenge1`,`haenge2`],schwer:20,luft:.8,reibung:4,feder:[30,14],knick:55,flattern:0,dick:.02}],px=[...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`umhang_${e}${t}`),schwer:11,luft:2.1,reibung:5,feder:[160,65,28],knick:50,flattern:.3,dick:.05})),{kette:[`ohr1`,`ohr2`],schwer:20,luft:.6,reibung:3,feder:[10,40],knick:55,flattern:0,dick:0},{kette:[`haenge1`,`haenge2`],schwer:20,luft:.6,reibung:4,feder:[30,14],knick:55,flattern:0,dick:.03},{kette:[`anhang1`,`anhang2`],schwer:20,luft:.6,reibung:4,feder:[26,14],knick:55,flattern:0,dick:.03}],mx=[...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`umhang_${e}${t}`),schwer:9,luft:2.4,reibung:5,feder:[170,70,30],knick:50,flattern:.35,dick:.02})),{kette:[`teddy1`,`teddy2`],schwer:18,luft:.9,reibung:3.5,feder:[18,60],knick:65,flattern:0,dick:.04},{kette:[`schnuller1`,`schnuller2`],schwer:20,luft:.7,reibung:4,feder:[30,14],knick:55,flattern:0,dick:.02},...[`l`,`r`].map(e=>({kette:[`hase_${e}1`,`hase_${e}2`],schwer:5,luft:1.6,reibung:4,feder:[210,90],knick:45,flattern:.15,dick:0}))],hx=[{kette:[1,2,3,4].map(e=>`kabel${e}`),schwer:18,luft:.9,reibung:5,feder:[150,55,22,12],knick:52,flattern:.04,dick:.045},{kette:[1,2,3].map(e=>`faser${e}`),schwer:8,luft:1.6,reibung:4.5,feder:[190,80,32],knick:55,flattern:.15,dick:.05},...[`vl`,`vr`,`sl`,`sr`,`hl`,`hr`].map(e=>({kette:[1,2,3].map(t=>`schurz_${e}${t}`),schwer:20,luft:.7,reibung:6,feder:[70,30,16],knick:42,flattern:0,dick:.012})),{kette:[`drohne1`,`drohne2`],schwer:0,luft:.7,reibung:2.2,feder:[70,60],knick:34,flattern:.12,dick:0}],gx=[{knochen:`hammer`,ort:[-.09,1.28,-.07],r:.135,gepaeck:`w`},...[[`J`,1.24,-.18,.16],[`J`,1.06,-.18,.17],[`K`,1.26,-.09,.17],[`K`,1.03,-.09,.17],[`L`,1.24,-.06,.185],[`L`,1,-.1,.2],[`M`,1.22,-.12,.17],[`M`,1.03,-.12,.17]].map(([e,t,n,r])=>({knochen:`brust`,ort:[0,t,n],r,gepaeck:e}))];function _x(e,t){let n=ux[e],r=e===`sojina`?dx:e===`tilda`?fx:e===`onno`?px:e===`adnaya`?mx:e===`kai`?hx:[];return r.length?{koerper:e===`tilda`?[...n.koerper,...gx]:n.koerper,teile:[...n.teile,...r.filter(e=>e.kette.every(t))]}:n}var vx=1/120,yx=new U(0,1,0),bx=.22,xx={schwer:34,feder:.1,knick:1.5,ansatz:2.5},Sx=/^(drohne|vogel_)/,Cx=class{ketten=[];kugeln=[];neu=!0;haube=!1;straeubt=0;gepaeck=``;traeger;stelle=new U;fahrt=new U;t={a:new U,b:new U,c:new U,s:new U,m:new G,w:new U,m2:new U,f:new U,q:new pr,r:new pr,d:new pr};constructor(e,t){let n=t=>{let n=e.get(t);if(!n)throw Error(`Knochen fehlt: ${t}`);return n};t.teile.forEach((e,t)=>{let r=e.kette.map(n),i=r.map((e,t)=>({knochen:e,ruhe:e.quaternion.clone(),laenge:(r[t+1]??e).position.length(),p:new U,v:new U,q:new pr}));this.ketten.push({teil:e,eltern:r[0].parent,glieder:i,ort:new U,ortAlt:new U,dreh:new pr,drehAlt:new pr,mitte:new U,wirbel:new U,mass:1,ph:t*1.7,oben:new U,kippt:0,haengt:!Sx.test(e.kette[0])})});let r=n(t.koerper[0].knochen);for(;r.parent?.isBone;)r=r.parent;let i=r.parent;i.updateWorldMatrix(!0,!0),this.traeger=i;for(let e of this.ketten)e.oben.copy(yx).transformDirection(i.matrixWorld).applyQuaternion(e.eltern.getWorldQuaternion(new pr).invert());let a=new G().copy(i.matrixWorld);for(let{knochen:e,ort:r,r:i,gepaeck:o,liegt:s=!1}of t.koerper){let t=n(e),c=new U(...r).applyMatrix4(a).applyMatrix4(new G().copy(t.matrixWorld).invert());this.kugeln.push({liegt:s,gepaeck:o,knochen:t,lokal:c,r:i,ort:new U,alt:new U})}}loslassen(){this.neu=!0}schritt(e,t,n,r=0,i){let{a,b:o,c:s,s:c,q:l,r:u,d,w:f,f:p}=this.t;for(let e of this.kugeln)e.alt.copy(e.ort),e.ort.copy(e.lokal).applyMatrix4(e.knochen.matrixWorld);for(let e of this.ketten)e.ortAlt.copy(e.ort),e.drehAlt.copy(e.dreh),e.eltern.matrixWorld.decompose(a,e.dreh,c),e.mass=c.y,e.mitte.copy(a),e.ort.copy(e.glieder[0].knochen.position).applyMatrix4(e.eltern.matrixWorld),e.ort.distanceToSquared(e.ortAlt)>9&&(this.neu=!0);let m=this.neu;if(this.neu=!1,a.setFromMatrixPosition(this.traeger.matrixWorld),this.fahrt.copy(a).sub(this.stelle),this.stelle.copy(a),m&&this.fahrt.set(0,0,0),m)for(let e of this.kugeln)e.alt.copy(e.ort);let h=m?.6:Math.min(e,1/15),g=Math.max(1,Math.ceil(h/vx-.01)),_=h/g;for(let e of this.ketten){let{teil:v,glieder:y,mass:b}=e;m&&(e.ortAlt.copy(e.ort),e.drehAlt.copy(e.dreh));let x=e.haengt?V.smoothstep(Math.acos(V.clamp(o.copy(e.oben).applyQuaternion(e.dreh).y,-1,1)),.7,1.35):0;e.kippt=m?x:V.damp(e.kippt,x,x>e.kippt?14:30,h);let S=e.kippt<.01?0:e.kippt,C=V.lerp(v.schwer,Math.max(v.schwer,xx.schwer),S),w=1-(1-xx.feder)*S,T=v.reibung,E=_>0?1/(_*g):0,D=(e.ort.x-e.ortAlt.x)*E,O=(e.ort.y-e.ortAlt.y)*E,k=(e.ort.z-e.ortAlt.z)*E,A=V.degToRad(v.knick),j=V.lerp(A,Math.max(A,xx.knick),S),M=this.haube&&v.kette[0].startsWith(`haar_`)?.06:1,N=M<1&&v.kette[0].startsWith(`haar_v`)?.15:1,ee=this.t.m2.set(D,O,k).addScaledVector(this.fahrt,-E).multiplyScalar(.65*_);d.copy(e.drehAlt).invert().premultiply(e.dreh),d.w<0&&d.set(-d.x,-d.y,-d.z,-d.w),s.set(d.x,d.y,d.z).multiplyScalar(2*E).clampLength(0,15),m?e.wirbel.set(0,0,0):e.wirbel.lerp(s,1-Math.exp(-h*22));let te=this.gepaeck!==``&&/^(schal|zopf|hoch)/.test(v.kette[0]),P=v.kette[0].startsWith(`haar_`)&&!this.haube?this.straeubt:0;f.copy(n),s6.wehe(e.ort,f);for(let n=1;n<=(_>0?g:0);n++){let h=n/g;a.lerpVectors(e.ortAlt,e.ort,h),l.slerpQuaternions(e.drehAlt,e.dreh,h);for(let x=0;x<y.length;x++){let E=y[x],A=E.laenge*b;l.multiply(E.ruhe);let ne=o.copy(yx).applyQuaternion(l);m&&n===1&&(E.p.copy(a).addScaledVector(ne,A),E.v.set(0,0,0));let F=v.flattern,re=t-(g-n)*_,I=Math.sin(re*7.3+e.ph-x*1.2)+.6*Math.sin(re*11.9+e.ph*2-x*1.9),ie=Math.min(1,.12+E.v.length()*.1)*F*9,ae=v.luft*(1+x*.12),oe=(v.feder[x]??0)*w;if(s.copy(a).addScaledVector(ne,A).sub(E.p).multiplyScalar(oe),p.copy(E.p).sub(e.mitte),s.addScaledVector(p,bx*e.wirbel.lengthSq()).addScaledVector(e.wirbel,-.22*e.wirbel.dot(p)),P>0&&(s.addScaledVector(p,P*24/Math.max(p.length(),.01)).y+=P*v.schwer),s.x+=(f.x-E.v.x)*ae+(D-E.v.x)*T+I*ie*.35,s.y+=(f.y-E.v.y)*ae+(O-E.v.y)*T-C+r+I*ie*.6,s.z+=(f.z-E.v.z)*ae+(k-E.v.z)*T+Math.cos(re*5.7+e.ph-x)*ie*.6,E.p.add(ee),c.copy(E.p),E.v.addScaledVector(s,_),E.p.addScaledVector(E.v,_),v.dick>0||S>0)for(let e of this.kugeln){if(e.gepaeck&&!(te&&this.gepaeck.includes(e.gepaeck)))continue;s.lerpVectors(e.alt,e.ort,h);let t=s.distanceTo(E.p),n=(e.r*(e.liegt||!v.dick?S:1)+v.dick)*b;t<n&&t>1e-5&&E.p.sub(s).multiplyScalar(n/t).add(s)}if(i&&S>0){let e=i(E.p.x)+.015+v.dick*b*.5-E.p.y;e>0&&e<.3&&(E.p.y+=e)}s.copy(E.p).sub(a),s.lengthSq()<1e-10&&s.copy(ne),s.normalize();let se=ne.angleTo(s);d.setFromUnitVectors(ne,s);let ce=x?j*N:V.lerp(j,xx.ansatz,S)*M;se>ce&&(u.identity().slerp(d,ce/se),d.copy(u),s.copy(ne).applyQuaternion(d)),E.p.copy(a).addScaledVector(s,A),E.v.copy(E.p).sub(c).divideScalar(_),E.v.lengthSq()>1600&&E.v.setLength(40),l.premultiply(d),E.q.copy(l),a.copy(E.p)}}l.copy(e.dreh);for(let e of y)e.knochen.quaternion.copy(l.invert()).multiply(e.q),e.knochen.updateMatrix(),e.knochen.updateWorldMatrix(!1,!1),l.copy(e.q)}}},wx={jetzt:e.plattformen},Tx=`stehen.gehen.rennen.absprung.steigen.gipfel.fallen.landen.salto.wenden.haengen.hochziehen.leicht.nach.seite.hoch.tief.lauf.lneutral.lvorn.lhinten.lhoch.ltief.wseite.whoch.wtief.getroffen.taumeln.liegen.sieg.schild.rolle.ausweichen.luftweichen.greifen.halten.stossen.gehalten.benommen.wurfvorn.wurfzurueck.wurfhoch.wurftief.sstand.sseite.shoch.stief.sturz.super.zielen.flug`.split(`.`),Ex=[`zielen`,`flug`],e5={tilda:{zappelt:{tempo:2.5,beine:.85,knie:1.3,versatz:.5,hocke:.35,heben:.3,arme:.6,seit:.15,armversatz:.5,streckt:.5,windet:.2,baeumt:.12,schlaengelt:.1,kopf:.3,zerrt:.8},schlaege:[[`leicht`,`faust`],[`nach`,`fuss`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`fuss`],[`lauf`,`fuss`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`fuss`],[`shoch`,`faust`],[`stief`,null],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`hammer`,.68,`hammer`,.2],faust:[`handR`,.16,`unterarmR`,.05],fuss:[`fussR`,.17,`unterschenkelR`,.06]},rennt:3.7,geht:1.5,breite:.86,kopf:1.1,mitte:.95,gross:1,mund:{y:1.498,z:.194,neigt:.12,breit:.032,hoch:.036}},onno:{zappelt:{tempo:1.35,beine:.55,knie:.7,versatz:.08,hocke:.1,heben:.5,arme:.7,seit:.8,armversatz:.12,streckt:.9,windet:.15,baeumt:.5,schlaengelt:.1,kopf:.15,zerrt:1.3},schlaege:[[`leicht`,`faust`],[`nach`,`hammer`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`hammer`],[`lauf`,`faust`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`hammer`],[`shoch`,null],[`stief`,null],[`super`,null],[`sturz`,`hammer`]],ausgeholt:10,waffe:{hammer:[`kette6`,.32,`kette2`,0],faust:[`handL`,.18,`unterarmL`,.02],fuss:[`fussR`,.19,`unterschenkelR`,.04]},rennt:3.1,geht:1.4,breite:1.06,kopf:1.3,mitte:.95,gross:1,mund:{y:1.597,z:.258,neigt:.12,breit:.04,hoch:.04},lampe:[`kette6`,.22],kette:{glieder:[1,2,3,4,5,6].map(e=>`kette${e}`),ende:.36,dick:.13,koerper:[[`oberschenkelL`,.15],[`oberschenkelR`,.15],[`bauch`,.24],[`brust`,.25],[`kopf`,.22]]}},adnaya:{zappelt:{tempo:3.1,beine:1.05,knie:.9,versatz:.5,hocke:.5,heben:1.9,arme:.7,seit:1.1,armversatz:.5,streckt:1.3,windet:.25,baeumt:.1,schlaengelt:.12,kopf:.55,zerrt:.7},schlaege:[[`leicht`,null],[`nach`,null],[`seite`,null],[`hoch`,null],[`tief`,`fuss`],[`lauf`,null],[`lneutral`,null],[`lvorn`,null],[`lhinten`,null],[`lhoch`,null],[`ltief`,null],[`wseite`,null],[`whoch`,null],[`wtief`,null]],spezial:[[`sstand`,null],[`sseite`,null],[`shoch`,null],[`stief`,null],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`handR`,.08,`unterarmR`,0],faust:[`handR`,.08,`unterarmR`,0],fuss:[`fussR`,.1,`unterschenkelR`,0]},rennt:1.9,geht:.72,breite:.7,kopf:.6,mitte:.52,gross:.56,mund:{y:.616,z:.16,neigt:.3,breit:.026,hoch:.04},ruft:!0,weg:.74},kai:{zappelt:{tempo:1.6,beine:.6,knie:.6,versatz:.5,hocke:.15,heben:.6,arme:.95,seit:.75,armversatz:.5,streckt:1.2,windet:.3,baeumt:.05,schlaengelt:.05,kopf:.35,zerrt:1.2,schlaff:.45},schlaege:[[`leicht`,`faust`],[`nach`,`fuss`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`fuss`],[`lauf`,`fuss`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,null],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,null],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`fuss`],[`shoch`,null],[`stief`,`hammer`],[`super`,null],[`sturz`,null]],ausgeholt:8,waffe:{hammer:[`klinge`,1.28,`klinge`,.3],faust:[`muendung`,.05,`unterarmR`,.1],fuss:[`fussR`,.24,`unterschenkelR`,.06]},rennt:4.2,geht:2,breite:1.12,kopf:1.46,mitte:1.12,gross:1.22,mund:{y:1.98,z:.12,neigt:0,breit:0,hoch:0},exo:!0},sojina:{zappelt:{tempo:1.8,beine:.75,knie:1,versatz:.12,hocke:.05,heben:.2,arme:.55,seit:.4,armversatz:.3,streckt:.6,windet:.9,baeumt:.5,schlaengelt:.4,kopf:.25,zerrt:1},schlaege:[[`leicht`,`hammer`],[`nach`,`hammer`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`hammer`],[`lauf`,null],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`hammer`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,`hammer`],[`sseite`,null],[`shoch`,`hammer`],[`stief`,`hammer`],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`griff`,1,`griff`,.3],faust:[`handL`,.16,`unterarmL`,.05],fuss:[`fussR`,.17,`unterschenkelR`,.06]},rennt:3.9,geht:1.6,breite:.92,kopf:1.22,mitte:1.02,gross:1.08,mund:{y:1.594,z:.196,neigt:.12,breit:.033,hoch:.036},weg:.76}},t5=new K(3.4,1.9,.7),n5=new K(3.2,.42,.07),r5=[`wurfvorn`,`wurfzurueck`,`wurfhoch`,`wurftief`],i5=new K(4.2,2.1,.7),a5=new K(1,.72,.62),o5=class{name;teilchen;farbe;gruppe=new ua;mitte=new U;dreh=new ua;kipp=new ua;mixer;akt={};gewicht={};weiches;traeg;laeuft=``;wind=new U;material;fleck;farbspur;gier=1.12;fest=null;vor=0;staucht=1;stauchV=0;salto=9;kreiselt=!1;lande=9;landeStaerke=0;schrittWeg=0;letztX=0;takt=0;spur=0;auraZeit=0;da=!0;spurstil=null;wurfstil=null;superstil=null;bogen;qa=new U;qi=new U;schwungOrt=[0,0,0,0];waffe;aussehen;werte;knochen=new Map;lampe;lampenton=new K;kette;exo;glut;straff=0;pa=new U;pi=new U;blitz=0;schwungZeit=-1;taumel=0;stoss=9;blase;ausdruck;lehnt=0;lehntV=0;jubel=0;vxAlt=0;schau=null;setzeStile(e){this.spurstil=hy(this.name,`Spur`,e.spur),this.wurfstil=hy(this.name,`Wurf`,e.wurf),this.superstil=hy(this.name,`Strahl`,e.strahl)??this.wurfstil,this.bogen.faerbe(this.farbe,this.spurstil),this.exo&&(this.exo.stile={wurf:this.wurfstil,strahl:this.superstil})}stilVon(e){return _[e]?.schlag===y.Super?this.superstil:this.wurfstil}constructor(e,t,n,r,i,a=new K(3.2,.42,.34),o=a,s=null){this.name=e,this.teilchen=i,this.farbe=a,this.material=d2(`figur`,r,{uKante:{value:a.clone().multiplyScalar(.34).lerp(new K(.22,.42,1),.3)}});let c=this.knochen,l=e5[e];this.glut=new Sb(e,i,(e,t,n)=>this.ort(e,t,n)),this.material.defines.WAFFE=this.glut.art.art,Object.assign(this.material.uniforms,this.glut.uniforms),l.exo&&(this.material.defines.METALL=1,Object.assign(this.material.uniforms,{uGlut:{value:0},uLaufOrt:{value:new U(0,99,0)},uLaufRichtung:{value:new U(0,1,0)}})),this.aussehen=l,this.werte=x[e],t.traverse(e=>{if(e instanceof sl){e.material=this.material,e.frustumCulled=!1,e.layers.set(1),this.glut.miss(e);let t=l.exo?e.skeleton.bones.findIndex(e=>e.name===`muendung`):-1;if(t>=0){let n=e.skeleton.boneInverses[t].clone().invert().premultiply(e.bindMatrixInverse),r=this.material.uniforms;r.uLaufOrt.value.setFromMatrixPosition(n),r.uLaufRichtung.value.set(0,1,0).transformDirection(n)}}e.isBone&&c.set(e.name,e)}),this.farbspur=new ob(o,.18+.34*l.gross),this.gruppe.add(this.farbspur.netz),this.dreh.add(t),this.kipp.add(this.dreh),this.gruppe.add(this.kipp);let u=(...e)=>e.map(e=>{let t=c.get(e);if(!t)throw Error(`Knochen fehlt: ${e}`);return t});t.updateWorldMatrix(!0,!0),this.griff=new _8(c,(this.werte.bildHoehe??this.werte.hoehe)/1e3,e===`sojina`?`griff`:``),this.weiches=new Cx(c,s?_x(e,e=>c.has(e)):ux[e]),s&&Object.assign(this.weiches,{haube:s.haube,gepaeck:s.gepaeck});let d=t.userData.mundweg;this.exo=l.exo?new o8(c,i,this.material.uniforms.uGlut):null,this.ausdruck=new u8(c,t,this.material,{...l.mund,y:l.mund.y+(d?.[1]??0),z:l.mund.z+(d?.[2]??0)});let f=e=>u(e)[0],p=e=>{let[t,n,r,i]=l.waffe[e];return{aussen:[f(t),n],innen:[f(r),i]}};this.waffe={hammer:p(`hammer`),faust:p(`faust`),fuss:p(`fuss`)};let m=l.kette;this.kette=m?new S8(u(...m.glieder),m.ende,m.dick,m.koerper.map(([e,t])=>({knochen:f(e),r:t})),this.gruppe):null,this.lampe=l.lampe?[f(l.lampe[0]),l.lampe[1]]:null,this.bogen=new E8(a),this.setzeStile(s??{}),this.gruppe.add(this.bogen.netz),this.blase=new tx(a,l.mitte,.4+.6*l.gross),this.gruppe.add(this.blase.netz),this.bogen.netz.matrixAutoUpdate=!1,this.mixer=new ch(t);let h=/^(zopf|pony|locke|schal_|bart|mantel|kette|haar_|fluegel|f[abcd]3|duese|muendung)/;for(let e of Tx){let t=(n.find(t=>t.name===e)??(Ex.includes(e)?n.find(e=>e.name===`stehen`):void 0))?.clone();if(!t)throw Error(`Bewegung fehlt: ${e}`);t.tracks=t.tracks.filter(e=>!h.test(e.name));let r=this.mixer.clipAction(t);r.play(),r.timeScale=0,this.gewicht[e]=+(e===`stehen`),r.setEffectiveWeight(this.gewicht[e]),this.akt[e]=r}let g=new Set(Tx.flatMap(e=>this.akt[e].getClip().tracks.map(e=>e.name.split(`.`)[0])));this.traeg=new tb([...g].map(e=>c.get(e)).filter(e=>!!e));let _=document.createElement(`canvas`);_.width=_.height=64,this.fleck=new Cc(new wd(1.5,.8).rotateX(-Math.PI/2),new ac({color:1707042,transparent:!0,depthWrite:!1,opacity:.5}));let v=this.fleck.material;v.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vQ; void main() { vQ=uv*2.-1.;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec2 vQ; void main() {`).replace(`#include <opaque_fragment>`,`diffuseColor.a*=pow(max(1.-dot(vQ,vQ),0.),1.3);
#include <opaque_fragment>`)},this.fleck.layers.set(2),this.fleck.renderOrder=56,this.gruppe.add(this.fleck)}raeumeAuf(){this.mixer.stopAllAction(),this.material.dispose(),this.farbspur.raeumeAuf(),this.gruppe.traverse(e=>{e instanceof sl&&(e.skeleton.dispose(),e.userData.eigen&&e.geometry.dispose())})}ort(e,t,n){let r=this.knochen.get(e);return r?n.set(0,t,0).applyMatrix4(r.matrixWorld):n.copy(this.mitte)}get drehung(){return this.gier}trifft(e){this.ausdruck.rueckstoss(e),this.lehntV-=1.2+e*2.6}freue(){this.jubel=1.7}stosse(){this.stoss=0}ereignis(e,t){let n=t.x/1e3,r=t.y/1e3,i=this.teilchen,a=this.aussehen.mitte;switch(e.art){case`sprung`:this.stauchV=5.5,this.staucht=Math.max(this.staucht,1),i.staub(n,r,7,.75);break;case`doppelsprung`:this.salto=0,this.kreiselt=this.werte.luftspruenge>1&&t.doppelsprungFrei===0,this.stauchV=5,i.ring(new U(n,r+.1,0),i5,2.6,.32,3.2),i.funken(n,r+.4,12,i5,4.2);break;case`landung`:this.lande=0,this.salto=9,this.landeStaerke=e.hart?1:.62,this.stauchV=e.hart?-8.5:-4.6,i.staub(n,r,e.hart?20:9,e.hart?1.55:.8),e.hart&&i.ring(new U(n,r+.06,.5),new K(1.5,.8,.42),4.6,.32,5.5);break;case`wende`:i.staub(n+t.vx/300,r,9,.9,Math.sign(t.vx)||1);break;case`antritt`:i.staub(n,r,6,.7,-t.blick);break;case`schnellfall`:i.funken(n,r+1.2,7,new K(3,2.6,2.2),2.4),this.stauchV=4;break;case`kante`:this.salto=9,this.stauchV=-1.6,i.staub(e.x/1e3,e.y/1e3+.02,6,.55,t.blick),i.funken(e.x/1e3,e.y/1e3+.05,5,i5,2.2);break;case`hochziehen`:i.staub(n+t.blick*.4,r+this.werte.kante.tiefe/1e3,4,.5,-t.blick);break;case`erscheinen`:this.weiches.loslassen(),this.traeg.loslassen(),this.kette?.loslassen(),this.exo?.ruhe(),this.glut.ruhe(),i.neu({x:n,y:8.6,z:-.1,form:X.Saeule,dreh:0,streck:.24,g0:9,g1:10,dauer:.95,glut:1},this.farbe,.8),i.funken(n,6.4,22,i5,5),this.bogen.leere();break;case`schlag`:this.salto=9,this.lande=9,this.glut.schlag((this.aussehen.schlaege[e.angriff]??this.aussehen.spezial[e.angriff-y.SpezialStand])?.[1]===`hammer`),this.name===`onno`&&e.angriff===y.SpezialStand&&this.glut.zaehle(),e.angriff>=y.WuchtSeite&&e.angriff<=y.WuchtTief&&(i.staub(n,r,10,1.1),this.stauchV=3);break;case`superbereit`:i.ring(new U(n,r+a,.3),this.farbe,4.2,.4),i.ring(new U(n,r+.05,.3),i5,4.4,.45,5),i.funken(n,r+1,20,i5,6),this.blitz=.6;break;case`treffer`:this.salto=9,this.lande=9,this.taumel=0,this.ausdruck.treffer(e.stossX,e.stossY,Math.min(1,e.wucht/560),t.blick),this.blitz=e.angriff===y.Super&&e.wucht<200?.35:1,this.stauchV=-3.5,this.blase.weg();break;case`schild`:this.salto=this.lande=9,this.stauchV=-2,i.ring(new U(n,r+a,.3),this.farbe,2.8*this.aussehen.gross,.2);break;case`block`:this.blase.treffer(e.x/1e3-n,e.y/1e3-r-this.aussehen.mitte,e.perfekt),this.stauchV=-1.6,this.ausdruck.treffer(-t.blick,0,Math.min(.6,e.schaden*.03),t.blick);break;case`schildbruch`:this.blase.weg(),this.blitz=1,i.scherben(n,r+a,this.farbe);break;case`ausweichen`:this.salto=this.lande=9,this.stauchV=2.5,e.luft?i.ring(new U(n,r+a,.2),new K(2.4,2.8,3.6),2.4,.26):i.staub(n,r,8,.8,t.lage===S.Rolle?-t.weichtAus:0);break;case`griff`:this.salto=this.lande=9;break;case`gepackt`:this.salto=this.lande=9,this.stauchV=2.5,i.funken(n,r+a*1.3,8,i5,3);break;case`griffstoss`:this.blitz=.6,this.stauchV=-2,this.ausdruck.treffer(-t.blick,.4,.2,t.blick);break;case`losgerissen`:i.ring(new U(n+t.blick*.36,r+1,.3),i5,2.6,.24),i.staub(n,r,6,.7);break;case`aufprall`:this.stauchV=t.boden<0?3:-5,this.ausdruck.treffer(0,.5,.5,t.blick);break;case`auftauchen`:this.stauchV=5}}zeigeAusdruck(e,t,n,r,i,a){let o=n.lage,s=Math.min(1,n.prozent/this.werte.rauswurfAb),c=o===S.Stehen||o===S.Gehen||o===S.Schild;this.jubel=Math.max(0,this.jubel-e);let l=null;o===S.Getroffen?l=n.starre>0||n.zeit<12?s8.schmerz:n.taumelt?s8.schreck:s8.schmerz:o===S.Schild&&this.aussehen.ruft?l=s8.zugekniffen:o===S.Angriff&&this.aussehen.ruft?l=n.laedt>0||n.angriff===y.SpezialStand&&n.zeit<10?s8.luftholen:n.zielRest>0?s8.lachen:n.zeit<=a+4||n.zeit<16?n.angriff===y.SpezialSeite||n.angriff===y.SpezialHoch?s8.lachen:s8.schrei:null:o===S.Angriff?l=n.laedt>0?s8.anstrengung:n.zeit<=a+4?n.angriff>=y.WuchtSeite&&n.angriff<=y.WuchtTief||n.angriff===y.Super?s8.schrei:s8.anstrengung:null:o===S.Gehalten?l=this.griff.eifer>.4?s8.anstrengung:s8.schreck:o===S.Liegen?l=s8.schmerz:o===S.Sieg||this.jubel>0?l=s8.freude:o===S.Haengen||o===S.Hochziehen||o===S.Halten?l=s8.anstrengung:n.boden<0&&(n.y<-900||i<-17)?l=s8.schreck:s>=1&&(l=s8.sorge);let u=c||o===S.Landen||o===S.Wenden?1:o===S.Luft||o===S.Rennen||o===S.Absprung?.75:o===S.Angriff?.25:0,d=Math.abs(r-this.vxAlt)<9&&e>0?(r-this.vxAlt)/Math.max(e,1/48):0;this.vxAlt=r;let f=c?V.smoothstep(s,.45,1):0;this.ausdruck.schritt(n.starre>0?e*.35:e,t,o===S.Getroffen?0:d*n.blick,this.schau,u,f,l,o===S.Haengen||o===S.Hochziehen?.3:1)}packt=null;gehaltenVon=null;kreist=0;griff;koerper=new pr;quer=0;wurdeGehalten=!1;rest=new U;zuletzt=new U;fussHoehe=0;bodenBei=e=>{let t=-999;for(let n of wx.jetzt)e*1e3>=n.links&&e*1e3<=n.rechts&&n.oben<=this.fussHoehe+60&&(t=Math.max(t,b(n,e*1e3)/1e3));return t};schwebt=0;wehre(e){this.griff.wehre(e,this.gehaltenVon,this.aussehen.zappelt)}schritt(e,t,n,r,c){this.fussHoehe=r.y;let u=i(n),h=i(r),g=Math.abs(r.x-n.x)>1500||Math.abs(h-u)>1500,_=g?1:c;this.griff.zurueck();let x=V.lerp(n.x,r.x,_)/1e3,w=V.lerp(u,h,_)/1e3,T=this.gehaltenVon;T?(this.quer=T.winkel,this.kreist=T.kreist??0,x=T.x+Math.cos(this.kreist)*Math.sin(T.winkel)*T.stelle,w=T.y-Math.cos(T.winkel)*T.stelle):(this.wurdeGehalten&&(Math.cos(this.kreist)<0&&(this.quer=-this.quer,this.gier+=Math.PI),this.kreist=0,this.quer=Math.atan2(Math.sin(this.quer),Math.cos(this.quer)),this.gier=Math.atan2(Math.sin(this.gier),Math.cos(this.gier))),this.quer=V.damp(this.quer,0,15,e)),this.gruppe.rotation.y=this.kreist,this.wurdeGehalten!==!!T&&(this.rest.set(this.zuletzt.x-x,this.zuletzt.y-w,0),(g||this.rest.length()>2.6)&&this.rest.set(0,0,0),this.wurdeGehalten=!!T),this.rest.multiplyScalar(Math.exp(-e*(r.lage===S.Getroffen?24:16))),x+=this.rest.x,w+=this.rest.y,this.zuletzt.set(x,w,0);let E=r.vx*.06,D=r.vy*.06;if(this.da=r.lage!==S.Besiegt,this.gruppe.visible=this.da&&r.versteckt===0,!this.gruppe.visible){this.da&&this.mitte.set(x,w+this.aussehen.mitte,0);return}let O=r.starre>0&&r.lage===S.Getroffen?.055:r.laedt>0?.006+r.ladung*4e-4:0;this.gruppe.position.set(x+Math.sin(t*190)*O,w,this.vor+(T?T.davor-Math.sin(this.kreist)*Math.sin(T.winkel)*T.stelle:0)),this.salto+=e,this.lande+=e,this.stoss+=e,this.blase.schritt(e,r.lage===S.Schild,r.schild/m.voll);let k=r.lage===S.Haengen||r.lage===S.Hochziehen;this.fest===null?this.gier+=(r.blick*(this.packt&&!this.packt.wirft&&this.packt.art!==`klein`&&this.packt.hebt>.3?.55:T&&T.winkel!==0?.95:k?1.42:r.lage===S.Angriff||r.lage===S.Getroffen||r.lage===S.Rolle||r.lage>=S.Greifen?this.exo&&r.lage===S.Angriff&&(r.angriff===y.SpezialStand||r.angriff===y.Super)?Math.PI/2:1.34:r.lage===S.Sieg?.5:1.12)*(k?1:this.aussehen.weg??1)-this.gier)*(1-Math.exp(-e*20)):this.gier=this.fest,this.dreh.rotation.y=this.gier,this.dreh.rotation.z=V.damp(this.dreh.rotation.z,r.boden<0&&!T&&!k&&r.lage!==S.Getroffen?V.clamp(-E*.014,-.3,.3)+this.schwebt*(Math.sin(t*.9+x)*.13-V.clamp(E*.05,-.4,.4)):0,this.schwebt>.3?4:9,e);let A=k?1:r.lage===S.Absprung?.9:r.boden<0?1+Math.min(.1,Math.abs(D)*.0055):1;this.stauchV+=((A-this.staucht)*420-this.stauchV*26)*Math.min(e,.025),this.staucht=V.clamp(this.staucht+this.stauchV*Math.min(e,.025),.74,1.24);let j=r.lage===S.Angriff?this.werte.angriffe[r.angriff]??p(r,this.werte):void 0,M=0;if(j&&!j.sturz&&j.schaden>0&&r.angriff!==y.SpezialHoch){let e=j.wucht?1:.55,t=r.angriff===y.LuftHinten?-1:1;r.laedt>0?M=-.1-r.ladung*.0014:r.zeit<j.anlauf-2?M=-.15*e*t:r.zeit<=j.anlauf+j.aktiv+2&&(M=.24*e*t)}let N=r.starre>0?0:Math.min(e,.025);this.lehntV+=((M-this.lehnt)*520-this.lehntV*25)*N,this.lehnt=V.clamp(this.lehnt+this.lehntV*N,-.4,.4),this.kipp.rotation.z=0,k||(this.kipp.rotation.z=-this.lehnt*r.blick,this.gruppe.position.x+=this.lehnt*r.blick*.42),this.kipp.rotation.z+=this.quer;let ee=this.aussehen.ruft&&r.lage===S.Angriff&&r.ladung>0&&(r.laedt>0||r.angriff===y.SpezialStand&&r.zeit<9)?Math.min(44,r.ladung)*.0042:0,te=1/Math.sqrt(this.staucht)+ee;this.dreh.scale.set(te,this.staucht+ee*.5,te);let P={},ne=r.boden<0,F=22,re=r.lage===S.Angriff?this.aussehen.schlaege[r.angriff]??this.aussehen.spezial[r.angriff-y.SpezialStand]:void 0,I=this.werte.angriffe[r.angriff]??p(r,this.werte),ie=this.aussehen.ausgeholt,ae=n.lage===r.lage&&n.angriff===r.angriff&&r.zeit>=n.zeit,oe=ae?V.lerp(n.zeit,r.zeit,_):r.zeit,se=d(r);if(se){let e=V.smoothstep(Math.abs(E),1,5);P.zielen=1-e,P.rennen=e,F=16}else if(re&&I){let e=I.anlauf+I.aktiv+I.ende,t=oe,n=I.gebaut;n&&(e+=n-I.aktiv,t=oe<=I.anlauf?oe:oe<I.anlauf+I.aktiv?I.anlauf+(oe-I.anlauf)*n/I.aktiv:oe+n-I.aktiv),I.wucht&&(t=r.laedt>0?Math.min(r.ladung,ie):oe<I.anlauf?ie+oe*(I.anlauf-ie)/I.anlauf:oe),P[re[0]]=1,F=75,this.akt[re[0]].time=Math.min(t/e,.995)*this.akt[re[0]].getClip().duration}else if(r.lage===S.Getroffen)F=90,r.taumelt?(P.taumeln=1,r.starre===0&&(this.taumel+=e*V.clamp(Math.hypot(E,D)*.11,.9,2.6)),this.akt.taumeln.time=this.taumel%1*this.akt.taumeln.getClip().duration):(P.getroffen=1,this.akt.getroffen.time=Math.min(oe/20,.6)*this.akt.getroffen.getClip().duration);else if(r.lage===S.Liegen)P.liegen=1,F=40,this.akt.liegen.time=Math.min(oe/f.liegen,.995)*this.akt.liegen.getClip().duration;else if(r.lage===S.Schild||r.lage===S.Benommen||r.lage===S.Gehalten)P[r.lage===S.Schild?`schild`:r.lage===S.Benommen?`benommen`:`gehalten`]=1,F=r.lage===S.Benommen?12:45;else if(r.lage===S.Rolle&&(r.boden>=0||oe<l(r).dauer)||r.lage===S.Ausweichen||r.lage===S.LuftAusweichen){let e=r.lage===S.Rolle?`rolle`:r.lage===S.Ausweichen?`ausweichen`:`luftweichen`,t=Math.min(oe/l(r).dauer,.995);P[e]=1,F=50,this.akt[e].time=(r.lage===S.Rolle&&r.weichtAus!==r.blick?.995-t:t)*this.akt[e].getClip().duration}else if(r.lage===S.Greifen)P.greifen=1,F=70,this.akt.greifen.time=V.clamp(oe/C.dauer,0,.995)*this.akt.greifen.getClip().duration;else if(r.lage===S.Halten){let e=this.stoss<.2;P[e?`stossen`:`halten`]=1,F=50,e&&(this.akt.stossen.time=this.stoss/.2*this.akt.stossen.getClip().duration*.99)}else if(r.lage===S.Werfen){let e=r.angriff-y.WurfVorn,t=r5[e]??`wurfvorn`,n=this.werte.wuerfe[e];P[t]=1,F=60,n&&(this.akt[t].time=Math.min(oe/(n.anlauf+n.ende),.995)*this.akt[t].getClip().duration)}else if(r.lage===S.Sieg)P.sieg=1,F=9;else if(k)P[r.lage===S.Haengen?`haengen`:`hochziehen`]=1,F=38;else if(ne){if(this.salto<.42)P[this.kreiselt?`lneutral`:`salto`]=1,F=40;else if(r.fliegt)P.flug=1,F=14;else{let e=V.smoothstep(D,1.5,9),t=V.smoothstep(-D,.5,8);P.steigen=e,P.fallen=t,P.gipfel=Math.max(0,1-e-t),F=16}}else if(r.lage===S.Absprung)P.absprung=1,F=60;else if(r.lage===S.Wenden)P.wenden=1,F=34;else{let e=Math.abs(E),t=r.lage===S.Rennen||r.lage===S.Gehen,n=V.smoothstep(e,4.2,6.2),i=t?Math.min(1,e/.9)*(1-n):V.smoothstep(e,1.5,4)*(1-n);P.rennen=n,P.gehen=i;let a=Math.max(0,1-n-i),o=this.lande<.55?this.landeStaerke:0;P.landen=a*o,P.stehen=a*(1-o),this.lande<.1&&(F=45)}let ce=function(e){let t=`stehen`,n=-1;for(let r of Tx)(e[r]??0)>n&&(n=e[r]??0,t=r);return t===`gehen`||t===`rennen`?`lauf`:t===`steigen`||t===`gipfel`||t===`fallen`?`luft`:t}(P),le=!!re&&!ae,ue=ce!==this.laeuft||le;this.laeuft=ce;let de=V.clamp(F,15,60),fe=r.lage===S.Getroffen||re?.35:.8,pe=0;for(let t of Tx)this.gewicht[t]+=((P[t]??0)-this.gewicht[t])*(ue?1:1-Math.exp(-e*F)),pe+=this.gewicht[t];let me=Math.abs(x-this.letztX),he=e=>this.akt[e].getClip().duration,ge=se?-1:1,_e=(e,t)=>{this.akt[e].time=(this.akt[e].time+t+he(e))%he(e)};if(_e(`stehen`,e),_e(`haengen`,e),_e(`sieg`,e),_e(`zielen`,e),_e(`flug`,e),_e(`schild`,e),_e(`halten`,e),_e(`gehalten`,e),_e(`benommen`,e),this.akt.hochziehen.time=Math.min(1,(r.zeit+c)/o.ziehDauer)*he(`hochziehen`)*.995,_e(`steigen`,e),_e(`gipfel`,e),_e(`fallen`,e*1.4),me<1){let e=this.gewicht.rennen/Math.max(this.gewicht.rennen+this.gewicht.gehen,1e-4);this.takt=(this.takt+ge*me/V.lerp(this.aussehen.geht,this.aussehen.rennt,e)+1)%1,this.akt.rennen.time=this.takt*he(`rennen`),this.akt.gehen.time=this.takt*he(`gehen`)}this.akt.absprung.time=Math.min(1,(r.zeit+c)/this.werte.absprungDauer)*he(`absprung`)*.98,this.akt.salto.time=Math.min(this.salto/.44,.99)*he(`salto`),this.kreiselt&&this.salto<.42&&(this.akt.lneutral.time=Math.min(this.salto/.44,.99)*he(`lneutral`)),this.akt.landen.time=Math.min(this.lande/.56,.99)*he(`landen`);for(let e of Tx)this.akt[e].setEffectiveWeight(this.gewicht[e]/pe);this.exo?.stelle(r.starre>0?0:e,t,r,D);let ve=re?.[1],ye=re&&ve&&I&&r.laedt===0&&oe>=I.anlauf-3,be=r.starre>0?0:e,xe=ve===`hammer`||r.lage===S.Angriff&&(r.angriff===y.SpezialStand||r.angriff===y.Super);this.straff=xe&&I&&r.laedt===0&&oe>=I.anlauf-4&&oe<=I.anlauf+I.aktiv+1?1:Math.max(0,this.straff-e*9);let Se=r.boden<0&&r.starre===0?V.clamp((r.vy-n.vy)*.001*48*48,-60,0):0,Ce=e=>this.kette?.schritt(e,this.straff,this.bodenBei,Y.uWind.value+Y.uBoe.value*9,Se);if(ye){let{aussen:t,innen:n}=this.waffe[ve],r=this.akt[re[0]],i=r.time,a=this.schwungZeit>=0&&this.schwungZeit<i?this.schwungZeit:i,o=i-a>.001?5:1;this.bogen.beginne();let s=[this.gruppe.position.x,this.gruppe.position.y,this.dreh.rotation.y,this.kipp.rotation.z],c=o>1?this.schwungOrt:s;for(let l=1;l<=o;l++){let u=l/o,d=e=>c[e]+(s[e]-c[e])*u;this.gruppe.position.x=d(0),this.gruppe.position.y=d(1),this.dreh.rotation.y=d(2),this.kipp.rotation.z=d(3),r.time=a+(i-a)*l/o,this.traeg.vorher(),this.mixer.update(0),this.traeg.nachher(e/o,ue&&l===1,de,fe),this.gruppe.updateMatrixWorld(!0),Ce(be/o),this.pa.set(0,t[1],0).applyMatrix4(t[0].matrixWorld),this.pi.set(0,n[1],0).applyMatrix4(n[0].matrixWorld),this.bogen.schritt(be/o,this.pa,this.pi,V.smoothstep(oe,I.anlauf-3,I.anlauf)*(1-V.smoothstep(oe,I.anlauf+I.aktiv+1,I.anlauf+I.aktiv+7)))}if(this.spurstil&&be>0&&oe>=I.anlauf&&oe<=I.anlauf+I.aktiv+2)for(let e=0;e<2;e++){let e=this.qi.lerpVectors(this.pi,this.pa,.4+Math.random()*.6);this.teilchen.beigabe(this.spurstil,e.x,e.y,e.z)}this.schwungZeit=i,this.schwungOrt=s}else this.schwungZeit=-1,this.bogen.schritt(be,null,null),this.traeg.vorher(),this.mixer.update(0),this.traeg.nachher(e,ue,de,fe),this.gruppe.updateMatrixWorld(!0),Ce(be);if(this.griff.beuge(e,this.packt,r.blick),T?this.griff.zappel(T,this.aussehen.zappelt,this.dreh.getWorldQuaternion(this.koerper),this.bodenBei):r.lage===S.Liegen&&this.griff.sinke(V.smoothstep(oe,2,10)*(1-V.smoothstep(oe,f.liegen*.45,f.liegen*.7))*.8*(this.aussehen.zappelt.schlaff??1),this.dreh.getWorldQuaternion(this.koerper),this.bodenBei),this.exo?.ziele(r.starre>0?0:e,t,r),this.exo?.glimme(r.starre>0?0:e,t,r),this.stauchV-=this.glut.schritt(be,t,r,!!ye,this.spurstil)*1.5,this.name===`adnaya`&&(this.weiches.straeubt=this.glut.hitze.zeigt),this.zeigeAusdruck(e,t,r,E,D,j?j.anlauf+j.aktiv:0),this.griff.fasse(this.packt,r.blick),ye&&be>0){let{aussen:e,innen:t}=this.waffe[ve];this.gruppe.updateMatrixWorld(!0),this.bogen.ruecke(this.qa.set(0,e[1],0).applyMatrix4(e[0].matrixWorld).sub(this.pa),this.qi.set(0,t[1],0).applyMatrix4(t[0].matrixWorld).sub(this.pi))}if(this.weiches.schritt(e,t,this.wind.set(Y.uWind.value*(1.4+Math.sin(t*.8))+Y.uBoe.value*(8.5+2.5*Math.sin(t*9+this.mitte.x)),0,0),Se*V.smoothstep(D,-2,3),this.bodenBei),this.lampe&&e>0){let e=this.pa.set(0,this.lampe[1],0).applyMatrix4(this.lampe[0].matrixWorld),n=1.15+.07*Math.sin(t*13)+r.ladung*(r.laedt>0?.03:0)+(r.lage===S.Angriff&&r.angriff===y.SpezialStand?Math.min(oe,18)*.07:0);this.teilchen.neu({x:e.x,y:e.y,z:e.z+.12,form:X.Weich,g0:n,g1:n,dauer:.03,glut:1},this.lampenton.copy(t5).lerp(n5,this.glut.hitze.zeigt),.3-.1*this.glut.hitze.zeigt)}let we=this.aussehen.gross,Te=Math.hypot(E,D);if(r.lage===S.Getroffen&&r.taumelt&&r.starre===0&&Te>9&&(this.spur-=e,this.spur<=0)){this.spur=.016;let e=w+this.aussehen.mitte;this.teilchen.neu({x:x+(Math.random()-.5)*.3,y:e+(Math.random()-.5)*.3,z:-.25,vx:E*.05,vy:D*.05,form:X.Staub,g0:.75,g1:1.25,zug:1,dauer:.42,vd:2},a5,.5),this.teilchen.neu({x,y:e+(Math.random()-.5)*.7,z:-.2,vx:E*.25,vy:D*.25,form:X.Funke,g0:.16,g1:.03,streck:12,zug:1,dauer:.26,glut:1},this.farbe,.9)}if(r.laedt>0&&(this.spur-=e,this.spur<=0)){this.spur=.045;let e=Math.random()*6.28;this.teilchen.neu({x:x+Math.cos(e)*1.1,y:w+this.aussehen.mitte+Math.sin(e)*1.1,z:.3,vx:-Math.cos(e)*4.4,vy:-Math.sin(e)*4.4,form:X.Funke,g0:.06,g1:.05,streck:7,zug:.5,dauer:.22,glut:1},i5,.9)}let Ee=r.super>=a.voll&&r.leben>0&&r.lage!==S.Erscheinen;if(Ee&&e>0&&(this.auraZeit-=e,this.auraZeit<=0)){this.auraZeit=.045;let e=t*4.4,n=Math.random()*2-1;this.teilchen.neu({x:x+n*.55,y:w+.05,z:Math.random()*.6-.3,vx:-n*.4,vy:2.4+Math.random()*2.2,form:X.Funke,streck:7,zug:.5,g0:.09,g1:.02,dauer:.55,glut:1},this.farbe,.85);for(let t of[0,Math.PI])this.teilchen.neu({x:x+Math.cos(e+t)*.62,y:w+this.aussehen.mitte+Math.sin(e*.7+t)*.55*we,z:Math.sin(e+t)*.6,form:X.Weich,g0:.24,g1:.05,dauer:.32,glut:1},i5,.8)}if(r.lage===S.Benommen&&(this.spur-=e,this.spur<=0)){this.spur=.02;for(let e=0;e<3;e++){let n=t*5.2+e*2.094;this.teilchen.neu({x:x+r.blick*.3+Math.cos(n)*.46*(.4+.6*we),y:w+1.66*(.2+.8*we)+Math.sin(n)*.12,z:Math.sin(n)*.4+.45,form:X.Funke,streck:1,g0:.3,g1:.05,dauer:.26,glut:1},i5,1)}}(r.lage===S.Rolle||r.lage===S.LuftAusweichen)&&s(r)&&(this.spur-=e,this.spur<=0&&(this.spur=.024,this.teilchen.neu({x:x+(Math.random()-.5)*.4,y:w+.25*we+Math.random()*1.3*we,z:-.2,vx:E*.35+.001,vy:D*.35,form:X.Funke,streck:11,g0:.07,g1:.02,dauer:.22,glut:.9},this.farbe,.7))),!ne&&Math.abs(E)>6&&(this.schrittWeg+=me,this.schrittWeg>1.85&&(this.schrittWeg=0,this.teilchen.staub(x-r.blick*.2,w,3,.5,-r.blick))),this.spur-=e,r.schnellfall&&this.spur<=0&&(this.spur=.022,this.teilchen.neu({x:x+(Math.random()-.5)*.6,y:w+1.9*we+Math.random()*.4,z:-.2,vy:-3,vx:.001,form:X.Funke,streck:9,g0:.1,g1:.02,dauer:.24,glut:.9},this.farbe,.7)),this.letztX=x,this.mitte.set(x-Math.sin(this.quer)*this.aussehen.mitte,w+Math.cos(this.quer)*this.aussehen.mitte,0);let et=r.lage===S.Erscheinen,tt=et?1-Math.min(1,r.zeit/32):0;this.blitz=Math.max(0,this.blitz-e*12);let nt=r.schutz>0&&r.lage!==S.Haengen?.035+.035*Math.sin(t*26):0,rt=r.lage>=S.Ausweichen&&r.lage<=S.LuftAusweichen&&s(r)?.028:0,it=r.laedt>0?(.012+r.ladung*9e-4)*(1+Math.sin(t*50)):0;this.material.uniforms.uTreffer.value=Math.max(tt*.9,this.blitz*(v.ruhig?.15:.42),nt,it,rt,Ee?.012+.012*Math.sin(t*7):0),Y.uKampf.value>0&&!et&&r.leben>0?this.farbspur.schritt(be,this.mitte,V.smoothstep(Math.max(Te,ye?Math.abs(E)*2:0),5,10.5)):this.farbspur.leere();let at=-999,ot=0;for(let e of wx.jetzt)if(x*1e3>=e.links&&x*1e3<=e.rechts&&e.oben<=r.y+60){let t=b(e,x*1e3)/1e3;t>at&&(at=t,ot=e.profil?Math.atan((b(e,x*1e3+150)-b(e,x*1e3-150))/300):0)}let st=w-at;this.fleck.visible=st<9,this.fleck.position.set(0,-st+.015,.02),this.fleck.rotation.z=ot;let ct=(1+st*.1)*(.35+.65*this.aussehen.gross);this.fleck.scale.set(ct,1,ct),this.fleck.material.opacity=.62/(1+st*.42)}},s5=e=>{let t=[0,1,2].map(t=>(e.links[t]+e.rechts[t])/2),n=Math.hypot(...e.links.map((t,n)=>t-e.rechts[n]));return{mitte:t,weit:n,mund:e.mund.map((e,r)=>(e-t[r])/n),hals:(e.hals-t[1])/n}},Z=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Q=(e,t)=>Math.exp(-((e/t)**2)),c5=(e,t,n,r)=>Z(e-n,e+n,r)*(1-Z(t-n,t+n,r)),l5=e=>Z(-.25,.2,e),u5=e=>1-Z(.42,.85,Math.hypot(e.a-.5,e.y,e.z)),d5=e=>Q(e.a-.5,.45)*Q(e.y-.38,.2)*l5(e.z)*Z(.2,.36,Math.hypot(e.a-.5,e.y)),f5=e=>Q(e.x,.45)*Q(e.y-e.m,.26)*l5(e.z),p5=(e,t,n,r)=>Q(e.x,n)*Q(e.y-e.m*t,r)*Z(.1,.45,e.z),m5=e=>Z(1,1.25,e.a)*Q(e.y+.2,.5)*Q(e.z+.85,.5),h5=e=>Z(-.3,e.m,e.y)*Z(e.h,e.m-.3,e.y)*Z(-1.3,-.5,e.z),g5=e=>Z(e.m+.1,e.m-.35,e.y)*Z(e.h,e.m-.4,e.y)*Z(-.8,0,e.z),_5=e=>Z(e.h,e.h+.25,e.y)*Z(e.m+.15,e.m-.35,e.y),$=(e,t,n,r,i,a,o,s=!1)=>({id:n,teil:e,art:t,weit:a,de:r,en:i,...o&&{feld:o},...s&&{einfach:s}}),v5=(e,t,n)=>({id:t,teil:e,art:`kante`,weit:1,de:`Übergänge weich bis kantig`,en:`Transitions soft to angular`,maske:e=>n(e)*(1-u5(e))*(1-Math.min(1,1.6*Q(e.x,.36)*Q(e.y-e.m,.16)*l5(e.z)))}),y5=[`#4a2410`,`#8a4a12`,`#b8791c`,`#7f8a2c`,`#3f8f4a`,`#2f9a94`,`#3f86d0`,`#2f55c0`,`#7a52c8`,`#8c98a4`],b5=[`#c98a78`,`#d9796f`,`#d85a52`,`#c8323a`,`#a81f3c`,`#8a2352`,`#6b2036`,`#4a1826`],x5=(e,t,n,r,i,a=!0)=>({id:t,teil:e,art:`farbe`,weit:1,de:n,en:r,bahn:i,einfach:a}),S5=[$(`kopf`,`ganz`,`kopfGross`,`Größe`,`Size`,.12,(e,t)=>[t*e.x,t*(e.y-e.h),t*(e.z+.9)],!0),$(`kopf`,`gross`,`kopfBreit`,`Breite`,`Width`,.14,(e,t)=>[t*e.x,0,0],!0),$(`kopf`,`gross`,`kopfHoch`,`Höhe`,`Height`,.12,(e,t)=>[0,t*e.y,0],!0),$(`kopf`,`gross`,`kopfTief`,`Tiefe`,`Depth`,.14,(e,t)=>[0,0,t*(e.z+.8)]),$(`kopf`,`gross`,`gesichtLang`,`Gesicht kurz bis lang`,`Face short to long`,.13,(e,t)=>[0,t*Math.min(e.y,0),0],!0),$(`kopf`,`gross`,`kopfKantig`,`Rund bis kantig`,`Round to angular`,.05,(e,t)=>{let n=e.z+.8,r=e.x*e.x+n*n+.02,i=-(e.x**4-6*e.x*e.x*n*n+n**4)/(r*r);return[t*e.x*i,0,t*n*i]}),$(`schaedel`,`gross`,`scheitelHoch`,`Scheitel flach bis hoch`,`Crown flat to high`,.3,(e,t)=>[0,t*Z(.4,1.6,e.y),0],!0),$(`schaedel`,`gross`,`scheitelSpitz`,`Scheitel breit bis spitz`,`Crown wide to pointed`,.18,(e,t)=>{let n=-t*Z(.6,1.7,e.y);return[n*e.x,0,n*(e.z+.9)]}),$(`schaedel`,`gross`,`hinterkopf`,`Hinterkopf flach bis gewölbt`,`Back of head flat to domed`,.32,(e,t)=>[0,0,-t*Z(-.8,-1.9,e.z)*Q(e.y-.3,.9)],!0),$(`schaedel`,`gross`,`hinterkopfHoch`,`Wölbung tief bis hoch`,`Dome low to high`,.3,(e,t)=>[0,t*Z(-.9,-1.9,e.z)*Q(e.y-.2,.75),0]),$(`schaedel`,`gross`,`schlaefen`,`Schläfen`,`Temples`,.1,(e,t)=>[t*e.x*Q(e.y-.5,.4)*Z(-1.3,-.5,e.z),0,0]),$(`schaedel`,`gross`,`obenBreit`,`Breite oben`,`Width at top`,.16,(e,t)=>[t*e.x*Z(.3,1.3,e.y),0,0]),$(`schaedel`,`gross`,`hintenBreit`,`Breite hinten`,`Width at back`,.16,(e,t)=>[t*e.x*Z(-.8,-1.8,e.z),0,0]),$(`stirn`,`klein`,`stirnVor`,`Nach hinten oder vorn`,`Back or forward`,.26,(e,t)=>[0,0,t*Q(e.x,.95)*Q(e.y-.95,.4)*Z(-.9,0,e.z)],!0),$(`stirn`,`klein`,`stirnBreit`,`Breite`,`Width`,.24,(e,t)=>[t*e.x*Q(e.y-.9,.42)*Z(-1.1,-.2,e.z),0,0],!0),$(`stirn`,`klein`,`stirnHoch`,`Höhe`,`Height`,.2,(e,t)=>[0,t*Z(.55,1.1,e.y)*Z(-1,0,e.z),0],!0),$(`stirn`,`klein`,`brauenwulst`,`Brauenwulst`,`Brow ridge`,.15,(e,t)=>[0,0,t*Q(e.x,.8)*Q(e.y-.42,.18)*l5(e.z)*(1-u5(e)*.5)]),v5(`stirn`,`kanteStirn`,e=>Q(e.y-.6,.4)*Z(1.05,.7,e.y)*Z(-.9,-.1,e.z)),$(`brauen`,`klein`,`braueHoch`,`Höhe`,`Height`,.1,(e,t)=>[0,t*d5(e),0],!0),$(`brauen`,`klein`,`braueWeit`,`Abstand`,`Distance`,.12,(e,t)=>[e.s*t*d5(e)*Z(0,.3,e.a),0,0]),$(`brauen`,`klein`,`braueNeigung`,`Neigung`,`Tilt`,.45,(e,t)=>[0,t*(e.a-.5)*d5(e),0],!0),$(`brauen`,`klein`,`braueBogen`,`Gerade bis geschwungen`,`Straight to arched`,.16,(e,t)=>[0,t*(Q(e.a-.55,.22)-.45)*d5(e),0]),$(`brauen`,`klein`,`braueDick`,`Dicke`,`Thickness`,.6,(e,t)=>[0,t*(e.y-.38)*d5(e),0],!0),$(`brauen`,`klein`,`braueLang`,`Länge`,`Length`,.4,(e,t)=>[e.s*t*(e.a-.5)*d5(e)*Z(0,.2,e.a),0,0]),x5(`brauen`,`braueHell`,`Dunkler oder heller`,`Darker or lighter`,[`#1a0e08`,`#6b4a30`,`#e0c8a0`],!1),$(`augen`,`klein`,`augeGross`,`Größe`,`Size`,.18,(e,t)=>{let n=t*u5(e);return[n*(e.a-.5)*e.s*Z(0,.15,e.a),n*e.y,n*e.z]},!0),$(`augen`,`klein`,`augeBreit`,`Breite`,`Width`,.2,(e,t)=>[t*u5(e)*(e.a-.5)*e.s*Z(0,.15,e.a),0,0]),$(`augen`,`klein`,`augeHoch`,`Schmal bis weit offen`,`Narrow to wide open`,.28,(e,t)=>{let n=t*u5(e);return[0,n*e.y,Math.min(0,n)*e.z]},!0),$(`augen`,`klein`,`augeWeit`,`Abstand`,`Distance`,.1,(e,t)=>[e.s*t*u5(e)*Z(0,.25,e.a),0,0],!0),$(`augen`,`klein`,`augeLage`,`Tiefer oder höher`,`Lower or higher`,.16,(e,t)=>[0,t*u5(e),0]),$(`augen`,`klein`,`augeNeigung`,`Neigung`,`Tilt`,.26,(e,t)=>{let n=t*u5(e)*Z(0,.2,e.a);return[-e.s*n*e.y,n*(e.a-.5),0]},!0),$(`augen`,`klein`,`augeVor`,`Tief liegend bis vorstehend`,`Deep-set to protruding`,.16,(e,t)=>[0,0,t*u5(e)]),$(`iris`,`iris`,`irisGross`,`Iris klein bis groß`,`Iris small to large`,.24,void 0,!0),$(`iris`,`iris`,`pupille`,`Pupille klein bis groß`,`Pupil small to large`,.55,void 0,!0),x5(`iris`,`irisFarbe`,`Augenfarbe (ganz links: eigene)`,`Eye colour (far left: own)`,y5),x5(`iris`,`irisHell`,`Dunkler oder heller`,`Darker or lighter`,[`#14100e`,`#6b6f78`,`#e8f0ff`]),$(`iris`,`iris`,`glanz`,`Lichtpunkt klein bis groß`,`Highlight small to large`,.9),$(`lider`,`klein`,`lidFalte`,`Oberlid flach bis schwer`,`Upper lid flat to heavy`,.12,(e,t)=>[0,0,t*Q(e.a-.5,.3)*Q(e.y-.34,.1)*l5(e.z)],!0),$(`lider`,`klein`,`lidUnten`,`Unter dem Auge`,`Below the eye`,.11,(e,t)=>[0,0,t*Q(e.a-.5,.28)*Q(e.y+.36,.11)*l5(e.z)],!0),$(`lider`,`wimper`,`wimperDick`,`Wimpern fein bis dicht`,`Lashes fine to dense`,.7,void 0,!0),$(`lider`,`wimper`,`wimperLang`,`Wimpern kurz bis geschwungen`,`Lashes short to swept`,.13,void 0,!0),$(`nase`,`klein`,`naseGross`,`Größe`,`Size`,.35,(e,t)=>{let n=t*p5(e,.45,.26,.32);return[n*e.x,n*(e.y-e.m*.3)*.5,n*(e.z-.3)]},!0),$(`nase`,`klein`,`naseLang`,`Länge`,`Length`,.13,(e,t)=>[0,-t*p5(e,.52,.28,.24),0],!0),$(`nase`,`klein`,`naseBreit`,`Breite`,`Width`,.6,(e,t)=>[t*e.x*p5(e,.5,.26,.3),0,0],!0),$(`nase`,`klein`,`naseVor`,`Flach bis vorstehend`,`Flat to prominent`,.17,(e,t)=>[0,0,t*p5(e,.45,.24,.28)]),$(`nase`,`klein`,`naseHoecker`,`Rücken hohl bis gebogen`,`Bridge hollow to curved`,.14,(e,t)=>[0,0,t*p5(e,.16,.16,.17)]),$(`nase`,`klein`,`naseSpitze`,`Spitze hängt oder zeigt hoch`,`Tip droops or turns up`,.17,(e,t)=>[0,t*p5(e,.45,.18,.18)*Z(.5,.75,e.z),0],!0),$(`nase`,`klein`,`naseFluegel`,`Nasenflügel`,`Nostril wings`,.6,(e,t)=>[t*e.x*p5(e,.58,.26,.13),0,0]),$(`nase`,`klein`,`naseWurzel`,`Ansatz zwischen den Augen`,`Root between the eyes`,.14,(e,t)=>[0,0,t*p5(e,-.05,.17,.2)]),v5(`nase`,`kanteNase`,e=>Math.min(1,1.5*p5(e,.42,.34,.42))),$(`wangen`,`klein`,`wangeBreit`,`Wangenknochen schmal bis breit`,`Cheekbones narrow to wide`,.18,(e,t)=>[t*e.x*Q(e.y-e.m*.4,.3)*Z(.4,.8,e.a)*Z(-1,-.3,e.z),0,0],!0),$(`wangen`,`klein`,`wangeHoch`,`Wangenknochen tief bis hoch`,`Cheekbones low to high`,.2,(e,t)=>[0,t*Q(e.a-.95,.4)*Q(e.y-e.m*.5,.3)*Z(-1,-.3,e.z),0]),$(`wangen`,`klein`,`wangeVoll`,`Hohl bis voll`,`Hollow to full`,.17,(e,t)=>{let n=t*Q(e.a-.7,.34)*Q(e.y-e.m*.85,.3)*Z(-.9,-.1,e.z);return[e.s*n*.7*Z(0,.3,e.a),0,n*.7]},!0),v5(`wangen`,`kanteWange`,e=>Q(e.a-.85,.45)*Q(e.y-e.m*.5,.42)*Z(-1,-.3,e.z)),$(`mund`,`klein`,`mundBreit`,`Breite`,`Width`,.5,(e,t)=>[t*e.x*f5(e),0,0],!0),$(`mund`,`klein`,`mundLage`,`Tiefer oder höher`,`Lower or higher`,.1,(e,t)=>[0,t*f5(e),0],!0),$(`mund`,`klein`,`lippeOben`,`Oberlippe schmal bis voll`,`Upper lip thin to full`,.68,(e,t)=>[0,t*Math.max(0,e.y-e.m)*Q(e.x,.35)*Q(e.y-e.m,.13)*l5(e.z),0],!0),$(`mund`,`klein`,`lippeUnten`,`Unterlippe schmal bis voll`,`Lower lip thin to full`,.75,(e,t)=>[0,t*Math.min(0,e.y-e.m)*Q(e.x,.35)*Q(e.y-e.m,.15)*l5(e.z),0],!0),$(`mund`,`klein`,`mundWinkel`,`Winkel hängen oder lächeln`,`Corners droop or smile`,.1,(e,t)=>[0,t*(Z(.06,.26,e.a)-.25)*Q(e.a,.42)*Q(e.y-e.m,.2)*l5(e.z),0]),$(`mund`,`klein`,`mundVor`,`Zurück oder vor`,`Back or forward`,.17,(e,t)=>[0,0,t*f5(e)]),$(`kiefer`,`gross`,`kieferBreit`,`Breite`,`Width`,.2,(e,t)=>[t*e.x*h5(e),0,0],!0),$(`kiefer`,`gross`,`kieferEckig`,`Weich bis eckig`,`Soft to square`,.12,(e,t)=>{let n=t*Q(e.a-.95,.35)*Q(e.y-e.m-.05,.28)*Q(e.z+.55,.55);return[e.s*n*Z(0,.3,e.a),-n*.5,0]},!0),$(`kiefer`,`gross`,`kieferHoch`,`Ecke tief bis hoch`,`Corner low to high`,.14,(e,t)=>[0,t*Q(e.a-.95,.4)*Q(e.y-e.m,.32)*Q(e.z+.65,.55),0]),v5(`kiefer`,`kanteKiefer`,e=>h5(e)*Z(.35,.7,e.a)*(1-m5(e))),$(`kinn`,`gross`,`kinnLang`,`Kurz bis lang`,`Short to long`,.13,(e,t)=>[0,-t*g5(e),0],!0),$(`kinn`,`gross`,`kinnBreit`,`Spitz bis breit`,`Pointed to wide`,.36,(e,t)=>[t*e.x*g5(e),0,0],!0),$(`kinn`,`gross`,`kinnVor`,`Zurück oder vor`,`Back or forward`,.26,(e,t)=>[0,0,t*g5(e)*Q(e.x,.5)],!0),v5(`kinn`,`kanteKinn`,e=>g5(e)*Q(e.x,.6)),$(`ohren`,`klein`,`ohrGross`,`Größe`,`Size`,.3,(e,t)=>{let n=t*m5(e);return[n*(e.a-1.2)*e.s*.5,n*(e.y+.2),n*(e.z+.85)]},!0),$(`ohren`,`klein`,`ohrHoch`,`Tiefer oder höher`,`Lower or higher`,.14,(e,t)=>[0,t*m5(e),0]),$(`ohren`,`klein`,`ohrAb`,`Anliegend bis abstehend`,`Flat to sticking out`,.12,(e,t)=>[e.s*t*m5(e)*Z(-.5,-1.1,e.z),0,0],!0),$(`hals`,`klein`,`halsDick`,`Dünn bis dick`,`Thin to thick`,.25,(e,t)=>{let n=t*(t<0?.2:1)*_5(e)*(1-Z(-.5,-.1,e.z));return[n*e.x,0,n*(e.z+.9)]},!0),$(`hals`,`ganz`,`halsLang`,`Kurz bis lang`,`Short to long`,.22,(e,t)=>{let n=Math.max(0,t)*.55*_5(e)*(1-Z(-.5,-.1,e.z));return[n*e.x,t*(t<0?.7:1)*(e.m-e.h)*Z(e.h,e.m,e.y),n*(e.z+.9)]},!0),$(`hals`,`klein`,`nackenTief`,`Nacken voll bis geschwungen`,`Nape full to curved`,.18,(e,t)=>[0,0,t*Q(e.y-e.m*1.05,.38)*Z(-1,-1.5,e.z)*Z(e.h,e.h+.25,e.y)],!0),$(`hals`,`klein`,`nackenHoch`,`Ansatz am Schädel tief bis hoch`,`Base of skull low to high`,.16,(e,t)=>[0,t*Q(e.y-e.m*.9,.4)*Z(-.9,-1.5,e.z)*Z(e.h,e.h+.3,e.y),0]),$(`hals`,`klein`,`unterkinn`,`Unter dem Kinn straff bis voll`,`Below the chin firm to full`,.12,(e,t)=>[0,-t*Q(e.x,.5)*Q(e.y-e.m+.3,.26)*Q(e.z+.35,.35)*Z(e.h,e.h+.25,e.y),0]),$(`hals`,`klein`,`kieferkante`,`Kieferkante weich bis deutlich`,`Jaw edge soft to defined`,.1,(e,t)=>[-t*e.x*Q(e.y-e.m+.28,.2)*Z(.15,.5,e.a)*Z(-1.4,-.7,e.z),0,0]),v5(`hals`,`kanteHals`,e=>_5(e)*Z(e.h+.25,e.h+.6,e.y)*.75),x5(`malerei`,`hautHell`,`Hautton dunkler oder heller`,`Skin darker or lighter`,[`#4a2a1c`,`#c98a62`,`#f6d8c6`]),x5(`malerei`,`hautTon`,`Hautton rosig bis golden`,`Skin rosy to golden`,[`#e0a09c`,`#d09a78`,`#c8a05c`]),x5(`malerei`,`lippenFarbe`,`Lippenfarbe (ganz links: eigene)`,`Lip colour (far left: own)`,b5),$(`malerei`,`farbe`,`nasenschatten`,`Schatten an der Nase`,`Shadow beside the nose`,1,void 0,!0),$(`malerei`,`farbe`,`hoehle`,`Tiefe um die Augen`,`Depth around the eyes`,1,void 0,!0),$(`malerei`,`farbe`,`lippenschatten`,`Schatten unter der Lippe`,`Shadow below the lip`,1),$(`malerei`,`farbe`,`flaechen`,`Flächen von Wange und Kiefer`,`Planes of cheek and jaw`,1),$(`malerei`,`farbe`,`wangenrot`,`Wangenrot`,`Blush`,1,void 0,!0),$(`malerei`,`farbe`,`licht`,`Lichter`,`Highlights`,1),$(`malerei`,`farbe`,`kalt`,`Warm bis kühl`,`Warm to cool`,1),$(`gruppen`,`gross`,`augenpartieHoch`,`Augenpartie tiefer oder höher`,`Eye area lower or higher`,.12,(e,t)=>[0,t*Q(e.y-.15,.6)*Z(-.9,-.1,e.z),0],!0),$(`gruppen`,`klein`,`nasenpartieHoch`,`Nase tiefer oder höher`,`Nose lower or higher`,.1,(e,t)=>[0,t*p5(e,.35,.34,.34),0],!0),$(`gruppen`,`ganz`,`mundpartieGross`,`Mundpartie Größe`,`Mouth area size`,.2,(e,t)=>{let n=t*Q(e.x,.6)*Q(e.y-e.m,.36)*l5(e.z);return[n*e.x,n*(e.y-e.m),0]},!0),$(`gruppen`,`gross`,`untergesichtVor`,`Untergesicht zurück oder vor`,`Lower face back or forward`,.12,(e,t)=>[0,0,t*Z(e.m*.5,e.m,e.y)*Z(e.h,e.m-.3,e.y)*Z(-.9,0,e.z)],!0)],C5=new Map(S5.map(e=>[e.id,e])),w5=[`kalt`,`hautHell`,`hautTon`,`irisHell`,`braueHell`],T5=e=>e.art===`farbe`&&!w5.includes(e.id)?0:-100,E5={natuerlich:{de:`Natürlich`,en:`Natural`,werte:{augeGross:-50,naseGross:25,mundBreit:20,nasenschatten:55,hoehle:35,lippenschatten:40,flaechen:25,wangenrot:25,licht:25}},gemalt:{de:`Gemalt`,en:`Painted`,werte:{naseGross:15,nasenschatten:80,hoehle:65,lippenschatten:60,flaechen:70,wangenrot:55,licht:60}},weich:{de:`Weich`,en:`Soft`,werte:{augeGross:25,wangeVoll:35,kinnLang:-25,nasenschatten:30,hoehle:15,lippenschatten:25,wangenrot:70,licht:30}},kantig:{de:`Kantig`,en:`Angular`,werte:{augeGross:-40,kieferBreit:15,kieferEckig:20,kinnBreit:50,kinnLang:35,wangeBreit:30,naseGross:20,nasenschatten:75,hoehle:60,lippenschatten:60,flaechen:100,licht:40}},edel:{de:`Edel`,en:`Noble`,werte:{augeGross:-20,augeNeigung:45,kopfBreit:-35,gesichtLang:45,kieferBreit:-25,wangeHoch:50,nasenschatten:60,hoehle:50,lippenschatten:40,flaechen:50,wangenrot:30,licht:60}},rund:{de:`Rund`,en:`Round`,werte:{augeGross:50,gesichtLang:-45,wangeVoll:60,kieferBreit:30,kinnLang:-35,naseGross:-30,nasenschatten:35,hoehle:10,lippenschatten:20,wangenrot:80,licht:30}},duester:{de:`Düster`,en:`Dark`,werte:{augeGross:-40,augeHoch:-35,gesichtLang:20,wangeVoll:-35,braueNeigung:25,nasenschatten:95,hoehle:100,lippenschatten:80,flaechen:100,kalt:60}}},e7={fassung:1,werte:{},stil:``,staerke:100},t7=(e,t)=>Math.max(T5(e),Math.min(100,Math.round(t)));function n7(e){let t=e&&typeof e==`object`?e:{},n=t.werte&&typeof t.werte==`object`?t.werte:{},r={};for(let e of S5){let t=Object.hasOwn(n,e.id)?n[e.id]:0;typeof t==`number`&&Number.isFinite(t)&&t7(e,t)&&(r[e.id]=t7(e,t))}let i=t.staerke;return{fassung:1,werte:r,stil:typeof t.stil==`string`&&Object.hasOwn(E5,t.stil)?t.stil:``,staerke:typeof i==`number`&&Number.isFinite(i)?Math.max(0,Math.min(100,Math.round(i))):100}}function r7(e){let t={...e.werte},n=e.stil?E5[e.stil].werte:{};for(let[r,i]of Object.entries(n))t[r]=(t[r]??0)+i*e.staerke/100;for(let e of Object.keys(t)){let n=C5.get(e),r=n?t7(n,t[e]):0;r?t[e]=r:delete t[e]}return t}function i7(e,t){let n=r7(e),r=e=>S5.filter(t=>t.art===e&&t.feld&&n[t.id]).map(e=>[e.feld,n[e.id]/100*e.weit]),i=r(`ganz`),a=r(`gross`),o=r(`klein`),[,s,c]=t.mund,l=t.hals;if(!i.length&&!a.length&&!o.length)return e=>[...e];let u=(e,t,n)=>({x:e,y:t,z:n,a:Math.abs(e),s:e<0?-1:1,m:s,mz:c,h:l}),d=(e,t)=>{let n=[0,0,0];for(let[r,i]of e){let e=r(t,i);n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}return n},f=[d(a,u(-.5,0,0)),d(a,u(.5,0,0))],p=d(a,u(0,s,c));return e=>{let n=u((e[0]-t.mitte[0])/t.weit,(e[1]-t.mitte[1])/t.weit,(e[2]-t.mitte[2])/t.weit),r=Z(l,l+.62*(s-l),n.y);if(!r)return[...e];let c=d(a,n),m=d(i,n),h=d(o,n),g=f[n.s<0?0:1],_=1-Z(.38,.9,Math.hypot(n.a-.5,n.y,n.z)),v=(1-Z(.5,1.5,Math.hypot(n.x/.45,(n.y-s)/.2)))*l5(n.z)*(1-_);return e.map((e,i)=>{let a=c[i]+((i?g[i]:g[0]*Z(0,.3,n.a))-c[i])*_;return e+r*t.weit*(a+(p[i]-a)*v+m[i]+h[i])})}}function a7(e,t){let n=r7(e),r=e=>(n[e]??0)/100,i=t.mund[1],a=r(`nasenschatten`),o=r(`hoehle`),s=r(`lippenschatten`),c=r(`flaechen`),l=r(`wangenrot`),u=r(`licht`),d=r(`kalt`);if(!(a||o||s||c||l||u||d))return null;let f=Math.max(0,d),p=[.6-.18*f,.36+.02*f,.36+.22*f],m=[.06,-.34,-.28],h=[.12,.04,-.06];return(e,n)=>{let r=(e[0]-t.mitte[0])/t.weit,f=(e[1]-t.mitte[1])/t.weit,g=(e[2]-t.mitte[2])/t.weit,_=Math.abs(r),v=Z(-.15,.15,g),y=Z(-1.3,-.7,g),b=Math.min(.9,v*(a*(.75*Q(_-.17,.075)*c5(i*.66,.18,.1,f)+.9*Q(r,.17)*Q(f-i*.7,.055))+o*(.55*Q(_-.27,.12)*Q(f-.16,.16)+.35*Q(_-.5,.3)*Q(f-.3,.09))+s*.7*Q(r,.2)*Q(f-i+.19,.06))+y*c*(.5*Z(.5,.95,_)*c5(i-.5,i*.62,.16,f)+.3*Z(.7,1.05,_)*Z(.3,.7,f)+.45*Z(.15,-.6,n)*Z(i+.1,i-.35,f))),x=l*Z(-.3,0,g)*(.5*Q(_-.62,.2)*Q(f-i*.6,.2)+.35*Q(r,.12)*Q(f-i*.58,.1)),S=u*v*(.3*Q(r,.05)*c5(i*.58,.12,.1,f)+.16*Q(_-.55,.16)*Q(f-i*.42,.08)+.12*Q(r,.14)*Q(f-i+.42,.1));return[0,1,2].map(e=>(1+b*(p[e]-1)+x*m[e]+S)*(1-y*d*h[e]))}}function o7(e,t){let n=r7(e),r=S5.filter(e=>e.maske&&n[e.id]),[,i,a]=t.mund,o=t.hals;return r.length?e=>{let s=(e[0]-t.mitte[0])/t.weit,c={x:s,y:(e[1]-t.mitte[1])/t.weit,z:(e[2]-t.mitte[2])/t.weit,a:Math.abs(s),s:s<0?-1:1,m:i,mz:a,h:o};return Math.max(-1,Math.min(1,r.reduce((e,t)=>e+t.maske(c)*(n[t.id]/100)*t.weit,0)))}:null}var s7=e=>[1,3,5].map(t=>(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4)(parseInt(e.slice(t,t+2),16)/255)),c7=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),l7=(e,t)=>{let n=Math.max(0,(t-1)/99)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return c7(s7(e[r]),s7(e[r+1]),n-r)},u7=[.95,.66,.52],d7=[.135,.06,.036],f7=[.01,.008,.008];function p7(e,t){let n=r7(e),r=(n.hautHell??0)/100,i=(n.hautTon??0)/100,a=(n.irisHell??0)/100,o=(n.braueHell??0)/100,s=c7(t,r>0?u7:d7,Math.abs(r)),c=i<0?[1-.02*i,1+.16*i,1+.02*i]:[1-.04*i,1+.03*i,1-.27*i];return{haut:r||i?s.map((e,n)=>e*c[n]/t[n]):null,lippen:n.lippenFarbe?l7(b5,n.lippenFarbe):null,iris:n.irisFarbe||a?e=>((e,t)=>t>0?c7(e,e.map(e=>Math.min(1,e*2.6+.05)),t):c7(e,f7,-t*.8))(n.irisFarbe?l7(y5,n.irisFarbe):e,a):null,braue:o?e=>o>0?c7(e,[.72,.56,.38],o*.85):c7(e,f7,-o*.85):null}}var m7=e=>[c7(e,[1,.72,.16],.3),e,c7(e,f7,.42),c7(e,f7,.85)],h7=e=>{let t=r7(e),n=e=>(t[e]??0)/100*C5.get(e).weit;return{iris:n(`irisGross`)*(n(`irisGross`)<0?.7:1),pupille:n(`pupille`),glanz:n(`glanz`),dick:n(`wimperDick`),lang:n(`wimperLang`)}};export{yy as $,d6 as A,ws as At,d2 as B,Td as Bt,m6 as C,t as Ct,b6 as D,ac as Dt,S6 as E,Cc as Et,_3 as F,pn as Ft,o2 as G,U as Gt,i2 as H,n as Ht,v2 as I,va as It,Sy as J,s2 as K,ri as Kt,h2 as L,cf as Lt,r6 as M,pr as Mt,i6 as N,ic as Nt,x6 as O,la as Ot,T3 as P,uh as Pt,wy as Q,p2 as R,fl as Rt,wb as S,mn as St,T6 as T,G as Tt,r2 as U,Ed as Ut,X as V,ph as Vt,c2 as W,H as Wt,n2 as X,xy as Y,Y as Z,Cx as _,ns as _t,i7 as a,cl as at,g8 as b,hm as bt,m7 as c,gs as ct,a7 as d,K as dt,hy as et,s5 as f,rd as ft,wx as g,_i as gt,o5 as h,yn as ht,p7 as i,xm as it,s6 as j,wd as jt,f6 as k,om as kt,o7 as l,pd as lt,e5 as m,nd as mt,S5 as n,fy as nt,r7 as o,ed as ot,n7 as p,mh as pt,a2 as q,E5 as r,ch as rt,h7 as s,Eo as st,e7 as t,_y as tt,T5 as u,td as ut,_x as v,ua as vt,p6 as w,V as wt,Cb as x,xl as xt,S8 as y,pl as yt,f2 as z,sl as zt};