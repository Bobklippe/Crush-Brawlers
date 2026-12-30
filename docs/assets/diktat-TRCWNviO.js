(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={name:`dachgarten`,erscheint:5600,plattformen:[{links:-9e3,rechts:9e3,oben:0,durchlaessig:!1},{links:-6900,rechts:-2700,oben:3100,durchlaessig:!0},{links:2700,rechts:6900,oben:3100,durchlaessig:!0}],start:{x:-1500,y:0},abstandStart:3600,grenze:{links:-18500,rechts:18500,unten:-9500,oben:17e3}},t={name:`leuchtturm`,dreht:!0,erscheint:8400,plattformen:[{links:-4600,rechts:4600,oben:0,durchlaessig:!1},{links:-11800,rechts:-6800,oben:900,durchlaessig:!1},{links:6800,rechts:11800,oben:900,durchlaessig:!1}],start:{x:-1500,y:0},abstandStart:3e3,grenze:{links:-18500,rechts:18500,unten:-9500,oben:17500}},n={name:`traummond`,mond:!0,erscheint:6800,plattformen:[{links:-5400,rechts:-1400,oben:0,durchlaessig:!1,profil:[[-5400,0],[-4200,380],[-3100,20],[-2300,420],[-1400,0]]},{links:1400,rechts:5400,oben:0,durchlaessig:!1,profil:[[1400,0],[2300,300],[3200,60],[4400,620],[5400,0]]},{links:-12200,rechts:-8e3,oben:500,durchlaessig:!1,profil:[[-12200,0],[-10600,460],[-9400,60],[-8700,240],[-8e3,0]]},{links:8e3,rechts:12200,oben:500,durchlaessig:!1,profil:[[8e3,0],[9100,340],[10200,20],[11300,420],[12200,0]]}],start:{x:-3400,y:0},abstandStart:3400,grenze:{links:-18500,rechts:18500,unten:-9500,oben:17e3}},a=[-4700,-2100,2100,4700,-9e3,9e3,-11e3,11e3];function i(e,t){return a.slice(0,t).sort((e,t)=>e-t)[e]??-3400}var r={name:`traeger`,schiff:!0,erscheint:7600,plattformen:[{links:-3600,rechts:3600,oben:0,durchlaessig:!1},{links:-11600,rechts:-6200,oben:0,durchlaessig:!1},{links:6200,rechts:11600,oben:0,durchlaessig:!1},{links:-3500,rechts:-1300,oben:2700,durchlaessig:!0},{links:1300,rechts:3500,oben:2700,durchlaessig:!0},{links:-1300,rechts:1300,oben:4900,durchlaessig:!0}],start:{x:-1500,y:0},abstandStart:2800,grenze:{links:-18500,rechts:18500,unten:-9500,oben:17e3}},o={name:`burgruine`,burg:!0,erscheint:7400,plattformen:[{links:-7600,rechts:-1700,oben:0,durchlaessig:!1},{links:1700,rechts:7600,oben:0,durchlaessig:!1},{links:8500,rechts:11700,oben:-1300,durchlaessig:!0},{links:-7e3,rechts:-4300,oben:2900,durchlaessig:!0},{links:4300,rechts:7e3,oben:2900,durchlaessig:!0}],start:{x:-3600,y:0},abstandStart:3600,grenze:{links:-18500,rechts:18500,unten:-9500,oben:17e3}},s=[-4900,4900,-2600,2600,-6800,6800,-3700,3700];function c(e,t){return s.slice(0,t).sort((e,t)=>e-t)[e]??-3600}var l=e=>!!(e.dreht||e.mond||e.schiff||e.burg),u={dachgarten:e,leuchtturm:t,traummond:n,traeger:r,burgruine:o},d=Object.keys(u);function f(e,t){if(!e.profil)return e.oben;for(let n=1;n<e.profil.length;n++){let[r,i]=e.profil[n],[a,o]=e.profil[n-1];if(t>r)continue;let s=Math.max(0,(t-a)*1e3/(r-a)|0);return e.oben+o+((i-o)*Math.floor(s*s*(3e3-2*s)/1e6)/1e3|0)}return e.oben}var p=[`#ff5a41`,`#45a4ff`,`#ffc933`,`#5ed45a`,`#c77dff`,`#ff8ad0`,`#35d9c8`,`#ff9a3c`],m=[[4.4,.95,.45],[.5,1.7,4.6],[4.2,2.5,.35],[.7,3.9,.7],[2.6,.9,4.6],[4.4,1,2.6],[.35,3.6,3.1],[4.5,1.7,.3]],h=[[4.2,.02,.12],[.04,.75,3.2],[2.6,1.7,.02],[.06,2.3,.1],[1.25,.12,3],[3,.22,1.5],[.03,2.1,1.7],[3.4,.3,0]],g=[0,.575,.125,.33,.76,.91,.48,.065],_=g.length;function v(e,t){let n=new Set;return e.map((e,r)=>{let i=(t[r]??0)%_;for(let t=0;t<_&&n.has(`${e} ${i}`);t++)i=(i+1)%_;return n.add(`${e} ${i}`),i})}function y(e,t,n,r,i=0,a=0){let[o,s,c]=n.map(n=>({bit:n.bit,d:Math.hypot(e-n.x,t-n.y)})).sort((e,t)=>e.d-t.d);if(!o||o.d>=r*1.75)return 0;if(!s||c&&c.d-s.d<r*.4)return o.bit;let l=o.bit|s.bit,u=l===a?r*.32:r*.5+Math.min(r*.25,Math.max(0,i-30)*.25);return s.d-o.d<u?l:o.bit}var b=[[100,0],[100,100],[0,100],[-100,100],[-100,0],[-100,-100],[0,-100],[100,-100]];function x(e,t,n=-1){if(Math.hypot(e,t)<(n<0?10:7))return-1;let r=Math.atan2(-t,e)*4/Math.PI;return n>=0&&Math.abs((r-n+12)%8-4)<.61?n:(Math.round(r)+8)%8}function S(e,t,n,r,i=0){let a=84+i+e*Math.max(0,n*.32-84-i),o=78+t*Math.max(0,r*.52-78);return{seite:Math.max(84+i,Math.min(a,n*.5-70)),unten:Math.max(78,Math.min(o,r-70))}}function C(e,t,n,r,i=0){let a=(e,t,n)=>Math.min(5,Math.max(0,(e-t)/Math.max(1,n-t)));return{stickWeit:a(Math.min(e,n*.5-70),84+i,n*.32),stickHoch:a(Math.min(t,r-70),78,r*.52)}}var w={Leicht:0,Nachschlag:1,Seite:2,Hoch:3,Tief:4,Lauf:5,LuftNeutral:6,LuftVorn:7,LuftHinten:8,LuftHoch:9,LuftTief:10,WuchtSeite:11,WuchtHoch:12,WuchtTief:13,WurfVorn:14,WurfZurueck:15,WurfHoch:16,WurfTief:17,SpezialStand:18,SpezialSeite:19,SpezialHoch:20,SpezialTief:21,Super:22,SpezialSturz:23,Blitz:24,Brocken:25,Absturz:26,Jaeger:27,Spiegel:28},T=[{anlauf:4,aktiv:3,ende:9,schaden:4,kasten:[0,1050,750,1550],stoss:[90,40],basis:70,wachs:60,schub:30,kombo:30},{anlauf:4,aktiv:3,ende:13,schaden:5,kasten:[0,1150,700,1600],stoss:[80,60],basis:130,wachs:110,schub:45},{anlauf:6,aktiv:4,ende:14,schaden:8,kasten:[0,1350,550,1400],stoss:[84,54],basis:130,wachs:150,schub:40},{anlauf:5,aktiv:5,ende:13,schaden:6,kasten:[-450,850,1100,2450],stoss:[15,99],basis:190,wachs:130,kombo:105},{anlauf:4,aktiv:4,ende:12,schaden:5,kasten:[0,1350,0,500],stoss:[45,89],basis:165,wachs:90,kombo:150},{anlauf:6,aktiv:9,ende:15,schaden:8,kasten:[-100,1150,0,900],stoss:[60,80],basis:170,wachs:130},{anlauf:5,aktiv:10,ende:9,schaden:7,kasten:[-850,850,300,1500],stoss:[80,60],basis:130,wachs:140,beidseitig:!0,landung:6},{anlauf:7,aktiv:5,ende:13,schaden:10,kasten:[0,1350,450,1350],stoss:[82,57],basis:140,wachs:185,landung:9},{anlauf:7,aktiv:4,ende:14,schaden:10,kasten:[-1400,0,450,1300],stoss:[-85,53],basis:150,wachs:200,landung:10},{anlauf:5,aktiv:6,ende:13,schaden:7,kasten:[-600,700,1200,2500],stoss:[12,99],basis:160,wachs:160,landung:8},{anlauf:9,aktiv:6,ende:17,schaden:4,kasten:[-450,500,-350,900],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,sturz:{tempo:430,aufprall:{schaden:7,kasten:[-1100,1100,-100,700],stoss:[30,95],basis:170,wachs:120}}},{anlauf:13,aktiv:4,ende:24,schaden:13,kasten:[-100,1900,250,1950],stoss:[77,64],basis:190,wachs:345,wucht:!0,schub:70},{anlauf:13,aktiv:6,ende:25,schaden:12,kasten:[-900,1100,900,3050],stoss:[8,100],basis:200,wachs:385,wucht:!0},{anlauf:11,aktiv:5,ende:24,schaden:11,kasten:[-1650,1650,0,750],stoss:[80,60],basis:190,wachs:310,wucht:!0,beidseitig:!0}],E=[{anlauf:13,ende:16,schaden:8,stoss:[86,50],basis:250,wachs:105,bahn:[250,250,950,350]},{anlauf:16,ende:17,schaden:9,stoss:[-84,54],basis:250,wachs:125,bahn:[100,1500,-950,500]},{anlauf:14,ende:18,schaden:7,stoss:[6,100],basis:260,wachs:110,bahn:[500,0,250,1150],kombo:50},{anlauf:17,ende:16,schaden:6,stoss:[38,92],basis:215,wachs:60,bahn:[500,1500,800,0],kombo:70}],D=[{anlauf:7,aktiv:3,ende:15,schaden:7,kasten:[0,1250,700,1700],stoss:[92,38],basis:90,wachs:38,schub:30,kombo:20},{anlauf:6,aktiv:4,ende:16,schaden:8,kasten:[0,1400,600,1850],stoss:[80,60],basis:160,wachs:120,schub:45},{anlauf:11,aktiv:4,ende:22,schaden:10,kasten:[0,1750,450,1600],stoss:[84,54],basis:160,wachs:170,schub:45},{anlauf:10,aktiv:4,ende:26,schaden:9,kasten:[-450,950,1200,2700],stoss:[15,99],basis:215,wachs:170},{anlauf:9,aktiv:4,ende:18,schaden:8,kasten:[0,1600,0,550],stoss:[45,89],basis:175,wachs:95},{anlauf:9,aktiv:8,ende:19,schaden:11,kasten:[-100,1250,200,1700],stoss:[72,69],basis:185,wachs:145},{anlauf:8,aktiv:9,ende:12,schaden:9,kasten:[-950,950,100,1700],stoss:[80,60],basis:145,wachs:150,beidseitig:!0,landung:9},{anlauf:11,aktiv:5,ende:17,schaden:13,kasten:[0,1650,250,1750],stoss:[80,60],basis:155,wachs:200,landung:13},{anlauf:10,aktiv:4,ende:17,schaden:13,kasten:[-1600,0,450,1550],stoss:[-84,54],basis:160,wachs:205,landung:13},{anlauf:8,aktiv:6,ende:16,schaden:11,kasten:[-700,850,1400,2850],stoss:[12,99],basis:170,wachs:170,landung:11},{anlauf:15,aktiv:6,ende:30,schaden:6,kasten:[-600,650,-400,1e3],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,sturz:{tempo:470,aufprall:{schaden:12,kasten:[-2100,2100,-100,900],stoss:[72,69],basis:195,wachs:215}}},{anlauf:20,aktiv:4,ende:30,schaden:19,kasten:[-100,2250,200,2150],stoss:[77,64],basis:200,wachs:345,wucht:!0,schub:70},{anlauf:20,aktiv:6,ende:30,schaden:17,kasten:[-1e3,1250,900,3400],stoss:[8,100],basis:205,wachs:380,wucht:!0},{anlauf:18,aktiv:5,ende:30,schaden:16,kasten:[-1850,1850,0,850],stoss:[80,60],basis:200,wachs:310,wucht:!0,beidseitig:!0}],O=[{anlauf:16,ende:18,schaden:11,stoss:[86,50],basis:260,wachs:125,bahn:[250,400,1050,500]},{anlauf:19,ende:19,schaden:12,stoss:[-84,54],basis:260,wachs:145,bahn:[100,1700,-1050,600]},{anlauf:17,ende:11,schaden:8,stoss:[6,100],basis:360,wachs:35,kombo:30,bahn:[500,0,250,1450]},{anlauf:20,ende:7,schaden:7,stoss:[38,92],basis:240,wachs:35,kombo:15,bahn:[500,1700,850,0]}],k={Ziegel:0,Licht:1,Laterne:2,Hagel:3,Schornstein:4,Schall:5,Plasma:6,Welle:7,Ritter:8,Koenig:9,Splitter:10},A=[{schlag:w.SpezialStand,schaden:5,stoss:[84,54],basis:90,wachs:55,vx:215,vy:75,schwerkraft:7,dauer:90,halb:200,start:[700,1150],hoechstens:2},{schlag:w.SpezialStand,schaden:7,stoss:[88,47],basis:120,wachs:80,vx:185,vy:0,schwerkraft:0,dauer:32,halb:330,start:[900,1150],hoechstens:1},{schlag:w.SpezialTief,schaden:11,stoss:[40,92],basis:205,wachs:120,vx:0,vy:0,schwerkraft:12,dauer:720,halb:520,start:[650,300],hoechstens:1,liegt:!0,scharfAb:40},{schlag:w.Super,schaden:4,stoss:[30,95],basis:105,wachs:20,vx:22,vy:-225,schwerkraft:1,dauer:240,halb:260,start:[900,9500],hoechstens:99},{schlag:w.Super,schaden:16,stoss:[62,78],basis:235,wachs:235,vx:8,vy:-210,schwerkraft:1,dauer:240,halb:720,start:[900,9500],hoechstens:99,fest:!0},{schlag:w.SpezialStand,schaden:5,stoss:[86,51],basis:95,wachs:60,vx:175,vy:0,schwerkraft:0,dauer:32,halb:270,start:[450,640],hoechstens:2,waechst:2},{schlag:w.SpezialStand,schaden:5,stoss:[90,43],basis:85,wachs:58,vx:215,vy:-14,schwerkraft:0,dauer:38,halb:230,start:[1200,1400],hoechstens:2},{schlag:w.SpezialSturz,schaden:5,stoss:[45,89],basis:150,wachs:75,vx:170,vy:0,schwerkraft:0,dauer:20,halb:330,start:[500,330],hoechstens:2,amBoden:!0},{schlag:w.Super,schaden:4,stoss:[88,47],basis:95,wachs:20,vx:235,vy:0,schwerkraft:0,dauer:110,halb:640,start:[-4200,900],hoechstens:99,fest:!0,durch:!0},{schlag:w.Super,schaden:13,stoss:[78,63],basis:230,wachs:215,vx:235,vy:0,schwerkraft:0,dauer:110,halb:950,start:[-4200,1e3],hoechstens:99,fest:!0,durch:!0},{schlag:w.SpezialSturz,schaden:5,stoss:[50,87],basis:150,wachs:75,vx:135,vy:125,schwerkraft:9,dauer:40,halb:300,start:[450,350],hoechstens:2}],j=[{anlauf:11,aktiv:1,ende:22,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:8,wirft:k.Ziegel},{anlauf:11,aktiv:13,ende:32,schaden:6,kasten:[-200,900,0,750],stoss:[50,87],basis:170,wachs:110,landung:14,flach:[5,27],sturm:[11,25,195]},{anlauf:9,aktiv:9,ende:16,schaden:7,kasten:[-300,800,900,2700],stoss:[25,97],basis:185,wachs:110,landung:16,hub:[10,392,130]},{anlauf:4,aktiv:3,ende:26,schaden:3,kasten:[-300,950,300,1600],stoss:[92,40],basis:170,wachs:40,landung:8,spiegelt:[3,24]},{anlauf:26,aktiv:1,ende:22,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:10,panzer:[0,28,99],steht:27,lawine:28},{anlauf:10,aktiv:6,ende:22,schaden:3,kasten:[-450,500,-350,900],stoss:[40,91],basis:110,wachs:40,beidseitig:!0,sturz:{tempo:430,taucht:96,aufprall:{schaden:8,kasten:[-750,750,0,1900],stoss:[12,99],basis:190,wachs:150}}}],M=[{anlauf:18,aktiv:1,ende:35,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:10,wirft:k.Licht},{anlauf:17,aktiv:14,ende:30,schaden:12,kasten:[-100,1300,300,1700],stoss:[80,60],basis:190,wachs:185,landung:18,panzer:[8,28,12],sturm:[16,31,165]},{anlauf:13,aktiv:8,ende:20,schaden:8,kasten:[-1100,1100,-400,1300],stoss:[72,69],basis:190,wachs:120,beidseitig:!0,landung:20,hub:[14,372,45]},{anlauf:13,aktiv:1,ende:20,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:10,wirft:k.Laterne},{anlauf:36,aktiv:90,ende:30,schaden:12,kasten:[500,4e4,450,2650],stoss:[84,54],basis:240,wachs:225,landung:14,panzer:[0,127,99],steht:126,gebaut:45,folge:{alle:10,schaden:3,stoss:[97,12],basis:50,wachs:0}},{anlauf:14,aktiv:6,ende:32,schaden:5,kasten:[-550,600,-350,1e3],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,sturz:{tempo:450,aufprall:{schaden:14,kasten:[-850,850,-100,6500],stoss:[22,97],basis:200,wachs:200}}}],N=[{anlauf:4,aktiv:3,ende:9,schaden:3,kasten:[0,1e3,150,1200],stoss:[88,45],basis:65,wachs:55,schub:30,kombo:30},{anlauf:4,aktiv:3,ende:13,schaden:3,kasten:[0,1100,100,1300],stoss:[80,60],basis:125,wachs:105,schub:40},{anlauf:7,aktiv:4,ende:14,schaden:5,kasten:[0,1300,50,1300],stoss:[84,54],basis:125,wachs:140,schub:30},{anlauf:5,aktiv:5,ende:13,schaden:4,kasten:[-550,750,500,2e3],stoss:[12,99],basis:185,wachs:120,kombo:105},{anlauf:5,aktiv:4,ende:12,schaden:3,kasten:[-650,1150,0,450],stoss:[30,95],basis:160,wachs:85,kombo:150},{anlauf:6,aktiv:10,ende:16,schaden:6,kasten:[-150,900,0,850],stoss:[62,78],basis:165,wachs:120},{anlauf:4,aktiv:12,ende:9,schaden:4,kasten:[-780,780,-50,1100],stoss:[78,62],basis:120,wachs:130,beidseitig:!0,landung:5},{anlauf:7,aktiv:5,ende:12,schaden:7,kasten:[0,1300,0,1150],stoss:[82,57],basis:135,wachs:175,landung:8},{anlauf:7,aktiv:4,ende:14,schaden:8,kasten:[-1100,100,0,950],stoss:[-86,51],basis:150,wachs:195,landung:9},{anlauf:5,aktiv:6,ende:12,schaden:5,kasten:[-620,620,550,1950],stoss:[10,99],basis:155,wachs:150,landung:7},{anlauf:10,aktiv:6,ende:14,schaden:3,kasten:[-450,450,-350,600],stoss:[10,-99],basis:80,wachs:25,beidseitig:!0,sturz:{tempo:400,prallt:250,aufprall:{schaden:6,kasten:[-950,950,-250,650],stoss:[60,80],basis:160,wachs:125}}},{anlauf:15,aktiv:4,ende:24,schaden:11,kasten:[-50,1950,-50,1550],stoss:[78,63],basis:185,wachs:330,wucht:!0,schub:-40},{anlauf:14,aktiv:6,ende:25,schaden:10,kasten:[-900,900,450,2750],stoss:[6,100],basis:195,wachs:365,wucht:!0},{anlauf:12,aktiv:5,ende:24,schaden:9,kasten:[-1550,1550,0,700],stoss:[80,60],basis:185,wachs:295,wucht:!0,beidseitig:!0}],ee=[{anlauf:13,ende:16,schaden:7,stoss:[86,50],basis:250,wachs:100,bahn:[250,250,900,350]},{anlauf:16,ende:17,schaden:8,stoss:[-84,54],basis:250,wachs:120,bahn:[100,1200,-850,400]},{anlauf:14,ende:18,schaden:6,stoss:[6,100],basis:260,wachs:105,bahn:[450,0,200,850],kombo:50},{anlauf:17,ende:16,schaden:5,stoss:[38,92],basis:215,wachs:60,bahn:[450,1200,750,0],kombo:70}],P=[{anlauf:12,aktiv:1,ende:22,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:8,wirft:k.Schall,halten:44},{anlauf:8,aktiv:27,ende:22,schaden:5,kasten:[-450,1250,0,1250],stoss:[74,67],basis:170,wachs:115,landung:14,sturm:[8,34,150],folge:{alle:9,schaden:2,stoss:[97,25],basis:75,wachs:0}},{anlauf:8,aktiv:13,ende:15,schaden:5,kasten:[-500,700,200,1650],stoss:[22,97],basis:170,wachs:95,landung:14,hub:[9,398,145]},{anlauf:9,aktiv:21,ende:20,schaden:5,kasten:[-1500,1500,0,750],stoss:[70,71],basis:175,wachs:110,beidseitig:!0,landung:10,folge:{alle:7,schaden:2,stoss:[15,60],basis:60,wachs:0}},{anlauf:14,aktiv:1,ende:14,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:10,panzer:[0,13,99],steht:13,reitet:[14,336]},{anlauf:10,aktiv:6,ende:50,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,sturz:{tempo:300,heilt:12,aufprall:{schaden:1,kasten:[-1300,1300,-100,800],stoss:[90,43],basis:120,wachs:0}}}],te=[{anlauf:4,aktiv:3,ende:11,schaden:4,kasten:[0,1200,550,1850],stoss:[92,38],basis:75,wachs:50,schub:30,kombo:25},{anlauf:5,aktiv:3,ende:14,schaden:5,kasten:[0,1300,500,1900],stoss:[80,60],basis:140,wachs:110,schub:40},{anlauf:7,aktiv:4,ende:17,schaden:8,kasten:[0,1800,350,1900],stoss:[84,54],basis:140,wachs:150,schub:35},{anlauf:6,aktiv:5,ende:17,schaden:7,kasten:[-600,1100,1200,2950],stoss:[12,99],basis:195,wachs:135,kombo:90},{anlauf:5,aktiv:5,ende:15,schaden:6,kasten:[0,1500,0,550],stoss:[42,91],basis:170,wachs:90,kombo:130},{anlauf:8,aktiv:9,ende:17,schaden:9,kasten:[-100,1300,0,1e3],stoss:[62,78],basis:175,wachs:130},{anlauf:5,aktiv:9,ende:11,schaden:7,kasten:[-1250,1250,250,1700],stoss:[80,60],basis:135,wachs:135,beidseitig:!0,landung:7},{anlauf:8,aktiv:5,ende:15,schaden:10,kasten:[0,1700,0,1950],stoss:[82,57],basis:145,wachs:180,landung:11},{anlauf:8,aktiv:4,ende:15,schaden:10,kasten:[-1500,0,100,1500],stoss:[-85,53],basis:150,wachs:190,landung:11},{anlauf:7,aktiv:6,ende:14,schaden:8,kasten:[-650,900,1500,3e3],stoss:[12,99],basis:160,wachs:155,landung:9},{anlauf:12,aktiv:6,ende:24,schaden:5,kasten:[-450,550,-600,1e3],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,sturz:{tempo:480,aufprall:{schaden:9,kasten:[-1300,1300,-100,1100],stoss:[35,94],basis:185,wachs:150}}},{anlauf:16,aktiv:4,ende:27,schaden:15,kasten:[-100,2250,100,2150],stoss:[77,64],basis:192,wachs:335,wucht:!0,schub:65},{anlauf:16,aktiv:6,ende:28,schaden:14,kasten:[-650,850,1300,3600],stoss:[8,100],basis:200,wachs:370,wucht:!0},{anlauf:14,aktiv:5,ende:27,schaden:13,kasten:[-1950,1950,0,900],stoss:[80,60],basis:192,wachs:300,wucht:!0,beidseitig:!0}],ne=[{anlauf:15,ende:17,schaden:9,stoss:[86,50],basis:255,wachs:110,bahn:[250,350,1050,450]},{anlauf:17,ende:18,schaden:10,stoss:[-84,54],basis:255,wachs:130,bahn:[100,1700,-1050,600]},{anlauf:15,ende:17,schaden:7,stoss:[6,100],basis:270,wachs:100,bahn:[500,0,250,1400],kombo:50},{anlauf:18,ende:14,schaden:7,stoss:[38,92],basis:222,wachs:55,bahn:[500,1700,850,0],kombo:60}],re=[{anlauf:13,aktiv:1,ende:24,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:8,wirft:k.Plasma,halten:40},{anlauf:10,aktiv:15,ende:28,schaden:7,kasten:[-300,1250,0,850],stoss:[48,88],basis:175,wachs:115,landung:15,flach:[6,26],sturm:[10,25,185]},{anlauf:9,aktiv:9,ende:17,schaden:7,kasten:[-650,650,-900,900],stoss:[55,84],basis:180,wachs:110,beidseitig:!0,landung:17,hub:[10,372,95]},{anlauf:10,aktiv:19,ende:22,schaden:6,kasten:[-1700,1700,500,1900],stoss:[76,65],basis:185,wachs:125,beidseitig:!0,landung:12,folge:{alle:6,schaden:2,stoss:[12,60],basis:60,wachs:0}},{anlauf:26,aktiv:1,ende:1,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:4,panzer:[0,25,99],strahl:!0},{anlauf:13,aktiv:6,ende:28,schaden:4,kasten:[-500,550,-450,900],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,wellen:k.Welle,sturz:{tempo:440,aufprall:{schaden:7,kasten:[-900,900,-100,1300],stoss:[25,97],basis:180,wachs:135}}}],ie=[{anlauf:6,aktiv:3,ende:10,schaden:4,kasten:[0,1250,700,1750],stoss:[90,40],basis:72,wachs:55,schub:28,kombo:28},{anlauf:5,aktiv:3,ende:14,schaden:5,kasten:[0,1600,600,1700],stoss:[80,60],basis:132,wachs:110,schub:40},{anlauf:9,aktiv:4,ende:18,schaden:6,kasten:[0,1800,450,1600],stoss:[84,54],basis:135,wachs:150,schub:35},{anlauf:6,aktiv:5,ende:15,schaden:6,kasten:[-600,950,1100,2800],stoss:[14,99],basis:192,wachs:130,kombo:100},{anlauf:6,aktiv:4,ende:14,schaden:6,kasten:[0,1700,0,500],stoss:[44,90],basis:168,wachs:90,kombo:140},{anlauf:8,aktiv:7,ende:18,schaden:7,kasten:[0,1700,500,1500],stoss:[66,75],basis:172,wachs:130},{anlauf:6,aktiv:10,ende:10,schaden:5,kasten:[-1200,1200,300,1700],stoss:[80,60],basis:132,wachs:135,beidseitig:!0,landung:7},{anlauf:8,aktiv:5,ende:16,schaden:8,kasten:[0,1600,200,1800],stoss:[82,57],basis:142,wachs:170,landung:10},{anlauf:8,aktiv:4,ende:15,schaden:9,kasten:[-1700,0,500,1500],stoss:[-85,53],basis:150,wachs:190,landung:11},{anlauf:6,aktiv:6,ende:14,schaden:7,kasten:[-800,950,1300,2900],stoss:[12,99],basis:160,wachs:155,landung:9},{anlauf:10,aktiv:6,ende:22,schaden:5,kasten:[-350,400,-750,900],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,sturz:{tempo:460,aufprall:{schaden:8,kasten:[-1e3,1e3,-100,900],stoss:[32,95],basis:180,wachs:135}}},{anlauf:16,aktiv:4,ende:27,schaden:14,kasten:[-100,2200,200,2200],stoss:[77,64],basis:191,wachs:340,wucht:!0,schub:60},{anlauf:15,aktiv:6,ende:30,schaden:13,kasten:[-900,950,1e3,3300],stoss:[8,100],basis:200,wachs:375,wucht:!0},{anlauf:13,aktiv:5,ende:26,schaden:12,kasten:[-1900,1900,0,700],stoss:[80,60],basis:191,wachs:305,wucht:!0,beidseitig:!0}],ae=[{anlauf:14,ende:16,schaden:8,stoss:[86,50],basis:250,wachs:105,bahn:[250,350,950,450]},{anlauf:17,ende:17,schaden:9,stoss:[-84,54],basis:250,wachs:125,bahn:[100,1500,-950,500]},{anlauf:15,ende:17,schaden:6,stoss:[6,100],basis:262,wachs:100,bahn:[500,0,250,1300],kombo:50},{anlauf:18,ende:14,schaden:6,stoss:[38,92],basis:218,wachs:55,bahn:[500,1600,800,0],kombo:65}],oe=[{anlauf:50,aktiv:5,ende:20,schaden:10,kasten:[-500,2e3,200,1900],stoss:[80,60],basis:190,wachs:150,landung:8,kontert:[4,25,44,43]},{anlauf:12,aktiv:9,ende:27,schaden:9,kasten:[0,1850,750,1450],stoss:[82,57],basis:175,wachs:135,landung:16,sturm:[11,20,260]},{anlauf:8,aktiv:15,ende:14,schaden:5,kasten:[-1e3,1e3,300,2500],stoss:[25,97],basis:178,wachs:100,beidseitig:!0,landung:17,hub:[9,388,120],folge:{alle:5,schaden:2,stoss:[12,99],basis:150,wachs:0}},{anlauf:9,aktiv:20,ende:21,schaden:5,kasten:[-1550,1550,400,1700],stoss:[74,67],basis:180,wachs:118,beidseitig:!0,landung:12,folge:{alle:7,schaden:2,stoss:[12,60],basis:60,wachs:0}},{anlauf:28,aktiv:1,ende:24,schaden:0,kasten:[0,0,0,0],stoss:[0,0],basis:0,wachs:0,landung:10,panzer:[0,30,99],steht:30,ritter:9},{anlauf:12,aktiv:6,ende:26,schaden:4,kasten:[-450,450,-350,900],stoss:[10,-99],basis:90,wachs:30,beidseitig:!0,wellen:k.Splitter,sturz:{tempo:430,aufprall:{schaden:7,kasten:[-850,850,-100,1200],stoss:[25,97],basis:180,wachs:135}}}],se={SehrLeicht:0,Leicht:1,Mittel:2,Schwer:3},ce=[{ruhe:122,dauer:80},{ruhe:110,dauer:90},{ruhe:100,dauer:100},{ruhe:82,dauer:115}],le=e=>ce[e.haerte]??ce[2],ue=(e,t)=>t*le(e).dauer/100|0,de=(e,t)=>t*le(e).ruhe/100|0,F={erste:1e3,pause:1400,streuung:400,warnung:240,dauer:1500,zurueck:260,tempo:150,schub:6,rollt:1,bremse:8,abheben:130,hoechstens:10500,weich:3500,sog:560,schaden:8,jeMeter:2,schadenHoechstens:20,takt:54,anzeige:48},fe=[{halb:620,tempo:125,schaden:7},{halb:720,tempo:110,schaden:6},{halb:640,tempo:185,schaden:9},{halb:640,tempo:105,schaden:7},{halb:880,tempo:140,schaden:12},{halb:420,tempo:260,schaden:5}],pe={stoss:[82,57],basis:170,wachs:105},me={stoss:[0,100],basis:150,wachs:25},he=18e3,ge={x:3400,halb:900,unten:2500,oben:4300,mitteHalb:1e3,mitteUnten:3300,mitteOben:5e3};function _e(e,t,n,r,i){let a=n-t,o=e%((r+i)*2);return o<r?t+(a*o/r|0):o<r+i?n:o<r*2+i?n-(a*(o-r-i)/r|0):t}function ve(e,t,n,r,i,a,o){let s=_e(e,r,i,a,o),c=_e(e-1+(a+o)*2,r,i,a,o);return{links:t-n,rechts:t+n,oben:s,durchlaessig:!0,fahrt:{x:0,y:s-c}}}function ye(e,t){let n=t.schritt,r=ge;return{...e,plattformen:[...e.plattformen.slice(0,4),ve(n+230,-r.x,r.halb,r.unten,r.oben,180,50),ve(n,r.x,r.halb,r.unten,r.oben,180,50),ve(n+90,0,r.mitteHalb,r.mitteUnten,r.mitteOben,240,60)]}}var be=e=>e.schwebeLage===2,xe={tiefe:1960,abstand:340,oben:1e3,unten:2650},Se={tilda:{angriffe:T,wuerfe:E,spezial:j,gewicht:85,eiferDach:[111,106,102],eiferTurm:[116,119,124],eiferMond:[105,99,112],eiferSchiff:[98,99,101],eiferBurg:[104,101,107],steckt:[100,100,97,98,100,96,93],rauswurfAb:120,lauftempo:120,absprungDauer:3,sprungKraft:336,kleinerSprungKraft:222,doppelsprungKraft:322,luftspruenge:1,schwerkraft:15,fallTempo:215,schnellfallTempo:335,luftTempo:166,luftBeschleunigung:13,luftWende:110,luftBremse:2,halbeBreite:340,hoehe:1800,kante:xe},onno:{angriffe:D,wuerfe:O,spezial:M,gewicht:120,eifer:76,eiferDach:[83,84,89],eiferTurm:[87,81,88],eiferMond:[98,88,96],eiferSchiff:[97,93,97],eiferBurg:[99,104,113],steckt:[95,94,93,92,100,101,102],rauswurfAb:120,lauftempo:80,absprungDauer:5,sprungKraft:348,kleinerSprungKraft:238,doppelsprungKraft:312,luftspruenge:1,schwerkraft:17,fallTempo:245,schnellfallTempo:370,luftTempo:128,luftBeschleunigung:9,luftWende:90,luftBremse:2,halbeBreite:450,hoehe:2e3,kante:xe},adnaya:{angriffe:N,wuerfe:ee,spezial:P,gewicht:66,eifer:100,eiferDach:[138,109,100],eiferTurm:[102,94,89],eiferMond:[104,101,100],eiferSchiff:[97,93,97],eiferBurg:[100,96,96],steckt:[110,112,111,110,107,106,104],rauswurfAb:110,lauftempo:109,absprungDauer:3,sprungKraft:346,kleinerSprungKraft:225,doppelsprungKraft:318,luftspruenge:2,schwerkraft:14,fallTempo:185,schnellfallTempo:325,luftTempo:146,luftBeschleunigung:15,luftWende:110,luftBremse:2,halbeBreite:270,hoehe:1e3,kante:{tiefe:780,abstand:230,oben:150,unten:1750}},kai:{angriffe:te,wuerfe:ne,spezial:re,gewicht:116,eifer:100,eiferDach:[49,52,57],eiferTurm:[98,103,111],eiferMond:[96,92,99],eiferSchiff:[88,97,106],eiferBurg:[86,90,94],steckt:[97,93,90,90,90,91,86],schiesst:5,flug:{voll:150,laedt:3,schwebt:12,hoch:95,runter:-110,schub:24},rauswurfAb:120,lauftempo:90,absprungDauer:4,sprungKraft:342,kleinerSprungKraft:230,doppelsprungKraft:305,luftspruenge:1,schwerkraft:16,fallTempo:232,schnellfallTempo:352,luftTempo:138,luftBeschleunigung:10,luftWende:95,luftBremse:2,halbeBreite:370,hoehe:2e3,kante:xe},sojina:{angriffe:ie,wuerfe:ae,spezial:oe,gewicht:95,eifer:100,eiferDach:[78,47,69],eiferTurm:[71,58,65],eiferMond:[78,73,78],eiferSchiff:[68,62,57],eiferBurg:[69,54,50],steckt:[99,101,101,100,102,110,113],rauswurfAb:120,lauftempo:100,absprungDauer:4,sprungKraft:350,kleinerSprungKraft:235,doppelsprungKraft:318,luftspruenge:1,schwerkraft:16,fallTempo:222,schnellfallTempo:350,luftTempo:140,luftBeschleunigung:12,luftWende:100,luftBremse:2,halbeBreite:330,hoehe:1880,kante:{tiefe:2130,abstand:360,oben:1e3,unten:2800}}},I={abstand:9,hoehe:[0,1500,300,2700]},Ce={starre:12,ladung:4},we={renntempo:130,laufAb:125,laufAnlauf:10,gehtempo:58,antritt:105,beschleunigung:14,bremse:13,wendeBremse:26,wendeDauer:7,landeDauer:3,harteLandeDauer:6,hartAb:225},L={tot:18,rennenAb:72,runterAb:55,tippFenster:5,tippFensterHandy:8,vormerkenPc:6,vormerkenHandy:9,kantenGnade:5},R={vorTreffer:1,wuchtBis:50,daneben:25,getroffen:60,schwer:60,griff:3},Te={griffWeite:950,steigtHoechstens:60,mindestens:8,gehaltenAb:22,hoechstens:360,ziehSchutz:32,ziehSchutzWeniger:12,griffeHoechstens:6,ziehDauer:34,standInnen:420,sperre:30},z={erste:1100,pause:910,streuung:480,warnung:144,dauer:1340,rampe:28,boden:60,schild:24,luft:138,leichteste:100},B={erster:130,takt:240,warnung:84,halb:950,schaden:18,stoss:[42,91],basis:215,wachs:150},Ee={halb:900,keim:10,anfang:110,kleinster:75,groesster:180,wechsel:2,waechst:10,tempo:[205,135],schwung:9,sprung:300,luftsprung:270,schwaechster:60,takt:40,rollt:{schaden:10,stoss:[74,67],basis:200,wachs:145},platzt:{schaden:14,stoss:[60,80],basis:230,wachs:218},haeltAus:12,kostet:70,welle:155},et={voll:1e3,teiltAus:10,stecktEin:6,perfekt:120},tt={energie:126,dauer:480,takt:6,schaden:2,stoss:[92,38],basis:60,wachs:17,start:[1200,1400],halb:400,weite:11e3,winkel:60,schwenk:3,bereit:4,rueck:78,rueckLuft:88,schub:26,sinkt:-58},V={leben:3,bereitDauer:150,haltenAb:10,ladenHoechstens:50,ladeBonus:40,starreGrund:4,starreHoechstens:12,hebtAb:125,taumeltAb:215,wuchtHoechstens:1150,betaeubtGrund:7,betaeubtTeiler:11,betaeubtHoechstens:80,rauswurfTempo:750,flugBremse:4,lenken:3,lenkTempo:90,liegen:26,schutzNachLiegen:14,schutzNachErscheinen:110,schutzAnKante:24,hilflosLandung:14,komboGewicht:85,komboHoechstens:3,komboZeit:5,kettePause:12,ketteFrei:4,ketteGleich:2,ketteJe:12,ketteMindestens:25,abstand:820},nt={voll:5e3,schwund:15,erholung:8,jeSchaden:119,nachBruch:3750,senken:11,perfekt:5,perfektStarre:9,bindet:[100,72,33],benommen:190,gehaltenAb:10},rt={mindestens:20,warnung:12,laengstens:999,tempo:175},it={nach:26,pause:960},at={stelle:{dauer:26,von:3,bis:16},rolle:{dauer:31,von:4,bis:17},luft:{dauer:44,von:3,bis:27},luftGezielt:{dauer:60,von:3,bis:22},rollVon:3,rollBis:23,rollTempo:158,luftTempo:205,landung:11,muedeDauer:60,muedeHoechstens:5},ot={anlauf:6,aktiv:2,dauer:34,ausSchild:4,kasten:[0,1180,400,1500],abstand:720,haltenGrund:62,haltenJeProzent:45,haltenHoechstens:130,strampeln:5,mindestens:7,stossSchaden:1,stossPause:15,sperre:70},st=(e,t,n)=>Math.max(t,Math.min(n,e));function ct(e,t,n,r,i=e.kaempfer[t]?.blick??1){let a=e.kaempfer[t],o=A[n];if(!a||!o)return;let s=e.geschosse.filter(e=>e.wer===t&&e.art===n);s.length>=o.hoechstens&&e.geschosse.splice(e.geschosse.indexOf(s[0]),1),e.geschosse.push({art:n,wer:t,x:a.x+i*o.start[0],y:a.y+o.start[1],vx:i*o.vx,vy:o.vy,zeit:0,staerke:100+a.ladung*2,liegt:-1,gross:100+a.ladung*2,getroffen:0}),r.push({art:`geworfen`,wer:t,was:n})}var lt=(e,t,n,r,i,a)=>e.x+t>=n&&e.x-t<=r&&e.y+t>=i&&e.y-t<=a;function ut(e,t){let n=e.x+e.blick*tt.start[0],r=e.y+tt.start[1];for(let i=0;i<tt.weite;i+=200){let a=n+e.blick*i,o=r+(i*e.strahlWinkel/100|0);for(let e of t.plattformen)if(!e.weg&&!e.durchlaessig&&a>e.links&&a<e.rechts&&o<f(e,a))return i}return tt.weite}var dt={hell:2400,daemmert:190,nacht:2600,kraeht:150,beginn:420},ft=e=>de(e,dt.hell),pt=e=>ft(e)+dt.daemmert,mt=e=>ue(e,dt.nacht),ht=e=>pt(e)+mt(e);function gt(e,t){let n=ft(e),r=pt(e),i=ht(e)-dt.kraeht,a=dt.hell+dt.daemmert;return t<=n?t*dt.hell/n:t<=r?t-n+dt.hell:t>=i?t-i+a+dt.nacht-dt.kraeht:a+(t-r)*(dt.nacht-dt.kraeht)/(i-r)}var _t=900,vt={Haende:1,Besessen:2,Gift:4,Glocke:8},yt=[1,2,4,8],bt={erster:130,luft:110,laengstens:760},xt={warnung:78,greift:16,takt:122,halb:950,haelt:125,ruettelt:13,zehrt:22},St={warnung:80,zehrt:36},Ct={tief:-3e3,hoch:1500,steigt:170,sinkt:130,schonfrist:26,zehrt:22},wt={schlaege:12,takt:38,schutz:18},Tt={schaden:6,hoch:290,seite:75},Et={halb:1500,staerker:125,weiter:118,dauer:430,wechsel:70},en={verzug:144,kraft:50},tn={weit:1900,hoch:1e3,halb:420,dunkel:620},nn=[[-6900,0,0],[-3300,0,0],[3300,0,1],[6900,0,1],[-5600,2900,3],[5600,2900,4],[10100,-1300,2]],rn={HofLinks:0,HofRechts:1,Rosen:2,Turmrest:3,Torbogen:4,Bruecke:5,Balkon:6,Wehrgang:7,MondLinks:8,MondRechts:9},an=1e6,on=e=>e.uhr>=pt(e),sn=e=>e.uhr-pt(e),cn=e=>e.uhr>=ht(e)-dt.kraeht,ln=e=>e.uhr>=ft(e)&&e.uhr<pt(e),un=e=>(mt(e)-dt.kraeht-bt.erster)/(e.spuk>>8?3:e.spuk>>4?2:1)|0,dn=e=>Math.min(bt.laengstens,un(e)-bt.luft);function fn(e,t){let n=sn(e)-bt.erster;if(n<0||!e.spuk)return-1;let r=un(e),i=n/r|0,a=n%r;return i<3&&(e.spuk>>i*4&15)===t&&a<dn(e)?a:-1}var pn=[[[-3e3,5300],[-800,4300],[-9300,4700]],[[3e3,5300],[900,6e3],[9300,4800]]];function mn(e,t){let n=sn(e);if(n<0)return null;let r=n+(t?215:0),i=(r/Et.dauer|0)+e.naechte,a=r%Et.dauer,o=pn[t][i%3],s=Math.min(Et.dauer-a,mt(e)-n),c=Math.max(0,Math.min(100,Math.min(a,n)*100/Et.wechsel|0,s*100/Et.wechsel|0)),l=a%400,u=(l<200?l:400-l)*4;return{x:o[0]-400+u,y:o[1],hell:c,rest:s,fahrt:l===0?0:l<=200?4:-4}}function hn(e,t){for(let n of[0,1]){let r=mn(e,n);if(r&&r.hell>=60&&Math.abs(t-r.x)<=Et.halb)return!0}return!1}function gn(e){let t=fn(e,vt.Gift),n=Ct.hoch-Ct.tief;if(t<0)return null;let r=Math.min(1e3,t*1e3/Ct.steigt|0,(dn(e)-t)*1e3/Ct.sinkt|0);return Ct.tief+(n*r/1e3|0)}function _n(e){let t=fn(e,vt.Glocke);return t<0?0:Math.min(wt.schlaege,(t/wt.takt|0)+1)}function vn(e,t){let[n,,r]=nn[t];return e.handAuf===r&&Math.abs(e.handX-n)<xt.halb+1300&&fn(e,vt.Haende)%xt.takt<xt.warnung+xt.greift}var yn=(e,t,n,r,i=0)=>({links:r?e:an,rechts:r?t:an,oben:n,durchlaessig:!0,weg:!r,geist:!0,fahrt:{x:r?i:0,y:0}}),bn=1e6;function xn(e,t,n,r){let i=Math.min(1e3,Math.max(0,e*1e3/t|0));return n+((r-n)*(i*i*(3e3-2*i)/1e6|0)/1e3|0)}function Sn(e,t,n,r,i){let a=e%((r+i)*2);return a<r+i?xn(a,r,t,n):xn(a-r-i,r,n,t)}function Cn(e,t,n,r,i){let a=e%(t*2+n+r);return a<t?{z:xn(a,t,i,0)||-1,rest:0}:a<t+n?{z:0,rest:t+n-a}:{z:a<t*2+n?xn(a-t-n,t,0,i)||-1:i,rest:0}}function wn(e,t){let n=t+2e5;if(e===`dachgarten`)return[{x:-Sn(n,1500,5e3,330,60),y:6e3,z:0,halb:1e3},{x:Sn(n+390,1500,5e3,330,60),y:6e3,z:0,halb:1e3},{x:Sn(n,-2600,2600,420,40),y:8800+Sn(n,0,260,110,0),halb:1200,...Cn(n+500,170,760,120,-26e3)}];if(e===`leuchtturm`)return[{x:-4300,y:Sn(n,8e3,9900,210,60),z:0,halb:1250},{x:4300,y:Sn(n+270,8e3,9900,210,60),z:0,halb:1250},{x:0,y:8900,halb:1300,...Cn(n,110,620,130,-4200)}];if(e===`traummond`){let e=e=>{let t=(n+e*640)%1920,r=7600+Sn(n+e*90,0,420,140,0),i=1050;return t<1040?{x:6240-t*12,y:r,z:0,halb:i,rest:1040-t}:t<1200?{x:-6240,y:r,z:xn(t-1040,160,0,-9e3)||-1,halb:i,rest:0}:t<1760?{x:xn(t-1200,560,-6240,6240),y:r,z:-9e3,halb:i,rest:0}:{x:6240,y:r,z:xn(t-1760,160,-9e3,0)||-1,halb:i,rest:0}};return[e(0),e(1),e(2),{x:Sn(n,-2600,2600,420,60),y:10400,z:0,halb:1150}]}return e===`burgruine`?[{x:-2600,y:Sn(n,7e3,8300,250,50),z:0,halb:1050},{x:2600,y:Sn(n+300,7e3,8300,250,50),z:0,halb:1050},{x:Sn(n,-1500,1500,400,60),y:10200,halb:1450,...Cn(n+200,170,740,140,-22e3)}]:[{x:-Sn(n,1500,5600,340,60),y:7500,z:0,halb:1e3},{x:4300,y:Sn(n,5400,8300,260,60),z:0,halb:1e3},{x:Sn(n,-1800,1800,380,60),y:10300,halb:1500,...Cn(n+300,180,800,140,-3e4)}]}var Tn={Ruhe:0,Anflug:1,Landet:2,Parkt:3,SonneWarnt:4,Sonne:5,Zuendet:6,Startet:7,RollWarnt:8,Rollt:9},En=[[Tn.Ruhe,260],[Tn.Anflug,120],[Tn.Landet,110],[Tn.Parkt,150],[Tn.SonneWarnt,200],[Tn.Sonne,1060],[Tn.Parkt,70],[Tn.Zuendet,120],[Tn.Startet,130],[Tn.Ruhe,220],[Tn.Anflug,120],[Tn.Landet,110],[Tn.Parkt,110],[Tn.Zuendet,120],[Tn.Startet,130],[Tn.Ruhe,160],[Tn.RollWarnt,190],[Tn.Rollt,1280]],er={platz:9e3,halb:2100,hoch:1850,schadenLandung:12,schadenStart:14},tr={stoss:[78,62],basis:180,wachs:105},nr={schraeg:1900,schonfrist:30,takt:24,hoechstens:45},rr={boden:94,schild:14,luft:74},ir={x:4900,halb:1300,oben:2700,fahrt:170,pause:120},ar=9e5,or=e=>En[e.ablauf]?.[0]??Tn.Ruhe;function sr(e,t){let[n,r]=En[t]??[Tn.Ruhe,0];return n===Tn.Ruhe?de(e,r):n===Tn.Sonne||n===Tn.Rollt?ue(e,r):r}var cr=e=>sr(e,e.ablauf)-e.ablaufRest,lr=e=>{let t=or(e);return t>=Tn.Parkt&&t<=Tn.Zuendet};function ur(e){let t=or(e),n=cr(e),r=e.jaegerSeite;if(lr(e))return{x:r*er.platz,y:0};if(t===Tn.Landet){let e=110-n,t=e*e*1e3/12100|0;return{x:r*(er.platz-t*25),y:Math.max(0,t-560)*14}}if(t!==Tn.Startet)return null;let i=er.platz-(n*n*175/100|0);return{x:r*i,y:i<-5e3?(-5e3-i)*45/100|0:0}}var dr=e=>or(e)===Tn.Anflug||or(e)===Tn.Landet?e.jaegerSeite:-e.jaegerSeite;function fr(e){if(or(e)!==Tn.Rollt)return 0;let t=sr(e,e.ablauf)>>2,n=cr(e),r=n%t;return e.ablaufRichtung*((n/t|0)%2?-1:1)*(Math.min(70,r,t-r)*1e3/70|0)}function pr(e){return or(e)===Tn.Sonne?e.ablaufRichtung*(nr.schraeg-(nr.schraeg*2*cr(e)/sr(e,e.ablauf)|0)):null}function mr(e,t,n,r,i){for(let t of e.plattformen){if(t.weg||t.oben<=r)continue;let e=n+(i*(t.oben-r)/1e3|0);if(e>=t.links&&e<=t.rechts)return!0}let a=lr(t)?ur(t):null;if(!a||r>er.hoch)return!1;let o=n-a.x,s=o+(i*(er.hoch-r)/1e3|0);return Math.min(o,s)<=er.halb&&Math.max(o,s)>=-er.halb}function hr(e){let t=ir.oben,n=e%((ir.fahrt+ir.pause)*2);return n<ir.fahrt?t*n/ir.fahrt|0:n<ir.fahrt+ir.pause?t:n<ir.fahrt*2+ir.pause?t-(t*(n-ir.fahrt-ir.pause)/ir.fahrt|0):0}function gr(e,t){let n=hr(e);return{links:t*ir.x-ir.halb,rechts:t*ir.x+ir.halb,oben:n,durchlaessig:!0,fahrt:{x:0,y:n-hr(e-1)}}}var _r={tiefe:5e3,halb:8e3,oben:5800,umlauf:2160,schmalste:1500,zahl:3,tor:650},vr={halb:950,x:5700,unten:100,oben:3700,fahrt:200,pause:40},yr={ruhe:-5200,hoch:4300,ertrinkt:700,beginn:100,warnung:240,dauer:1340,welle:144,sinkt:200,ruhepause:[3,2,2,1],weit:19e3},br=_r.umlauf/_r.zahl,xr=_r.umlauf/4,Sr=348,Cr=1e6,wr=[0,87,175,262,350,437,526,614,703,792,882,972,1063,1154,1247,1340,1434,1529,1625,1722,1820,1919,2020,2122,2226,2332,2439,2548,2659,2772,2887,3004,3124,3247,3373,3501,3633,3768,3906,4049,4195,4346,4502,4663,4828,5e3,5178,5362,5553,5752,5959,6174,6400,6635,6882,7141,7413,7699,8002,8321];function Tr(e){let t=Math.abs(e);if(t>=Sr)return e<0?-1e6:Cr;let n=t/6|0,r=wr[n]+((wr[n+1]-wr[n])*(t%6)/6|0);return e<0?-r:r}function Er(e){let t=vr.oben-vr.unten,n=e%((vr.fahrt+vr.pause)*2);return n<vr.fahrt?vr.unten+(t*n/vr.fahrt|0):n<vr.fahrt+vr.pause?vr.oben:n<vr.fahrt*2+vr.pause?vr.oben-(t*(n-vr.fahrt-vr.pause)/vr.fahrt|0):vr.unten}function ei(e,t){let n=e+(t>0?0:vr.fahrt+vr.pause),r=Er(n);return{links:t*vr.x-vr.halb,rechts:t*vr.x+vr.halb,oben:r,durchlaessig:!0,fahrt:{x:0,y:r-Er(n-1+480)}}}var ti=[0,1,2];function ni(e,t){let n=function(e,t){return e.mond?ye(e,t):e.schiff?function(e,t){let n=lr(t),r=t.jaegerSeite*er.platz,i=ir.fahrt+ir.pause;return{...e,plattformen:[...e.plattformen.slice(0,6),gr(t.schritt+i*2,-1),gr(t.schritt+i*3,1),{links:n?r-er.halb+300:ar,rechts:n?r+er.halb-300:ar,oben:er.hoch,durchlaessig:!0,weg:!n,fahrt:{x:0,y:0},griff:[!1,!1]}]}}(e,t):e.burg?function(e,t){let n=on(t),r=e=>{let n=mn(t,e),r=n?.x??0;return yn(r-1050,r+1050,n?.y??5e3,!!n&&n.hell>=60,n?.fahrt??0)};return{...e,plattformen:[...e.plattformen.slice(0,5),yn(-1700,1700,0,n),yn(-11300,-8100,2200,n),yn(8e3,11800,2300,n),r(0),r(1)]}}(e,t):e.dreht?{...e,plattformen:[...e.plattformen.slice(0,3),ei(t.schritt,-1),ei(t.schritt,1),...ti.map(e=>function(e,t){let n=Sr-(e+t*br)%_r.umlauf,r=Tr(n),i=Tr(n+xr),a=[r-Tr(n+1),i-Tr(n+xr+1)],o=Math.max(r,-_r.halb),s=Math.min(i,_r.halb),c=s-o<_r.schmalste;return{links:c?Cr:o,rechts:c?Cr:s,oben:_r.oben,durchlaessig:!0,weg:c,griff:[r>-_r.halb,i<_r.halb],fahrt:{x:-14-(e&1),y:0},ecken:a,scheibe:!0}}(t.dreh,e))]}:e}(e,t);return e.flach?n:{...n,plattformen:[...n.plattformen,...function(e,t){let n=wn(e,t-1);return wn(e,t).map((e,t)=>{let r=e.z!==0,i=n[t];return{links:r?bn:e.x-e.halb,rechts:r?bn:e.x+e.halb,oben:e.y,durchlaessig:!0,hoch:!0,weg:r,fahrt:{x:i.z===0?e.x-i.x:0,y:i.z===0?e.y-i.y:0}}})}(e.name,t.schritt)]}}function ri(e){let t=null;for(let n of e.plattformen)n.scheibe&&!n.weg&&(!t||n.rechts-n.links>t.rechts-t.links)&&(t=n);return t}function ii(e){let t=ue(e,yr.dauer)-e.flutRest;return e.flutLage===2&&t<yr.welle?e.flutRichtung*(-yr.weit+(yr.weit*2*t/yr.welle|0)):null}function ai(e,t){if(e.flutLage!==2)return yr.ruhe;let n=ii(e),r=yr.sinkt-e.flutRest;return n===null?r<0?yr.hoch:yr.hoch-((yr.hoch-yr.ruhe)*r/yr.sinkt|0):(n-t)*e.flutRichtung>=0?yr.hoch:yr.ruhe}var oi={pause:[1750,1150,600,240],vieleAb:4,viele:75,erster:430,warnung:112,steht:30,tempo:135,greift:10,halb:950,unten:1200,oben:1500,traegt:165,hoch:4600,ziel:3700,voll:100,druck:9,haelt:2,sinkt:4,zehrt:26,treffer:50,schutz:30,abflug:90},si=e=>(oi.pause[e.haerte]??oi.pause[2])*(e.kaempfer.length>=oi.vieleAb?oi.viele:100)/100|0,ci=e=>ue(e,oi.traegt),li=e=>oi.warnung+oi.greift+ci(e)+oi.abflug,ui=e=>e.uhr+li(e)<ft(e),di=e=>e.drache>oi.warnung-oi.steht;function fi(e,t){let n=ci(e),r=Math.max(0,Math.min(1e3,t*1e3/n|0)),i=r*(2e3-r)/1e3|0;return{x:e.dracheX+((e.dracheSeite*oi.ziel-e.dracheX)*r/1e3|0),y:e.dracheY+(oi.hoch*i/1e3|0)}}var pi={Springen:1,Angriff:2,Spezial:4,Schild:8,Touch:16,Aufgabe:32},mi={x:0,y:0,tasten:0},hi={x:0,y:100,tasten:0},H={Stehen:0,Gehen:1,Rennen:2,Wenden:3,Absprung:4,Luft:5,Landen:6,Erscheinen:7,Haengen:8,Hochziehen:9,Angriff:10,Getroffen:11,Liegen:12,Besiegt:13,Sieg:14,Schild:15,Senken:16,Benommen:17,Ausweichen:18,Rolle:19,LuftAusweichen:20,Greifen:21,Halten:22,Gehalten:23,Werfen:24},gi={Bereit:0,Kampf:1,Vorbei:2},_i=(e,t,n)=>e.teams[t]===e.teams[n];function vi(e){return{x:e.start.x,y:e.start.y,vx:0,vy:0,blick:1,lage:H.Stehen,zeit:0,boden:0,doppelsprungFrei:1,schnellfall:0,durchfallen:0,gnade:0,sprungVorgemerkt:0,seitUnten:0,landeDauer:0,letzteTasten:0,kante:-1,kanteSperre:0,kanteBereit:0,prozent:0,leben:V.leben,ausSeit:0,angriff:-1,angriffVorgemerkt:0,gehalten:0,laedt:0,ladung:0,getroffen:0,starre:0,betaeubt:0,taumelt:0,schutz:0,amEnde:0,schild:nt.voll,schildVorgemerkt:0,stickFrei:0,weichtAus:0,luftAusweichenFrei:1,muede:0,muedeZeit:0,partner:-1,halteRest:0,stossPause:0,griffSperre:0,letzteRichtung:0,kantenGriffe:0,spezialVorgemerkt:0,merkX:0,merkY:0,seiteFrei:1,hilflos:0,super:0,superVorgemerkt:0,zielX:0,zielGross:0,zielRest:0,versteckt:0,trost:0,gerissen:0,restSchaden:0,hitze:0,flugWeg:0,fliegt:0,strahlEnergie:0,strahlRest:0,strahlWinkel:0,wartet:0,strahlt:0,fessel:0,giftig:0,spiegelTraf:0,serie:0,kette:0,kettenSchlag:-1,kettenZeit:0,gebannt:0}}function yi(e,t,n=1,r={}){return{teams:r.teams?[...r.teams]:Array.from({length:n},(e,t)=>t),schritt:0,zufall:t|0||1,phase:n>1?gi.Bereit:gi.Kampf,phaseZeit:0,sieger:-1,geschosse:[],kombosImmer:0,windAn:+!!r.wind,haerte:r.haerte??2,windLage:0,windRest:z.erste,windRichtung:1,blitzRest:0,blitzX:0,dreh:e.dreht?300:0,flutLage:0,flutRest:2,flutRichtung:1,schwebeLage:0,schwebeRest:F.erste,brocken:[],ablauf:0,ablaufRest:En[0][1],ablaufRichtung:1,jaegerSeite:1,jaegerTraf:0,uhr:e.burg?dt.beginn:0,naechte:0,spuk:0,handX:0,handAuf:-1,besetzt:-1,besetztIn:0,drache:0,drachePause:oi.erster,dracheWen:-1,dracheX:0,dracheY:0,dracheSeite:1,beute:-1,beuteZeit:0,befreit:0,blumen:e.burg?nn.map(()=>0):[],spuren:[],kaempfer:Array.from({length:n},(t,a)=>{let o=vi(e);if(n>1&&(o.blick=a%2?-1:1,o.x=-o.blick*e.abstandStart),n>2){let t=Math.min(7600,(e.plattformen[0]?.rechts??7600)-500);o.x=e.mond?i(a,n):e.burg?c(a,n):-t+2*t*a/(n-1)|0,o.blick=o.x>0?-1:1}return r.leben&&(o.leben=r.leben),o})}}function bi(e){return{...e,kaempfer:e.kaempfer.map(e=>({...e})),geschosse:e.geschosse.map(e=>({...e})),brocken:e.brocken.map(e=>({...e})),blumen:[...e.blumen],spuren:[...e.spuren]}}function xi(e){let t=new Map;return e.kaempfer.forEach((n,r)=>t.set(e.teams[r],Math.max(t.get(e.teams[r])??0,n.leben>0?0x7fffffff:n.ausSeit))),e.teams.map(e=>1+[...t.values()].filter(n=>n>t.get(e)).length)}function Si(e){let t=-0x7ee3623b,n=e=>{t=Math.imul(t^e,16777619),t^=t>>>15};n(e.schritt),n(e.zufall),n(e.phase),n(e.phaseZeit),n(e.sieger),n(e.kombosImmer),n(e.windAn),n(e.haerte),n(e.windLage),n(e.windRest),n(e.windRichtung),n(e.blitzRest),n(e.blitzX),n(e.dreh),n(e.flutLage),n(e.flutRest),n(e.flutRichtung),n(e.schwebeLage),n(e.schwebeRest),n(e.ablauf),n(e.ablaufRest),n(e.ablaufRichtung),n(e.jaegerSeite),n(e.jaegerTraf),n(e.uhr),n(e.naechte),n(e.spuk),n(e.handX),n(e.handAuf),n(e.besetzt),n(e.besetztIn),n(e.drache),n(e.drachePause),n(e.dracheWen),n(e.dracheX),n(e.dracheY),n(e.dracheSeite),n(e.beute),n(e.beuteZeit),n(e.befreit);for(let t of e.blumen)n(t);for(let t of e.teams)n(t);for(let t of e.kaempfer)n(t.x),n(t.y),n(t.vx),n(t.vy),n(t.blick),n(t.lage),n(t.zeit),n(t.boden),n(t.doppelsprungFrei),n(t.schnellfall),n(t.durchfallen),n(t.gnade),n(t.sprungVorgemerkt),n(t.seitUnten),n(t.landeDauer),n(t.letzteTasten),n(t.kante),n(t.kanteSperre),n(t.kanteBereit),n(t.prozent),n(t.leben),n(t.ausSeit),n(t.angriff),n(t.angriffVorgemerkt),n(t.gehalten),n(t.laedt),n(t.ladung),n(t.getroffen),n(t.starre),n(t.betaeubt),n(t.taumelt),n(t.schutz),n(t.amEnde),n(t.schild),n(t.schildVorgemerkt),n(t.stickFrei),n(t.weichtAus),n(t.luftAusweichenFrei),n(t.muede),n(t.muedeZeit),n(t.partner),n(t.halteRest),n(t.stossPause),n(t.griffSperre),n(t.letzteRichtung),n(t.kantenGriffe),n(t.serie),n(t.kette),n(t.kettenSchlag),n(t.kettenZeit),n(t.gebannt),n(t.spezialVorgemerkt),n(t.merkX),n(t.merkY),n(t.seiteFrei),n(t.hilflos),n(t.super),n(t.superVorgemerkt),n(t.zielX),n(t.zielGross),n(t.zielRest),n(t.versteckt),n(t.trost),n(t.gerissen),n(t.restSchaden),n(t.hitze),n(t.fessel),n(t.giftig),n(t.spiegelTraf),n(t.flugWeg),n(t.fliegt),n(t.strahlEnergie),n(t.strahlRest),n(t.strahlWinkel),n(t.wartet),n(t.strahlt);for(let t of e.geschosse)n(t.art),n(t.wer),n(t.x),n(t.y),n(t.vx),n(t.vy),n(t.zeit),n(t.staerke),n(t.liegt),n(t.gross),n(t.getroffen);for(let t of e.brocken)n(t.art),n(t.x),n(t.y),n(t.vx),n(t.vy),n(t.warte),n(t.zeit),n(t.getroffen);return t>>>0}function Ci(e,t,n){return e<t?Math.min(e+n,t):Math.max(e-n,t)}function wi(e,t,n){return e<t?t:e>n?n:e}function U(e,t){e.lage=t,e.zeit=0}function Ti(e,t){e.vy=t,e.boden=-1,e.gnade=0,e.schnellfall=0,e.sprungVorgemerkt=0,U(e,H.Luft)}function Ei(e,t,n,r,i,a=1){e.prozent=Math.min(e.prozent+a,999),e.prozent>=n.rauswurfAb&&e.amEnde===0&&(e.amEnde=1),r&&i.push({art:`gezehrt`,wer:t,wovon:r})}var ea=e=>e.leben>0&&e.amEnde!==2&&e.lage!==H.Erscheinen&&e.lage!==H.Besiegt&&e.versteckt===0;function ta(e,t){let n=e.kaempfer[e.beute];e.beute=-1,n.vy=60,n.vx=e.dracheSeite*40,n.doppelsprungFrei=t.luftspruenge,n.seiteFrei=n.luftAusweichenFrei=1,n.schutz=Math.max(n.schutz,oi.schutz),n.angriffVorgemerkt=n.spezialVorgemerkt=n.sprungVorgemerkt=n.schildVorgemerkt=0,U(n,H.Luft)}function na(e,t){let n=e.spuren[t],r=e.kaempfer[t];if(!n||n.length<en.verzug||!r||r.leben<=0)return null;let i=n[0];return i.leben>0&&i.lage!==H.Erscheinen&&i.lage!==H.Besiegt&&i.amEnde!==2?i:null}function ra(e,t,n,r){ia(e.kaempfer[t],t,n,r)}function ia(e,t,n,r){let i=e.super;e.super=Math.min(et.voll,e.super+n),i<et.voll&&e.super===et.voll&&r.push({art:`superbereit`,wer:t})}function aa(e,t,n,r,i,a){ra(e,n,r*et.stecktEin,a),t!==n&&i!==w.Super&&ra(e,t,r*et.teiltAus,a)}function oa(e){return e.windLage===2?e.windRichtung*(Math.min(z.rampe,e.windRest,ue(e,z.dauer)-e.windRest+1)*100/z.rampe|0):0}function sa(e,t,n,r){let a=[];if(e.schritt=e.schritt+1|0,e.zufall=function(e){return e^=e<<13,e^=e>>>17,(e^=e<<5)|0}(e.zufall),e.phaseZeit=Math.min(e.phaseZeit+1,1e6),e.phase===gi.Bereit&&e.phaseZeit>=V.bereitDauer&&(e.phase=gi.Kampf,e.phaseZeit=0,a.push({art:`kampf`,wer:-1})),n.dreht){let t=function(e,t){return e.dreh=(e.dreh+1)%_r.umlauf,e.flutLage===0?!e.windAn||!t||e.dreh%br!==(yr.beginn-yr.warnung+br)%br||--e.flutRest>0?-1:(e.flutLage=1,e.flutRest=yr.warnung,e.flutRichtung=e.zufall>>>7&1?1:-1,1):--e.flutRest>0?-1:(e.flutLage=e.flutLage===1?2:0,e.flutRest=e.flutLage===2?ue(e,yr.dauer):(yr.ruhepause[e.haerte]??2)+(e.zufall>>>9&1),e.flutLage)}(e,e.phase===gi.Kampf);t>=0&&a.push({art:`flut`,wer:-1,was:t,richtung:e.flutRichtung})}else if(n.mond){let t=function(e,t){return!e.windAn||!t&&e.schwebeLage>0?e.schwebeLage?(e.schwebeLage=0,e.schwebeRest=F.pause,0):-1:t?--e.schwebeRest>0?e.schwebeLage===2&&e.schwebeRest===F.zurueck?3:-1:(e.schwebeLage=(e.schwebeLage+1)%3,e.schwebeRest=e.schwebeLage===1?F.warnung:e.schwebeLage===2?ue(e,F.dauer):de(e,F.pause)+(e.zufall>>>9)%F.streuung,e.schwebeLage):-1}(e,e.phase===gi.Kampf);t>=0&&a.push({art:`schwebe`,wer:-1,was:t}),function(e){if(e.schwebeLage===2&&e.schwebeRest>F.zurueck-60&&e.schwebeRest<ue(e,F.dauer)-60&&e.schwebeRest%F.takt===0){let t=e.zufall>>>3,n=t&1?1:-1,r=(t>>>1)%fe.length,i=fe[r],a=e.kaempfer.filter(e=>e.leben>0),o=(t>>>5)%5<2?a[(t>>>9)%a.length]:void 0,s=o?o.x:0,c=Math.min(Math.max(o?o.y+800:900+(t>>>7)%8600,800),1e4),l=r>=4?i.tempo*35/100|0:((t>>>14)%3-1)*12,u=Math.abs(n*he-s);e.brocken.push({art:r,x:n*he,y:c+(u*l/i.tempo|0),vx:-n*i.tempo,vy:-l,warte:F.anzeige,zeit:0,getroffen:0})}if(!e.brocken.length)return;let t=[];for(let n of e.brocken)n.zeit++,n.warte>0?n.warte--:(n.x+=n.vx,n.y+=n.vy),e.schwebeLage!==2&&(n.warte=0,n.vy-=16),Math.abs(n.x)<=18500&&n.y>-9e3&&t.push(n);e.brocken=t}(e)}else if(n.schiff){let t=function(e,t){if(!e.windAn||!t&&e.ablauf>0)return e.ablauf?(e.ablauf=0,e.ablaufRest=sr(e,0),Tn.Ruhe):-1;if(!t||--e.ablaufRest>0)return-1;e.ablauf=(e.ablauf+1)%En.length;let n=En[e.ablauf][0];return e.ablaufRest=sr(e,e.ablauf),e.jaegerTraf=0,n===Tn.Anflug&&(e.jaegerSeite=e.zufall>>>7&1?1:-1),(n===Tn.SonneWarnt||n===Tn.RollWarnt)&&(e.ablaufRichtung=e.zufall>>>9&1?1:-1),n}(e,e.phase===gi.Kampf);t>=0&&a.push({art:`traeger`,wer:-1,was:t,seite:e.jaegerSeite,richtung:e.ablaufRichtung})}else if(n.burg){let t=function(e,t){if(!e.windAn){let t=on(e);return t||e.uhr>=ft(e)?e.uhr=0:e.uhr<_t&&e.uhr++,t?0:-1}if(!t)return-1;if(e.uhr++,e.uhr===ft(e)){let t=e.spuk,n=e=>[0,4,8].some(n=>(t>>n&15)===e),r=[...yt.filter(e=>!n(e)),...yt.filter(n)],i=(e,t,n)=>{for(let i=0;i<t;i++){let a=i+(n>>>i*3)%(t-i);[r[e+i],r[e+a]]=[r[e+a],r[e+i]]}},a=yt.filter(e=>!n(e)).length;return i(0,a,e.zufall>>>6),i(a,4-a,e.zufall>>>15),e.spuk=r[0]|r[1]<<4|(e.naechte>0&&e.haerte>=se.Mittel?r[2]<<8:0),e.naechte++,1}return e.uhr===pt(e)?2:e.uhr===ht(e)-dt.kraeht?3:e.uhr<ht(e)?-1:(e.uhr=0,0)}(e,e.phase===gi.Kampf);t>=0&&a.push({art:`tageszeit`,wer:-1,was:t})}else e.windAn?e.phase!==gi.Kampf&&e.windLage===0||--e.windRest>0||(e.windLage=(e.windLage+1)%3,e.windLage===1&&(e.windRichtung=e.zufall>>>7&1?1:-1),e.windRest=e.windLage===1?z.warnung:e.windLage===2?ue(e,z.dauer):de(e,z.pause)+(e.zufall>>>9)%z.streuung,e.blitzRest=e.windLage===2?B.erster:0,a.push({art:`wind`,wer:-1,was:e.windLage,richtung:e.windRichtung})):e.windLage=e.blitzRest=0;let o=ni(n,e);(function(e,t){for(let n of e.kaempfer){let r=t.plattformen[n.boden];if(r?.profil&&(n.y=f(r,n.x)),r?.weg){if(ya(n,e.kaempfer),n.boden=-1,n.vy=0,xa(n))continue;n.angriff=-1,n.laedt=n.ladung=n.zielGross=n.zielRest=0,n.lage!==H.Getroffen&&U(n,H.Luft)}else r?.fahrt&&(n.x+=r.fahrt.x,n.y=r.oben,r.scheibe&&(n.x=wi(n.x,-_r.halb+_r.tor,_r.halb-_r.tor)));let i=t.plattformen[n.kante>>1];if(n.kante>=0&&i?.fahrt){let e=n.kante&1;i.weg||i.griff?.[e]===!1?eo(n):n.lage===H.Haengen&&(n.x+=i.ecken?.[e]??i.fahrt.x,n.y+=i.fahrt.y)}}for(let n of e.geschosse){let e=t.plattformen[n.liegt];e?.fahrt&&(e.weg||n.x+e.fahrt.x>e.rechts?n.liegt=-1:(n.x=Math.max(n.x+e.fahrt.x,e.links),n.y=e.oben))}})(e,o),n.mond&&e.schwebeLage===2&&e.schwebeRest===ue(e,F.dauer)&&function(e){for(let t of e.kaempfer)t.boden<0||!(t.lage<=H.Rennen||t.lage===H.Landen||t.lage===H.Schild)||(t.boden=-1,t.vy=F.abheben,U(t,H.Luft))}(e),n.mond&&e.schwebeLage===0&&a.some(e=>e.art===`schwebe`)&&e.phase===gi.Kampf&&function(e,t,n){e.kaempfer.forEach((e,r)=>{if(e.boden>=0||e.kante>=0||e.partner>=0||e.leben<=0||e.amEnde===2||e.lage===H.Erscheinen)return;let i=function(e,t,n){let r=-1;for(let i of e.plattformen)if(!i.weg&&t>=i.links&&t<=i.rechts&&n>=i.oben){let e=Math.max(0,n-f(i,t));(r<0||e<r)&&(r=e)}return r}(t,e.x,e.y);i<=F.weich||(xa(e)&&wa(e,r,n),e.gerissen=i,e.angriff=-1,e.laedt=e.ladung=e.betaeubt=e.taumelt=e.starre=0,U(e,H.Luft))})}(e,o,a);let s=e.phase===gi.Kampf;if(s&&e.kaempfer.forEach((n,r)=>{!((t[r]?.tasten??0)&pi.Aufgabe)||n.leben<=0||(ya(n,e.kaempfer),a.push({art:`hinaus`,wer:r,x:n.x,y:n.y}),Object.assign(n,vi(o),{leben:0,y:5600,boden:-1,lage:H.Besiegt}))}),e.kaempfer.forEach((n,l)=>{let u=r[l]??r[0],d=e.phase===gi.Vorbei&&n.lage===H.Haengen?hi:mi;u&&function(e,t,n,r,a,o,s,l){let u=wi(n.x|0,-100,100),d=wi(n.y|0,-100,100);u>-L.tot&&u<L.tot&&(u=0);let f=n.tasten|0,p=f&~e.letzteTasten;e.letzteTasten=f,p&pi.Springen&&(e.sprungVorgemerkt=(f&pi.Touch?L.vormerkenHandy:L.vormerkenPc)+1),p&pi.Schild&&(e.schildVorgemerkt=(f&pi.Touch?L.vormerkenHandy:L.vormerkenPc)+1),p&pi.Angriff&&(e.angriffVorgemerkt=(f&pi.Touch?L.vormerkenHandy:L.vormerkenPc)+1),p&pi.Spezial&&(e.spezialVorgemerkt=(f&pi.Touch?L.vormerkenHandy:L.vormerkenPc)+1),p&(pi.Angriff|pi.Spezial)&&(e.merkX=u,e.merkY=d);let m=pi.Schild|pi.Spezial;e.super>=et.voll&&p&m&&(f&m)===m&&(e.superVorgemerkt=(f&pi.Touch?L.vormerkenHandy:L.vormerkenPc)+1),e.gehalten=f&pi.Angriff?Math.min(e.gehalten+1,1e3):0;let h=d<=-L.runterAb,g=h&&e.angriffVorgemerkt===0&&e.spezialVorgemerkt===0&&e.seitUnten>=0&&e.seitUnten<=(f&pi.Touch?L.tippFensterHandy:L.tippFenster);if(d>-L.tot?e.seitUnten=0:h&&g?e.seitUnten=-1:e.seitUnten>=0&&(e.seitUnten=Math.min(e.seitUnten+1,60)),e.lage===H.Besiegt)return;if(e.starre>0){e.starre--;return}e.lage===H.Getroffen&&e.betaeubt>0?e.kettenZeit=V.kettePause:e.kettenZeit>0&&--e.kettenZeit===0&&(e.kette=0,e.kettenSchlag=-1);let _=e.fliegt,v=e.strahlt;e.fliegt=e.strahlt=0,e.strahlRest>0&&(--e.strahlRest===0||e.strahlEnergie<=0)&&(e.strahlRest=e.strahlEnergie=0,o.push({art:`strahl`,wer:t,was:`ende`})),e.zeit=Math.min(e.zeit+1,1e6),e.superVorgemerkt>0&&e.superVorgemerkt--,e.schutz>0&&e.schutz--,e.wartet>0&&e.wartet--,e.trost>0&&e.trost--,e.griffSperre>0&&e.griffSperre--,e.muedeZeit>0&&--e.muedeZeit===0&&(e.muede=0),e.lage!==H.Schild&&(e.schild=Math.min(e.schild+nt.erholung,nt.voll));let y=(Math.abs(u)>=50?u>0?1:2:0)+(Math.abs(d)>=50?d>0?3:6:0),b=(p&~pi.Touch?1:0)+(y&&y!==e.letzteRichtung?1:0);if(e.letzteRichtung=y,l.beute===t&&e.lage===H.Gehalten){p&(pi.Angriff|pi.Spezial)?l.befreit+=oi.druck:f&pi.Angriff?l.befreit+=+(l.schritt%oi.haelt===0):l.schritt%oi.sinkt===0&&l.befreit>0&&l.befreit--;let n=fi(l,l.beuteZeit);e.x=n.x,e.y=n.y,e.vx=e.vy=0,l.befreit>=oi.voll&&(o.push({art:`drache`,wer:t,was:`befreit`,x:e.x,y:e.y}),ta(l,a));return}if(e.fessel>0){e.fessel=Math.max(0,e.fessel-1-b*xt.ruettelt),e.vx=e.vy=0,e.fessel===0&&(o.push({art:`spuk`,wer:t,was:`handLos`,x:e.x,y:e.y,zahl:0}),e.schutz=Math.max(e.schutz,24),e.angriffVorgemerkt=e.spezialVorgemerkt=e.sprungVorgemerkt=e.schildVorgemerkt=0,U(e,e.boden>=0?H.Stehen:H.Luft));return}if(e.lage===H.Gehalten){let t=s[e.partner];t?t.lage===H.Halten&&(t.halteRest-=b*ot.strampeln):U(e,e.boden>=0?H.Stehen:H.Luft);return}if(e.lage===H.Halten){(function(e,t,n,r,i,a,o){let s=i[e.partner];if(e.vx=0,e.sprungVorgemerkt>0&&e.sprungVorgemerkt--,!s){U(e,H.Stehen);return}if(e.halteRest--,e.stossPause>0&&e.stossPause--,e.zeit<ot.mindestens)return;let c=Math.abs(r)>Math.abs(n);Math.max(Math.abs(n),Math.abs(r))>=L.runterAb?(e.angriff=c?r>0?w.WurfHoch:w.WurfTief:n*e.blick>0?w.WurfVorn:w.WurfZurueck,e.angriffVorgemerkt=0,U(e,H.Werfen),a.push({art:`wurf`,wer:t,angriff:e.angriff})):e.angriffVorgemerkt>0&&e.stossPause===0&&(e.angriffVorgemerkt=0,e.stossPause=ot.stossPause,s.prozent=Math.min(s.prozent+ot.stossSchaden,999),a.push({art:`griffstoss`,wer:e.partner,von:t,schaden:ot.stossSchaden}),aa(o,t,e.partner,ot.stossSchaden,-1,a)),e.angriffVorgemerkt>0&&e.angriffVorgemerkt--})(e,t,u,d,s,o,l);return}if(e.lage===H.Werfen){e.vx=0;let t=a.wuerfe[e.angriff-w.WurfVorn];e.partner<0&&(!t||e.zeit>=t.anlauf+t.ende)&&(e.angriff===w.WurfZurueck&&(e.blick=-e.blick),e.angriff=-1,U(e,H.Stehen));return}if(e.lage===H.Erscheinen){e.vx=0,e.vy=0;let n=l.flutLage?ri(r):null;if(n&&(e.x=wi((n.links+n.rechts)/2+(t%2?700:-700)|0,n.links+400,n.rechts-400)),e.zeit<40)return;e.boden=-1,s.length>1&&(e.schutz=V.schutzNachErscheinen),U(e,H.Luft)}if(e.gerissen>0){(function(e,t,n,r,i,a){if(t.vx=0,t.vy=-F.sog,oo(t,n,!1,r,i,a),t.boden<0)return;let o=Math.min(F.schaden+((t.gerissen-F.weich)*F.jeMeter/1e3|0),F.schadenHoechstens);t.gerissen=0,t.schutz>0||e.phase!==gi.Kampf||la(e,{fern:!0,von:n,auf:n,a:me,schaden:o,richtung:-t.blick,angriff:w.Absturz,x:t.x,y:t.y+300},i,r,a)})(l,e,t,r,a,o);return}let x=be(l);if(x&&e.lage!==H.Haengen&&e.lage!==H.Hochziehen){e.hilflos=e.schnellfall=0,e.seiteFrei=e.luftAusweichenFrei=1,e.doppelsprungFrei=a.luftspruenge,e.kantenGriffe=0;let n=e.lage===H.Stehen||e.lage===H.Gehen||e.lage===H.Rennen;e.boden>=0&&n&&d>=L.runterAb&&e.angriffVorgemerkt===0&&e.spezialVorgemerkt===0&&(Ti(e,F.abheben),o.push({art:`sprung`,wer:t}))}if(e.lage===H.Haengen||e.lage===H.Hochziehen){(function(e,t,n,r,i,a,o){let s=i.plattformen[e.kante>>1];if(!s){eo(e);return}let c=e.kante&1?s.rechts:s.links;if(e.lage===H.Hochziehen){let t=Te.ziehDauer,n=Math.min(e.zeit,t),r=Math.min(n*3,t*2),i=Math.max(0,n*5-t*2);if(e.y=s.oben-a.kante.tiefe+(a.kante.tiefe*r*(t*4-r)/(t*t*4)|0),e.x=c+e.blick*((Te.standInnen+a.kante.abstand)*i/(t*3)|0)-e.blick*a.kante.abstand,n<t)return;e.boden=e.kante>>1,e.kante=-1,e.x=c+e.blick*Te.standInnen,e.y=s.oben,U(e,H.Stehen);return}let l=n*e.blick;l<L.rennenAb&&r<L.runterAb&&r>-L.tot&&(e.kanteBereit=1),e.zeit<Te.mindestens||(e.sprungVorgemerkt>0?(e.kante=-1,e.kanteSperre=Te.sperre,Ti(e,a.sprungKraft),o.push({art:`sprung`,wer:t})):(e.kanteBereit>0||e.zeit>=Te.gehaltenAb)&&(r>=L.runterAb||l>=L.rennenAb)?(e.schutz=Math.max(e.schutz,Te.ziehSchutz-(e.kantenGriffe-1)*Te.ziehSchutzWeniger),U(e,H.Hochziehen),o.push({art:`hochziehen`,wer:t})):(r<=-L.runterAb||l<=-L.rennenAb||e.zeit>=Te.hoechstens)&&(eo(e),o.push({art:`losgelassen`,wer:t})))})(e,t,u,d,r,a,o),e.sprungVorgemerkt>0&&e.sprungVorgemerkt--,e.angriffVorgemerkt>0&&e.angriffVorgemerkt--,e.spezialVorgemerkt=0;return}e.kanteSperre>0&&e.kanteSperre--,function(e,t,n){if(e.boden<0&&e.lage!==H.Angriff)return;let r=Math.abs(t)>=40?t:e.angriffVorgemerkt>0||e.spezialVorgemerkt>0?e.merkX:0;if(Math.abs(r)<40||r*e.blick>0)return;if(e.lage===H.Landen||e.lage===H.Greifen&&e.zeit<=R.griff){e.blick=-e.blick;return}if(e.lage!==H.Angriff||e.angriff===w.Super)return;let i=ua(e,n),a=i??n.angriffe[e.angriff];if(!a||e.boden<0&&!i)return;let o=e.angriff>=w.WuchtSeite&&e.angriff<=w.WuchtTief;if(e.laedt>0||(o?e.zeit*100<=a.anlauf*R.wuchtBis:e.zeit<=a.anlauf-R.vorTreffer)){if(i?.sturm&&e.zeit>=i.sturm[0])return;e.blick=-e.blick;return}if(i||e.boden<0||a.sturz)return;let s=e.zeit-a.anlauf-a.aktiv,c=o||e.angriff===w.Lauf?R.schwer:e.getroffen?R.getroffen:R.daneben;s<=0||s*100<a.ende*c||(e.blick=-e.blick,e.angriff=-1,e.ladung=0,e.vx=e.vx/2|0,U(e,H.Stehen))}(e,u,a);let S=Math.abs(u)<40&&Math.abs(d)<L.runterAb,C=S?e.merkX:u,T=S?e.merkY:d,E=e.boden>=0?e.lage===H.Stehen||e.lage===H.Gehen||e.lage===H.Rennen||e.lage===H.Wenden||e.lage===H.Landen&&e.zeit>=e.landeDauer:e.lage===H.Luft&&e.hilflos===0,D=e.zeit<=4&&e.hilflos===0&&(e.lage===H.LuftAusweichen||e.lage===H.Angriff&&e.angriff>=w.SpezialStand&&e.angriff!==w.Super);e.superVorgemerkt>0&&(E||D||e.lage===H.Senken||e.lage===H.Schild&&e.betaeubt===0)&&(e.lage===H.LuftAusweichen&&(e.luftAusweichenFrei=1),Math.abs(u)>=40&&(e.blick=u>0?1:-1),e.super=e.superVorgemerkt=e.schildVorgemerkt=e.sprungVorgemerkt=0,e.schnellfall=e.strahlRest=e.strahlEnergie=0,Ta(e,t,w.Super,o));let O=e.boden>=0&&e.sprungVorgemerkt>0&&!(f&pi.Schild)&&(e.sprungVorgemerkt===e.angriffVorgemerkt||e.sprungVorgemerkt===e.spezialVorgemerkt),j=e.boden<0&&e.spezialVorgemerkt>0&&T>=L.runterAb;e.strahlRest>0&&E&&!O&&!j&&e.lage!==H.Angriff&&f&pi.Spezial&&!(f&pi.Schild)&&(Math.abs(C)>=40&&(e.blick=C>0?1:-1),e.angriff=w.Super,e.angriffVorgemerkt=e.spezialVorgemerkt=e.sprungVorgemerkt=e.getroffen=e.laedt=e.ladung=e.schnellfall=e.strahlWinkel=0,U(e,H.Angriff),e.zeit=a.spezial[4].anlauf-tt.bereit);let M=E&&!O&&e.lage!==H.Angriff&&e.spezialVorgemerkt>0?Math.abs(T)>=L.runterAb&&Math.abs(T)>=Math.abs(C)?T>0?w.SpezialHoch:e.boden>=0?w.SpezialTief:w.SpezialSturz:Math.abs(C)<40?w.SpezialStand:e.boden>=0||e.seiteFrei>0?w.SpezialSeite:-1:-1;if(e.boden>=0&&e.lage===H.Angriff&&e.laedt===0&&e.zeit<=3&&e.angriff<=w.Lauf&&p&pi.Schild?no(e,t,0,o):E&&e.lage!==H.Angriff&&e.boden>=0&&e.angriffVorgemerkt>0&&f&pi.Schild?(Math.abs(C)>=40&&(e.blick=C>0?1:-1),no(e,t,0,o)):E&&e.lage!==H.Angriff&&e.boden>=0&&e.sprungVorgemerkt===0&&f&pi.Schild?(e.schildVorgemerkt=0,e.stickFrei=0,e.betaeubt=0,e.schutz=0,U(e,H.Schild),o.push({art:`schild`,wer:t})):M>=0?(Math.abs(C)>=40&&(e.blick=C>0?1:-1),M===w.SpezialSeite&&e.boden<0&&(e.seiteFrei=0),Ta(e,t,M,o)):E&&!O&&e.lage!==H.Angriff&&e.angriffVorgemerkt>0&&(e.boden>=0&&C*e.blick<=-40&&(e.blick=-e.blick,e.vx*e.blick<0&&(e.vx=e.vx/3|0)),Ta(e,t,function(e,t,n,r){if(n>=L.runterAb&&Math.abs(n)>=Math.abs(t))return e.boden>=0?w.Hoch:w.LuftHoch;if(n<=-L.runterAb&&Math.abs(n)>=Math.abs(t))return e.boden>=0?w.Tief:w.LuftTief;let i=t*e.blick;return e.boden<0?i>=40?w.LuftVorn:i<=-40?w.LuftHinten:w.LuftNeutral:Math.abs(t)<40?w.Leicht:function(e,t){if(e.lage!==H.Rennen)return!1;let n=e.vx*e.blick,r=we.renntempo*t/100|0;return r>we.laufAb?n>we.laufAb:n>=r&&e.zeit>=we.laufAnlauf}(e,r)?w.Lauf:w.Seite}(e,C,T,a.lauftempo),o)),E&&e.lage===H.Luft&&e.schildVorgemerkt>0&&e.luftAusweichenFrei>0&&e.hilflos===0){e.luftAusweichenFrei=0,e.schildVorgemerkt=0;let n=Math.max(Math.abs(u),Math.abs(d));if(e.weichtAus=+(n>=50),e.weichtAus){let t=Math.abs(u)>=50&&Math.abs(d)>=50?at.luftTempo*71/100|0:at.luftTempo;e.vx=t*u/n|0,e.vy=t*d/n|0}e.schnellfall=0,to(e),U(e,H.LuftAusweichen),o.push({art:`ausweichen`,wer:t,luft:!0})}if(e.lage===H.Schild||e.lage===H.Senken)(function(e,t,n,r,i,a){if(e.vx=Ci(e.vx,0,9),e.lage===H.Senken){e.zeit>=nt.senken&&U(e,H.Stehen);return}if(e.schild-=nt.schwund,e.schild<=0){va(e,t,a);return}let o=Math.abs(n)>=L.rennenAb;!o&&!r&&(e.stickFrei=1),e.betaeubt>0?e.betaeubt--:e.angriffVorgemerkt>0?(Math.abs(n)>=40&&(e.blick=n>0?1:-1),no(e,t,e.zeit<=3?0:ot.ausSchild,a)):e.sprungVorgemerkt>0?(e.sprungVorgemerkt=0,U(e,H.Absprung)):(o||r)&&(e.stickFrei>0||e.zeit>=nt.gehaltenAb)?(to(e),e.weichtAus=o?n>0?1:-1:0,e.vx=0,U(e,o?H.Rolle:H.Ausweichen),a.push({art:`ausweichen`,wer:t,luft:!1})):!(i&pi.Schild)&&e.zeit>=3&&U(e,H.Senken)})(e,t,u,h,f,o);else if(e.lage===H.Benommen)e.vx=Ci(e.vx,0,6),e.betaeubt-=1+b*6,e.betaeubt<=0&&(e.betaeubt=0,U(e,H.Stehen));else if(ma(e))e.vx=e.lage===H.Rolle&&e.zeit>=at.rollVon&&e.zeit<at.rollBis?e.weichtAus*at.rollTempo:Ci(e.vx,0,40),e.zeit>=ha(e).dauer&&(e.lage===H.Rolle&&e.weichtAus===e.blick&&(e.blick=-e.blick),U(e,H.Stehen));else if(e.lage===H.LuftAusweichen)e.weichtAus&&e.zeit<20?(e.vx=Ci(e.vx,0,6),e.vy=Ci(e.vy,0,8)):x?ao(e,u,d,f,a):ro(e,t,u,!1,a,o),e.zeit>=ha(e).dauer&&U(e,H.Luft);else if(e.lage===H.Greifen)e.vx=Ci(e.vx,0,7),e.zeit>=ot.dauer&&U(e,H.Stehen);else if(e.lage===H.Angriff){let n=e.angriff;(function(e,t,n,r,i){let a=ua(e,r)??r.angriffe[e.angriff];if(!a){e.angriff=-1,U(e,e.boden>=0?H.Stehen:H.Luft);return}if(a.sturz&&function(e,t,n,r,i,a){let o=n.anlauf+n.aktiv;if(e.boden<0&&e.zeit>n.anlauf&&e.zeit<=o)return e.y<-900?(e.angriff=-1,e.vy=-i.fallTempo,U(e,H.Luft)):e.zeit===o&&(e.zeit=o-1),!0;if(e.versteckt>0){let n=r.taucht-e.versteckt>=rt.mindestens&&(e.angriffVorgemerkt>0||e.spezialVorgemerkt>0||e.sprungVorgemerkt>0);if(e.versteckt=e.boden<0?0:Math.min(e.versteckt-1,n?rt.warnung:rt.laengstens),e.angriffVorgemerkt=e.spezialVorgemerkt=e.sprungVorgemerkt=0,e.versteckt>0)return e.zeit=o,!0;e.getroffen=0,a.push({art:`auftauchen`,wer:t,x:e.x,y:e.y})}if(r.heilt&&e.zeit===o+it.nach&&e.boden>=0&&e.trost===0){let n=Math.min(r.heilt,e.prozent);e.prozent-=n,e.amEnde===1&&e.prozent<i.rauswurfAb&&(e.amEnde=0),e.trost=it.pause,a.push({art:`heilung`,wer:t,menge:n})}return!1}(e,t,a,a.sturz,r,i))return;let o=ua(e,r)?.halten;o&&e.zeit===8&&n&pi.Spezial&&e.ladung<o?(e.ladung++===0&&i.push({art:`laden`,wer:t}),e.zeit=7):e.laedt>0?(e.zeit=0,e.ladung++,(!(n&pi.Angriff)||e.ladung>=V.ladenHoechstens)&&(e.laedt=0,i.push({art:`schlag`,wer:t,angriff:e.angriff}))):e.boden>=0&&e.gehalten>=V.haltenAb&&e.angriff<=w.Lauf&&e.angriff!==w.Nachschlag?(e.angriff=e.angriff===w.Hoch?w.WuchtHoch:e.angriff===w.Tief?w.WuchtTief:w.WuchtSeite,e.getroffen=0,e.laedt=1,e.ladung=0,e.zeit=0,i.push({art:`laden`,wer:t})):(e.boden>=0&&e.gehalten>0&&e.gehalten<V.haltenAb&&e.zeit>=a.anlauf&&e.zeit<=a.anlauf+1&&e.angriff<=w.Lauf&&e.angriff!==w.Nachschlag&&e.getroffen===0&&(e.zeit=a.anlauf),e.angriff===w.Leicht&&e.zeit>a.anlauf+a.aktiv&&e.angriffVorgemerkt>0&&!Ea(e)?Ta(e,t,w.Nachschlag,i):(e.boden>=0&&a.schub&&e.zeit===a.anlauf&&(e.vx+=e.blick*a.schub),e.zeit>a.anlauf+a.aktiv+a.ende&&(e.angriff===w.SpezialHoch&&e.boden<0&&(e.hilflos=1),e.angriff=-1,e.ladung=0,e.zielGross=0,U(e,e.boden>=0?H.Stehen:H.Luft))))})(e,t,f,a,o),e.boden>=0?e.vx=Ci(e.vx,0,n===w.Lauf?4:we.bremse):x?ao(e,u,d,0,a):(ro(e,t,u,g&&n<w.SpezialStand&&!_,a,o),n<=w.SpezialStand&&!da(e,a)&&io(e,t,d,f,_,a,o));let r=da(e,a);if(r&&e.boden<0&&e.zeit<=r.anlauf+r.aktiv){let t=e.zeit>r.anlauf;e.schnellfall=e.hilflos=0,e.vx=t?0:e.vx*3/4|0,e.vy=t?-r.sturz.tempo:e.zeit<5?45:0}e.versteckt>0&&(e.vx=rt.tempo*u/100|0,Math.abs(u)>=40&&(e.blick=u>0?1:-1)),e.lage===H.Angriff&&(function(e,t,n,r,i,a,o,s){let c=ua(e,a);c&&(c.wirft!==void 0&&e.zeit===c.anlauf+1&&ct(o,t,c.wirft,s),c.wellen!==void 0&&e.boden>=0&&e.zeit===c.anlauf+c.aktiv+1&&(ct(o,t,c.wellen,s,e.blick),ct(o,t,c.wellen,s,-e.blick)),c.reitet&&ba(e,t,n,r,c.reitet,i,a,be(o),s),c.kontert&&e.zeit<c.kontert[1]&&(e.wartet=2),c.kontert&&e.zeit===c.kontert[3]&&(e.zeit=c.anlauf+c.aktiv+c.ende),c.ritter&&e.zeit===c.anlauf+1&&function(e,t,n,r){let i=e.kaempfer[t];if(i){for(let r=0;r<n;r++){let a=r===n-1?k.Koenig:k.Ritter,o=A[a];e.geschosse.push({art:a,wer:t,x:i.x+i.blick*o.start[0],y:i.y+o.start[1]+(r===n-1?0:I.hoehe[r%I.hoehe.length]),vx:i.blick*o.vx,vy:0,zeit:-r*I.abstand,staerke:100,liegt:-1,gross:100,getroffen:0})}r.push({art:`geworfen`,wer:t,was:k.Ritter})}}(o,t,c.ritter,s),c.lawine&&e.zeit===c.anlauf+1&&function(e,t,n,r){let i=e.kaempfer[t],a=A[k.Hagel],o=A[k.Schornstein];if(!i)return;let s=(n,r,a,o)=>e.geschosse.push({art:n,wer:t,x:i.x+i.blick*r,y:Math.max(0,i.y)+a,vx:i.blick*o.vx,vy:o.vy,zeit:0,staerke:100,liegt:-1,gross:100,getroffen:0}),c=4200;e.kaempfer.forEach((n,r)=>{let a=(n.x-i.x)*i.blick;n.leben>0&&!_i(e,r,t)&&a>600&&a<9e3&&(c===4200||a<c)&&(c=a)});for(let e=0;e<n;e++)s(k.Hagel,c-700+((e*5%n*2-n)*3e3/n|0),a.start[1]+e*1e3,a);s(k.Schornstein,c,o.start[1]+(n+1)*1e3,o),r.push({art:`geworfen`,wer:t,was:k.Hagel})}(o,t,c.lawine,s),c.steht&&e.zeit<=c.steht&&(e.vx=e.vy=0),c.hub&&(e.zeit<c.hub[0]&&e.boden<0&&(e.vy=Math.max(e.vy,-45)),e.zeit===c.hub[0]&&(Math.abs(n)>=40&&(e.blick=n>0?1:-1),e.boden=-1,e.gnade=0,e.schnellfall=0,e.doppelsprungFrei=0,e.vy=c.hub[1],e.vx=Math.abs(n)>=40?e.blick*c.hub[2]:0,s.push({art:`hub`,wer:t}))),c.sturm&&e.zeit>=c.sturm[0]&&e.zeit<=c.sturm[1]&&(e.vx=e.blick*c.sturm[2],e.boden<0&&(e.vy=Ci(e.vy,-25,45))))}(e,t,u,d,p,a,l,o),ua(e,a)?.strahl&&function(e,t,n,r,i,a,o){e.zeit<a?e.strahlRest===0&&(e.vx=e.vy=0):(e.strahlRest===0&&e.zeit===a&&e.strahlEnergie===0&&(e.strahlRest=tt.dauer,e.strahlEnergie=tt.energie,e.strahlWinkel=0,o.push({art:`strahl`,wer:t,was:`bereit`})),!(r&pi.Spezial)||e.strahlEnergie<=0||e.strahlRest===0?(e.angriff=-1,U(e,e.boden>=0?H.Stehen:H.Luft)):(e.zeit=a,e.strahlt=1,e.strahlEnergie--,i||o.push({art:`strahl`,wer:t,was:`an`}),e.strahlWinkel=wi(e.strahlWinkel+(n>=40?tt.schwenk:n<=-40?-tt.schwenk:0),-tt.winkel,tt.winkel),e.schnellfall=0,e.boden>=0?e.vx=Ci(e.vx,-e.blick*tt.rueck,tt.schub):(e.vx=Ci(e.vx,-e.blick*tt.rueckLuft,tt.schub),e.vy=Ci(e.vy,tt.sinkt-e.strahlWinkel,tt.schub))))}(e,t,d,f,v,ua(e,a).anlauf,o))}else e.lage===H.Getroffen&&e.amEnde===2?e.betaeubt=2:e.lage===H.Getroffen?(--e.betaeubt<=0&&(e.betaeubt=0,e.taumelt=0,U(e,e.boden>=0?H.Stehen:H.Luft)),e.boden>=0?e.vx=Ci(e.vx,0,7):(e.gebannt&&(u=0),e.vx=(u!==0&&e.vx*u>=0&&Math.abs(e.vx)<V.lenkTempo?e.vx:Ci(e.vx,0,V.flugBremse))+(u*V.lenken/100|0),x?(e.vx=Ci(e.vx,0,F.bremse-V.flugBremse),e.vy=Ci(e.vy,0,F.bremse)+(e.gebannt?0:d*V.lenken/100|0)):e.vy=Math.max(e.vy-a.schwerkraft,-a.fallTempo))):e.lage===H.Liegen?(e.vx=Ci(e.vx,0,6),e.zeit>=V.liegen&&(e.schutz=V.schutzNachLiegen,U(e,H.Stehen))):e.lage===H.Sieg?e.vx=0:e.boden>=0?(function(e,t,n,r,i,a,o,s){e.doppelsprungFrei=o.luftspruenge,e.luftAusweichenFrei=1,e.kantenGriffe=0,e.seiteFrei=1,e.hilflos=0,o.flug&&(e.flugWeg=Math.max(0,e.flugWeg-o.flug.laedt)),e.gnade=L.kantenGnade;let c=n>0?1:n<0?-1:0,l=n>=L.rennenAb||n<=-L.rennenAb,u=we.renntempo*o.lauftempo/100|0;if(e.lage===H.Absprung){e.zeit>=o.absprungDauer&&(Ti(e,i&pi.Springen?o.sprungKraft:o.kleinerSprungKraft),e.vx=wi(e.vx,-o.luftTempo,o.luftTempo),c!==0&&(e.vx=wi(e.vx+c*(o.luftTempo*22/100|0),-o.luftTempo,o.luftTempo)),s.push({art:`sprung`,wer:t}));return}if(r&&a.plattformen[e.boden]?.durchlaessig){e.boden=-1,e.durchfallen=12,e.gnade=0,e.vy=-60,U(e,H.Luft),s.push({art:`durchfall`,wer:t});return}if(e.lage===H.Landen&&e.zeit<e.landeDauer){e.vx=Ci(e.vx,0,we.bremse>>1);return}if(e.sprungVorgemerkt>0){e.sprungVorgemerkt=0,c!==0&&(e.blick=c),U(e,H.Absprung);return}if(e.lage===H.Wenden){if(e.vx=Ci(e.vx,0,we.wendeBremse),e.zeit<we.wendeDauer)return;U(e,H.Stehen)}if(c===0){e.vx=Ci(e.vx,0,we.bremse),e.lage!==H.Stehen&&U(e,H.Stehen);return}let d=e.vx*c<-70;if(l&&d)e.blick=c,U(e,H.Wenden),s.push({art:`wende`,wer:t});else if(e.blick=c,l)e.lage!==H.Rennen&&(e.vx*c<we.antritt&&(e.vx=c*we.antritt,s.push({art:`antritt`,wer:t})),U(e,H.Rennen)),e.vx=Ci(e.vx,c*u,we.beschleunigung);else{e.lage!==H.Gehen&&U(e,H.Gehen);let t=wi(n*c,0,L.rennenAb),r=we.gehtempo*o.lauftempo*t/(100*L.rennenAb)|0;e.vx=Ci(e.vx,c*r,we.beschleunigung)}}(e,t,u,g,f,r,a,o),x&&e.boden<0&&(e.vy=Math.min(e.vy,F.abheben))):x?(e.gnade=0,e.durchfallen>0&&e.durchfallen--,e.sprungVorgemerkt>0&&(e.sprungVorgemerkt=0,e.vy=Math.max(e.vy,F.abheben)),ao(e,u,d,f,a)):(function(e,t,n,r,i,a){e.gnade>0&&e.gnade--,e.durchfallen>0&&e.durchfallen--,e.sprungVorgemerkt>0&&e.hilflos===0&&(e.gnade>0?(Ti(e,i.sprungKraft),a.push({art:`sprung`,wer:t})):e.doppelsprungFrei>0&&(e.doppelsprungFrei--,Ti(e,i.doppelsprungKraft),e.vx=n===0?e.vx/2|0:i.luftTempo*n/100|0,n!==0&&(e.blick=n>0?1:-1),a.push({art:`doppelsprung`,wer:t}))),ro(e,t,n,r,i,a)}(e,t,u,g&&!_,a,o),io(e,t,d,f,_,a,o));e.sprungVorgemerkt>0&&e.sprungVorgemerkt--;let N=e.lage===H.Angriff&&e.boden>=0&&Ea(e);e.angriffVorgemerkt>+!!N&&e.angriffVorgemerkt--,e.schildVorgemerkt>0&&e.schildVorgemerkt--,e.spezialVorgemerkt>+!!N&&e.spezialVorgemerkt--,e.lage===H.Getroffen&&e.amEnde===2?(e.x+=e.vx,e.y+=e.vy):oo(e,t,h&&!x&&e.lage!==H.Getroffen,r,a,o,function(e,t,n){let r=fr(t);if(r)return e.versteckt>0||e.kante>=0||fa(e,n)?0:r*(e.boden<0?rr.luft:e.lage===H.Schild||e.lage===H.Liegen?rr.schild:rr.boden)/1e3|0;let i=oa(t);return!i||e.versteckt>0||fa(e,n)||e.lage===H.Angriff&&e.zeit<=(ua(e,n)?.steht??-1)?0:i*(e.boden<0?z.luft:e.lage===H.Schild||e.lage===H.Liegen?z.schild:z.boden)*2/(100+Math.max(n.gewicht,z.leichteste))|0}(e,l,a)),x||function(e,t,n,r,i,a,o,s){if(!(!(e.lage===H.Luft||e.lage===H.Angriff&&e.angriff===w.SpezialHoch&&e.doppelsprungFrei===0&&e.vy<0||e.lage===H.LuftAusweichen&&!ga(e))||e.kantenGriffe>=Te.griffeHoechstens||e.boden>=0||e.kanteSperre>0||r||e.vy>Te.steigtHoechstens))for(let r=0;r<i.plattformen.length;r++){let c=i.plattformen[r];if(!c||c.weg)continue;let l=c.oben-e.y;if(!(l<a.kante.oben||l>a.kante.unten))for(let i=0;i<2;i++){if(c.griff?.[i]===!1)continue;let l=i===1?c.rechts:c.links,u=i===1?-1:1,d=(l-e.x)*u;if(d<0||d>Te.griffWeite||n*u<0||e.blick!==u&&n===0)continue;let f=r*2+i;if(!s.some(t=>t!==e&&t.kante===f)){e.kante=f,e.kanteBereit=0,e.x=l-u*a.kante.abstand,e.y=c.oben-a.kante.tiefe,e.vx=0,e.vy=0,e.blick=u,e.doppelsprungFrei=a.luftspruenge,e.schnellfall=0,e.durchfallen=0,e.gnade=0,e.luftAusweichenFrei=1,e.schutz=Math.max(e.schutz,V.schutzAnKante-e.kantenGriffe*6),e.kantenGriffe++,a.flug&&(e.flugWeg=Math.min(e.flugWeg,a.flug.voll>>1)),e.seiteFrei=1,e.hilflos=0,e.angriff=-1,U(e,H.Haengen),o.push({art:`kante`,wer:t,x:l,y:c.oben});return}}}}(e,t,u,h,r,a,o,s);let ee=r.grenze,P=l.phase===gi.Kampf&&e.lage!==H.Erscheinen&&e.amEnde!==2&&ca(l,r,e,yr.ertrinkt);if(P&&o.push({art:`platsch`,wer:t,x:e.x,y:ai(l,e.x)}),P||e.x<ee.links||e.x>ee.rechts||e.y<ee.unten||e.y>ee.oben){ya(e,s),o.push({art:`hinaus`,wer:t,x:e.x,y:e.y});let n=e.letzteTasten,l=s.length>1,u=l?e.leben-1:e.leben;if(Object.assign(e,vi(r),{leben:u,x:r.burg?s.length>2?c(t,s.length):l&&t%2?3600:-3600:r.mond?s.length>2?i(t,s.length):l&&t%2?2600:-2600:s.length>2?r.schiff?-3e3+6e3*t/(s.length-1)|0:r.dreht?-3600+7200*t/(s.length-1)|0:-5400+10800*t/(s.length-1)|0:l?t%2?1500:-1500:0,blick:l&&t%2?-1:1,y:r.erscheint,boden:-1,lage:H.Erscheinen,letzteTasten:n,super:e.super,doppelsprungFrei:a.luftspruenge}),u<=0){e.lage=H.Besiegt;return}o.push({art:`erscheinen`,wer:t})}}(n,l,s&&t[l]||d,o,u,a,e.kaempfer,e)}),e.phase===gi.Kampf&&function(e,t,n,r){e.kaempfer.forEach((i,a)=>{if(!i.strahlt||i.starre>0||i.strahlEnergie%tt.takt)return;let o=ut(i,n);e.kaempfer.forEach((s,c)=>{let l=t[c]??t[0];if(!l||_i(e,c,a)||ga(s))return;let u=(s.x-i.x)*i.blick-tt.start[0],d=st(u,0,o);if(u<-tt.start[0]||u-l.halbeBreite>o)return;let f=i.y+tt.start[1]+(d*i.strahlWinkel/100|0);if(f+tt.halb<Ca(s)||f-tt.halb>Ca(s)+pa(s,l))return;let p=s.lage===H.Angriff?ua(s,l):void 0;if(p?.spiegelt&&s.zeit>=p.spiegelt[0]&&s.zeit<=p.spiegelt[1]){r.push({art:`gespiegelt`,wer:c,x:s.x-i.blick*300,y:f});return}let m={fern:!0,von:a,auf:c,a:tt,schaden:tt.schaden,richtung:i.blick,angriff:w.Super,x:s.x,y:f};_a(s,i,m,r)||la(e,m,l,n,r)})})}(e,r,o,a),e.geschosse.length&&function(e,t,n,r,i){let a=[];for(let o of e.geschosse){let s=A[o.art];if(!s)continue;if(o.zeit++,o.zeit<=0){a.push(o);continue}s.waechst&&(o.gross+=s.waechst);let c=s.halb*o.gross/100|0,l=o.y;o.liegt<0&&(o.x+=o.vx,o.y+=o.vy,be(e)&&o.art!==k.Hagel&&o.art!==k.Schornstein||(o.vy-=s.schwerkraft));let u=+(o.zeit>=s.dauer);if(o.liegt<0&&s.schwerkraft&&n.plattformen.forEach((e,t)=>{let n=s.liegt?0:c,r=f(e,o.x);u||o.x<e.links||o.x>e.rechts||l-n<e.oben||o.y-n>r||o.vy>0||(o.y=r+n,s.liegt?(o.liegt=t,o.vx=0):u=2)}),!u&&!s.schwerkraft)for(let e of n.plattformen)e.profil&&o.x>e.links&&o.x<e.rechts&&o.y>=e.oben&&(o.y=Math.max(o.y,f(e,o.x)+420));if(!u&&s.amBoden&&!n.plattformen.some(e=>!e.weg&&o.x>=e.links&&o.x<=e.rechts&&Math.abs(f(e,o.x)+s.start[1]-o.y)<500)&&(u=1),!u&&o.liegt<0)for(let e of n.plattformen)!e.durchlaessig&&o.y<e.oben-100&&o.x>e.links&&o.x<e.rechts&&(u=2);!u&&i&&o.zeit>2&&!s.fest&&e.kaempfer.forEach((n,r)=>{let i=t[r]??t[0];if(u||_i(e,r,o.wer)||!i||n.lage!==H.Angriff||n.laedt>0||n.starre>0)return;let a=n.angriff>=w.SpezialStand?ua(n,i):i.angriffe[n.angriff];if(!a||a.schaden===0||n.zeit<=a.anlauf||n.zeit>a.anlauf+a.aktiv||!s.liegt&&`spiegelt`in a&&a.spiegelt)return;let l=n.x+(n.blick>0?a.kasten[0]:-a.kasten[1]),d=n.x+(n.blick>0?a.kasten[1]:-a.kasten[0]);lt(o,c,l,d,n.y+a.kasten[2],n.y+a.kasten[3])&&(u=2)}),!u&&i&&o.zeit>(s.scharfAb??0)&&e.kaempfer.forEach((i,a)=>{let l=t[a]??t[0];if(u||s.durch&&o.getroffen&1<<a||_i(e,a,o.wer)||!l||ga(i)||!lt(o,c,i.x-l.halbeBreite,i.x+l.halbeBreite,Ca(i),Ca(i)+pa(i,l)))return;let d=s.schaden*o.staerke/100|0,f=i.lage===H.Angriff?ua(i,l):void 0;if(f?.spiegelt&&!s.liegt&&!s.fest&&i.zeit>=f.spiegelt[0]&&i.zeit<=f.spiegelt[1]){o.wer=a,o.vx=-o.vx*13/10|0,o.vx*i.blick<0&&(i.blick=-i.blick),o.vy=s.schwerkraft?70:0,o.staerke=Math.min(o.staerke*13/10|0,300),o.zeit=0,r.push({art:`gespiegelt`,wer:a,x:o.x,y:o.y});return}s.durch?o.getroffen|=1<<a:u=3;let p={von:o.wer,auf:a,a:o.staerke<100?{...s,wachs:s.wachs*o.staerke/100|0}:s,schaden:d,richtung:s.liegt?i.x>=o.x?1:-1:o.vx<0?-1:1,angriff:s.schlag,x:s.liegt?o.x+i.x>>1:o.x,y:s.liegt?o.y+500:o.y,fern:!0},m=e.kaempfer[o.wer];m&&!_a(i,m,p,r)&&la(e,p,l,n,r)});let d=n.grenze;((o.x<d.links||o.x>d.rechts)&&(!s.durch||o.x*o.vx>0)||o.y<d.unten)&&(u=1),u?r.push({art:`geschossEnde`,wer:o.wer,was:o.art,x:o.x,y:o.y,wie:u}):a.push(o)}e.geschosse=a}(e,r,o,a,s),function(e,t,n,r,i){e.kaempfer.forEach((a,o)=>{if(a.lage!==H.Angriff||a.zielGross===0||a.starre>0)return;let s=a.zielRest===0,c=Sa(a),l=a.y+c,u=s?c*Ee.welle/100|0:c,d=100-((100-Ee.schwaechster)*Math.max(0,a.zielGross-Ee.kleinster)/(Ee.groesster-Ee.kleinster)|0),f=s?Ee.platzt:Ee.rollt,p={...f,wachs:f.wachs*d/100|0};(s||a.zielRest%Ee.takt===0)&&(a.getroffen=0);let m=a.zielX<0?-1:1;s&&wa(a,o,r),i&&(s||a.zielGross>=Ee.kleinster)&&e.kaempfer.forEach((i,h)=>{let g=t[h]??t[0],_=Ca(i);if(!g||a.getroffen&1<<h||_i(e,h,o)||ga(i)||!s&&_>a.y+(c*3>>1))return;let v=wi(a.x,i.x-g.halbeBreite,i.x+g.halbeBreite)-a.x,y=wi(l,_,_+pa(i,g))-l;if(v*v+y*y>u*u)return;a.getroffen|=1<<h;let b={fern:!0,von:o,auf:h,a:p,schaden:f.schaden*d/100|0,richtung:s?i.x>=a.x?1:-1:m,angriff:w.Super,x:a.x+v,y:l+y};_a(i,a,b,r)||la(e,b,g,n,r)}),s&&(a.vy=210)})}(e,r,o,a,s),e.kaempfer.length>1){if(function(e,t){for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n],a=e[r];if(i.boden<0||i.boden!==a.boden||i.partner>=0||a.partner>=0||ma(i)||ma(a)||i.versteckt>0||a.versteckt>0||xa(i)||xa(a)||i.starre>0||a.starre>0)continue;let o=a.x-i.x,s=V.abstand-Math.abs(o);if(s<=0)continue;let c=Math.min(40,s+1>>1)*(o===0?n%2?-1:1:o>0?1:-1),l=t.plattformen[i.boden];i.x=wi(i.x-c,l.links,l.rechts),a.x=wi(a.x+c,l.links,l.rechts)}}(e.kaempfer,o),s){(function(e,t,n,r){let i=e.kaempfer,a=[];i.forEach((n,r)=>{if(n.lage!==H.Angriff||n.laedt>0||n.starre>0||n.versteckt>0)return;let o=t[r]??t[0],s=o&&ua(n,o),c=s??o?.angriffe[n.angriff],l=s?.folge?n.zeit-s.anlauf-1:0,u=!s?.folge||l>=s.aktiv-(s.aktiv%s.folge.alle||s.folge.alle);s?.folge&&l%s.folge.alle===0&&(n.getroffen=0);let d=c?.sturz&&n.zeit>c.anlauf+c.aktiv?c.sturz.aufprall:void 0,f=c&&d?{...c,...d,anlauf:c.anlauf+c.aktiv,aktiv:3}:c&&s?.folge&&!u?{...c,...s.folge}:c;if(!f||f.schaden===0||n.zeit<=f.anlauf||n.zeit>f.anlauf+f.aktiv)return;let p=n.x+(n.blick>0?f.kasten[0]:-f.kasten[1]),m=n.x+(n.blick>0?f.kasten[1]:-f.kasten[0]),h=n.y+f.kasten[2],g=n.y+f.kasten[3];i.forEach((i,o)=>{let c=1<<o;if(_i(e,o,r)||n.getroffen&c||ga(i))return;let l=t[o]??t[0];if(!l||i.x+l.halbeBreite<p||i.x-l.halbeBreite>m||Ca(i)+pa(i,l)<h||Ca(i)>g)return;n.getroffen|=c;let u=f.schaden+(f.schaden*V.ladeBonus*n.ladung/(100*V.ladenHoechstens)|0),d=f.beidseitig?i.x===n.x?n.blick:i.x>n.x?1:-1:n.blick;a.push({fern:!!s?.folge,von:r,auf:o,a:f,schaden:u,richtung:d,angriff:n.angriff,x:Math.max(p,i.x-l.halbeBreite)+Math.min(m,i.x+l.halbeBreite)>>1,y:Math.max(h,Ca(i))+Math.min(g,Ca(i)+l.hoehe)>>1})})});for(let o of a)_a(i[o.auf],i[o.von],o,r)||la(e,o,t[o.auf]??t[0],n,r)})(e,r,o,a),function(e,t,n,r){let i=e.kaempfer,a=[];i.forEach((n,r)=>{if(n.lage!==H.Greifen||n.starre>0||n.zeit<=ot.anlauf||n.zeit>ot.anlauf+ot.aktiv)return;let[o,s,c,l]=ot.kasten,u=n.x+(n.blick>0?o:-s),d=n.x+(n.blick>0?s:-o);i.forEach((i,o)=>{let s=t[o]??t[0];_i(e,o,r)||!s||i.boden!==n.boden||i.boden<0||i.griffSperre>0||i.partner>=0||ga(i)||xa(i)||i.lage===H.Getroffen||i.x+s.halbeBreite<u||i.x-s.halbeBreite>d||i.y+s.hoehe<n.y+c||i.y>n.y+l||a.push([n,r,i,o])})});let o=a.filter(([,e,,t],n)=>a.some(([,r,,i],a)=>n!==a&&(r===t||i===e||i===t||r===e)));if(o.length)for(let[e]of o)e.vx=-e.blick*90,e.landeDauer=16,U(e,H.Landen);for(let[e,t,n,i]of a.filter(e=>!o.includes(e)))e.partner=i,n.partner=t,e.vx=n.vx=n.vy=0,e.halteRest=Math.min(ot.haltenGrund+(n.prozent*ot.haltenJeProzent/100|0),ot.haltenHoechstens),e.stossPause=ot.stossPause,e.angriffVorgemerkt=0,n.angriff=-1,n.laedt=n.ladung=n.betaeubt=0,n.sprungVorgemerkt=n.angriffVorgemerkt=n.schildVorgemerkt=0,n.blick=-e.blick,U(e,H.Halten),U(n,H.Gehalten),r.push({art:`gepackt`,wer:i,von:t});i.forEach((a,o)=>{let s=i[a.partner];if(!s||a.lage!==H.Halten&&a.lage!==H.Werfen)return;let c=n.plattformen[a.boden];if(!c){ya(a,i);return}if(a.lage===H.Halten){if(a.x=wi(a.x,c.links+(a.blick<0?ot.abstand:0),c.rechts-(a.blick>0?ot.abstand:0)),s.x=a.x+a.blick*ot.abstand,s.y=a.y,a.halteRest>0)return;ya(a,i);for(let e of[a,s])e.griffSperre=ot.sperre,e.vx=-e.blick*100,e.landeDauer=14,U(e,H.Landen);r.push({art:`losgerissen`,wer:i.indexOf(s),von:o});return}let l=(t[o]??t[0]).wuerfe[a.angriff-w.WurfVorn];if(!l){ya(a,i);return}let u=l.anlauf,d=Math.min(a.zeit,u),f=u*u,p=(u-d)*(u-2*d),m=4*d*(u-d),h=d*(2*d-u);if(s.boden=-1,s.x=a.x+a.blick*((ot.abstand*p+l.bahn[0]*m+l.bahn[2]*h)/f|0),s.y=a.y+Math.max(0,(l.bahn[1]*m+l.bahn[3]*h)/f|0),a.zeit<u)return;let g=a.partner;a.partner=s.partner=-1,s.griffSperre=ot.sperre,la(e,{von:o,auf:g,a:l,schaden:l.schaden,richtung:a.blick,angriff:a.angriff,x:s.x,y:s.y+900},t[g]??t[0],n,r)})}(e,r,o,a),function(e,t,n,r){let i=n.plattformen[0];if(!(e.blitzRest<=0||!i)){if(--e.blitzRest===B.warnung){let t=e.kaempfer.filter(e=>e.leben>0),n=e.zufall>>>5,a=n&1?t[(n>>>1)%t.length]:void 0,o=i.rechts-500;e.blitzX=wi(a?a.x:(n>>>3)%(o*2)-o,-o,o),r.push({art:`blitz`,wer:-1,was:1,x:e.blitzX})}e.blitzRest>0||(r.push({art:`blitz`,wer:-1,was:2,x:e.blitzX}),e.kaempfer.forEach((i,a)=>{let o=t[a]??t[0];if(!o||ga(i)||i.y<-600||Math.abs(i.x-e.blitzX)>B.halb+o.halbeBreite)return;let s={fern:!0,von:a,auf:a,a:B,schaden:B.schaden,richtung:i.x>=e.blitzX?1:-1,angriff:w.Blitz,x:i.x,y:i.y+1e3};_a(i,i,s,r)||la(e,s,o,n,r)}),e.blitzRest=e.windRest>B.takt?B.takt:0)}}(e,r,o,a),e.brocken.length&&function(e,t,n,r){for(let i of e.brocken){let a=fe[i.art];i.warte>0||!a||e.kaempfer.forEach((o,s)=>{let c=t[s]??t[0];if(!c||i.getroffen&1<<s||o.leben<=0||o.gerissen||o.amEnde===2||ga(o))return;let l=Math.max(0,Math.abs(o.x-i.x)-c.halbeBreite),u=Math.max(0,o.y-i.y,i.y-o.y-pa(o,c));if(l*l+u*u>a.halb*a.halb)return;if(xa(o)){i.getroffen=1<<s,i.vx=-i.vx,i.vy=60,r.push({art:`panzer`,wer:s,von:s,x:i.x,y:i.y,schaden:0});return}i.getroffen|=1<<s;let d={fern:!0,von:s,auf:s,a:pe,schaden:a.schaden,richtung:i.vx>0?1:-1,angriff:w.Brocken,x:o.x+i.x>>1,y:o.y+900+i.y>>1};_a(o,o,d,r)||la(e,d,c,n,r)})}}(e,r,o,a),n.schiff&&(function(e,t,n,r){let i=or(e),a=ur(e);!a||i!==Tn.Startet&&(i!==Tn.Landet||e.ablaufRest<24)||e.kaempfer.forEach((o,s)=>{let c=t[s]??t[0];if(!c||e.jaegerTraf&1<<s||o.leben<=0||o.amEnde===2||ga(o)||Math.abs(o.x-a.x)>er.halb+c.halbeBreite||o.y>a.y+er.hoch-100||o.y+pa(o,c)<a.y+150)return;e.jaegerTraf|=1<<s;let l={fern:!0,von:s,auf:s,a:tr,schaden:i===Tn.Startet?er.schadenStart:er.schadenLandung,richtung:dr(e),angriff:w.Jaeger,x:o.x,y:o.y+900};_a(o,o,l,r)||la(e,l,c,n,r)})}(e,r,o,a),function(e,t,n,r){let i=pr(e);e.kaempfer.forEach((a,o)=>{let s=t[o]??t[0];!s||i===null||a.leben<=0||a.amEnde===2||a.lage===H.Erscheinen||a.versteckt>0||mr(n,e,a.x,a.y+700,i)?a.hitze=Math.max(0,a.hitze-3):(a.hitze=Math.min(a.hitze+1,nr.hoechstens),a.hitze<nr.schonfrist||a.schutz>0||e.schritt%nr.takt||(a.prozent=Math.min(a.prozent+1,999),a.prozent>=s.rauswurfAb&&a.amEnde===0&&(a.amEnde=1),r.push({art:`versengt`,wer:o})))})}(e,r,o,a)),n.burg&&function(e,t,n,r){let i=sn(e),a=e.kaempfer,o=e=>t[e]??t[0];if(e.blumen=e.blumen.map(e=>e>0?e-1:0),!on(e)){e.besetzt>=0&&(r.push({art:`spuk`,wer:e.besetzt,was:`geistFort`,x:0,y:0,zahl:0}),e.besetzt=-1),e.spuren.length&&(e.spuren=[]),e.handAuf=-1,function(e,t,n){let r=e.kaempfer,i=(e,t,r,i)=>n.push({art:`drache`,wer:t,was:e,x:r,y:i});if(e.drache===0){if(!e.windAn||e.drachePause>0&&--e.drachePause>0||!ui(e))return;let t=r.map((e,t)=>t).filter(e=>ea(r[e])&&r[e].boden>=0),n=t.filter(t=>t!==e.dracheWen),a=n.length?n:t;if(!a.length)return;let o=a[(e.zufall>>>7)%a.length],s=r[o];e.drache=1,e.dracheWen=o,e.dracheX=s.x,e.dracheY=s.y,e.dracheSeite=s.x>0?-1:1,e.beute=-1,i(`naht`,o,s.x,s.y);return}e.drache++;let a=r[e.dracheWen],o=e.drache-oi.warnung,s=r[e.beute];if(o<=0)a&&ea(a)&&!di(e)&&(e.dracheX=wi(Ci(e.dracheX,a.x,oi.tempo),-11e3,11e3),a.boden>=0&&(e.dracheY=a.y),e.dracheSeite=e.dracheX>0?-1:1),o===0&&i(`stoesst`,e.dracheWen,e.dracheX,e.dracheY);else{if(s)s.leben<=0||s.lage!==H.Gehalten?e.beute=-1:++e.beuteZeit>=ci(e)?(ta(e,t[e.beute]??t[0]),i(`laesstFallen`,r.indexOf(s),s.x,s.y)):e.beuteZeit%oi.zehrt===0&&Ei(s,e.beute,t[e.beute]??t[0],0,n);else if(o<=oi.greift&&e.beuteZeit===0){let t=-1;r.forEach((n,i)=>{!ea(n)||ga(n)||n.fessel>0||n.amEnde===2||Math.abs(n.x-e.dracheX)>oi.halb||n.y<e.dracheY-oi.unten||n.y>e.dracheY+oi.oben||(t<0||Math.abs(n.x-e.dracheX)<Math.abs(r[t].x-e.dracheX))&&(t=i)});let a=r[t];a?(xa(a)&&wa(a,t,n),ya(a,r),e.dracheX=a.x,e.dracheY=a.y,e.beute=e.dracheWen=t,e.beuteZeit=1,e.befreit=0,a.boden=a.angriff=a.kante=-1,a.vx=a.vy=a.laedt=a.ladung=a.betaeubt=a.taumelt=a.hilflos=a.schnellfall=a.starre=a.zielGross=a.zielRest=0,U(a,H.Gehalten),i(`packt`,t,a.x,a.y)):o===oi.greift&&i(`daneben`,-1,e.dracheX,e.dracheY)}e.drache>=li(e)&&e.beute<0&&(e.drache=e.beuteZeit=0,e.drachePause=si(e))}}(e,t,r),a.forEach((e,t)=>{e.giftig=0,e.boden!==rn.Rosen||!ea(e)||e.partner>=0||(e.schutz<=0&&Ei(e,t,o(t),0,r,Tt.schaden),xa(e)&&wa(e,t,r),e.boden=e.angriff=-1,e.laedt=e.ladung=e.betaeubt=e.taumelt=e.hilflos=e.schnellfall=0,e.vy=Tt.hoch,e.vx=-Tt.seite,e.doppelsprungFrei=o(t).luftspruenge,e.seiteFrei=e.luftAusweichenFrei=1,U(e,H.Luft),r.push({art:`dornen`,wer:t,x:e.x,y:e.y}))});return}{let i=e,a=t,o=n,s=r;i.spuren=i.kaempfer.map((e,t)=>{let n=i.spuren[t]??[];return[...n.length>=en.verzug?n.slice(1):n,{...e}]}),i.kaempfer.forEach((e,t)=>{let n=na(i,t),r=a[t]??a[0];if((!n||n.lage!==H.Angriff||n.zeit<=1)&&(e.spiegelTraf=0),!n||n.lage!==H.Angriff||n.laedt>0||n.angriff===w.Super||n.versteckt>0)return;let c=ua(n,r)??r.angriffe[n.angriff];if(!c||c.schaden===0||n.zeit<=c.anlauf||n.zeit>c.anlauf+c.aktiv)return;let l=n.x+(n.blick>0?c.kasten[0]:-c.kasten[1]),u=n.x+(n.blick>0?c.kasten[1]:-c.kasten[0]);i.kaempfer.forEach((r,d)=>{let f=a[d]??a[0];if(_i(i,d,t)||e.spiegelTraf&1<<d||ga(r)||r.x+f.halbeBreite<l||r.x-f.halbeBreite>u||Ca(r)+pa(r,f)<n.y+c.kasten[2]||Ca(r)>n.y+c.kasten[3])return;e.spiegelTraf|=1<<d;let p=e=>e*en.kraft/100|0,m={fern:!0,von:t,auf:d,a:{stoss:c.stoss,basis:p(c.basis),wachs:p(c.wachs)},schaden:Math.max(1,p(c.schaden)),richtung:n.blick,angriff:w.Spiegel,x:n.x+r.x>>1,y:r.y+900};_a(r,e,m,s)||la(i,m,f,o,s)})})}let s=fn(e,vt.Haende),c=s%xt.takt;if(s>=0){if(c===0&&s+xt.takt<=dn(e)){let t=a.filter(e=>ea(e)&&e.boden>=0&&!n.plattformen[e.boden]?.geist&&!n.plattformen[e.boden]?.hoch),i=e.zufall>>>5,o=t[i%Math.max(1,t.length)];e.handAuf=o?o.boden:i>>>3&1;let s=n.plattformen[e.handAuf];e.handX=wi(o?o.x:s.links+(i>>>4)%(s.rechts-s.links),s.links+500,s.rechts-500),r.push({art:`spuk`,wer:-1,was:`handDroht`,x:e.handX,y:s.oben,zahl:0})}else e.handAuf>=0&&c>=xt.warnung&&c<xt.warnung+xt.greift&&(c===xt.warnung&&r.push({art:`spuk`,wer:-1,was:`handGreift`,x:e.handX,y:n.plattformen[e.handAuf].oben,zahl:0}),a.forEach((t,n)=>{t.boden!==e.handAuf||Math.abs(t.x-e.handX)>xt.halb||!ea(t)||ga(t)||t.partner>=0||t.fessel>0||xa(t)||t.lage===H.Getroffen||(t.fessel=xt.haelt,t.vx=0,t.angriff=-1,t.laedt=t.ladung=0,U(t,H.Gehalten),r.push({art:`spuk`,wer:n,was:`handGreift`,x:t.x,y:t.y,zahl:1}))}))}else e.handAuf=-1;a.forEach((t,n)=>{t.fessel>0&&t.starre===0&&e.schritt%xt.zehrt===0&&Ei(t,n,o(n),1,r)});let l=fn(e,vt.Besessen);if(l===0){let t=-1;a.forEach((e,n)=>{ea(e)&&(t<0||e.prozent<a[t].prozent)&&(t=n)}),e.besetzt=t,e.besetztIn=St.warnung,t>=0&&r.push({art:`spuk`,wer:t,was:`geistSucht`,x:a[t].x,y:a[t].y,zahl:0})}let u=a[e.besetzt];u&&(l<0||u.leben<=0||u.amEnde===2||u.lage===H.Erscheinen)?(r.push({art:`spuk`,wer:e.besetzt,was:`geistFort`,x:u.x,y:u.y,zahl:0}),e.besetzt=-1):u&&e.besetztIn>0?--e.besetztIn===0&&r.push({art:`spuk`,wer:e.besetzt,was:`geistDrin`,x:u.x,y:u.y,zahl:0}):u&&l%St.zehrt===0&&Ei(u,e.besetzt,o(e.besetzt),2,r);let d=gn(e);fn(e,vt.Gift)===0&&r.push({art:`spuk`,wer:-1,was:`gift`,x:0,y:0,zahl:0}),a.forEach((t,n)=>{d===null||!ea(t)||t.y+500>d?t.giftig=Math.max(0,t.giftig-2):(t.giftig=Math.min(t.giftig+1,Ct.schonfrist),t.giftig>=Ct.schonfrist&&t.schutz<=0&&e.schritt%Ct.zehrt===0&&Ei(t,n,o(n),3,r))});let f=fn(e,vt.Glocke);if(f>=0&&f%wt.takt===0&&f<wt.takt*wt.schlaege){let t=f/wt.takt+1;r.push({art:`spuk`,wer:-1,was:`glocke`,x:0,y:0,zahl:t}),t===wt.schlaege&&function(e,t){let n=e.kaempfer.map((e,t)=>t).filter(t=>ea(e.kaempfer[t])),r=n.map(t=>[e.kaempfer[t].x,e.kaempfer[t].y]);n.length<2||n.forEach((n,i)=>{let a=e.kaempfer[n],[o,s]=r[(i+1)%r.length];ya(a,e.kaempfer),xa(a)&&wa(a,n,t),Object.assign(a,{x:o,y:s+20,vx:0,vy:0,boden:-1,kante:-1,angriff:-1,laedt:0,ladung:0,betaeubt:0,taumelt:0,fessel:0,hilflos:0,schnellfall:0,seiteFrei:1,luftAusweichenFrei:1,schutz:Math.max(a.schutz,wt.schutz)}),a.doppelsprungFrei=Math.max(1,a.doppelsprungFrei),U(a,H.Luft),t.push({art:`spuk`,wer:n,was:`tausch`,x:o,y:s,zahl:0})})}(e,r)}i<mt(e)-dt.kraeht&&a.forEach((t,n)=>{if(t.lage!==H.Angriff||t.laedt>0||t.versteckt>0)return;let i=ua(t,o(n))??o(n).angriffe[t.angriff];if(!i||i.schaden===0||t.zeit<=i.anlauf||t.zeit>i.anlauf+i.aktiv)return;let s=t.x+(t.blick>0?i.kasten[0]:-i.kasten[1]),c=t.x+(t.blick>0?i.kasten[1]:-i.kasten[0]);nn.forEach(([o,l],u)=>{e.blumen[u]>0||vn(e,u)||o+tn.halb<s||o-tn.halb>c||l+tn.hoch<t.y+i.kasten[2]||l>t.y+i.kasten[3]||(e.blumen[u]=tn.dunkel,r.push({art:`bluete`,wer:n,welche:u,x:o,y:l+tn.hoch}),a.forEach((t,n)=>{Math.abs(t.x-o)>tn.weit||Math.abs(t.y-l)>tn.weit||(t.fessel>0&&(t.fessel=1),e.besetzt===n&&(e.besetzt=-1,r.push({art:`spuk`,wer:n,was:`geistFort`,x:t.x,y:t.y,zahl:1})))}))})})}(e,r,o,a);for(let t of e.kaempfer)t.leben<=0&&!t.ausSeit&&(t.ausSeit=e.schritt);let t=e.kaempfer.filter(e=>e.leben>0);new Set(t.map(t=>e.teams[e.kaempfer.indexOf(t)])).size<2&&(e.phase=gi.Vorbei,e.phaseZeit=0,e.sieger=t[0]?e.kaempfer.indexOf(t[0]):-1,a.push({art:`vorbei`,wer:e.sieger}))}else if(e.phase===gi.Vorbei){let t=e.kaempfer[e.sieger];t&&t.boden<0&&t.kante<0&&t.lage!==H.Erscheinen&&(t.y<-700||ca(e,o,t,200))&&(Object.assign(t,vi(o),{leben:t.leben,prozent:t.prozent,x:o.burg?-3600:0,y:o.erscheint,boden:-1,lage:H.Erscheinen}),a.push({art:`erscheinen`,wer:e.sieger})),t&&t.boden>=0&&t.vx===0&&t.lage===H.Stehen&&U(t,H.Sieg)}}return a}function ca(e,t,n,r){return!!t.dreht&&n.y<ai(e,n.x)-r}function la(e,t,n,r,i){let a=e.kaempfer,o=a[t.auf],s=a[t.von],c=o.lage===H.Angriff?ua(o,n)?.kontert:void 0;if(c&&t.von!==t.auf&&o.zeit>=c[0]&&o.zeit<=c[1]){if(i.push({art:`konter`,wer:t.auf,von:t.von,x:t.x,y:t.y}),Math.abs(s.x-o.x)>2600){o.starre=3;return}o.blick=s.x<o.x?-1:1,o.zeit=c[2],o.getroffen=0,o.ladung=Math.min(t.schaden*Ce.ladung,V.ladenHoechstens),o.starre=Ce.starre,s.starre=Math.max(s.starre,Ce.starre+5),ia(o,t.auf,et.perfekt,i);return}if(e.beute===t.auf&&t.von!==t.auf){let r=Math.max(1,t.schaden*oi.treffer/100|0);o.prozent=Math.min(o.prozent+r,999),o.prozent>=n.rauswurfAb&&o.amEnde===0&&(o.amEnde=1),t.fern||(s.starre=Math.max(s.starre,5)),aa(e,t.von,t.auf,r,t.angriff,i),i.push({art:`panzer`,wer:t.auf,von:t.von,x:t.x,y:t.y,schaden:r});return}ya(o,a);let u=function(e,t){let n=0;if(e.teams.forEach((t,r)=>{e.teams.indexOf(t)===r&&n++}),!t.steckt)return 100;if(n>2)return t.steckt[n===e.teams.length?Math.min(n,6)-3:4];let r=e.teams.length;return e.teams.filter(t=>t===e.teams[0]).length*2===r&&(r===4||r===6)?t.steckt[r===4?5:6]:100}(e,n);if(u!==100&&t.von!==t.auf){let e=t.schaden*u+o.restSchaden;o.restSchaden=e%100,t={...t,schaden:e/100|0}}r.burg&&(e.besetzt===t.von&&t.von!==t.auf&&e.besetztIn===0&&(e.besetzt=t.auf,i.push({art:`spuk`,wer:t.auf,was:`geistWeiter`,x:o.x,y:o.y,zahl:t.von})),t.von!==t.auf&&on(e)&&hn(e,s.x)&&(t={...t,schaden:t.schaden*Et.staerker/100|0}),o.fessel=0),o.serie=o.lage===H.Getroffen&&o.betaeubt>0?o.serie+1:1,t.fern||(o.kette+=o.kettenSchlag===t.angriff?V.ketteGleich:1,o.kettenSchlag=t.angriff);let d=o.amEnde>0||o.prozent>=n.rauswurfAb,f=o.lage===H.Angriff?ua(o,n)?.panzer:void 0;if(f&&!d&&o.zeit>=f[0]&&o.zeit<=f[1]&&t.schaden<=f[2]){o.prozent=Math.min(o.prozent+t.schaden,999),o.prozent>=n.rauswurfAb&&(o.amEnde=1),o.starre=3,t.fern||(s.starre=Math.max(s.starre,6)),aa(e,t.von,t.auf,t.schaden,t.angriff,i),i.push({art:`panzer`,wer:t.auf,von:t.von,x:t.x,y:t.y,schaden:t.schaden});return}if(xa(o)&&be(e)&&!d&&t.schaden<Ee.haeltAus&&o.zielRest>Ee.kostet){o.prozent=Math.min(o.prozent+t.schaden,999),o.prozent>=n.rauswurfAb&&(o.amEnde=1),o.zielRest-=Ee.kostet,t.fern||(s.starre=Math.max(s.starre,6)),aa(e,t.von,t.auf,t.schaden,t.angriff,i),i.push({art:`panzer`,wer:t.auf,von:t.von,x:t.x,y:t.y,schaden:t.schaden});return}xa(o)&&wa(o,t.auf,i);let p=t.fern?0:s.ladung;o.prozent=Math.min(o.prozent+t.schaden,999);let m=e.kombosImmer>0&&t.a.kombo!==void 0&&o.serie<=V.komboHoechstens;o.gebannt=+!!m;let h=m?t.a.kombo:o.prozent,g=t.a.basis+(h*t.a.wachs/100|0)+(t.a.basis*V.ladeBonus*p/(200*V.ladenHoechstens)|0),_=r.burg&&!m&&on(e)&&hn(e,o.x)?Et.weiter:100,v=d?V.rauswurfTempo:Math.min(g*2*_/(100+(m?V.komboGewicht:n.gewicht))|0,V.wuchtHoechstens),y=d?V.starreHoechstens:Math.min(V.starreGrund+(t.schaden>>1),V.starreHoechstens);t.fern||(s.starre=Math.max(s.starre,y)),o.starre=y,o.seiteFrei=1,o.hilflos=0,o.fliegt=o.strahlt=0,o.spezialVorgemerkt=0,o.kante=-1,o.angriff=-1,o.laedt=0,o.ladung=0,o.zielGross=o.zielRest=0,o.schnellfall=0,o.durchfallen=0,o.gnade=0,o.sprungVorgemerkt=0,o.angriffVorgemerkt=0,o.doppelsprungFrei=n.luftspruenge,o.luftAusweichenFrei=1,o.schildVorgemerkt=0,o.kantenGriffe=0,o.blick=-t.richtung*(t.a.stoss[0]<0?-1:1),o.vx=v*t.a.stoss[0]*t.richtung/100|0;let b=v*t.a.stoss[1]/100|0;o.boden>=0&&(b<0&&(b=-b*3/4|0),v>=V.hebtAb?o.boden=-1:b=0),o.vy=b,o.taumelt=+(v>=V.taumeltAb),o.betaeubt=Math.min(V.betaeubtGrund+(v/V.betaeubtTeiler|0),V.betaeubtHoechstens)+(m?V.komboZeit:0),o.kette>V.ketteFrei&&!d&&(o.betaeubt=Math.max(1,o.betaeubt*Math.max(V.ketteMindestens,100-(o.kette-V.ketteFrei)*V.ketteJe)/100|0)),o.amEnde=d?2:+(o.prozent>=n.rauswurfAb),d&&function(e,t){if(l(t)&&e.y<900&&Math.abs(e.x)<11800)e.vy=Math.max(Math.abs(e.vy),Math.abs(e.vx));else for(let n of t.plattformen)n.durchlaessig||(e.y>=n.oben?e.x>=n.links&&e.x<=n.rechts&&(e.vy=Math.abs(e.vy)):e.vx=Math.abs(e.vx)*(e.x*2<n.links+n.rechts?-1:1))}(o,r),U(o,H.Getroffen),i.push({art:`treffer`,wer:t.auf,von:t.von,x:t.x,y:t.y,schaden:t.schaden,wucht:v,angriff:t.angriff,stossX:o.vx,stossY:o.vy,raus:d}),aa(e,t.von,t.auf,t.schaden,t.angriff,i)}function ua(e,t){return e.angriff>=w.SpezialStand?t.spezial[e.angriff-w.SpezialStand]:void 0}function da(e,t){let n=e.lage===H.Angriff?ua(e,t)??t.angriffe[e.angriff]:void 0;return n?.sturz?n:void 0}function fa(e,t){let n=e.boden<0?da(e,t):void 0;return!!n&&e.zeit>n.anlauf&&e.zeit<=n.anlauf+n.aktiv}function pa(e,t){let n=e.lage===H.Angriff?ua(e,t)?.flach:void 0;return n&&e.zeit>=n[0]&&e.zeit<=n[1]?Math.min(800,t.hoehe):t.hoehe}function ma(e){return e.lage===H.Rolle||e.lage===H.Ausweichen}function ha(e){let t=e.lage===H.Rolle?at.rolle:e.lage===H.Ausweichen?at.stelle:e.weichtAus?at.luftGezielt:at.luft,n=Math.max(0,e.muede-1);return{dauer:t.dauer+n*3,von:t.von+(n*3/4|0),bis:t.bis-n}}function ga(e){if(e.schutz>0||e.versteckt>0||e.lage===H.Besiegt||e.lage===H.Erscheinen||e.lage===H.Liegen)return!0;if(e.lage===H.Werfen)return e.partner>=0;if(!ma(e)&&e.lage!==H.LuftAusweichen)return!1;let t=ha(e);return e.zeit>=t.von&&e.zeit<=t.bis}function _a(e,t,n,r){let i=e.lage===H.Senken&&e.zeit<=nt.perfekt;if(!i&&e.lage!==H.Schild)return!1;let a=Math.min(V.starreGrund+(n.schaden>>1),V.starreHoechstens);if(e.starre=a,n.fern||(t.starre=Math.max(t.starre,a+(i?nt.perfektStarre:0))),r.push({art:`block`,wer:n.auf,von:n.von,x:n.x,y:n.y,schaden:n.schaden,angriff:n.angriff,perfekt:i}),i)return e!==t&&ia(e,n.auf,et.perfekt,r),e.vx=0,U(e,H.Stehen),!0;e.schild-=n.schaden*nt.jeSchaden;let o=n.angriff>=w.SpezialStand?0:n.angriff>=w.WuchtSeite?1:n.angriff>=w.LuftNeutral?2:0;return e.betaeubt=2+(n.schaden*80*nt.bindet[o]/1e4|0),e.vx=n.richtung*(45+n.schaden*6),e.schild<=0&&va(e,n.auf,r),!0}function va(e,t,n){e.schild=nt.nachBruch,e.betaeubt=nt.benommen,U(e,H.Benommen),n.push({art:`schildbruch`,wer:t})}function ya(e,t){let n=t[e.partner];e.partner=-1,n&&(n.partner=-1,n.lage===H.Gehalten||n.lage===H.Halten)&&U(n,n.boden>=0?H.Stehen:H.Luft)}function ba(e,t,n,r,[i,a],o,s,c,l){if(e.zeit===i&&e.zielGross===0&&(e.zielGross=Ee.keim,e.zielRest=a,e.zielX=Math.abs(n)>=40?e.blick*90:0,e.getroffen=0,e.doppelsprungFrei=s.luftspruenge,l.push({art:`mondritt`,wer:t})),e.zielRest<=0)return;a-e.zielRest<Ee.waechst?e.zielGross+=(Ee.anfang-Ee.keim)/Ee.waechst|0:c||(e.zielGross=wi(e.zielGross+(r>=40?Ee.wechsel:r<=-40?-Ee.wechsel:0),Ee.kleinster,Ee.groesster));let[u,d]=Ee.tempo,f=u-((u-d)*Math.max(0,e.zielGross-Ee.kleinster)/(Ee.groesster-Ee.kleinster)|0);e.zielX=Ci(e.zielX,f*n/100|0,n===0?3:Ee.schwung),e.vx=e.zielX,Math.abs(n)>=40&&(e.blick=n>0?1:-1),e.sprungVorgemerkt>0&&(e.sprungVorgemerkt=0,e.boden>=0?(e.boden=-1,e.vy=Ee.sprung,l.push({art:`sprung`,wer:t})):c?e.vy=Math.max(e.vy,F.abheben):e.doppelsprungFrei>0?(e.doppelsprungFrei--,e.vy=Ee.luftsprung,l.push({art:`doppelsprung`,wer:t})):e.zielRest=1),e.zielRest--,a-e.zielRest>Ee.waechst+4&&o&(pi.Angriff|pi.Spezial)&&(e.zielRest=0),e.zielRest>0&&(e.zeit=i),e.angriffVorgemerkt=e.spezialVorgemerkt=e.schildVorgemerkt=0}function xa(e){return e.zielRest>0&&e.lage===H.Angriff}function Sa(e){return Ee.halb*e.zielGross/100|0}function Ca(e){return xa(e)?e.y+Sa(e)*2:e.y}function wa(e,t,n){n.push({art:`mond`,wer:t,x:e.x,y:e.y,gross:e.zielGross}),e.y+=Sa(e)*2,e.boden=-1,e.zielGross=e.zielRest=0}function Ta(e,t,n,r){e.angriff=n,e.spezialVorgemerkt=0,e.angriffVorgemerkt=0,e.getroffen=0,e.laedt=0,e.ladung=0,e.zielGross=e.zielRest=e.versteckt=0,e.schutz=0,U(e,H.Angriff),r.push({art:`schlag`,wer:t,angriff:n})}function Ea(e){return e.merkX*e.blick<=-40}function eo(e){e.kante=-1,e.kanteSperre=Te.sperre,U(e,H.Luft)}function to(e){e.muede=Math.min(e.muede+1,at.muedeHoechstens),e.muedeZeit=at.muedeDauer+at.rolle.dauer}function no(e,t,n,r){e.angriff=-1,e.angriffVorgemerkt=0,e.schildVorgemerkt=0,e.betaeubt=0,e.schutz=0,U(e,H.Greifen),e.zeit=-n,r.push({art:`griff`,wer:t})}function ro(e,t,n,r,i,a){if(r&&e.vy<40&&e.schnellfall===0&&(e.schnellfall=1,a.push({art:`schnellfall`,wer:t})),n!==0){let t=e.vx*n<0?100+i.luftWende:100;e.vx=Ci(e.vx,i.luftTempo*n/100|0,i.luftBeschleunigung*t/100|0)}else e.vx=Ci(e.vx,0,i.luftBremse);e.vy=e.schnellfall?-i.schnellfallTempo:Math.max(e.vy-i.schwerkraft,-i.fallTempo)}function io(e,t,n,r,i,a,o){let s=a.flug;!s||!(r&pi.Springen)||e.boden>=0||e.hilflos>0||e.flugWeg>=s.voll||!i&&e.vy>s.hoch||(i||o.push({art:`flug`,wer:t}),e.fliegt=1,e.flugWeg++,e.schnellfall=0,e.vy=Ci(e.vy,n>=L.runterAb?s.hoch:n<=-L.runterAb?s.runter:s.schwebt,s.schub+a.schwerkraft))}function ao(e,t,n,r,i){let a=r&pi.Springen?100:Math.abs(n)<L.tot?0:n;e.y>F.hoechstens&&(a=Math.min(a,-40));let o=F.tempo*(100+i.lauftempo)/200|0;e.vx=Ci(e.vx,o*t/100|0,t?F.schub:F.rollt),e.vy=Ci(e.vy,o*a/100|0,a?F.schub:F.rollt),Math.abs(t)>=40&&e.lage===H.Luft&&(e.blick=t>0?1:-1)}function oo(e,t,n,r,i,a,o=0){let s=e.x,c=e.y;if(e.x+=e.vx,e.boden<0)e.x+=o;else{let t=r.plattformen[e.boden];if(t&&o&&e.x>=t.links&&e.x<=t.rechts&&(e.x=r.schiff&&e.lage!==H.Schild?e.x+o:wi(e.x+o,t.links,t.rechts)),t&&e.x>=t.links&&e.x<=t.rechts){t.profil&&(e.y=f(t,e.x));return}if(t&&(r.schiff||r.burg)){let n=r.plattformen.findIndex(n=>n!==t&&!n.weg&&Math.abs(n.oben-e.y)<=60&&e.x>=n.links&&e.x<=n.rechts);if(n>=0){e.boden=n,e.y=r.plattformen[n].oben;return}}if(t&&!xa(e)&&!e.strahlt&&(e.lage===H.Angriff||e.lage===H.Liegen||e.lage>=H.Schild&&e.lage!==H.LuftAusweichen)){e.x=wi(e.x,t.links,t.rechts),e.vx=0;return}if(e.boden=-1,e.vy=0,e.lage===H.Getroffen)return;e.lage===H.Absprung&&(e.sprungVorgemerkt=2),!xa(e)&&!e.strahlt&&U(e,H.Luft)}e.y+=e.vy;let l=fa(e,i);for(let o=0;o<r.plattformen.length;o++){let u=r.plattformen[o];if(!u)continue;let d=e.x>=u.links&&e.x<=u.rechts;if(u.durchlaessig&&!l&&(n&&!u.scheibe||e.durchfallen>0))continue;let p=d?f(u,e.x):u.oben;if(u.profil&&d&&e.vy>0&&c>=u.oben&&e.y<p&&(e.y=p),e.vy<=0&&d&&c>=u.oben-Math.max(0,u.fahrt?.y??0)&&e.y<=p){let n=-e.vy,r=n>=we.hartAb;if(e.y=p,e.vy=0,e.boden=o,e.schnellfall=0,e.durchfallen=0,xa(e)){e.doppelsprungFrei=i.luftspruenge,n>40&&a.push({art:`landung`,wer:t,hart:r,tempo:n});return}if(l){let n=da(e,i),r=n.sturz;e.zeit=n.anlauf+n.aktiv,e.getroffen=0,e.seiteFrei=1,e.luftAusweichenFrei=1,e.versteckt=r.taucht??0,r.prallt&&(e.boden=-1,e.vy=r.prallt,e.doppelsprungFrei=i.luftspruenge),a.push({art:`aufprall`,wer:t,angriff:e.angriff,x:e.x,y:e.y});return}e.landeDauer=r?we.harteLandeDauer:we.landeDauer,e.lage===H.Angriff&&(e.landeDauer=(ua(e,i)??i.angriffe[e.angriff])?.landung??8),e.hilflos&&(e.landeDauer=V.hilflosLandung),e.hilflos=0,e.seiteFrei=1,e.lage===H.LuftAusweichen&&(e.landeDauer=at.landung);let s=e.lage===H.Getroffen&&e.taumelt>0;e.angriff=-1,e.ladung=0,e.laedt=0,e.betaeubt=0,e.taumelt=0,U(e,s?H.Liegen:H.Landen),a.push({art:`landung`,wer:t,hart:r,tempo:n});return}if(!u.durchlaessig&&e.y<u.oben){let t=u.links-i.halbeBreite,n=u.rechts+i.halbeBreite;e.x>t&&e.x<n&&(e.x=s*2<u.links+u.rechts?t:n,e.vx=0)}}}var so={VonUnten:0,AmBoden:1,AusDerLuft:2,Schild:3,Griff:4,Fern:5},co={Weglenken:0,Wegspringen:1,Tritt:2,Schnellfall:3,LuftAusweichen:4,Zurueckweichen:0,Ueberspringen:1,Zuvorkommen:2,Fussfeger:3,Blocken:4,Rollen:5,Abfangen:0,Ausweichen:1,Unterlaufen:2,Entgegenspringen:3,Abschirmen:4,Packen:0,Abwarten:1,Drueberspringen:0,Abblocken:1,Zerschlagen:2,Draufhauen:0,Weghuepfen:1,Wegducken:2},lo={sehrleicht:{neu:4,wieder:10,vergisst:9,hoechstens:30},leicht:{neu:9,wieder:22,vergisst:7,hoechstens:58},mittel:{neu:15,wieder:35,vergisst:6,hoechstens:85},schwer:{neu:22,wieder:42,vergisst:4,hoechstens:92}};function uo(e=`mittel`){return{stufe:e,vertraut:[0,0,0,0,0,0],erfolg:[[60,55,45,40,50],[50,45,50,45,55,40],[55,45,45,40,50],[65,40],[55,45,50],[55,50,40]],letzte:-1,masche:-1,antwort:-1,seit:0,vorbei:0,seite:1,entschieden:-1,stand:1}}function fo(e,t,n){let r=Math.imul(e^0x9e3779b9,0x85ebca6b)^Math.imul(t+17,0xc2b2ae35);return r^=r>>>13,(((r=Math.imul(r,668265263))^r>>>15)>>>0)%n}function po(e,t,n){return e===w.SpezialStand||e===w.SpezialTief&&!n?so.Fern:e===w.SpezialTief?so.AmBoden:e===w.SpezialSturz?so.AusDerLuft:t?so.AmBoden:e===w.Hoch||e===w.LuftHoch||e===w.WuchtHoch||e===w.SpezialHoch?so.VonUnten:e>=w.LuftNeutral&&e<=w.LuftTief?so.AusDerLuft:so.AmBoden}function mo(e,t,n){e[t]=Math.max(0,Math.min(100,(e[t]??0)+n))}function ho(e,t,n,r){let i=t.kaempfer[r],a=t.kaempfer.find(e=>e!==i);if(!i||!a||t.phase!==1)return;let o=lo[e.stufe];t.schritt%240==0&&e.vertraut.forEach((t,n)=>mo(e.vertraut,n,-o.vergisst));let s=()=>{e.masche=e.antwort=-1};for(let t of n){if(`angriff`in t&&t.angriff>=w.Blitz)continue;let n=t.art===`block`&&t.wer!==r;if(t.art===`block`&&!n&&e.masche>=0&&mo(e.erfolg[e.masche],e.antwort,8),!n&&t.art!==`treffer`&&t.art!==`gepackt`||t.art===`treffer`&&t.wer===r&&t.angriff>=w.WurfVorn&&t.angriff<=w.WurfTief)continue;if(!n&&t.wer!==r){e.masche>=0&&mo(e.erfolg[e.masche],e.antwort,20);continue}let i=n?so.Schild:t.art===`gepackt`?so.Griff:t.art===`treffer`?po(t.angriff,e.stand>0&&a.boden>=0,a.lage===H.Angriff&&a.angriff===w.SpezialTief):-1;i<0||(e.masche>=0&&mo(e.erfolg[e.masche],e.antwort,-30),s(),e.entschieden=-1,e.vertraut.forEach((t,n)=>{n!==i&&mo(e.vertraut,n,-4)}),mo(e.vertraut,i,i===e.letzte?o.wieder:o.neu),e.letzte=i)}e.stand=+(i.boden>=0);let c=i.leben>0?function(e,t,n,r){let i=Math.abs(n.x-t.x),a=t.y-n.y;if(n.leben<=0||n.schutz>60)return-1;if(t.boden>=0&&r.geschosse.some(e=>e.liegt<0&&r.kaempfer[e.wer]===n&&(t.x-e.x)*e.vx>0&&Math.abs(t.x-e.x)<6e3))return so.Fern;let o=t.boden>=0&&n.boden>=0&&Math.abs(a)<900;if(o&&(n.lage===H.Schild||n.lage===H.Senken)&&i<2200)return so.Schild;if(t.boden<0&&n.boden>=0&&a>-900&&i<2700&&(a<=500||a<1900&&e.vertraut[so.AmBoden]>e.vertraut[so.VonUnten]))return so.AmBoden;if(t.boden<0&&a>500&&i<2400)return so.VonUnten;if(n.boden<0&&a<400&&i<3400)return so.AusDerLuft;let s=n.lage===H.Angriff&&n.angriff===w.SpezialSeite;return o&&i<(s?3800:2700)?e.vertraut[so.Griff]>e.vertraut[so.AmBoden]?so.Griff:so.AmBoden:-1}(e,i,a,t):-1;if(e.masche>=0){e.seit++,e.vorbei=c===e.masche?0:e.vorbei+1,(e.vorbei>14||e.seit>150)&&(mo(e.erfolg[e.masche],e.antwort,10),s());return}if(c!==e.entschieden&&(e.entschieden=-1),c<0||e.entschieden===c||(e.entschieden=c,fo(t.schritt,7+r,100)>=Math.min(e.vertraut[c],o.hoechstens)))return;let l=0,u=-1;e.erfolg[c].forEach((e,n)=>{let r=e+fo(t.schritt,20+n,30);r>u&&(u=r,l=n)}),e.masche=c,e.antwort=l,e.seit=e.vorbei=0;let d=i.x===a.x?fo(t.schritt,31,2)?1:-1:i.x>a.x?1:-1;e.seite=i.x*d>5500?-d:d}var go={stickWeit:.25,stickHoch:.25},_o=Object.keys(lo),vo=[`tilda`,`onno`,`adnaya`,`kai`,`sojina`],yo=`crush-brawlers-einstellungen`,bo={qualitaet:`auto`,ruhig:!1,knopfGroesse:1,knopfDeckkraft:.75,gespiegelt:!1,digipad:!1,...go,balken:.75,musikLaut:.6,geraeuschLaut:.8,bildrate:!1,sprache:`en`,gegner:`mittel`,figuren:[`tilda`,`onno`],kleid:{tilda:0,onno:0,adnaya:0,kai:0,sojina:0},skin:{},arena:`dachgarten`,kombosImmer:!1,wind:!0,fassung:2},xo=function(){try{let e=JSON.parse(localStorage.getItem(yo)??`{}`),t={...bo};if(e&&typeof e==`object`){let n=e;[`auto`,`niedrig`,`mittel`,`hoch`,`sehrhoch`].includes(String(n.qualitaet))&&(t.qualitaet=n.qualitaet),typeof n.ruhig==`boolean`&&(t.ruhig=n.ruhig),typeof n.kombosImmer==`boolean`&&(t.kombosImmer=n.kombosImmer),typeof n.wind==`boolean`&&(t.wind=n.wind),typeof n.bildrate==`boolean`&&(t.bildrate=n.bildrate),typeof n.gespiegelt==`boolean`&&(t.gespiegelt=n.gespiegelt),typeof n.digipad==`boolean`&&(t.digipad=n.digipad),n.fassung===2&&(n.sprache===`de`||n.sprache===`en`)&&(t.sprache=n.sprache),t.gegner=_o.find(e=>e===n.gegner)??t.gegner,Array.isArray(n.figuren)&&n.figuren.length===2&&n.figuren.every(e=>vo.includes(e))&&(t.figuren=[...n.figuren]);let r=n.kleid;t.kleid=Object.fromEntries(vo.map(e=>{let t=Number(r?.[e]);return[e,Number.isInteger(t)&&t>0&&t<_?t:0]}));let i=n.skin;t.skin=Object.fromEntries(vo.flatMap(e=>{let t=i?.[e];return typeof t?.id==`string`&&typeof t.code==`string`?[[e,{id:t.id,code:t.code}]]:[]})),t.arena=d.find(e=>e===n.arena)??t.arena,typeof n.stickWeit==`number`&&(t.stickWeit=Math.min(5,Math.max(0,n.stickWeit))),typeof n.stickHoch==`number`&&(t.stickHoch=Math.min(5,Math.max(0,n.stickHoch))),typeof n.balken==`number`&&(t.balken=Math.min(1,Math.max(0,n.balken))),typeof n.musikLaut==`number`&&(t.musikLaut=Math.min(1,Math.max(0,n.musikLaut))),typeof n.geraeuschLaut==`number`&&(t.geraeuschLaut=Math.min(1,Math.max(0,n.geraeuschLaut))),typeof n.knopfGroesse==`number`&&(t.knopfGroesse=Math.min(1.5,Math.max(.9,n.knopfGroesse))),typeof n.knopfDeckkraft==`number`&&(t.knopfDeckkraft=Math.min(1,Math.max(.2,n.knopfDeckkraft)))}return t}catch{return{...bo}}}(),So=new Set;function Co(e){So.add(e)}function wo(e){Object.assign(xo,e);try{localStorage.setItem(yo,JSON.stringify(xo))}catch{}So.forEach(e=>e())}var To={titel:`Crush Brawlers`,untertitel:`Dachgarten im Sturm`,laedt:`Der Sturm zieht auf …`,modusComputer:`Gegen den Computer`,modusZwei:`Zu zweit`,modusUeben:`Frei üben`,rangliste:`Rangliste`,alle:`Alle`,platz:`Platz`,nochKeinPlatz:`Noch kein gewerteter Kampf`,rangLeer:`Noch steht hier niemand. Hol dir Platz 1!`,punkte:`Ranglistenpunkte`,anmelden:`Anmelden`,kontoNeu:`Neu hier`,kontoAnlegen:`Konto anlegen`,spielername:`Spielername`,email:`E-Mail`,passwort:`Passwort`,moment:`Einen Moment …`,abmelden:`Abmelden`,kontoLoeschen:`Konto löschen`,loeschFrage:`Name, Punkte und Konto werden endgültig gelöscht. Zur Sicherheit bitte dein Passwort:`,gegnerSuchen:`Gegner suchen`,sucht:`Suche läuft, abbrechen?`,suchtHinweis:`Lass dieses Fenster offen. Sobald jemand mitsucht, geht es los.`,rangHilfe:`Es zählen alle Online-Kämpfe, in denen mindestens zwei Angemeldete gegeneinander antreten. Je besser dein Platz, desto mehr Punkte. Jede Figur hat eigene Punkte, unter „Alle“ zählt der Durchschnitt deiner gespielten Figuren. Oft am selben Tag gegen dieselben Gegner bringt weniger.`,kontoWozu:`Mit einem Konto zählen deine Online-Kämpfe für die Rangliste. Spielen kannst du auch ohne.`,datenschutz:`Öffentlich ist nur dein Spielername. E-Mail und Passwort verlassen dein Gerät nicht, gespeichert werden nur daraus berechnete Prüfwerte. Clanchats werden nach 30 Tagen gelöscht. Merk dir das Passwort gut, zurücksetzen geht noch nicht.`,zaehltNicht:`Zählt nicht für die Rangliste: Dafür müssen mindestens zwei Angemeldete gegeneinander antreten.`,zaehltMit:`Dieser Kampf zählt für die Rangliste. Wer abbricht, scheidet sofort aus.`,fehlerEingabe:`Bitte prüfe deine Eingaben.`,fehlerName:`Der Name braucht 1 bis 24 sichtbare Zeichen und darf nichts Anstößiges sein.`,fehlerGesperrt:`Dieser Name ist reserviert. Bitte nimm einen anderen.`,fehlerMail:`Bitte gib eine gültige E-Mail-Adresse ein.`,fehlerPasswort:`Das Passwort braucht mindestens 8 Zeichen.`,passwortHilfe:`Mindestens 8 Zeichen.`,nameWieder:`Du hast deinen Namen vor Kurzem geändert. Das geht wieder ab dem {}.`,fehlerVergeben:`Diesen Namen gibt es schon.`,fehlerKonto:`Zu dieser E-Mail gibt es schon ein Konto. Melde dich an.`,fehlerFalsch:`E-Mail oder Passwort stimmt nicht.`,fehlerZuoft:`Zu viele Versuche. Warte bitte ein paar Minuten.`,fehlerAbgemeldet:`Du bist nicht mehr angemeldet.`,fehlerNetz:`Der Server ist gerade nicht erreichbar.`,modusOnline:`Online`,onlineTitel:`Lobby`,raumSucht:`Verbinde mit dem Server …`,raumVoll:`Diese Lobby ist voll. Öffne eine eigene.`,raumRaus:`Der Anführer hat dich aus der Lobby genommen.`,raumErsetzt:`Die Lobby ist in einem anderen Fenster offen.`,raumFassung:`Ihr habt verschiedene Fassungen des Spiels. Ladet bitte alle die Seite neu.`,raumAllein:`Lade Freunde ein oder teile den Link. Du bist der Anführer.`,raumWartet:`Teile den Link. Wer ihn öffnet, landet hier.`,raumKaempft:`Ein Kampf läuft noch. Gleich sind alle wieder da.`,raumWeiter:`Alle da? Dann geht es mit „Weiter“ zu Regeln und Figuren.`,raumWartetChef:`Gleich geht es weiter, sobald {} so weit ist.`,raumTeams:`Es braucht mindestens zwei verschiedene Teams.`,raumAlleBereit:`Alle sind bereit. Los geht’s!`,raumNochNicht:`Stell die Regeln ein. Starten kannst du, sobald alle bereit sind.`,raumBereitWartet:`Du bist bereit. {} startet den Kampf.`,raumWaehle:`Wähle deine Figur und tippe auf „Bereit“.`,gast:`Gast`,lobbyLeute:`Leute`,lobbyKampf:`Kampf`,lobbyWeiter:`Weiter`,lobbyVerlassen:`Verlassen`,lobbyEinladen:`Leute einladen`,zurLobby:`Zur Lobby`,platzFrei:`frei`,platzDa:`ist da`,platzWeg:`Verbindung weg …`,platzKaempft:`kämpft noch`,eingeladen:`eingeladen`,anfuehrer:`Anführer`,kroneGefragt:`soll Anführer werden`,kroneGeben:`Zum Anführer machen`,kroneFrage:`{} möchte dich zum Anführer machen.`,kroneAbgelehnt:`{} möchte nicht Anführer sein.`,neuerAnfuehrer:`{} ist jetzt Anführer.`,absageVon:`{} kann gerade nicht.`,ladeNicht:`Einladung zurücknehmen`,entfernen:`Entfernen`,annehmen:`Annehmen`,ablehnen:`Ablehnen`,spaeter:`Später`,einladen:`Einladen`,istDrin:`ist drin`,freunde:`Freunde`,freundeOhneKonto:`Mit einem Konto siehst du, welche Freunde online sind, und lädst sie direkt ein.`,kontoAnmelden:`Anmelden oder Konto anlegen`,freundeLeer:`Noch keine Freunde. Gib unten den Spielernamen ein.`,freundName:`Spielername`,freundDazu:`Hinzufügen`,freundWill:`möchte dein Freund sein`,freundDa:`online`,freundLobby:`in einer Lobby`,freundKampf:`kämpft gerade`,freundWeg:`offline`,clan:`Clan`,chat:`Chat`,chatSenden:`Senden`,chatFeld:`Nachricht schreiben`,chatLeer:`Noch keine Nachrichten. Beleidigungen und Hass werden herausgefiltert.`,chatZuSchnell:`Nicht so schnell. Warte ein paar Sekunden.`,nameAendern:`Name ändern`,bildAendern:`Bild ändern`,bildHilfe:`So sehen dich die anderen, egal mit wem du kämpfst.`,nameHilfe:`1 bis 24 Zeichen, auch Sonderzeichen und Emojis. Du kannst ihn später ändern.`,fehlerZufrueh:`Deinen Namen kannst du nur einmal im Monat ändern.`,abbrechen:`Abbrechen`,ansehen:`Ansehen`,clanOhneKonto:`Für einen Clan brauchst du ein Konto.`,clanWozu:`Gründe einen Clan. Sein Kürzel steht dann bei allen Mitgliedern über dem Namen.`,clanAendern:`Name, Kürzel, Farbe und Schrift deines Clans:`,clanName:`Name des Clans`,clanKuerzel:`Kürzel (3 Zeichen)`,clanFarbe:`Farbe`,clanSchrift:`Schrift`,clanGruenden:`Clan gründen`,clanSpeichern:`Speichern`,clanBearbeiten:`Clan ändern`,clanVerlassen:`Clan verlassen`,arbeitTitel:`In Bearbeitung`,arbeitStand:`Stand {}`,arbeitNichts:`Gerade nichts. Ihr könnt alles bearbeiten.`,wunschliste:`Wunschliste`,wunschWozu:`Hier sammelt das Team alle Wünsche. An Claude geht nur, was der Clan-Chef freigibt.`,wunschLeer:`Noch keine Wünsche.`,wunschArtAllgemein:`Allgemein`,wunschArtArena:`Arenen`,wunschArtFigur:`Figuren`,wunschArtSkin:`Skins`,wunschArtKlang:`Klänge`,wunschNeuSkin:`Neuer Skin im Charaktereditor`,skinNormal:`Normal`,skinBauen:`Skin bauen`,wunschNeuKlang:`Neuer Klang im Klang-Editor`,wunschKlangAuf:`Im Klang-Editor anhören`,wunschSkinAuf:`Im Charaktereditor öffnen`,wunschNeu:`Was wünschst du dir für das Spiel?`,wunschDazu:`Wunsch hinzufügen`,wunschNeuArena:`Neuer Wunsch im Arena-Editor`,wunschNeuFigur:`Neuer Wunsch im Charaktereditor`,wunschOffen:`Gesammelt`,wunschFrei:`An Claude gegeben`,wunschAntwort:`Antwort von Claude`,wunschFertig:`✓ Erledigt`,wunschFertige:`Erledigt`,wunschHaken:`Als erledigt markieren`,wunschDochOffen:`Doch nicht erledigt`,wunschAnsehen:`In der Arena ansehen`,wunschSpeichern:`Speichern`,wunschFreigeben:`An Claude geben`,wunschLoeschen:`Löschen`,wunschFrageWeg:`Diesen Wunsch von {} wirklich löschen?`,wunschHand:`geändert von {}`,fehlerNurTeam:`Das geht nur im Clan HenSoKai.`,fehlerNurChef:`Das kann nur der Clan-Chef.`,fehlerVeraltet:`Dieser Wunsch wurde inzwischen geändert. Hier ist der neue Stand.`,arenaEditor:`Arena-Editor`,figurenEditor:`Charaktereditor`,klangEditor:`Klang-Editor`,clanChef:`Chef`,clanBefoerdern:`Zum Chef`,clanFreundDazu:`Freund hinzufügen`,clanFreundJa:`Anfrage annehmen`,clanFreundGefragt:`Angefragt`,clanFreundIst:`Freund ✓`,clanBeitreten:`Beitreten`,clanVon:`Einladung von {}`,clanEinladung:`{} lädt dich in den Clan „{}“ ein.`,clanFrageChef:`{} zum Chef des Clans machen? Du bist es dann nicht mehr.`,clanFrageRaus:`{} aus dem Clan entfernen?`,clanFrageWeg:`Den Clan „{}“ verlassen?`,clanFrageEnde:`Außer dir ist niemand im Clan „{}“. Beim Verlassen löst er sich auf. Trotzdem?`,fehlerKuerzel:`Das Kürzel braucht genau drei sichtbare Zeichen und darf nichts Anstößiges sein.`,fehlerClanVergeben:`Einen Clan mit diesem Namen gibt es schon.`,fehlerKuerzelVergeben:`Dieses Kürzel hat schon ein anderer Clan.`,fehlerSchonClan:`Du bist schon in einem Clan.`,fehlerSchonDrin:`Schon im Clan.`,fehlerClanVoll:`Der Clan ist voll.`,freundMeldung:`offline, bekommt eine Meldung`,meldungenAus:`Einladungen aufs Gerät melden`,meldungenAn:`Meldungen sind an ✓`,meldungenMoment:`Einen Moment …`,meldungenFehler:`Das hat nicht geklappt. In Brave: Einstellungen, Datenschutz, „Google-Dienste für Push-Nachrichten verwenden“ einschalten.`,meldungenGesperrt:`Meldungen sind für diese Seite gesperrt. Das änderst du in den Einstellungen deines Browsers.`,meldungenErstApp:`Einladungen als Meldung gibt es auf iPhone und iPad, sobald das Spiel auf dem Home-Bildschirm liegt.`,freundGefragt:`noch nicht bestätigt`,freundEntfernen:`Freund entfernen`,freundOk:`Anfrage ist raus.`,freundUnbekannt:`Diesen Spielernamen gibt es nicht.`,freundSelbst:`Das bist du selbst.`,freundSchon:`Ihr seid schon Freunde oder die Anfrage läuft.`,freundVoll:`Deine Freundesliste ist voll.`,regelModus:`Spielart`,modusAlle:`Jeder gegen jeden`,modusTeams:`Teams`,regelLeben:`Leben`,regelKarte:`Arena`,karteDachgarten:`Dachgarten`,karteLeuchtturm:`Leuchtturm`,karteTraummond:`Traummond`,karteTraeger:`Trägerschiff`,karteBurgruine:`Burgruine`,dracheNaht:`Drache! Raus aus dem Schatten!`,dracheHat:`Der Drache hat jemanden geschnappt!`,dracheTraegt:`Schnell zuschlagen, dann lässt er dich los!`,nachtNaht:`Die Nacht bricht an! Die alte Burg erwacht`,morgenNaht:`Der Morgen graut! Runter von den Geistermauern!`,haendeNahen:`Dunkle Blumen: Da kommen Hände aus dem Boden!`,geistNaht:`Ein Geist sucht ein Opfer! Triff einen anderen, dann springt er über`,giftNaht:`Giftnebel steigt! Schnell nach oben!`,glockeSchlaegt:`Beim zwölften Schlag tauschen alle die Plätze!`,mitGefahr:`Mit Gefahren`,ohneGefahr:`Ohne Gefahren`,schiffLandet:`Raumschiff landet! Weg da!`,schiffStartet:`Raumschiff startet! Spring!`,sonneWarnt:`Die Sonne geht auf! In den Schatten!`,sonneBrennt:`Bleib im Schatten!`,rollWarnt:`Das Schiff rollt gleich! Festhalten!`,rollt:`Halt dagegen!`,mitSchwebe:`Schwerelos`,ohneSchwebe:`Nur Schwerkraft`,schwebe1:`Gleich fällt die Schwerkraft aus!`,schwebe2:`Schwerelos! Frei schweben`,schwebe3:`Schwerkraft kommt! Schnell runter!`,mitFlut:`Mit Flut`,ohneFlut:`Ohne Flut`,flut:`Flutwelle! Auf die Scheibe!`,teamRot:`Team Rot`,teamBlau:`Team Blau`,teamGelb:`Team Gelb`,kampfStarten:`Kampf starten`,einladungVon:`{} lädt dich in eine Lobby ein.`,anfrageVon:`{} möchte dein Freund sein.`,gegangen:`{} ist gegangen.`,gewinnt:`{} gewinnt!`,siegRot:`Team Rot gewinnt!`,siegBlau:`Team Blau gewinnt!`,siegGelb:`Team Gelb gewinnt!`,netzWartetAuf:`Warte auf {} …`,bereit:`Bereit`,dochNicht:`Doch nicht bereit`,linkTeilen:`Link teilen`,deineFigur:`Deine Figur`,gegenspieler:`Gegner`,siegGegner:`Dein Gegner gewinnt`,klangLaedt:`Musik lädt …`,netzWartet:`Warte auf den anderen Spieler …`,netzWeg:`Verbindung verloren`,netzAuseinander:`Die Spielstände passen nicht zusammen`,gegner:`Wie stark soll der Computer sein?`,uebungsfigur:`Übungsfigur`,uebtVerhalten:`Sie`,steht:`steht still`,lenkt:`lenkt gegen`,schildet:`hält den Schild`,springt:`springt`,kaempft:`kämpft`,uebtSchaden:`Schaden`,steigt:`steigt`,uebtTempo:`Tempo`,uebtNeu:`Von vorn`,treffer:`Treffer`,sehrleicht:`Sehr leicht`,leicht:`Leicht`,schwer:`Schwer`,zurueck:`Zurück`,verlassen:`Spiel verlassen`,verlassenFrage:`Spiel verlassen?`,verlassenBleiben:`Bleiben`,verlassenTschuess:`Bis bald!`,verlassenHinweis:`Das Spiel ruht. Du kannst dieses Fenster jetzt schließen.`,verlassenDochNicht:`Doch weiterspielen`,installieren:`Als App installieren`,appSchritt1:`Tippe im Browser auf „Teilen“. Auf dem iPad steht das Zeichen oben, auf dem iPhone meist unten.`,appSchritt2:`Wähle „Zum Home-Bildschirm“ und danach „Hinzufügen“. Siehst du es nicht, tippe erst auf „Mehr anzeigen“.`,appSafari:`Fehlt es ganz, zum Beispiel in Brave: Wähle in derselben Liste „In Safari öffnen“ und tippe dort noch einmal auf „Teilen“.`,linkKopieren:`Link kopieren`,kopiert:`Kopiert!`,verstanden:`Alles klar`,du:`Du`,computer:`Computer`,spieler1:`Spieler 1`,spieler2:`Spieler 2`,los:`Los!`,vorbei:`Schluss!`,siegDu:`Du gewinnst!`,siegComputer:`Der Computer gewinnt`,sieg1:`Spieler 1 gewinnt!`,sieg2:`Spieler 2 gewinnt!`,unentschieden:`Unentschieden!`,nochmal:`Nochmal`,zumTitel:`Zum Titelbild`,ausgeteilt:`Schaden ausgeteilt`,dauer:`Dauer`,fehler:`Das Spiel konnte nicht starten. Bitte Seite neu laden oder einen aktuellen Browser benutzen.`,drehen:`Bitte drehe dein Handy quer`,tippenStart:`Tippe zum Start`,tasteStart:`Drücke eine Taste`,springen:`Springen`,angriff:`Angriff`,spezial:`Spezial`,schild:`Schild`,einstellungen:`Einstellungen`,sprache:`Sprache (Language)`,schliessen:`Weiterspielen`,vollbild:`Vollbild`,qualitaet:`Bildqualität`,auto:`Automatisch`,niedrig:`Niedrig`,mittel:`Mittel`,hoch:`Hoch`,sehrhoch:`Sehr hoch`,musikLaut:`Musik`,geraeuschLaut:`Geräusche`,mitWind:`Mit Böen`,ohneWind:`Windstill`,windKurz:`Wetter`,wind:`Arenagefahren (Sturm, Flut, Schwerelosigkeit)`,boe:`Sturmböe`,ruhig:`Weniger Rucken und Blitze`,balken:`Sichtbarkeit der Schadensbalken`,knopfGroesse:`Größe der Tasten`,knopfDeckkraft:`Sichtbarkeit der Tasten`,stick:`Stick`,digipad:`Digipad`,stickOderPad:`Stick oder Digipad`,verschieben:`Wählen und verschieben`,zieheHin:`Zieh es mit dem Finger an die richtige Stelle.`,platzZurueck:`Zurücksetzen`,fertig:`Fertig`,gespiegelt:`Für Linkshänder spiegeln`,bildrate:`Bildrate anzeigen`,bilder:`Bilder/s`,langsamste:`langsamste`,hilfeZwei:`Rechts geht auch der Ziffernblock: 0 springt, 1 schlägt, 3 hält den Schild. Ein Controller steuert Spieler 2, zwei Controller steuern beide.`,hilfeUmdrehen:`Umdrehen: Drück mitten im Schlag in die andere Richtung. Beim Ausholen dreht sich der Schlag mit, danach bricht er ab. Zurück und Angriff schlägt sofort nach hinten.`,hilfeSchild:`Schild: Er fängt Schläge ab und schrumpft dabei. Zerbricht er, bist du benommen. Lässt du genau beim Treffer los, blockst du perfekt.`,hilfeAusweichen:`Ausweichen: Schild und eine Richtung. Zur Seite rollst du, nach unten weichst du auf der Stelle aus. In der Luft geht es einmal bis zur Landung.`,hilfeGriff:`Greifen: Schild und Angriff zusammen, auch durch einen Schild hindurch. Danach wirft eine Richtung, Angriff stößt zu. Wer festgehalten wird, drückt schnell viele Tasten.`,hilfeKante:`An jeder Kante kannst du dich festhalten: nach oben zieht hoch, nach unten lässt los.`,hilfeBalken:`Der Balken über dem Kopf zeigt den Schaden. Ist er voll, blinkt er: Der nächste Treffer wirft diese Figur sicher hinaus.`,leertaste:`Leertaste`,minustaste:`−`,halten:`halten`,reiterAllgemein:`Allgemein`,reiterZuege:`Moves und Kombos`,tastenFuer:`Tasten für`,tastatur:`Tastatur`,links:`Zu zweit, links`,rechts:`Zu zweit, rechts`,controller:`Controller`,finger:`Touchscreen`,tildaTitel:`Tilda, die Dachdeckerin`,tildaStil:`Leicht und schnell. Reihe viele kurze Treffer aneinander und fliege selbst nicht zu früh hinaus.`,lesehilfe:`So gilt es, wenn du nach rechts schaust. Schaust du nach links, tausche die Richtungen. › heißt danach, + heißt zusammen.`,teilKombos:`Kombos`,hilfeKombos:`Setze sofort nach, sobald der Schlag trifft, und lauf dem Gegner hinterher. In „Frei üben“ steht eine Übungsfigur dafür bereit.`,kombosImmer:`Kombos klappen immer`,kombosSchaden:`Kombos brauchen passenden Schaden`,hilfeImmer:`Der Gegner fliegt nach Kombo-Schlägen immer passend weit, egal wie viel Schaden er hat, und kann nicht weglenken. Nach drei Treffern am Stück ist er wieder frei. Das gilt auch für Schläge gegen dich.`,hilfeSchaden:`Je mehr Schaden der Gegner hat, desto weiter fliegt er. Der bunte Balken zeigt, bei wie viel Schaden die Kombo klappt: davor ist er zu schnell wieder frei, danach fliegt er zu weit weg.`,teilBoden:`Schläge am Boden`,teilWucht:`Wuchtschläge`,hilfeWucht:`Halten lädt auf, Loslassen schlägt zu. Je länger, desto härter.`,teilStampfer:`Stampfer aus der Luft`,hilfeStampfer:`Spring hoch und drücke runter und eine Schlagtaste. Du stürzt senkrecht hinab, egal wohin du gerade fliegst. Neben der Arena bricht der Sturz ab.`,zugDachnagel:`Dachnagel`,hilfeDachnagel:`Mit dem Hammer voran, wie ein Nagel ins Dach. Schnell, und wer getroffen wird, hüpft in die Höhe.`,zugDachluke:`Dachluke`,hilfeDachluke:`Sie bricht durchs Dach und ist darunter bis zu zwei Sekunden unverwundbar. Lauf, wohin du willst, und platze mit einer Taste wieder heraus. Ein Leuchten in deiner Farbe verrät dich.`,zugAnkerschlag:`Ankerschlag`,hilfeAnkerschlag:`Die Laterne schlägt ein wie ein Anker. Die Druckwelle trifft weit nach beiden Seiten, danach braucht er lange zum Aufstehen.`,zugBlitzableiter:`Blitzableiter`,hilfeBlitzableiter:`Er reckt die Laterne hoch, und beim Aufprall fährt ein Blitz hinein. Schmal, aber stark, und trifft auch hoch über ihm.`,zugPopoklatscher:`Popoklatscher`,hilfePopoklatscher:`Hintern voran! Danach federt sie wieder hoch und kann gleich noch einmal springen.`,zugSchlummermond:`Schlummermond`,hilfeSchlummermond:`Sie nickt auf ihrem Mond ein und heilt 12 %, wenn niemand sie weckt. Danach ist der Mond 20 Sekunden müde.`,teilLuft:`Schläge in der Luft`,hilfeLuft:`Erst springen, dann schlagen.`,teilGriff:`Griff und Würfe`,teilMoves:`Moves`,teilAbwehr:`Schild und Ausweichen`,teilBewegung:`Bewegung`,zugPacken:`Packen`,zugStoss:`Festhalten und zuschlagen`,zugHochziehen:`An der Kante hochziehen`,zugLeicht:`Schneller Schlag`,zugSeite:`Schlag nach vorn`,zugHoch:`Aufwärtshaken`,zugTief:`Bodenfeger`,zugLauf:`Rennen und zuschlagen`,zugWuchtSeite:`Hammer nach vorn`,zugWuchtHoch:`Hammer nach oben`,zugWuchtTief:`Hammer zu beiden Seiten`,zugLuftNeutral:`Rundumtritt`,zugLuftVorn:`Tritt nach vorn`,zugLuftHinten:`Tritt nach hinten`,zugLuftHoch:`Schlag nach oben`,zugWurfVorn:`Wurf nach vorn`,zugWurfZurueck:`Wurf nach hinten`,zugWurfHoch:`Wurf nach oben`,zugWurfTief:`Wurf zu Boden`,zugSprung:`Springen und Doppelsprung`,zugFallen:`Durch Plattform fallen`,zugSchild:`Schild`,zugRolle:`Rolle`,zugStelle:`Auf der Stelle ausweichen`,komboDoppel:`Doppelschlag`,komboKette:`Hakenkette`,komboHimmel:`Himmelswurf`,komboWurfHaken:`Bodenwurf mit Haken`,komboFeger:`Feger mit Haken`,komboDachstuhl:`Dachstuhl`,komboSturm:`Sturmböe`,tilda:`Tilda`,onno:`Onno`,adnaya:`Adnaya`,adnayaTitel:`Adnaya, die Träumerin`,adnayaStil:`Drei Jahre alt, winzig und federleicht. Sie flitzt, springt dreimal und haut mit ihrer Stimme um. Dafür fliegt sie selbst am frühesten hinaus.`,zugBa:`„Ba!“`,zugRufVorn:`Ruf nach vorn`,zugRufHoch:`Ruf nach oben`,zugStampfer:`Aufstampfen`,zugBauchklatscher:`Bauchklatscher`,zugSchreiVorn:`Riesenschrei nach vorn`,zugSchreiHoch:`Riesenschrei nach oben`,zugTrommeln:`Auf den Boden trommeln`,zugKreisel:`Kreisel`,zugPopo:`Popo-Stupser`,zugSchrei:`Schrei`,hilfeSchrei:`Eine Schallwelle fliegt nach vorn und wird unterwegs größer. Halte die Taste, dann holt sie tiefer Luft und schreit lauter.`,zugLachanfall:`Lachanfall`,hilfeLachanfall:`Sie hopst kichernd vor. Jedes „Ha!“ schubst, das letzte wirft um.`,zugMondschaukel:`Mondschaukel`,hilfeMondschaukel:`Eine kleine Mondsichel trägt dich nach oben. Danach kannst du bis zur Landung nur noch lenken.`,zugTrotz:`Trotzanfall`,hilfeTrotz:`„Nein! Nein! Nein!“ Dreimal stampfen, die Wellen laufen nach beiden Seiten über den Boden.`,zugMondritt:`Mondritt`,hilfeMondritt:`Unter dir wächst ein Mond, auf dem du bis zu 7 Sekunden reitest. Er überrollt alle, die im Weg stehen. Springen hüpft mit ihm, in der Luft noch zweimal, hoch und runter macht ihn größer oder kleiner. Ein kleiner ist schneller und trifft härter. Mit Angriff platzt er und reißt alles ringsum mit. Wer dich oben trifft, holt dich herunter. Schwerelos fliegst du mit ihm in alle Richtungen, er wirft Spielzeug zurück, und nur ein kräftiger Treffer holt dich herunter.`,zugDreifach:`Springen und zwei Luftsprünge`,komboHopser:`Hopserlauf`,komboMondflug:`Einmal Mond und zurück`,komboNeinDoch:`Nein! Doch!`,komboQuengeln:`Großes Gequengel`,komboKannNichtSchlafen:`Kann nicht schlafen`,gegenAdnaya:`Der Bereich gilt gegen Adnaya, deine Gegnerin.`,nieAdnaya:`Klappt nicht gegen Adnaya, sie ist zu klein und zu leicht`,sojina:`Sojina`,sojinaTitel:`Sojina, die Kriegerprinzessin`,sojinaStil:`Eine keltische Prinzessin mit kühlem Blick und langem Schwert. Sie hält Abstand, trifft weit und bestraft jeden, der zu früh zuschlägt. Ganz nah am Gegner ist sie langsamer als andere.`,zugSoSchnitt:`Schneller Schnitt`,zugSoHieb:`Breiter Hieb`,zugSoHoch:`Klingenbogen`,zugSoSense:`Bodensense`,zugSoAusfall:`Ausfallschritt`,zugSoRichter:`Richterhieb`,zugSoHimmel:`Himmelsschnitt`,zugSoKreis:`Bannkreis`,zugSoLuftkreis:`Luftkreis`,zugSoFallhieb:`Fallhieb`,zugSoRueckstich:`Rückstich`,zugSoBogen:`Mondbogen`,zugSoVoran:`Schwert voran`,hilfeSoVoran:`Sie stürzt mit der Klinge nach unten und rammt sie in den Boden. Trifft schon im Fallen.`,zugSoKrone:`Kronenschlag`,hilfeSoKrone:`Kopfüber mit der Krone voran. Beim Aufprall fliegen nach beiden Seiten Edelsteinsplitter.`,zugSoKonter:`Konterhaltung`,hilfeSoKonter:`Sie hebt die Klinge vors Gesicht und wartet kurz. Trifft dich jetzt ein Schlag, prallt er ab und sie schlägt sofort zurück, umso härter, je stärker er war. Geschosse aus der Ferne zerschlägt sie nur. Kommt nichts, bist du kurz offen. Griffe helfen gegen sie.`,zugSoStich:`Sturmstich`,hilfeSoStich:`Ein blitzschneller Satz nach vorn mit gestreckter Klinge. Reicht sehr weit, danach braucht sie einen Moment.`,zugSoAuf:`Aufwärtshieb`,hilfeSoAuf:`Sie schraubt sich mit kreisender Klinge nach oben und trifft dabei mehrmals. Danach kannst du bis zur Landung nur noch lenken.`,zugSoWirbel:`Schwertwirbel`,hilfeSoWirbel:`Zwei volle Drehungen mit fliegendem Rock. Trifft nach beiden Seiten mehrmals.`,zugSoRitter:`Geisterritter`,hilfeSoRitter:`Auf ihren Befehl stürmen acht Geisterritter und ihr König durchs Bild, am Boden und durch die Luft. Sie kommen von hinten und reiten in deine Blickrichtung. Der König trifft am härtesten.`,komboSoKette:`Doppelbogen`,komboSoHimmel:`Himmelfahrt`,komboSoFall:`Hofknicks`,komboSoWurf:`Königsgruß`,komboSoSense:`Ernte`,komboSoKrieg:`Kriegstanz`,gegenSojina:`Der Bereich gilt gegen Sojina, deine Gegnerin.`,nieSojina:`Klappt nicht gegen Sojina`,kai:`Beepbob`,kaiTitel:`Beepbob, der Exopilot`,kaiStil:`Ein Technikfan im schweren Exo-Anzug, den er noch nicht ganz im Griff hat. Er schießt mit Plasma, schlägt mit der Laserklinge und kann kurz fliegen. Aus der Ferne ist er stark, beim Ausholen aber offen.`,zugBbStoss:`Mündungsstoß`,zugBbHieb:`Klingenhieb`,zugBbHoch:`Aufwärtsschnitt`,zugBbFeger:`Beinfeger`,zugBbRutsch:`Rutschtritt`,zugBbSpalter:`Spalthieb`,zugBbFontaene:`Plasmafontäne`,zugBbRund:`Rundschnitt`,zugBbKreisel:`Klingenkreis`,zugBbLuftspalter:`Luftspalter`,zugBbStiefel:`Stiefeltritt`,zugBbStrahl:`Plasma nach oben`,zugBbKlingensturz:`Klingensturz`,hilfeBbKlingensturz:`Er stößt mit der Klinge voran nach unten. Trifft schon im Fallen und reicht nach unten am weitesten.`,zugBbTriebwerk:`Triebwerksstampfer`,hilfeBbTriebwerk:`Volle Düsen nach unten. Beim Aufprall laufen zwei Plasmawellen über den Boden, eine in jede Richtung.`,zugBbPlasma:`Plasmaschuss`,hilfeBbPlasma:`Schießt genau aus dem Lauf nach vorn. Halte die Taste, dann wird die Ladung größer und trifft härter. Geht auch im Flug.`,zugBbDuese:`Düsenrutscher`,hilfeBbDuese:`Er schießt flach über den Boden und räumt Beine ab. Unter hohen Angriffen rutscht er hindurch.`,zugBbStart:`Raketenstart`,hilfeBbStart:`Die Düsen schleudern dich hoch und verbrennen, was dicht daneben steht. Danach kannst du bis zur Landung nur noch lenken.`,zugBbWirbel:`Klingenwirbel`,hilfeBbWirbel:`Zwei volle Drehungen mit weit ausgestreckter Klinge. Trifft nach beiden Seiten mehrmals.`,zugBbDauer:`Dauerstrahl`,hilfeBbDauer:`Die Kanone klappt auf und ist etwa 10 Sekunden bereit. Der Strahl feuert nur, solange du Spezial gedrückt hältst, hoch und runter schwenkt ihn. Der Rückstoß schiebt dich nach hinten: Lass vor dem Abgrund los und drück danach wieder. Die helle Linie zeigt, wie viel Energie noch da ist.`,zugBbFlug:`Fliegen`,hilfeBbFlug:`Halte Springen in der Luft, dann klappen die Flügel aus. Mit dem Stick steuerst du, auch beim Schlagen und Schießen. Der türkise Strich über dem Kopf zeigt, wie viel Treibstoff bleibt. Am Boden füllt er sich wieder.`,komboBbSchub:`Voller Schub`,komboBbStart:`Startfreigabe`,komboBbNeustart:`Neustart`,komboBbUpdate:`Zwangsupdate`,komboBbAbsturz:`Systemabsturz`,gegenKai:`Der Bereich gilt gegen Beepbob, deinen Gegner.`,nieKai:`Klappt nicht gegen Beepbob, er ist zu schwer`,figurfrage:`Wer kämpft?`,sammlung:`Figur wechseln`,sammlungFertig:`Fertig`,design:`Design`,wertTempo:`Tempo`,wertKraft:`Kraft`,wertGewicht:`Gewicht`,wertSpruenge:`Sprünge`,kampflos:`Kampf!`,onnoTitel:`Onno, der Leuchtturmwärter`,onnoStil:`Schwer und langsam, aber jeder Treffer sitzt. Halte Gegner mit Licht und Laterne auf Abstand. Der Weg zurück zur Arena fällt dir schwer.`,teilSpezial:`Spezialangriffe`,zugZiegel:`Dachziegel werfen`,hilfeZiegel:`Fliegt im Bogen. Höchstens zwei zugleich.`,zugSchlittern:`Schlittern`,hilfeSchlittern:`Taucht unter Schlägen und Geschossen durch.`,zugHaken:`Seilhaken`,hilfeHaken:`Zieht dich weit nach oben. Danach kannst du bis zur Landung nur noch lenken.`,zugBlech:`Blechschild`,hilfeBlech:`Wirft Geschosse stärker zurück, als sie kamen.`,zugLicht:`Lichtstoß`,hilfeLicht:`Fliegt gerade nach vorn und verlischt nach einem Stück.`,zugSturm:`Laternensturm`,hilfeSturm:`Du stürmst vor und steckst leichte Treffer einfach weg.`,zugHorn:`Nebelhorn`,hilfeHorn:`Drückt dich nach oben und Gegner zur Seite. Danach kannst du bis zur Landung nur noch lenken.`,zugFalle:`Laterne abstellen`,hilfeFalle:`Leuchtet erst schwach, dann scharf. Wer hineinläuft, fliegt hoch. Höchstens eine zugleich.`,teilSuper:`Superangriff`,hilfeSuper:`Die goldene Leiste füllt sich, wenn du triffst, und gut halb so schnell, wenn du einsteckst. 100 % ausgeteilter Schaden machen sie voll. Ein perfekter Block gibt sofort ein Stück dazu: Schild genau beim Treffer loslassen. Die Leiste bleibt auch, wenn du ein Leben verlierst. Ist sie voll, drücke Schild und Spezial zusammen, auch in der Luft. Auf der Tastatur geht auch E, rechts die 5 im Ziffernblock, am Handy der Stern am Rand über den Tasten.`,zugLawine:`Dachlawine`,hilfeLawine:`Ein Pfiff, und das Dach kommt herunter: Ziegel hageln auf den nächsten Gegner vor dir, zuletzt fällt ein ganzer Schornstein.`,zugLeuchtfeuer:`Leuchtfeuer`,hilfeLeuchtfeuer:`Die Laterne wird zum Leuchtturm: Ein riesiger Lichtstrahl fegt durch die ganze Arena. Wer darüber springt oder den Schild hält, bleibt heil.`,hilfeBlitz:`Im Sturm schlagen Blitze ein. Eine leuchtende Säule zeigt vorher, wo. Geh hinaus oder halte den Schild. In der Luft trägt dich der Sturm weit fort, am Boden stehst du sicherer.`,zugLaterneSeite:`Kettenlaterne nach vorn`,zugLaterneHoch:`Kettenlaterne nach oben`,zugLaterneTief:`Kettenlaterne zu beiden Seiten`,zugLaterneFeger:`Laterne über den Boden`,zugLaterneRund:`Laterne rundum`,zugLaterneVorn:`Laterne nach vorn`,zugSchulter:`Rennen und rammen`,komboWirbel:`Laternenwirbel`,komboAbraeumer:`Abräumer`,nieOnno:`Klappt nicht gegen Onno, er ist zu schwer`,nieTilda:`Klappt nicht gegen Tilda, sie ist zu leicht`,gegenOnno:`Der Bereich gilt gegen Onno, deinen Gegner.`,gegenTilda:`Der Bereich gilt gegen Tilda, deine Gegnerin.`},Eo={titel:`Crush Brawlers`,untertitel:`Storm over the Roof Garden`,laedt:`A storm is brewing …`,modusComputer:`Versus Computer`,modusZwei:`Two Players`,modusUeben:`Free Practice`,rangliste:`Leaderboard`,alle:`All`,platz:`Rank`,nochKeinPlatz:`No ranked match yet`,rangLeer:`Nobody here yet. Grab first place!`,punkte:`Ranking points`,anmelden:`Sign in`,kontoNeu:`New here`,kontoAnlegen:`Create account`,spielername:`Player name`,email:`Email`,passwort:`Password`,moment:`One moment …`,abmelden:`Sign out`,kontoLoeschen:`Delete account`,loeschFrage:`Your name, points and account will be deleted for good. To be safe, please enter your password:`,gegnerSuchen:`Find opponent`,sucht:`Searching, cancel?`,suchtHinweis:`Keep this window open. The match starts as soon as someone else is searching.`,rangHilfe:`Every online match counts if at least two signed-in players face each other. The better you place, the more points you get. Each fighter has their own points, and “All” shows the average of the fighters you have played. Facing the same opponents many times a day earns less.`,kontoWozu:`With an account your online matches count for the leaderboard. You can also play without one.`,datenschutz:`Only your player name is public. Your email and password never leave your device, only check values calculated from them are stored. Remember your password, it cannot be reset yet. Clan chats are deleted after 30 days.`,zaehltNicht:`Does not count for the leaderboard: at least two signed-in players must face each other.`,zaehltMit:`This match counts for the leaderboard. If you quit, you are out at once.`,fehlerEingabe:`Please check what you entered.`,fehlerName:`The name needs 1 to 24 visible characters and must not be offensive.`,fehlerGesperrt:`This name is reserved. Please choose another one.`,fehlerMail:`Please enter a valid email address.`,fehlerPasswort:`The password needs at least 8 characters.`,passwortHilfe:`At least 8 characters.`,nameWieder:`You changed your name recently. You can change it again from {}.`,fehlerVergeben:`This name is already taken.`,fehlerKonto:`There is already an account for this email. Please sign in.`,fehlerFalsch:`Email or password is wrong.`,fehlerZuoft:`Too many attempts. Please wait a few minutes.`,fehlerAbgemeldet:`You are no longer signed in.`,fehlerNetz:`The server cannot be reached right now.`,modusOnline:`Online`,onlineTitel:`Lobby`,raumSucht:`Connecting to the server …`,raumVoll:`This lobby is full. Open your own.`,raumRaus:`The leader removed you from the lobby.`,raumErsetzt:`The lobby is open in another window.`,raumFassung:`You have different versions of the game. Please all reload the page.`,raumAllein:`Invite friends or share the link. You are the leader.`,raumWartet:`Share the link. Whoever opens it lands here.`,raumKaempft:`A match is still running. Everyone will be back soon.`,raumWeiter:`Everyone here? “Next” takes you to rules and fighters.`,raumWartetChef:`We continue as soon as {} is ready.`,raumTeams:`You need at least two different teams.`,raumAlleBereit:`Everyone is ready. Let’s go!`,raumNochNicht:`Set the rules. You can start once everyone is ready.`,raumBereitWartet:`You are ready. {} starts the match.`,raumWaehle:`Choose your fighter and tap “Ready”.`,gast:`Guest`,lobbyLeute:`People`,lobbyKampf:`Match`,lobbyWeiter:`Next`,lobbyVerlassen:`Leave`,lobbyEinladen:`Invite people`,zurLobby:`Back to lobby`,platzFrei:`open`,platzDa:`is here`,platzWeg:`connection lost …`,platzKaempft:`still fighting`,eingeladen:`invited`,anfuehrer:`Leader`,kroneGefragt:`asked to lead`,kroneGeben:`Make leader`,kroneFrage:`{} wants to make you the leader.`,kroneAbgelehnt:`{} does not want to lead.`,neuerAnfuehrer:`{} is now the leader.`,absageVon:`{} can’t join right now.`,ladeNicht:`Withdraw invitation`,entfernen:`Remove`,annehmen:`Accept`,ablehnen:`Decline`,spaeter:`Later`,einladen:`Invite`,istDrin:`is here`,freunde:`Friends`,freundeOhneKonto:`With an account you can see which friends are online and invite them directly.`,kontoAnmelden:`Sign in or create account`,freundeLeer:`No friends yet. Enter their player name below.`,freundName:`Player name`,freundDazu:`Add`,freundWill:`wants to be your friend`,freundDa:`online`,freundLobby:`in a lobby`,freundKampf:`in a match`,freundWeg:`offline`,clan:`Clan`,chat:`Chat`,chatSenden:`Send`,chatFeld:`Write a message`,chatLeer:`No messages yet. Insults and hate are filtered out.`,chatZuSchnell:`Not so fast. Wait a few seconds.`,nameAendern:`Change name`,bildAendern:`Change picture`,bildHilfe:`This is how others see you, no matter who you fight with.`,nameHilfe:`1 to 24 characters, including special characters and emojis. You can change it later.`,fehlerZufrueh:`You can only change your name once a month.`,abbrechen:`Cancel`,ansehen:`View`,clanOhneKonto:`You need an account to join a clan.`,clanWozu:`Start a clan. Its tag then appears above every member’s name.`,clanAendern:`Name, tag, color and font of your clan:`,clanName:`Clan name`,clanKuerzel:`Tag (3 characters)`,clanFarbe:`Color`,clanSchrift:`Font`,clanGruenden:`Create clan`,clanSpeichern:`Save`,clanBearbeiten:`Edit clan`,clanVerlassen:`Leave clan`,arbeitTitel:`In progress`,arbeitStand:`As of {}`,arbeitNichts:`Nothing right now. You can edit everything.`,wunschliste:`Wish list`,wunschWozu:`The team collects all wishes here. Only what the clan leader approves goes to Claude.`,wunschLeer:`No wishes yet.`,wunschArtAllgemein:`General`,wunschArtArena:`Arenas`,wunschArtFigur:`Fighters`,wunschArtSkin:`Skins`,wunschArtKlang:`Sounds`,wunschNeuSkin:`New skin in the character editor`,skinNormal:`Default`,skinBauen:`Build a skin`,wunschNeuKlang:`New sound in the sound editor`,wunschKlangAuf:`Listen in the sound editor`,wunschSkinAuf:`Open in the character editor`,wunschNeu:`What do you wish for in the game?`,wunschDazu:`Add wish`,wunschNeuArena:`New wish in the arena editor`,wunschNeuFigur:`New wish in the character editor`,wunschOffen:`Collected`,wunschFrei:`Sent to Claude`,wunschAntwort:`Claude’s answer`,wunschFertig:`✓ Done`,wunschFertige:`Done`,wunschHaken:`Mark as done`,wunschDochOffen:`Not done yet`,wunschAnsehen:`View in the arena`,wunschSpeichern:`Save`,wunschFreigeben:`Send to Claude`,wunschLoeschen:`Delete`,wunschFrageWeg:`Really delete this wish by {}?`,wunschHand:`edited by {}`,fehlerNurTeam:`Only the HenSoKai clan can do this.`,fehlerNurChef:`Only the clan leader can do this.`,fehlerVeraltet:`This wish has changed in the meantime. Here is the latest version.`,arenaEditor:`Arena editor`,figurenEditor:`Character editor`,klangEditor:`Sound editor`,clanChef:`Leader`,clanBefoerdern:`Make leader`,clanFreundDazu:`Add friend`,clanFreundJa:`Accept request`,clanFreundGefragt:`Request sent`,clanFreundIst:`Friend ✓`,clanBeitreten:`Join`,clanVon:`Invited by {}`,clanEinladung:`{} invites you to the clan “{}”.`,clanFrageChef:`Make {} the clan leader? You will no longer be the leader.`,clanFrageRaus:`Remove {} from the clan?`,clanFrageWeg:`Leave the clan “{}”?`,clanFrageEnde:`You are the only one in the clan “{}”. Leaving will dissolve it. Leave anyway?`,fehlerKuerzel:`The tag needs exactly three visible characters and must not be offensive.`,fehlerClanVergeben:`There is already a clan with this name.`,fehlerKuerzelVergeben:`Another clan already uses this tag.`,fehlerSchonClan:`You are already in a clan.`,fehlerSchonDrin:`Already in the clan.`,fehlerClanVoll:`The clan is full.`,freundMeldung:`offline, gets a notification`,meldungenAus:`Notify me about invitations`,meldungenAn:`Notifications are on ✓`,meldungenMoment:`One moment …`,meldungenFehler:`That did not work. In Brave: Settings, Privacy, turn on “Use Google services for push messaging”.`,meldungenGesperrt:`Notifications are blocked for this site. You can change that in your browser settings.`,meldungenErstApp:`On iPhone and iPad you can get invitations as notifications once the game is on your home screen.`,freundGefragt:`not confirmed yet`,freundEntfernen:`Remove friend`,freundOk:`Request sent.`,freundUnbekannt:`There is no player with this name.`,freundSelbst:`That’s you.`,freundSchon:`You are already friends or the request is pending.`,freundVoll:`Your friends list is full.`,regelModus:`Mode`,modusAlle:`Free for all`,modusTeams:`Teams`,regelLeben:`Lives`,regelKarte:`Arena`,karteDachgarten:`Roof Garden`,karteLeuchtturm:`Lighthouse`,karteTraummond:`Dream Moon`,karteTraeger:`Space Carrier`,karteBurgruine:`Castle Ruins`,dracheNaht:`Dragon! Get out of its shadow!`,dracheHat:`The dragon has grabbed someone!`,dracheTraegt:`Mash attack to break free!`,nachtNaht:`Night is falling! The old castle awakens`,morgenNaht:`Dawn is breaking! Get off the ghost walls!`,haendeNahen:`Dark flowers: hands are about to grab!`,geistNaht:`A ghost seeks a victim! Hit someone to pass it on`,giftNaht:`Poison fog is rising! Get up high!`,glockeSchlaegt:`On the twelfth stroke everyone swaps places!`,mitGefahr:`Hazards on`,ohneGefahr:`No hazards`,schiffLandet:`Ship landing! Move!`,schiffStartet:`Ship launching! Jump!`,sonneWarnt:`Sunrise! Get into the shade!`,sonneBrennt:`Stay in the shade!`,rollWarnt:`The ship is about to roll! Hold on!`,rollt:`Push against it!`,mitSchwebe:`Zero gravity`,ohneSchwebe:`Gravity only`,schwebe1:`Gravity is about to fail!`,schwebe2:`Zero gravity! Fly freely`,schwebe3:`Gravity returns! Get down!`,mitFlut:`Flood`,ohneFlut:`No flood`,flut:`Tidal wave! Get on the disc!`,teamRot:`Team Red`,teamBlau:`Team Blue`,teamGelb:`Team Yellow`,kampfStarten:`Start match`,einladungVon:`{} invites you to a lobby.`,anfrageVon:`{} wants to be your friend.`,gegangen:`{} has left.`,gewinnt:`{} wins!`,siegRot:`Team Red wins!`,siegBlau:`Team Blue wins!`,siegGelb:`Team Yellow wins!`,netzWartetAuf:`Waiting for {} …`,bereit:`Ready`,dochNicht:`Not ready yet`,linkTeilen:`Share link`,deineFigur:`Your fighter`,gegenspieler:`Opponent`,siegGegner:`Your opponent wins`,klangLaedt:`Loading music …`,netzWartet:`Waiting for the other player …`,netzWeg:`Connection lost`,netzAuseinander:`The two games no longer match`,gegner:`How strong should the computer be?`,uebungsfigur:`Dummy`,uebtVerhalten:`Dummy`,steht:`stands still`,lenkt:`drifts away`,schildet:`shields`,springt:`jumps`,kaempft:`fights`,uebtSchaden:`Damage`,steigt:`builds up`,uebtTempo:`Speed`,uebtNeu:`Reset`,treffer:`hits`,sehrleicht:`Very Easy`,leicht:`Easy`,schwer:`Hard`,zurueck:`Back`,verlassen:`Quit Game`,verlassenFrage:`Quit the game?`,verlassenBleiben:`Stay`,verlassenTschuess:`See you soon!`,verlassenHinweis:`The game is paused. You can close this window now.`,verlassenDochNicht:`Keep Playing`,installieren:`Install as App`,appSchritt1:`Tap “Share” in your browser. On iPad the icon is at the top, on iPhone usually at the bottom.`,appSchritt2:`Choose “Add to Home Screen”, then “Add”. If you don’t see it, tap “View More” first.`,appSafari:`Not there at all, for example in Brave? Choose “Open in Safari” from the same list and tap “Share” again there.`,linkKopieren:`Copy Link`,kopiert:`Copied!`,verstanden:`Got it`,du:`You`,computer:`Computer`,spieler1:`Player 1`,spieler2:`Player 2`,los:`Go!`,vorbei:`Game!`,siegDu:`You win!`,siegComputer:`The computer wins`,sieg1:`Player 1 wins!`,sieg2:`Player 2 wins!`,unentschieden:`It’s a draw!`,nochmal:`Play Again`,zumTitel:`Title Screen`,ausgeteilt:`Damage dealt`,dauer:`Time`,fehler:`The game could not start. Please reload the page or use an up-to-date browser.`,drehen:`Please turn your phone sideways`,tippenStart:`Tap to start`,tasteStart:`Press any key`,springen:`Jump`,angriff:`Attack`,spezial:`Special`,schild:`Shield`,einstellungen:`Settings`,sprache:`Language (Sprache)`,schliessen:`Continue`,vollbild:`Fullscreen`,qualitaet:`Graphics quality`,auto:`Automatic`,niedrig:`Low`,mittel:`Medium`,hoch:`High`,sehrhoch:`Very High`,musikLaut:`Music`,geraeuschLaut:`Sound effects`,mitWind:`Gusts`,ohneWind:`Calm`,windKurz:`Weather`,wind:`Arena hazards (storm, flood, zero gravity)`,boe:`Storm gust`,ruhig:`Less shaking and flashing`,balken:`Damage bar visibility`,knopfGroesse:`Button size`,knopfDeckkraft:`Button visibility`,stick:`Stick`,digipad:`D-pad`,stickOderPad:`Stick or D-pad`,verschieben:`Choose and move`,zieheHin:`Drag it to the right spot with your finger.`,platzZurueck:`Reset`,fertig:`Done`,gespiegelt:`Mirror for left-handers`,bildrate:`Show frame rate`,bilder:`fps`,langsamste:`slowest`,hilfeZwei:`The right side can also use the number pad: 0 jumps, 1 attacks, 3 shields. One controller plays Player 2, two controllers play both.`,hilfeUmdrehen:`Turning: Press the other way in the middle of an attack. During the wind-up the attack turns with you, afterwards it is cut short. Back and attack hits straight behind you.`,hilfeSchild:`Shield: It blocks hits and shrinks as it does. If it breaks, you are dazed. Let go exactly as a hit lands for a perfect block.`,hilfeAusweichen:`Dodge: Shield plus a direction. Sideways rolls, down dodges on the spot. In the air you can dodge once until you land.`,hilfeGriff:`Grab: Shield and attack together, even through a shield. Then a direction throws and attack hits. If you are being held, mash the buttons.`,hilfeKante:`You can hang on to any ledge: up climbs, down lets go.`,hilfeBalken:`The bar above each head shows damage. When it is full, it blinks: the next hit is sure to knock that fighter out.`,leertaste:`Space`,minustaste:`/`,halten:`hold`,reiterAllgemein:`General`,reiterZuege:`Moves & Combos`,tastenFuer:`Buttons for`,tastatur:`Keyboard`,links:`Two players, left`,rechts:`Two players, right`,controller:`Controller`,finger:`Touchscreen`,tildaTitel:`Tilda the Roofer`,tildaStil:`Light and fast. String quick hits together, and don’t get knocked out early yourself.`,lesehilfe:`Shown facing right. When you face left, swap the directions. › means then, + means together.`,teilKombos:`Combos`,hilfeKombos:`Follow up as soon as the hit lands, and chase your opponent. Try them on the dummy in Free Practice.`,kombosImmer:`Combos always work`,kombosSchaden:`Combos need the right damage`,hilfeImmer:`Combo hits always send the opponent just the right distance, however much damage they have, and they can’t drift away. After three hits in a row they are free again. That goes for hits against you, too.`,hilfeSchaden:`The more damage the opponent has, the further they fly. The coloured bar shows the damage at which the combo works: below it they recover too soon, above it they fly too far away.`,teilBoden:`Ground attacks`,teilWucht:`Smash attacks`,hilfeWucht:`Hold to charge, let go to strike. The longer, the harder.`,teilStampfer:`Plunges from the air`,hilfeStampfer:`Jump, then press down and an attack button. You drop straight down no matter where you were flying. Off the stage the plunge breaks off.`,zugDachnagel:`Roof nail`,hilfeDachnagel:`Hammer first, like a nail into the roof. Quick, and whoever is hit pops up into the air.`,zugDachluke:`Trapdoor`,hilfeDachluke:`She breaks through the roof and cannot be hurt below for up to two seconds. Run where you like and burst out with any button. A glow in your colour gives you away.`,zugAnkerschlag:`Anchor drop`,hilfeAnkerschlag:`The lantern lands like an anchor. The shockwave reaches far to both sides, but he is slow to get up.`,zugBlitzableiter:`Lightning rod`,hilfeBlitzableiter:`He holds the lantern up and lightning strikes it on landing. Narrow but strong, and it also hits high above him.`,zugPopoklatscher:`Bum bouncer`,hilfePopoklatscher:`Bottom first! She bounces back up and can jump again right away.`,zugSchlummermond:`Slumber moon`,hilfeSchlummermond:`She dozes off on her moon and heals 12 % if nobody wakes her. After that the moon is tired for 20 seconds.`,teilLuft:`Air attacks`,hilfeLuft:`Jump first, then attack.`,teilGriff:`Grab and throws`,teilMoves:`Moves`,teilAbwehr:`Shield and dodge`,teilBewegung:`Movement`,zugPacken:`Grab`,zugStoss:`Hold and hit`,zugHochziehen:`Climb up a ledge`,zugLeicht:`Quick jab`,zugSeite:`Forward strike`,zugHoch:`Uppercut`,zugTief:`Low sweep`,zugLauf:`Run and strike`,zugWuchtSeite:`Hammer forward`,zugWuchtHoch:`Hammer up`,zugWuchtTief:`Hammer both sides`,zugLuftNeutral:`Spin kick`,zugLuftVorn:`Forward kick`,zugLuftHinten:`Back kick`,zugLuftHoch:`Upward strike`,zugWurfVorn:`Forward throw`,zugWurfZurueck:`Back throw`,zugWurfHoch:`Up throw`,zugWurfTief:`Down throw`,zugSprung:`Jump and double jump`,zugFallen:`Drop through platform`,zugSchild:`Shield`,zugRolle:`Roll`,zugStelle:`Dodge on the spot`,komboDoppel:`Double jab`,komboKette:`Uppercut chain`,komboHimmel:`Sky throw`,komboWurfHaken:`Slam and uppercut`,komboFeger:`Sweep and uppercut`,komboDachstuhl:`Rafter breaker`,komboSturm:`Storm gust`,tilda:`Tilda`,onno:`Onno`,adnaya:`Adnaya`,adnayaTitel:`Adnaya the Dreamer`,adnayaStil:`Three years old, tiny and light as a feather. She darts around, jumps three times and knocks people over with her voice. But she also gets knocked out the earliest.`,zugBa:`“Bah!”`,zugRufVorn:`Shout forward`,zugRufHoch:`Shout upward`,zugStampfer:`Foot stomp`,zugBauchklatscher:`Belly flop`,zugSchreiVorn:`Giant scream forward`,zugSchreiHoch:`Giant scream upward`,zugTrommeln:`Drum on the floor`,zugKreisel:`Spinning top`,zugPopo:`Bum bump`,zugSchrei:`Scream`,hilfeSchrei:`A sound wave flies forward and grows on the way. Hold the button to take a deeper breath and scream louder.`,zugLachanfall:`Laughing fit`,hilfeLachanfall:`She hops forward giggling. Every “Ha!” pushes, the last one knocks over.`,zugMondschaukel:`Moon swing`,hilfeMondschaukel:`A little crescent moon carries you up. After that you can only steer until you land.`,zugTrotz:`Tantrum`,hilfeTrotz:`“No! No! No!” Three stomps, and the waves run along the ground to both sides.`,zugMondritt:`Moon ride`,hilfeMondritt:`A moon grows beneath you and you ride it for up to 7 seconds. It rolls over anyone in the way. Jump makes it hop, twice more in the air, up and down make it bigger or smaller. A small one is faster and hits harder. Attack makes it burst and blasts everyone nearby. Anyone who hits you up there knocks you off. In zero gravity you fly it in any direction, it bats toys away, and only a strong hit knocks you off.`,zugDreifach:`Jump and two air jumps`,komboHopser:`Hop and spin`,komboMondflug:`To the moon and back`,komboNeinDoch:`No! Yes!`,komboQuengeln:`Big fuss`,komboKannNichtSchlafen:`Cannot sleep`,gegenAdnaya:`The range applies to Adnaya, your opponent.`,nieAdnaya:`Does not work on Adnaya, too small and too light`,sojina:`Sojina`,sojinaTitel:`Sojina the Warrior Princess`,sojinaStil:`A Celtic princess with a cool gaze and a long sword. She keeps her distance, reaches far and punishes anyone who strikes too early. Up close she is slower than others.`,zugSoSchnitt:`Quick cut`,zugSoHieb:`Broad slash`,zugSoHoch:`Blade arc`,zugSoSense:`Ground scythe`,zugSoAusfall:`Lunge`,zugSoRichter:`Verdict`,zugSoHimmel:`Sky cut`,zugSoKreis:`Warding circle`,zugSoLuftkreis:`Air circle`,zugSoFallhieb:`Falling slash`,zugSoRueckstich:`Back stab`,zugSoBogen:`Moon arc`,zugSoVoran:`Sword first`,hilfeSoVoran:`She plunges blade down and rams it into the ground. Hits on the way down.`,zugSoKrone:`Crown strike`,hilfeSoKrone:`Head over heels, crown first. On impact, gem shards fly out to both sides.`,zugSoKonter:`Counter stance`,hilfeSoKonter:`She raises the blade to her face and waits a moment. If a strike hits you now, it bounces off and she strikes back at once, harder the stronger it was. Shots from afar are only shattered. If nothing comes, you are open for a moment. Grabs beat it.`,zugSoStich:`Storm thrust`,hilfeSoStich:`A lightning leap forward with the blade outstretched. Reaches very far, then she needs a moment.`,zugSoAuf:`Rising slash`,hilfeSoAuf:`She spirals upwards with a circling blade and hits several times. After that you can only steer until you land.`,zugSoWirbel:`Sword whirl`,hilfeSoWirbel:`Two full spins with a flying skirt. Hits several times on both sides.`,zugSoRitter:`Ghost knights`,hilfeSoRitter:`At her command eight ghost knights and their king charge across the screen, on the ground and through the air. They come from behind and ride the way you face. The king hits hardest.`,komboSoKette:`Double arc`,komboSoHimmel:`Ascension`,komboSoFall:`Curtsy`,komboSoWurf:`Royal greeting`,komboSoSense:`Harvest`,komboSoKrieg:`War dance`,gegenSojina:`The range applies to Sojina, your opponent.`,nieSojina:`Does not work on Sojina`,kai:`Beepbob`,kaiTitel:`Beepbob the Exo Pilot`,kaiStil:`A tech fan in a heavy exo suit he has not quite mastered yet. He fires plasma, swings a laser blade and can fly for a short time. Strong from afar, but open while winding up.`,zugBbStoss:`Muzzle jab`,zugBbHieb:`Blade strike`,zugBbHoch:`Rising cut`,zugBbFeger:`Leg sweep`,zugBbRutsch:`Sliding kick`,zugBbSpalter:`Cleaver`,zugBbFontaene:`Plasma fountain`,zugBbRund:`Round cut`,zugBbKreisel:`Blade circle`,zugBbLuftspalter:`Air cleaver`,zugBbStiefel:`Boot kick`,zugBbStrahl:`Plasma upwards`,zugBbKlingensturz:`Blade plunge`,hilfeBbKlingensturz:`He dives blade first. Hits on the way down and has the longest reach below him.`,zugBbTriebwerk:`Thruster stomp`,hilfeBbTriebwerk:`Full thrust downwards. On impact two plasma waves run along the ground, one in each direction.`,zugBbPlasma:`Plasma shot`,hilfeBbPlasma:`Fires forward straight from the barrel. Hold the button for a bigger charge that hits harder. Also works in flight.`,zugBbDuese:`Jet slide`,hilfeBbDuese:`He shoots flat across the ground and takes out legs. Slides underneath high attacks.`,zugBbStart:`Rocket launch`,hilfeBbStart:`The jets hurl you upwards and burn anyone standing close. After that you can only steer until you land.`,zugBbWirbel:`Blade whirl`,hilfeBbWirbel:`Two full spins with the blade stretched out. Hits several times on both sides.`,zugBbDauer:`Plasma beam`,hilfeBbDauer:`The cannon unfolds and stays ready for about 10 seconds. The beam only fires while you hold special, up and down swivel it. The recoil pushes you back: let go before the edge, then press again. The bright line shows how much energy is left.`,zugBbFlug:`Flying`,hilfeBbFlug:`Hold jump in the air and the wings unfold. Steer with the stick, even while striking and shooting. The turquoise line above your head shows how much fuel is left. It refills on the ground.`,komboBbSchub:`Full thrust`,komboBbStart:`Cleared for launch`,komboBbNeustart:`Reboot`,komboBbUpdate:`Forced update`,komboBbAbsturz:`System crash`,gegenKai:`The range applies to Beepbob, your opponent.`,nieKai:`Does not work on Beepbob, too heavy`,figurfrage:`Who is fighting?`,sammlung:`Change fighter`,sammlungFertig:`Done`,design:`Outfit`,wertTempo:`Speed`,wertKraft:`Power`,wertGewicht:`Weight`,wertSpruenge:`Jumps`,kampflos:`Fight!`,onnoTitel:`Onno the Lighthouse Keeper`,onnoStil:`Heavy and slow, but every hit counts. Keep opponents away with light and lantern. Getting back to the stage is hard for you.`,teilSpezial:`Special moves`,zugZiegel:`Throw roof tile`,hilfeZiegel:`Flies in an arc. Two at a time at most.`,zugSchlittern:`Slide`,hilfeSchlittern:`Slips under punches and projectiles.`,zugHaken:`Grappling hook`,hilfeHaken:`Pulls you far up. After that you can only steer until you land.`,zugBlech:`Metal sheet`,hilfeBlech:`Sends projectiles back harder than they came.`,zugLicht:`Light blast`,hilfeLicht:`Flies straight ahead and fades after a while.`,zugSturm:`Lantern charge`,hilfeSturm:`You charge ahead and shrug off light hits.`,zugHorn:`Foghorn`,hilfeHorn:`Pushes you up and opponents aside. After that you can only steer until you land.`,zugFalle:`Set down lantern`,hilfeFalle:`Glows dimly at first, then it is armed. Anyone who walks into it is launched. One at a time.`,teilSuper:`Super attack`,hilfeSuper:`The golden bar fills when you land hits, and a bit more than half as fast when you get hit. 100 % damage dealt fills it. A perfect block adds a chunk at once: let go of the shield right as the hit lands. The bar also stays when you lose a life. Once it is full, press shield and special together, in the air too. On a keyboard you can also press E, on the right side the 5 on the number pad, on a phone the star at the edge above the buttons.`,zugLawine:`Roof avalanche`,hilfeLawine:`One whistle and the roof comes down: tiles hail onto the nearest opponent in front of you, then a whole chimney follows.`,zugLeuchtfeuer:`Lighthouse beam`,hilfeLeuchtfeuer:`The lantern becomes a lighthouse: a huge beam sweeps across the whole stage. Jump over it or hold your shield to stay safe.`,hilfeBlitz:`Lightning strikes during a storm. A glowing column shows where it will hit. Step out of it or hold your shield. In the air the storm carries you far, on the ground you are safer.`,zugLaterneSeite:`Chain lantern forward`,zugLaterneHoch:`Chain lantern upward`,zugLaterneTief:`Chain lantern to both sides`,zugLaterneFeger:`Lantern along the ground`,zugLaterneRund:`Lantern all around`,zugLaterneVorn:`Lantern forward`,zugSchulter:`Run and ram`,komboWirbel:`Lantern Whirl`,komboAbraeumer:`Clean Sweep`,nieOnno:`Does not work on Onno, too heavy`,nieTilda:`Does not work on Tilda, too light`,gegenOnno:`The range applies to Onno, your opponent.`,gegenTilda:`The range applies to Tilda, your opponent.`};function es(e){return(xo.sprache===`en`?Eo:To)[e]}function ts(e,...t){return e.dataset.text=t.join(` `),e.textContent=t.map(es).join(`, `),e}function ns(){return[...document.querySelectorAll(`[data-text]`)].some(e=>e.dataset.text&&e.textContent!==e.dataset.text.split(` `).map(es).join(`, `))}function rs(){document.documentElement.lang=xo.sprache,document.title=es(`titel`),document.querySelectorAll(`[data-text]`).forEach(e=>{e.dataset.text&&ts(e,...e.dataset.text.split(` `))}),document.querySelectorAll(`[data-label]`).forEach(e=>e.setAttribute(`aria-label`,es(e.dataset.label)))}function is(e){let t=document.createElement(`button`),n=document.createElement(`span`);return t.type=`button`,t.className=`zurueckknopf`,t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`,ts(n,`zurueck`),t.append(n),t.addEventListener(`click`,e),t}var as=e=>(e.match(/assets\/[\w.-]+\.(?:js|css)/g)??[]).sort().join();async function os(e){if(e())try{let t=await fetch(location.pathname,{cache:`no-cache`});if(!t.ok)return;let n=as(await t.text()),r=as([...document.querySelectorAll(`script[src], link[rel=stylesheet], link[rel=modulepreload]`)].map(e=>e.getAttribute(`src`)??e.getAttribute(`href`)).join(` `));if(!n||n===r||!e()||sessionStorage.getItem(`fassung`)===n)return;sessionStorage.setItem(`fassung`,n),location.reload()}catch{}}function ss(e){navigator.serviceWorker?.register(`./sw.js`).catch(()=>void 0),document.addEventListener(`visibilitychange`,()=>{document.hidden||os(e)}),setInterval(()=>{document.hidden||os(e)},12e4)}var cs=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 6.5L12 3l4 3.5M8 10H6v11h12V10h-2"/></svg>`,ls=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`;function us(){return/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}function ds(){return matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches||navigator.standalone===!0}function fs(e){let t=t=>{e.querySelector(`.app`)?.remove();let n=document.createElement(`button`);n.type=`button`,n.className=`app`,ts(n,`installieren`),n.addEventListener(`click`,()=>t(n)),e.append(n)};us()&&!ds()&&t(()=>{let t=function(){let e=document.createElement(`dialog`);e.className=`menue anleitung`,e.innerHTML=`<h2>${es(`installieren`)}</h2><ol>
    <li>${cs}<span>${es(`appSchritt1`)}</span></li>
    <li>${ls}<span>${es(`appSchritt2`)}</span></li></ol>
    <p class="hilfe">${es(`appSafari`)}</p>
    <div class="fuss"><button type="button" class="kopieren">${es(`linkKopieren`)}</button><button type="button" class="haupt">${es(`verstanden`)}</button></div>`;let t=e.querySelector(`.kopieren`);return t.addEventListener(`click`,()=>{navigator.clipboard.writeText(location.origin+location.pathname).then(()=>{t.textContent=es(`kopiert`)},()=>void 0)}),e.querySelector(`.haupt`).addEventListener(`click`,()=>e.close()),e.append(is(()=>e.close())),e.addEventListener(`keydown`,e=>e.stopPropagation()),e.addEventListener(`close`,()=>e.remove()),e}();e.parentElement.append(t),t.showModal()}),addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),t(t=>{e.prompt(),t.remove()})}),addEventListener(`appinstalled`,()=>e.querySelector(`.app`)?.remove())}var ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hs=`attached`,gs=1e3,_s=1001,vs=1002,ys=1003,bs=1004,xs=1005,Ss=1006,Cs=1007,ws=1008,Ts=1009,Es=1010,ec=1011,tc=1012,nc=1013,rc=1014,ic=1015,ac=1016,oc=1017,sc=1018,cc=1020,lc=35902,uc=35899,dc=1021,fc=1022,pc=1023,mc=1026,hc=1027,gc=1028,_c=1029,vc=1030,yc=1031,bc=1033,xc=33776,Sc=33777,Cc=33778,wc=33779,Tc=35840,Ec=35841,el=35842,tl=35843,nl=36196,rl=37492,il=37496,al=37488,ol=37489,sl=37490,cl=37491,ll=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,hl=37814,gl=37815,_l=37816,vl=37817,yl=37818,bl=37819,xl=37820,Sl=37821,Cl=36492,wl=36494,Tl=36495,El=36283,eu=36284,tu=36285,nu=36286,ru=2201,iu=2202,au=2300,ou=2301,su=2302,cu=2303,lu=2400,uu=2401,du=2402,fu=2500,pu=2501,mu=3200,hu=`srgb`,gu=`srgb-linear`,_u=`linear`,vu=`srgb`,yu=7680,bu=35044,xu=35048,Su=2e3;function Cu(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wu={};function Tu(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Eu(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Eu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Eu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ed(...e){let t=e.join(` `);t in wu||(wu[t]=!0,W(...e))}var td={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nd=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),id=1234567,ad=Math.PI/180,od=180/Math.PI;function sd(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rd[e&255]+rd[e>>8&255]+rd[e>>16&255]+rd[e>>24&255]+`-`+rd[t&255]+rd[t>>8&255]+`-`+rd[t>>16&15|64]+rd[t>>24&255]+`-`+rd[n&63|128]+rd[n>>8&255]+`-`+rd[n>>16&255]+rd[n>>24&255]+rd[r&255]+rd[r>>8&255]+rd[r>>16&255]+rd[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function cd(e,t){return(e%t+t)%t}function ld(e,t,n){return(1-n)*e+n*t}function ud(e){return 2**Math.floor(Math.log2(e))}function dd(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var md={DEG2RAD:ad,RAD2DEG:od,generateUUID:sd,clamp:K,euclideanModulo:cd,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ld,damp:function(e,t,n,r){return ld(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cd(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(id=e);let t=id+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ad},radToDeg:function(e){return e*od},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ud,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pd,denormalize:fd},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hd=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gd.copy(this).projectOnVector(e),this.sub(gd)}reflect(e){return this.sub(gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gd=new J,_d=new hd,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ed(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vd.makeScale(e,t)),this}rotate(e){return ed(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vd.makeRotation(-e)),this}translate(e,t){return ed(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vd=new Y,yd=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xd=function(){let e={enabled:!0,workingColorSpace:gu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sd(e.r),e.g=Sd(e.g),e.b=Sd(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cd(e.r),e.g=Cd(e.g),e.b=Cd(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_u:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gu]:{primaries:t,whitePoint:r,transfer:_u,toXYZ:yd,fromXYZ:bd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hu},outputColorSpaceConfig:{drawingBufferColorSpace:hu}},[hu]:{primaries:t,whitePoint:r,transfer:vu,toXYZ:yd,fromXYZ:bd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hu}}}),e}();function Sd(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cd(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wd,Td=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wd===void 0&&(wd=Cu(`canvas`)),wd.width=e.width,wd.height=e.height;let t=wd.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wd}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Cu(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sd(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sd(t[e]/255)*255):t[e]=Sd(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ed=0,ef=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=sd(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tf(r[t].image)):e.push(tf(r[t]))}else e=tf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Td.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var nf=0,rf=new J,af=class e extends nd{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_s,i=_s,a=Ss,o=ws,s=pc,c=Ts,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=sd(),this.name=``,this.source=new ef(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rf).x}get height(){return this.source.getSize(rf).y}get depth(){return this.source.getSize(rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x-=Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y-=Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};af.DEFAULT_IMAGE=null,af.DEFAULT_MAPPING=300,af.DEFAULT_ANISOTROPY=1;var of=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sf=class extends nd{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ss,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new of(0,0,e,t),this.scissorTest=!1,this.viewport=new of(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new af({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ss,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ef(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cf=class extends sf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lf=class extends af{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ys,this.minFilter=ys,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uf=class extends af{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ys,this.minFilter=ys,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},X=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/df.setFromMatrixColumn(e,0).length(),i=1/df.setFromMatrixColumn(e,1).length(),a=1/df.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pf,e,mf)}lookAt(e,t,n){let r=this.elements;return _f.subVectors(e,t),_f.lengthSq()===0&&(_f.z=1),_f.normalize(),hf.crossVectors(n,_f),hf.lengthSq()===0&&(Math.abs(n.z)===1?_f.x+=1e-4:_f.z+=1e-4,_f.normalize(),hf.crossVectors(n,_f)),hf.normalize(),gf.crossVectors(_f,hf),r[0]=hf.x,r[4]=gf.x,r[8]=_f.x,r[1]=hf.y,r[5]=gf.y,r[9]=_f.y,r[2]=hf.z,r[6]=gf.z,r[10]=_f.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=df.set(r[0],r[1],r[2]).length(),o=df.set(r[4],r[5],r[6]).length(),s=df.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ff.copy(this);let c=1/a,l=1/o,u=1/s;return ff.elements[0]*=c,ff.elements[1]*=c,ff.elements[2]*=c,ff.elements[4]*=l,ff.elements[5]*=l,ff.elements[6]*=l,ff.elements[8]*=u,ff.elements[9]*=u,ff.elements[10]*=u,t.setFromRotationMatrix(ff),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Su,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Su,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},df=new J,ff=new X,pf=new J(0,0,0),mf=new J(1,1,1),hf=new J,gf=new J,_f=new J,vf=new X,yf=new hd,bf=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bf.DEFAULT_ORDER=`XYZ`;var xf=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sf=0,Cf=new J,wf=new hd,Tf=new X,Ef=new J,ep=new J,tp=new J,np=new hd,rp=new J(1,0,0),ip=new J(0,1,0),ap=new J(0,0,1),op={type:`added`},sp={type:`removed`},cp={type:`childadded`,child:null},lp={type:`childremoved`,child:null},up=!0,dp=!0,fp=class e extends nd{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=sd(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new bf,r=new hd,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new X},normalMatrix:{value:new Y}}),this.matrix=new X,this.matrixWorld=new X,this.matrixAutoUpdate=up,this.matrixWorldAutoUpdate=dp,this.matrixWorldNeedsUpdate=!1,this.layers=new xf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wf.setFromAxisAngle(e,t),this.quaternion.multiply(wf),this}rotateOnWorldAxis(e,t){return wf.setFromAxisAngle(e,t),this.quaternion.premultiply(wf),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(ap,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tf.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ef.copy(e):Ef.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ep.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tf.lookAt(ep,Ef,this.up):Tf.lookAt(Ef,ep,this.up),this.quaternion.setFromRotationMatrix(Tf),r&&(Tf.extractRotation(r.matrixWorld),wf.setFromRotationMatrix(Tf),this.quaternion.premultiply(wf.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),cp.child=e,this.dispatchEvent(cp),cp.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),lp.child=e,this.dispatchEvent(lp),lp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tf.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tf.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tf),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),cp.child=e,this.dispatchEvent(cp),cp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ep,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ep,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ed(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),up}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ed(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),up=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ed(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),dp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ed(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),dp=e}};fp.DEFAULT_UP=new J(0,1,0);var pp=class extends fp{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mp={type:`move`},hp=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pp,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pp,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pp,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pp;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gp={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_p={h:0,s:0,l:0},vp={h:0,s:0,l:0};function yp(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xd.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xd.workingColorSpace){return this.r=e,this.g=t,this.b=n,xd.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xd.workingColorSpace){if(e=cd(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yp(i,r,e+1/3),this.g=yp(i,r,e),this.b=yp(i,r,e-1/3)}return xd.colorSpaceToWorking(this,r),this}setStyle(e,t=hu){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hu){let n=gp[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sd(e.r),this.g=Sd(e.g),this.b=Sd(e.b),this}copyLinearToSRGB(e){return this.r=Cd(e.r),this.g=Cd(e.g),this.b=Cd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hu){return xd.workingToColorSpace(bp.copy(this),e),Math.round(K(bp.r*255,0,255))*65536+Math.round(K(bp.g*255,0,255))*256+Math.round(K(bp.b*255,0,255))}getHexString(e=hu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xd.workingColorSpace){xd.workingToColorSpace(bp.copy(this),t);let n=bp.r,r=bp.g,i=bp.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xd.workingColorSpace){return xd.workingToColorSpace(bp.copy(this),t),e.r=bp.r,e.g=bp.g,e.b=bp.b,e}getStyle(e=hu){xd.workingToColorSpace(bp.copy(this),e);let t=bp.r,n=bp.g,r=bp.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_p),this.setHSL(_p.h+e,_p.s+t,_p.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_p),e.getHSL(vp),_p.s===0&&(_p.h=vp.h),vp.s===0&&(vp.h=_p.h);let n=ld(_p.h,vp.h,t),r=ld(_p.s,vp.s,t),i=ld(_p.l,vp.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bp=new Z;Z.NAMES=gp;var xp=class extends fp{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bf,this.environmentIntensity=1,this.environmentRotation=new bf,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sp=new J,Cp=new J,wp=new J,Tp=new J,Ep=new J,em=new J,tm=new J,nm=new J,rm=new J,im=new J,am=new of,om=new of,sm=new of,cm=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sp.subVectors(e,t),r.cross(Sp);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Sp.subVectors(r,t),Cp.subVectors(n,t),wp.subVectors(e,t);let a=Sp.dot(Sp),o=Sp.dot(Cp),s=Sp.dot(wp),c=Cp.dot(Cp),l=Cp.dot(wp),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tp)!==null&&Tp.x>=0&&Tp.y>=0&&Tp.x+Tp.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Tp)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Tp.x),s.addScaledVector(a,Tp.y),s.addScaledVector(o,Tp.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return am.setScalar(0),om.setScalar(0),sm.setScalar(0),am.fromBufferAttribute(e,t),om.fromBufferAttribute(e,n),sm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(am,i.x),a.addScaledVector(om,i.y),a.addScaledVector(sm,i.z),a}static isFrontFacing(e,t,n,r){return Sp.subVectors(n,t),Cp.subVectors(e,t),Sp.cross(Cp).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sp.subVectors(this.c,this.b),Cp.subVectors(this.a,this.b),Sp.cross(Cp).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ep.subVectors(r,n),em.subVectors(i,n),nm.subVectors(e,n);let s=Ep.dot(nm),c=em.dot(nm);if(s<=0&&c<=0)return t.copy(n);rm.subVectors(e,r);let l=Ep.dot(rm),u=em.dot(rm);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ep,a);im.subVectors(e,i);let f=Ep.dot(im),p=em.dot(im);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(em,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tm.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tm,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ep,a).addScaledVector(em,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lm=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dm.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dm.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dm):dm.fromBufferAttribute(r,t),dm.applyMatrix4(e.matrixWorld),this.expandByPoint(dm);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fm.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fm.copy(e.boundingBox)),fm.applyMatrix4(e.matrixWorld),this.union(fm)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,dm),dm.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ym),bm.subVectors(this.max,ym),pm.subVectors(e.a,ym),mm.subVectors(e.b,ym),hm.subVectors(e.c,ym),!wm(Cm,pm,mm,hm,bm)))return!1;gm.subVectors(mm,pm),_m.subVectors(hm,mm),vm.subVectors(pm,hm);let t=[0,-gm.z,gm.y,0,-_m.z,_m.y,0,-vm.z,vm.y,gm.z,0,-gm.x,_m.z,0,-_m.x,vm.z,0,-vm.x,-gm.y,gm.x,0,-_m.y,_m.x,0,-vm.y,vm.x,0];return wm(t,pm,mm,hm,bm)?(xm.crossVectors(gm,_m),t=[xm.x,xm.y,xm.z],wm(t,pm,mm,hm,bm)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dm).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dm).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(um[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),um[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),um[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),um[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),um[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),um[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),um[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),um[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(um)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},um=[new J,new J,new J,new J,new J,new J,new J,new J],dm=new J,fm=new lm,pm=new J,mm=new J,hm=new J,gm=new J,_m=new J,vm=new J,ym=new J,bm=new J,xm=new J,Sm=new J,Cm=[1,0,0,0,1,0,0,0,1];function wm(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sm.fromArray(e,a);let o=i.x*Math.abs(Sm.x)+i.y*Math.abs(Sm.y)+i.z*Math.abs(Sm.z),s=t.dot(Sm),c=n.dot(Sm),l=r.dot(Sm);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Tm=new J,Em=new q,eh=0,th=class extends nd{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eh++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=ic,this.version=0,this._normalizationScale=e===void 0?void 0:dd(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Em.fromBufferAttribute(this,t),Em.applyMatrix3(e),this.setXY(t,Em.x,Em.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tm.fromBufferAttribute(this,t),Tm.applyMatrix3(e),this.setXYZ(t,Tm.x,Tm.y,Tm.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tm.fromBufferAttribute(this,t),Tm.applyMatrix4(e),this.setXYZ(t,Tm.x,Tm.y,Tm.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tm.fromBufferAttribute(this,t),Tm.applyNormalMatrix(e),this.setXYZ(t,Tm.x,Tm.y,Tm.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tm.fromBufferAttribute(this,t),Tm.transformDirection(e),this.setXYZ(t,Tm.x,Tm.y,Tm.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fd(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pd(e,this.array):Math.round(e*t)}},nh=class extends th{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rh=class extends th{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ih=class extends th{constructor(e,t,n){super(new Float32Array(e),t,n)}},ah=new lm,oh=new J,sh=new J,ch=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ah.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oh.subVectors(e,this.center);let t=oh.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oh,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oh.copy(e.center).add(sh)),this.expandByPoint(oh.copy(e.center).sub(sh)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lh=0,uh=new X,dh=new fp,fh=new J,ph=new lm,mh=new lm,hh=new J,gh=new J,_h=new J,vh=class e extends nd{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=sd(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?rh:nh)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uh.makeRotationFromQuaternion(e),this.applyMatrix4(uh),this}rotateX(e){return uh.makeRotationX(e),this.applyMatrix4(uh),this}rotateY(e){return uh.makeRotationY(e),this.applyMatrix4(uh),this}rotateZ(e){return uh.makeRotationZ(e),this.applyMatrix4(uh),this}translate(e,t,n){return uh.makeTranslation(e,t,n),this.applyMatrix4(uh),this}scale(e,t,n){return uh.makeScale(e,t,n),this.applyMatrix4(uh),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fh).negate(),this.translate(fh.x,fh.y,fh.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ih(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ph.setFromBufferAttribute(n),this.morphTargetsRelative?(gh.addVectors(this.boundingBox.min,ph.min),_h.addVectors(this.boundingBox.max,ph.max),this.boundingBox.expandByPoint(gh),this.boundingBox.expandByPoint(_h)):(this.boundingBox.expandByPoint(ph.min),this.boundingBox.expandByPoint(ph.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ch);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(ph.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mh.setFromBufferAttribute(n),this.morphTargetsRelative?(gh.addVectors(ph.min,mh.min),_h.addVectors(ph.max,mh.max),ph.expandByPoint(gh),ph.expandByPoint(_h)):(ph.expandByPoint(mh.min),ph.expandByPoint(mh.max))}ph.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hh.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hh));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hh.fromBufferAttribute(a,t),o&&(fh.fromBufferAttribute(e,t),hh.add(fh)),r=Math.max(r,n.distanceToSquared(hh))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new th(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new th(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hh.fromBufferAttribute(e,t),hh.normalize(),e.setXYZ(t,hh.x,hh.y,hh.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new th(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=sd()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bh(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sd()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xh=new J,Sh=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dd(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xh.fromBufferAttribute(this,t),xh.applyMatrix4(e),this.setXYZ(t,xh.x,xh.y,xh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xh.fromBufferAttribute(this,t),xh.applyNormalMatrix(e),this.setXYZ(t,xh.x,xh.y,xh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xh.fromBufferAttribute(this,t),xh.transformDirection(e),this.setXYZ(t,xh.x,xh.y,xh.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tu(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new th(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tu(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fd(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pd(e,this.data.array):Math.round(e*t)}},Ch=new J,wh=new J,Th=new Y,Eh=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ch.subVectors(n,t).cross(wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ch),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Th.getNormalMatrix(e),r=this.coplanarPoint(Ch).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eg=0,tg=class extends nd{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=sd(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yu,this.stencilZFail=yu,this.stencilZPass=yu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eh().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ng=new J,rg=new J,ig=new J,ag=new J,og=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ng)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ng.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ng.copy(this.origin).addScaledVector(this.direction,t),ng.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rg.copy(e).add(t).multiplyScalar(.5),ig.copy(t).sub(e).normalize(),ag.copy(this.origin).sub(rg);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ig),o=ag.dot(this.direction),s=-ag.dot(ig),c=ag.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rg).addScaledVector(ig,d),f}intersectSphere(e,t){if(e.radius<0)return null;ng.subVectors(e.center,this.origin);let n=ng.dot(this.direction),r=ng.dot(ng)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ng)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,se=M-P*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let F=te*(ce*D+le*A+ue*N);return(de>0?F<0:F>0)?null:this.at(F/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sg=class extends tg{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bf,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cg=new X,lg=new og,ug=new ch,dg=new J,fg=new J,pg=new J,mg=new J,hg=new J,gg=new J,_g=new J,vg=new q,yg=new q,bg=new q,xg=new of,Sg=new of,Cg=new J,wg=new J,Tg=class extends fp{constructor(e=new vh,t=new sg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sg.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xg.fromBufferAttribute(a[e],t),o?Sg.addScaledVector(xg,r):Sg.addScaledVector(xg.sub(n),r))}n.add(Sg)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ug.copy(n.boundingSphere),ug.applyMatrix4(i),lg.copy(e.ray).recast(e.near),ug.containsPoint(lg.origin)===!1&&(lg.intersectSphere(ug,dg)===null||lg.origin.distanceToSquared(dg)>(e.far-e.near)**2)||(cg.copy(i).invert(),lg.copy(e.ray).applyMatrix4(cg),(n.boundingBox===null||lg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Eg(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Eg(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Eg(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Eg(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Eg(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fg),e.getVertexAttribute(`position`,c,pg),e.getVertexAttribute(`position`,l,mg);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wg.copy(s),wg.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wg);return c<n.near||c>n.far?null:{distance:c,point:wg.clone(),object:e}}(e,t,n,r,fg,pg,mg,Cg);if(u){let t=new J;cm.getBarycoord(Cg,fg,pg,mg,t),i&&(e.getVertexAttribute(`uv`,s,vg),e.getVertexAttribute(`uv`,c,yg),e.getVertexAttribute(`uv`,l,bg),u.uv=new q().addScaledVector(vg,t.x).addScaledVector(yg,t.y).addScaledVector(bg,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vg),e.getVertexAttribute(`uv1`,c,yg),e.getVertexAttribute(`uv1`,l,bg),u.uv1=new q().addScaledVector(vg,t.x).addScaledVector(yg,t.y).addScaledVector(bg,t.z)),o&&(e.getVertexAttribute(`normal`,s,hg),e.getVertexAttribute(`normal`,c,gg),e.getVertexAttribute(`normal`,l,_g),u.normal=new J().addScaledVector(hg,t.x).addScaledVector(gg,t.y).addScaledVector(_g,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};cm.getNormal(fg,pg,mg,n.normal),u.face=n,u.barycoord=t}return u}var e_=new of,t_=new of,n_=new of,r_=new of,i_=new of,a_=new J,o_=new ch,s_=new X,c_=new og,l_=class extends Tg{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=hs,this.bindMatrix=new X,this.bindMatrixInverse=new X,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new lm),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,a_),this.boundingBox.expandByPoint(a_)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ch),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,a_),this.boundingSphere.expandByPoint(a_)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),o_.copy(this.boundingSphere),o_.applyMatrix4(r),e.ray.intersectsSphere(o_)!==!1&&(s_.copy(r).invert(),c_.copy(e.ray).applyMatrix4(s_),this.boundingBox===null||c_.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,c_))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(i_.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,i_),n.x=i_.x,n.y=i_.y,n.z=i_.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new of,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;t_.fromBufferAttribute(r.attributes.skinIndex,e),n_.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(e_.copy(t),t.set(0,0,0,0)):(e_.set(t.x,t.y,t.z,1),t.set(0,0,0)),e_.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=n_.getComponent(e);if(r!==0){let i=t_.getComponent(e);r_.copy(e_).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(r_,r)}}return t.isVector4&&(t.w=e_.w),t.applyMatrix4(this.bindMatrixInverse)}},u_=class extends fp{constructor(){super(),this.isBone=!0,this.type=`Bone`}},d_=class extends af{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ys,l=ys,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f_=new X,p_=new X,m_=class e{constructor(e=[],t=[]){this.uuid=sd(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new X)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new X;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:p_;f_.multiplyMatrices(i,t[r]),f_.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new d_(t,e,e,pc,ic);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new u_),this.bones.push(i),this.boneInverses.push(new X().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},h_=class extends th{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},g_=new X,__=new X,v_=[],y_=new lm,b_=new X,x_=new Tg,S_=new ch,C_=class extends Tg{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new h_(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,b_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lm),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,g_),y_.copy(e.boundingBox).applyMatrix4(g_),this.boundingBox.union(y_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ch),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,g_),S_.copy(e.boundingSphere).applyMatrix4(g_),this.boundingSphere.union(S_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(x_.geometry=this.geometry,x_.material=this.material,x_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),S_.copy(this.boundingSphere),S_.applyMatrix4(n),e.ray.intersectsSphere(S_)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,g_),__.multiplyMatrices(n,g_),x_.matrixWorld=__,x_.raycast(e,v_);for(let e=0,n=v_.length;e<n;e++){let n=v_[e];n.instanceId=i,n.object=this,t.push(n)}v_.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new h_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new d_(new Float32Array(r*this.count),r,this.count,gc,ic));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},w_=new ch,T_=new q(.5,.5),E_=new J,e1=class{constructor(e=new Eh,t=new Eh,n=new Eh,r=new Eh,i=new Eh,a=new Eh){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Su,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),w_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),w_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(w_)}intersectsSprite(e){return w_.center.set(0,0,0),w_.radius=.7071067811865476+T_.distanceTo(e.center),w_.applyMatrix4(e.matrixWorld),this.intersectsSphere(w_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(E_.x=r.normal.x>0?e.max.x:e.min.x,E_.y=r.normal.y>0?e.max.y:e.min.y,E_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(E_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},t1=new X,n1=class e{constructor(){this.coordinateSystem=Su,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];t1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new e1),n[e].setFromProjectionMatrix(t1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new e1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},r1=class extends tg{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},i1=new J,a1=new J,o1=new X,s1=new og,c1=new ch,l1=new J,u1=new J,d1=class extends fp{constructor(e=new vh,t=new r1){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)i1.fromBufferAttribute(t,e-1),a1.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=i1.distanceTo(a1);e.setAttribute(`lineDistance`,new ih(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),c1.copy(n.boundingSphere),c1.applyMatrix4(r),c1.radius+=i,e.ray.intersectsSphere(c1)===!1)return;o1.copy(r).invert(),s1.copy(e.ray).applyMatrix4(o1);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=f1(this,e,s1,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=f1(this,e,s1,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=f1(this,e,s1,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=f1(this,e,s1,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function f1(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(i1.fromBufferAttribute(s,i),a1.fromBufferAttribute(s,a),n.distanceSqToSegment(i1,a1,l1,u1)>r)return;l1.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(l1);if(!(c<t.near||c>t.far))return{distance:c,point:u1.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var p1=new J,m1=new J,h1=class extends d1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)p1.fromBufferAttribute(t,e),m1.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+p1.distanceTo(m1);e.setAttribute(`lineDistance`,new ih(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},g1=class extends d1{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_1=class extends tg{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},v1=new X,y1=new og,b1=new ch,x1=new J,S1=class extends fp{constructor(e=new vh,t=new _1){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),b1.copy(n.boundingSphere),b1.applyMatrix4(r),b1.radius+=i,e.ray.intersectsSphere(b1)===!1)return;v1.copy(r).invert(),y1.copy(e.ray).applyMatrix4(v1);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);x1.fromBufferAttribute(l,n),C1(x1,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)x1.fromBufferAttribute(l,a),C1(x1,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function C1(e,t,n,r,i,a,o){let s=y1.distanceSqToPoint(e);if(s<n){let n=new J;y1.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var w1=class extends af{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},T1=class extends af{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},E1=class extends af{constructor(e,t,n=rc,r,i,a,o=ys,s=ys,c,l=mc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ef(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},e0=class extends E1{constructor(e,t=rc,n=301,r,i,a=ys,o=ys,s,c=mc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},t0=class extends af{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},n0=class e extends vh{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ih(c,3)),this.setAttribute(`normal`,new ih(l,3)),this.setAttribute(`uv`,new ih(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},r0=class e extends vh{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ih(a,3)),this.setAttribute(`normal`,new ih(o,3)),this.setAttribute(`uv`,new ih(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},i0=class e extends vh{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ih(u,3)),this.setAttribute(`normal`,new ih(d,3)),this.setAttribute(`uv`,new ih(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},a0=class e extends i0{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},o0=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new X;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},s0=class extends o0{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},c0=class extends s0{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function l0(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var u0=new J,d0=new J,f0=new l0,p0=new l0,m0=new l0,h0=class extends o0{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(d0.subVectors(n[0],n[1]).add(n[0]),s=d0);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(u0.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=u0),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),f0.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),p0.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),m0.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(f0.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),p0.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),m0.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(f0.calc(o),p0.calc(o),m0.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function g0(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _0(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function v0(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var y0=class extends o0{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(v0(e,n.x,r.x,i.x,a.x),v0(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},b0=class extends o0{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(v0(e,n.x,r.x,i.x,a.x),v0(e,n.y,r.y,i.y,a.y),v0(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},x0=class extends o0{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},S0=class extends o0{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},C0=class extends o0{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(_0(e,n.x,r.x,i.x),_0(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},w0=class extends o0{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(_0(e,n.x,r.x,i.x),_0(e,n.y,r.y,i.y),_0(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},T0=Object.freeze({__proto__:null,ArcCurve:c0,CatmullRomCurve3:h0,CubicBezierCurve:y0,CubicBezierCurve3:b0,EllipseCurve:s0,LineCurve:x0,LineCurve3:S0,QuadraticBezierCurve:C0,QuadraticBezierCurve3:w0,SplineCurve:class extends o0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(g0(a,o.x,s.x,c.x,l.x),g0(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}}}),E0=class e extends vh{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ih(p,3)),this.setAttribute(`normal`,new ih(m,3)),this.setAttribute(`uv`,new ih(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ev=class e extends vh{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ih(p,3)),this.setAttribute(`normal`,new ih(m,3)),this.setAttribute(`uv`,new ih(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tv=class e extends vh{constructor(e=new w0(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ih(u,3)),this.setAttribute(`normal`,new ih(d,3)),this.setAttribute(`uv`,new ih(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new T0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nv(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(iv(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(iv(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rv(e){let t={};for(let n=0;n<e.length;n++){let r=nv(e[n]);for(let e in r)t[e]=r[e]}return t}function iv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function av(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xd.workingColorSpace}var ov={clone:nv,merge:rv},sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lv=class extends tg{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nv(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new of().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new X().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uv=class extends lv{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dv=class extends tg{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bf,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fv=class extends dv{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return K(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ed(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ed(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pv=class extends tg{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mv=class extends tg{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hv(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gv(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function _v(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function vv(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var yv=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bv=class extends yv{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:i=e,o=2*t-n;break;case du:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case uu:a=e,s=2*n-t;break;case du:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xv=class extends yv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sv=class extends yv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cv=class extends yv{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ev(n,t,g,y,r);i[p]=wv(x,o,_,b,m)}return i}};function wv(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tv(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ev(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wv(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tv(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ey=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hv(t,this.TimeBufferType),this.values=hv(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hv(e.times,Array),values:hv(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gv(e.settings)&&(n.settings={inTangents:hv(e.settings.inTangents,Array),outTangents:hv(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case au:t=this.InterpolantFactoryMethodDiscrete;break;case ou:t=this.InterpolantFactoryMethodLinear;break;case su:t=this.InterpolantFactoryMethodSmooth;break;case cu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return au;case this.InterpolantFactoryMethodLinear:return ou;case this.InterpolantFactoryMethodSmooth:return su;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gv(this.settings)&&(ty(this.settings.inTangents,e),ty(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gv(this.settings)&&(ny(this.settings.inTangents,e),ny(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===su,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gv(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ty(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ny(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ey.prototype.ValueTypeName=``,ey.prototype.TimeBufferType=Float32Array,ey.prototype.ValueBufferType=Float32Array,ey.prototype.DefaultInterpolation=ou;var ry=class extends ey{constructor(e,t,n){super(e,t,n)}};ry.prototype.ValueTypeName=`bool`,ry.prototype.ValueBufferType=Array,ry.prototype.DefaultInterpolation=au,ry.prototype.InterpolantFactoryMethodLinear=void 0,ry.prototype.InterpolantFactoryMethodSmooth=void 0;var iy=class extends ey{constructor(e,t,n,r){super(e,t,n,r)}};iy.prototype.ValueTypeName=`color`;var ay=class extends ey{constructor(e,t,n,r){super(e,t,n,r)}};ay.prototype.ValueTypeName=`number`;var oy=class extends yv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hd.slerpFlat(i,0,a,c-o,a,c,s);return i}},sy=class extends ey{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new oy(this.times,this.values,this.getValueSize(),e)}};sy.prototype.ValueTypeName=`quaternion`,sy.prototype.InterpolantFactoryMethodSmooth=void 0;var cy=class extends ey{constructor(e,t,n){super(e,t,n)}};cy.prototype.ValueTypeName=`string`,cy.prototype.ValueBufferType=Array,cy.prototype.DefaultInterpolation=au,cy.prototype.InterpolantFactoryMethodLinear=void 0,cy.prototype.InterpolantFactoryMethodSmooth=void 0;var ly=class extends ey{constructor(e,t,n,r){super(e,t,n,r)}};ly.prototype.ValueTypeName=`vector`;var uy=class{constructor(e=``,t=-1,n=[],r=fu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sd(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(dy(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ey.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=_v(o);o=vv(o,1,c),s=vv(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ay(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dy(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ay;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ly;case`color`:return iy;case`quaternion`:return sy;case`bool`:case`boolean`:return ry;case`string`:return cy}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),gv(e.settings)&&(n.settings={inTangents:hv(e.settings.inTangents,Float32Array),outTangents:hv(e.settings.outTangents,Float32Array)}),n}var fy={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(py(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!py(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function py(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var my=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hy=class{constructor(e){this.manager=e===void 0?my:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hy.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gy={},_y=class extends Error{constructor(e,t){super(e),this.response=t}},vy=class extends hy{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fy.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(gy[e]!==void 0){gy[e].push({onLoad:t,onProgress:n,onError:r});return}gy[e]=[],gy[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=gy[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new _y(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fy.add(`file:${e}`,t);let n=gy[e];delete gy[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=gy[e];if(n===void 0)throw this.manager.itemError(e),t;delete gy[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yy=new WeakMap,by=class extends hy{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fy.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=yy.get(a);e===void 0&&(e=[],yy.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Cu(`img`);function s(){l(),t&&t(this);let n=yy.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}yy.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),fy.remove(`image:${e}`);let n=yy.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}yy.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fy.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xy=class extends hy{constructor(e){super(e)}load(e,t,n,r){let i=new af,a=new by(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Sy=class extends fp{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cy=new X,wy=new J,Ty=new J,Ey=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=Ts,this.map=null,this.mapPass=null,this.matrix=new X,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new e1,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new of(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wy.setFromMatrixPosition(e.matrixWorld),t.position.copy(wy),Ty.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ty),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cy,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cy)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},e2=new J,t2=new hd,n2=new J,r2=class extends fp{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new X,this.projectionMatrix=new X,this.projectionMatrixInverse=new X,this.coordinateSystem=Su,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(e2,t2,n2),n2.x===1&&n2.y===1&&n2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e2,t2,n2.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(e2,t2,n2),n2.x===1&&n2.y===1&&n2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e2,t2,n2.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},i2=new J,a2=new q,o2=new q,s2=class extends r2{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=od*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return od*2*Math.atan(Math.tan(ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){i2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(i2.x,i2.y).multiplyScalar(-e/i2.z),i2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(i2.x,i2.y).multiplyScalar(-e/i2.z)}getViewSize(e,t){return this.getViewBounds(e,a2,o2),t.subVectors(o2,a2)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ad*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},c2=class extends Ey{constructor(){super(new s2(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=od*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},l2=class extends Sy{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fp.DEFAULT_UP),this.updateMatrix(),this.target=new fp,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new c2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},u2=class extends Ey{constructor(){super(new s2(90,1,.5,500)),this.isPointLightShadow=!0}},d2=class extends Sy{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new u2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},f2=class extends r2{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},p2=class extends Ey{constructor(){super(new f2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},m2=class extends Sy{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fp.DEFAULT_UP),this.updateMatrix(),this.target=new fp,this.shadow=new p2}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},h2=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},g2=class extends vh{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_2=new WeakMap,v2=class extends hy{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fy.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{_2.has(a)===!0?(r&&r(_2.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return fy.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),_2.set(s,t),fy.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});fy.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},y2=-90,b2=1,x2=class extends fp{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new s2(y2,b2,e,t);r.layers=this.layers,this.add(r);let i=new s2(y2,b2,e,t);i.layers=this.layers,this.add(i);let a=new s2(y2,b2,e,t);a.layers=this.layers,this.add(a);let o=new s2(y2,b2,e,t);o.layers=this.layers,this.add(o);let s=new s2(y2,b2,e,t);s.layers=this.layers,this.add(s);let c=new s2(y2,b2,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},S2=class extends s2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},C2=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){hd.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;hd.multiplyQuaternionsFlat(e,a,e,t,e,n),hd.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},w2=RegExp(`[\\[\\]\\.:\\/]`,`g`),T2=`[^\\[\\]\\.:\\/]`,E2=`((?:WC+[\\/:])*)`.replace(`WC`,T2),e4=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,T2),t4=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,T2),n4=RegExp(`^`+E2+`([^\\[\\]:\\/]+)?`+e4+t4+`$`),r4=[`material`,`materials`,`bones`,`map`],i4=[`__proto__`,`constructor`,`prototype`],a4=class{constructor(e,t,n){let r=n||o4.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},o4=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(w2,``)}static parseTrackName(e){let t=n4.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);r4.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(i4.includes(r)||i4.includes(n.objectIndex)||i4.includes(i)||i4.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};o4.Composite=a4,o4.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},o4.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},o4.prototype.GetterByBindingType=[o4.prototype._getValue_direct,o4.prototype._getValue_array,o4.prototype._getValue_arrayElement,o4.prototype._getValue_toArray],o4.prototype.SetterByBindingTypeAndVersioning=[[o4.prototype._setValue_direct,o4.prototype._setValue_direct_setNeedsUpdate,o4.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o4.prototype._setValue_array,o4.prototype._setValue_array_setNeedsUpdate,o4.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o4.prototype._setValue_arrayElement,o4.prototype._setValue_arrayElement_setNeedsUpdate,o4.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o4.prototype._setValue_fromArray,o4.prototype._setValue_fromArray_setNeedsUpdate,o4.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s4=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:lu,endingEnd:lu};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ru,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case pu:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case fu:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===iu;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=uu,r.endingEnd=uu):(r.endingStart=e?this.zeroSlopeAtStart?uu:lu:du,r.endingEnd=t?this.zeroSlopeAtEnd?uu:lu:du),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},c4=new Float32Array(1),l4=class extends nd{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new C2(o4.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xv(new Float32Array(2),new Float32Array(2),1,c4),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?uy.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?fu:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new s4(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?uy.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},u4=new X,d4=class{constructor(e,t,n=0,r=1/0){this.ray=new og(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return u4.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u4),this}intersectObject(e,t=!0,n=[]){return p4(e,this,n,t),n.sort(f4),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)p4(e[r],this,n,t);return n.sort(f4),n}};function f4(e,t){return e.distance-t.distance}function p4(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)p4(r[e],t,n,!0)}}var m4=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=K(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(K(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var h4=class extends nd{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function g4(e,t,n,r){let i=function(e){switch(e){case Ts:case Es:return{byteLength:1,components:1};case tc:case ec:case ac:return{byteLength:2,components:1};case oc:case sc:return{byteLength:2,components:4};case rc:case nc:case ic:return{byteLength:4,components:1};case lc:case uc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case dc:return e*t;case gc:case _c:return e*t/i.components*i.byteLength;case vc:case yc:return e*t*2/i.components*i.byteLength;case fc:return e*t*3/i.components*i.byteLength;case pc:case bc:return e*t*4/i.components*i.byteLength;case xc:case Sc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cc:case wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ec:case tl:return Math.max(e,16)*Math.max(t,8)/4;case Tc:case el:return Math.max(e,8)*Math.max(t,8)/2;case nl:case rl:case al:case ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:case cl:case ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cl:case wl:case Tl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case El:case eu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tu:case nu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _4(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function v4(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var y4={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},b4=class extends cf{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new w1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new n0(5,5,5),i=new lv({name:`CubemapFromEquirect`,uniforms:nv(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Tg(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ss),new x2(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},x4=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new x2(1,10,null),this._boxMesh=new Tg(new n0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=T4(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w4(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T4(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w4(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function S4(e,t,n){return new b4(e,{minFilter:ws,generateMipmaps:t,type:ac,colorSpace:gu,depthBuffer:n})}function C4(e,t,n){return new lv({name:e,uniforms:t,vertexShader:y4.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function w4(e){return C4(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function T4(e){return C4(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E4=256,e3=256,t3=512,n3=class{constructor(e){this._cubeMapGenerator=new x4(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ud(6/i),16),E4),o=Math.min(2*a,e3),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=S4(a,!1,!1),n.texture.minFilter=Ss);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=C4(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ud(n),e3),t3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=S4(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},r3={basic:{uniforms:rv([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:y4.meshbasic_vert,fragmentShader:y4.meshbasic_frag},lambert:{uniforms:rv([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:y4.meshlambert_vert,fragmentShader:y4.meshlambert_frag},phong:{uniforms:rv([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:y4.meshphong_vert,fragmentShader:y4.meshphong_frag},standard:{uniforms:rv([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:y4.meshphysical_vert,fragmentShader:y4.meshphysical_frag},toon:{uniforms:rv([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Z(0)}}]),vertexShader:y4.meshtoon_vert,fragmentShader:y4.meshtoon_frag},matcap:{uniforms:rv([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:y4.meshmatcap_vert,fragmentShader:y4.meshmatcap_frag},points:{uniforms:rv([Q.points,Q.fog]),vertexShader:y4.points_vert,fragmentShader:y4.points_frag},dashed:{uniforms:rv([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:y4.linedashed_vert,fragmentShader:y4.linedashed_frag},depth:{uniforms:rv([Q.common,Q.displacementmap]),vertexShader:y4.depth_vert,fragmentShader:y4.depth_frag},normal:{uniforms:rv([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:y4.meshnormal_vert,fragmentShader:y4.meshnormal_frag},sprite:{uniforms:rv([Q.sprite,Q.fog]),vertexShader:y4.sprite_vert,fragmentShader:y4.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:y4.background_vert,fragmentShader:y4.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:y4.backgroundCube_vert,fragmentShader:y4.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:y4.cube_vert,fragmentShader:y4.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:y4.equirect_vert,fragmentShader:y4.equirect_frag},distance:{uniforms:rv([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:y4.distance_vert,fragmentShader:y4.distance_frag},shadow:{uniforms:rv([Q.lights,Q.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:y4.shadow_vert,fragmentShader:y4.shadow_frag}};r3.physical={uniforms:rv([r3.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:y4.meshphysical_vert,fragmentShader:y4.meshphysical_frag};var i3={r:0,b:0,g:0},a3=new X,o3=new Y;o3.set(-1,0,0,0,1,0,0,0,1);function s3(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new n3(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(i3,av(e)),n.buffers.color.setClear(i3.r,i3.g,i3.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Tg(new n0(1,1,1),new lv({name:`BackgroundCubeMaterial`,uniforms:nv(r3.backgroundCube.uniforms),vertexShader:r3.backgroundCube.vertexShader,fragmentShader:r3.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a3.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o3),l.material.toneMapped=xd.getTransfer(i.colorSpace)!==vu,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Tg(new E0(2,2),new lv({name:`BackgroundMaterial`,uniforms:nv(r3.background.uniforms),vertexShader:r3.background.vertexShader,fragmentShader:r3.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xd.getTransfer(i.colorSpace)!==vu,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function c3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function l3(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function u3(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function d3(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eh,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var f3=256,p3=3,m3=20,h3=256,g3=16,_3=3,v3=new J,y3=new Z,b3=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new x4(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=v3}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(y3));let h=new x2(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f3,ud(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?f3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=S4(e,!1,!1),n=Math.log2(e)-p3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=S4(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C4(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h3}u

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
	`),this._integrationMaterial=C4(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g3}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/g3);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(h3*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C4(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m3}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function x3(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new b3(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new b3(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new b4(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function S3(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ed(`WebGLRenderer: `+e+` extension not supported.`),t}}}function C3(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rh:nh)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function w3(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function T3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function E3(e,t,n){let r=new WeakMap,i=new of;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lf(h,p,m,u);g.type=ic,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e6(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t6={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n6(e,t,n,r,i,a){let o=new cf(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vh;u.setAttribute(`position`,new ih([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ih([0,2,0,0,2,0],2));let d=new uv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tg(u,d),p=new f2(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new cf(t,n,{type:ac,depthBuffer:!1,stencilBuffer:!1}),c=new cf(t,n,{type:ac,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new E1(t,n),a===!0&&(l.format=hc,l.type=cc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xd.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t6[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r6=new af,i6=new E1(1,1),a6=new e0(1),o6=new lf,s6=new uf,c6=new w1,l6=[],u6=[],d6=new Float32Array(16),f6=new Float32Array(9),p6=new Float32Array(4);function m6(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l6[i];if(a===void 0&&(a=new Float32Array(i),l6[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h6(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g6(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _6(e,t){let n=u6[t];n===void 0&&(n=new Int32Array(t),u6[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h6(n,t))return;e.uniform2fv(this.addr,t),g6(n,t)}}function b6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h6(n,t))return;e.uniform3fv(this.addr,t),g6(n,t)}}function x6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h6(n,t))return;e.uniform4fv(this.addr,t),g6(n,t)}}function S6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h6(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g6(n,t)}else{if(h6(n,r))return;p6.set(r),e.uniformMatrix2fv(this.addr,!1,p6),g6(n,r)}}function C6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h6(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g6(n,t)}else{if(h6(n,r))return;f6.set(r),e.uniformMatrix3fv(this.addr,!1,f6),g6(n,r)}}function w6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h6(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g6(n,t)}else{if(h6(n,r))return;d6.set(r),e.uniformMatrix4fv(this.addr,!1,d6),g6(n,r)}}function T6(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h6(n,t))return;e.uniform2iv(this.addr,t),g6(n,t)}}function eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h6(n,t))return;e.uniform3iv(this.addr,t),g6(n,t)}}function tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h6(n,t))return;e.uniform4iv(this.addr,t),g6(n,t)}}function nb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h6(n,t))return;e.uniform2uiv(this.addr,t),g6(n,t)}}function ib(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h6(n,t))return;e.uniform3uiv(this.addr,t),g6(n,t)}}function ab(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h6(n,t))return;e.uniform4uiv(this.addr,t),g6(n,t)}}function ob(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ob(i6):r6,n.setTexture2D(t||a,i)}function cb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s6,i)}function lb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ob(a6):c6,n.setTextureCube(t||a,i)}function ub(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o6,i)}function db(e,t){e.uniform1fv(this.addr,t)}function fb(e,t){let n=m6(t,this.size,2);e.uniform2fv(this.addr,n)}function pb(e,t){let n=m6(t,this.size,3);e.uniform3fv(this.addr,n)}function mb(e,t){let n=m6(t,this.size,4);e.uniform4fv(this.addr,n)}function hb(e,t){let n=m6(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gb(e,t){let n=m6(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _b(e,t){let n=m6(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vb(e,t){e.uniform1iv(this.addr,t)}function yb(e,t){e.uniform2iv(this.addr,t)}function bb(e,t){e.uniform3iv(this.addr,t)}function xb(e,t){e.uniform4iv(this.addr,t)}function Sb(e,t){e.uniform1uiv(this.addr,t)}function Cb(e,t){e.uniform2uiv(this.addr,t)}function wb(e,t){e.uniform3uiv(this.addr,t)}function Tb(e,t){e.uniform4uiv(this.addr,t)}function Eb(e,t,n){let r=this.cache,i=t.length,a=_6(n,i),o;h6(r,a)||(e.uniform1iv(this.addr,a),g6(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ob(i6):r6;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e8(e,t,n){let r=this.cache,i=t.length,a=_6(n,i);h6(r,a)||(e.uniform1iv(this.addr,a),g6(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s6,a[e])}function t8(e,t,n){let r=this.cache,i=t.length,a=_6(n,i),o;h6(r,a)||(e.uniform1iv(this.addr,a),g6(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ob(a6):c6;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n8(e,t,n){let r=this.cache,i=t.length,a=_6(n,i);h6(r,a)||(e.uniform1iv(this.addr,a),g6(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o6,a[e])}var r8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return v6;case 35664:return y6;case 35665:return b6;case 35666:return x6;case 35674:return S6;case 35675:return C6;case 35676:return w6;case 5124:case 35670:return T6;case 35667:case 35671:return E6;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return rb;case 36295:return ib;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return ub}}(t.type)}},i8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return hb;case 35675:return gb;case 35676:return _b;case 5124:case 35670:return vb;case 35667:case 35671:return yb;case 35668:case 35672:return bb;case 35669:case 35673:return xb;case 5125:return Sb;case 36294:return Cb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return e8;case 35680:case 36300:case 36308:case 36293:return t8;case 36289:case 36303:case 36311:case 36292:return n8}}(t.type)}},a8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o8=/(\w+)(\])?(\[|\.)?/g;function s8(e,t){e.seq.push(t),e.map[t.id]=t}function c8(e,t,n){let r=e.name,i=r.length;for(o8.lastIndex=0;;){let a=o8.exec(r),o=o8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s8(n,l===void 0?new r8(s,e,t):new i8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a8(s),s8(n,e)),n=e}}}var l8=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c8(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u8(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d8=37297,f8=0,p8=new Y;function m8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h8={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g8=new J;function _8(e){return e!==``}function v8(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b8=/^[ \t]*#include +<([\w\d./]+)>/gm;function x8(e){return e.replace(b8,S8)}function S8(e,t){let n=y4[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x8(n)}var C8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w8(e){return e.replace(C8,T8)}function T8(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E8(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ex={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},tx={302:`ENVMAP_MODE_REFRACTION`},nx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rx(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ex[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:nx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_8).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_8).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_8).join(`
`)).length>0&&(g+=`
`)):(h=[E8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_8).join(`
`),g=[E8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:y4.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h8[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,y4.colorspace_pars_fragment,function(e,t){let n=function(e){xd._getMatrix(p8,xd.workingColorSpace,e);let t=`mat3( ${p8.elements.map(e=>e.toFixed(4))} )`;switch(xd.getTransfer(e)){case _u:return[t,`LinearTransferOETF`];case vu:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xd.getLuminanceCoefficients(g8),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g8.x.toFixed(4)}, ${g8.y.toFixed(4)}, ${g8.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_8).join(`
`)),o=x8(o),o=v8(o,n),o=y8(o,n),s=x8(s),s=v8(s,n),s=y8(s,n),o=w8(o),s=w8(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u8(i,i.VERTEX_SHADER,v),x=u8(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m8(i,b,`vertex`),n=m8(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l8(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d8)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f8++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ix=0,ax=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ox(e),t.set(e,n)),n}},ox=class{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}};function sx(e,t,n,r,i,a){let o=new xf,s=new ax,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=r3[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,F=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=F&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,L=_e&&!!i.sheenColorMap,R=_e&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=ve&&!!i.transmissionMap,et=ve&&!!i.thicknessMap,tt=!!i.gradientMap,V=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xd.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ot.length-1:null,envMapSize:re?ot[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:F,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:L,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:ve,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:V,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:L&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:V&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||F),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||V),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&xd.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&xd.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=r3[t];n=ov.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rx(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cx(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ux(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dx(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lx),r.length>1&&r.sort(t||ux),i.length>1&&i.sort(t||ux)}}}function fx(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dx,e.set(t,[i])):n>=r.length?(i=new dx,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function px(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Z};break;case`SpotLight`:n={position:new J,direction:new J,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var mx=0;function hx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gx(e){let t=new px,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new X,o=new X;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hx);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=mx++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _x(e){let t=new gx(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vx(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _x(e),t.set(n,[a])):r>=i.length?(a=new _x(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`,xx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Sx=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Cx=new X,wx=new J,Tx=new J;function Ex(e,t,n){let r=new e1,i=new q,a=new q,o=new of,s=new pv,c=new mv,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new lv({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:yx,fragmentShader:bx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vh;m.setAttribute(`position`,new th(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Tg(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new cf(i.x,i.y,{format:vc,type:ac,minFilter:Ss,magFilter:Ss,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new E1(i.x,i.y,ic),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ys,d.map.depthTexture.magFilter=ys}else l.isPointLight?(d.map=new b4(i.x),d.map.depthTexture=new e0(i.x,rc)):(d.map=new cf(i.x,i.y),d.map.depthTexture=new E1(i.x,i.y,rc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ss,d.map.depthTexture.magFilter=Ss):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ys,d.map.depthTexture.magFilter=ys);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wx.setFromMatrixPosition(l.matrixWorld),e.position.copy(wx),Tx.copy(e.position),Tx.add(xx[t]),e.up.copy(Sx[t]),e.lookAt(Tx),e.updateMatrixWorld(),n.makeTranslation(-wx.x,-wx.y,-wx.z),Cx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cx,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new cf(i.x,i.y,{format:vc,type:ac}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e5(e,t){let n=new function(){let t=!1,n=new of,r=null,i=new of(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=td[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new of().fromArray(P),re=new of().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),F(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function F(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:F,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t5(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Cu(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_u:xd.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xd.getPrimaries(xd.workingColorSpace),r=o.colorSpace===``?null:xd.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===hc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[gs]:e.REPEAT,[_s]:e.CLAMP_TO_EDGE,[vs]:e.MIRRORED_REPEAT},te={[ys]:e.NEAREST,[bs]:e.NEAREST_MIPMAP_NEAREST,[xs]:e.NEAREST_MIPMAP_LINEAR,[Ss]:e.LINEAR,[Cs]:e.LINEAR_MIPMAP_NEAREST,[ws]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ed(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ys,s=s!==1003&&s!==1006&&a.mipmaps.length>0?bs:ys),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xd.getPrimaries(xd.workingColorSpace),r=o.colorSpace===``?null:xd.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===hc,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=g4(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=g4(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,F(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=F(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function F(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xd.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=F(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function n5(e,t){return{convert:function(n,r=``){let i,a=xd.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i5=`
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

}`,a5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new t0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lv({vertexShader:r5,fragmentShader:i5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tg(new E0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o5=class extends nd{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new a5,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new s2;T.viewport=new of;let E=new s2;E.viewport=new of;let D=[T,E],O=new S2,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new hp,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new hp,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new hp,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?hc:mc,a=_.stencil?cc:rc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cf(d.textureWidth,d.textureHeight,{format:pc,type:Ts,depthTexture:new E1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cf(f.framebufferWidth,f.framebufferHeight,{format:pc,type:Ts,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=od*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new _4;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new s2,o.layers.enable(n),o.viewport=new of,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new t0,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},s5=new X,c5=new Y;c5.set(-1,0,0,0,1,0,0,0,1);function l5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,av(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function u5(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f5=null,p5=class{constructor(e={}){let{canvas:t=function(){let e=Cu(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ts}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([bc,yc,_c]),g=new Set([Ts,rc,tc,cc,oc,sc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hu;let j=0,M=0,N=null,ee=-1,P=null,te=new of,ne=new of,re=null,ie=new Z(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new of(0,0,oe,se),F=new of(0,0,oe,se),fe=!1,pe=new e1,me=new n1,he=!1,ge=!1,_e=new X,ve=new J,ye=new of,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?ce:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,L,R,Te,z,B,Ee,et,tt,V,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),G(`WebGLRenderer: `+e.message),e}function ht(){we=new S3(I),we.init(),ft=new n5(I,we),L=new u3(I,we,e,ft),R=new e5(I,we),L.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Te=new T3(I),z=new cx,B=new t5(I,we,R,z,L,ft,Te),Ee=new x3(T),et=new v4(I),pt=new c3(I,et),tt=new C3(I,et,Te,pt),V=new e6(I,tt,et,pt,Te),lt=new E3(I,L,B),ot=new d3(z),nt=new sx(T,Ee,we,L,pt,ot),rt=new l5(T,z),it=new fx,at=new vx(we),ct=new s3(T,Ee,R,V,p,s),st=new Ex(T,V,L),mt=new u5(I,Te,L,R),ut=new l3(I,we,Te),dt=new w3(I,we,Te),Te.programs=nt.programs,T.capabilities=L,T.extensions=we,T.properties=z,T.renderLists=it,T.shadowMap=st,T.state=R,T.info=Te}m!==1009&&(w=new n6(m,t.width,t.height,o,r,i));let gt=new o5(T,I);function _t(e){e.preventDefault(),Tu(`WebGLRenderer: Context Lost.`),E=!0}function vt(){Tu(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),Te.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.xr=gt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){gt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.viewport(te.copy(de).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(F)},this.setScissor=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),R.scissor(ne.copy(F).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){R.setScissorTest(fe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),B.dispose(),z.dispose(),Ee.dispose(),V.dispose(),tt.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xd.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==P)){let t=e===P&&r.id===ee;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):on(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,B),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(f5===null&&(f5=new d_(d5,16,16,vc,ac),f5.name=`DFG_LUT`,f5.minFilter=Ss,f5.magFilter=Ss,f5.wrapS=_s,f5.wrapT=_s,f5.generateMipmaps=!1,f5.needsUpdate=!0),f5)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}l8.upload(I,sn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l8.upload(I,sn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=et.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ot.init(this.clippingPlanes,ge))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new _4;function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=V.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=V.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new cf(1,1,{generateMipmaps:!0,type:e?ac:Ts,minFilter:ws,samples:Math.max(4,L.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xd.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=be);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l8.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=L.textureFormatReadable(e.format),t.__typeReadable=L.textureTypeReadable(e.type)),t}Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=at.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,Su,t.reversedDepth),ge=this.localClippingEnabled,he=ot.init(this.clippingPlanes,ge),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(xe=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),he===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);xe&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),xe&&ct.render(e),en(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),he===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(de).multiplyScalar(ce).round(),ne.copy(F).multiplyScalar(ce).round(),re=fe;if(n!==0&&(r=O),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(I.READ_FRAMEBUFFER);R.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ln(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{R.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(I.READ_FRAMEBUFFER);R.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ln(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,k),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Su}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xd._getDrawingBufferColorSpace(e),t.unpackColorSpace=xd._getUnpackColorSpace()}},m5=new J(-.78,.56,.36).normalize(),h5=new J(-.305,.158,-1).normalize(),$={uZeit:{value:0},uWind:{value:.35},uBoe:{value:0},uNass:{value:0},uWeg:{value:0},uSonne:{value:m5},uSonneHimmel:{value:h5},uSonnenfarbe:{value:new Z(2.55,1.16,.42)},uHimmelslicht:{value:new Z(.115,.19,.55)},uBodenlicht:{value:new Z(.2,.075,.15)},uRand:{value:new Z(3.2,1.45,.55)},uDunstWarm:{value:new Z(1.02,.34,.13)},uDunstKalt:{value:new Z(.06,.07,.225)},uBlitz:{value:0},uKampf:{value:0},uOrt:{value:0},uGrau:{value:0},uStrahl:{value:new J(0,1,0)},uKnall:{value:[new of,new of,new of]},uKnallfarbe:{value:[new Z,new Z,new Z]},uPinsel:{value:null},uSchattenFest:{value:null},uSchattenFestM:{value:new X},uSchattenNah:{value:null},uSchattenNahM:{value:new X},uSchattenPixel:{value:new q(1/2048,1/512)}},g5=`uniform float uKampf; vec3 ruhig(vec3 c,float k){ return mix(c,mix(vec3(dot(c,vec3(.3,.55,.15))),c,.66)*vec3(.60,.60,.68),k*uKampf); }`,_5={dachgarten:{am:h5.toArray(),sonne:[2.55,1.16,.42],himmel:[.115,.19,.55],boden:[.2,.075,.15],rand:[3.2,1.45,.55],warm:[1.02,.34,.13],kalt:[.06,.07,.225]},leuchtturm:{am:[-.27,.245,-1],sonne:[.74,1.02,1.72],himmel:[.135,.215,.5],boden:[.045,.1,.17],rand:[1,1.7,3.1],warm:[.125,.225,.4],kalt:[.018,.045,.11]},traummond:{am:[-.42,.4,-1],sonne:[2.15,2.05,1.9],himmel:[.105,.12,.17],boden:[.07,.068,.072],rand:[2.1,2.1,2.4],warm:[.066,.062,.062],kalt:[.05,.05,.056]},traeger:{am:[-.42,.4,-1],sonne:[1.75,1.72,1.7],himmel:[.12,.17,.27],boden:[.055,.11,.2],rand:[1.5,1.9,2.6],warm:[.03,.05,.095],kalt:[.02,.034,.07]},burgruine:{am:[-.42,.2,-1],sonne:[2.25,1.62,1.02],himmel:[.22,.3,.52],boden:[.15,.13,.11],rand:[2.4,1.8,1.2],warm:[.95,.72,.48],kalt:[.3,.38,.52]}};function v5(e){let t=_5[e];h5.fromArray(t.am).normalize(),$.uSonnenfarbe.value.fromArray(t.sonne),$.uHimmelslicht.value.fromArray(t.himmel),$.uBodenlicht.value.fromArray(t.boden),$.uRand.value.fromArray(t.rand),$.uDunstWarm.value.fromArray(t.warm),$.uDunstKalt.value.fromArray(t.kalt),$.uOrt.value=e===`dachgarten`?0:1,$.uGrau.value=e===`traummond`?1:e===`traeger`?.49:e===`burgruine`?.3:0,e!==`dachgarten`&&e!==`leuchtturm`&&($.uStrahl.value.z=0)}var y5=new J(0,1,0).cross(m5).normalize(),b5=m5.clone().cross(y5);function x5(e){let t=new cf(e,e,{minFilter:ys,magFilter:ys}),n=new E1(e,e,rc);return n.compareFunction=515,n.minFilter=Ss,n.magFilter=Ss,t.depthTexture=n,t}var S5=new X().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C5=class{fest;nah;kFest=new f2(-13,13,10,-10,1,60);kNah=new f2(-1.7,1.7,1.7,-1.7,1,60);hilf=new J;mitte=new J;material=new sg({colorWrite:!1,side:2});constructor(e,t){this.fest=x5(e),this.nah=x5(t),$.uSchattenPixel.value.set(1/e,1/t),$.uSchattenFest.value=this.fest.depthTexture,$.uSchattenNah.value=this.nah.depthTexture,this.kFest.layers.set(0),this.kNah.layers.set(1)}zeichne(e,t,n,r,i,a){n.position.copy(a).addScaledVector(m5,30),n.lookAt(a),n.updateMatrixWorld();let o=t.overrideMaterial;t.overrideMaterial=this.material,e.setRenderTarget(r),e.clear(),e.render(t,n),e.setRenderTarget(null),t.overrideMaterial=o,i.copy(S5).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse)}arena(e,t){this.zeichne(e,t,this.kFest,this.fest,$.uSchattenFestM.value,new J(0,.5,0))}figur(e,t,n){let r=this.kNah,i=this.mitte.copy(n[0]),a=0,o=0,s=0,c=0;for(let e of n){let t=this.hilf.copy(e).sub(n[0]),r=t.dot(y5),i=t.dot(b5);a=Math.min(a,r),o=Math.max(o,r),s=Math.min(s,i),c=Math.max(c,i)}i.addScaledVector(y5,(a+o)/2).addScaledVector(b5,(s+c)/2);let l=Math.min(9,(o-a)/2+1.7),u=Math.min(9,(c-s)/2+1.7);r.left=-l,r.right=l,r.bottom=-u,r.top=u,r.updateProjectionMatrix(),this.zeichne(e,t,this.kNah,this.nah,$.uSchattenNahM.value,i)}leere(e){for(let t of[this.fest,this.nah])e.setRenderTarget(t),e.clear();e.setRenderTarget(null)}weg(){for(let e of[this.fest,this.nah])e.depthTexture?.dispose(),e.dispose()}},w5={Weich:0,Blatt:1,Funke:2,Staub:3,Ring:4,Saeule:5,Feuer:6},T5={blending:5,blendEquation:100,blendSrc:201,blendDst:205,transparent:!0,depthWrite:!1},E5=class{netz;liste=[];ort;farbe;art;geo=new g2;grenze;constructor(e){this.grenze=e;let t=new E0(1,1);this.geo.index=t.index,this.geo.setAttribute(`position`,t.getAttribute(`position`)),this.geo.setAttribute(`uv`,t.getAttribute(`uv`));let n=t=>new h_(new Float32Array(e*t),t).setUsage(xu);this.ort=n(4),this.farbe=n(4),this.art=n(4),this.geo.setAttribute(`aOrt`,this.ort),this.geo.setAttribute(`aFarbe`,this.farbe),this.geo.setAttribute(`aArt`,this.art),this.geo.instanceCount=0,this.netz=new Tg(this.geo,new lv({...T5,uniforms:{uPinsel:$.uPinsel},vertexShader:`attribute vec4 aOrt, aFarbe, aArt; varying vec2 vU; varying vec4 vF; varying vec4 vA;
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
          a*=vF.a; if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-vA.w)); }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=80}neu(e,t,n=1){for(;this.liste.length>=this.grenze;)this.liste.shift();this.liste.push({z:0,vx:0,vy:0,vz:0,alter:0,dauer:.6,g0:.2,g1:.4,dreh:Math.random()*6.28,vd:0,zug:2,schwer:0,streck:1,glut:0,r:t.r,g:t.g,b:t.b,a:n,...e})}schritt(e){let t=0;for(let t=this.liste.length-1;t>=0;t--){let n=this.liste[t];n.alter+=e,n.alter>=n.dauer&&this.liste.splice(t,1)}for(let n of this.liste){let r=Math.exp(-n.zug*e);n.vx*=r,n.vy=n.vy*r-n.schwer*e,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.dreh+=n.vd*e;let i=n.alter/n.dauer,a=n.g0+(n.g1-n.g0)*(1-(1-i)**2.2);this.ort.setXYZW(t,n.x,n.y,n.z,a);let o=n.form===w5.Feuer?Math.min(1,(1-i)*3):n.form===w5.Staub?(1-i)**1.3*Math.min(1,i*14):1-i*i;this.farbe.setXYZW(t,n.r,n.g,n.b,n.a*o),this.art.setXYZW(t,n.form,n.form===w5.Funke?Math.atan2(n.vy,n.vx):n.dreh,n.form===w5.Feuer?i:n.streck,n.glut),t++}this.geo.instanceCount=t,this.ort.needsUpdate=this.farbe.needsUpdate=this.art.needsUpdate=!0}staub(e,t,n,r,i=0){let a=new Z(1,.56,.34),o=new Z(.36,.22,.34);for(let s=0;s<n;s++){let n=i||(s%2?1:-1),c=(.5+Math.random())*r;this.neu({x:e+n*Math.random()*.25,y:t+.08+Math.random()*.1,z:(Math.random()-.35)*.9,vx:n*c*3.4,vy:(.25+Math.random()*.8)*r,vz:(Math.random()-.4)*1.4,form:w5.Staub,zug:4.2,dauer:.38+Math.random()*.4,g0:.16,g1:.42+Math.random()*.55*r,vd:(Math.random()-.5)*3},a.clone().lerp(o,Math.random()),.62)}}ring(e,t,n,r=.35,i=1){this.neu({x:e.x,y:e.y,z:e.z,form:w5.Ring,g0:n*.25/i,g1:n/i,streck:i,dreh:0,dauer:r,glut:.9},t,i>1?.55:.8)}einschlag(e,t,n,r,i,a,o){let s=new Z(3.4,2.9,2.2),c=Math.hypot(r,i)||1,l=Math.atan2(i,r),u=.9+n*2.6;o||this.neu({x:e,y:t,z:.5,form:w5.Weich,g0:u*.6,g1:u*.95,dauer:.1,glut:1},a,.55-n*.25);let d=6+Math.round(n*5);for(let r=0;r<d;r++){let i=r/d*6.283+Math.random()*.5,o=3+n*5;this.neu({x:e+Math.cos(i)*u*.34,y:t+Math.sin(i)*u*.34,z:.55,vx:Math.cos(i)*o,vy:Math.sin(i)*o,form:w5.Funke,zug:9,streck:7,g0:.08+n*.07,g1:.02,dauer:.16+n*.1,glut:1},r%2?a:s,1)}for(let r=0;r<8+n*26;r++){let r=l+(Math.random()-.5)*1.5,i=(4+n*13)*(.35+Math.random());this.neu({x:e,y:t,z:.3,vx:Math.cos(r)*i,vy:Math.sin(r)*i,vz:(Math.random()-.5)*3,form:w5.Funke,zug:3.2,schwer:9,streck:5,g0:.07+n*.05,g1:.02,dauer:.28+Math.random()*.4,glut:1},Math.random()<.3?s:a,1)}if(this.neu({x:e,y:t,z:.4,form:w5.Ring,g0:.3,g1:1.4+n*3.4,dreh:0,dauer:.2+n*.12,glut:.9},a,.8),n>.45)for(let n=0;n<7;n++)this.neu({x:e,y:t,z:-.3,vx:r/c*-2+(Math.random()-.5)*5,vy:(Math.random()-.3)*4,form:w5.Staub,zug:4,g0:.4,g1:1.5,dauer:.5},new Z(1,.6,.42),.5)}feuer(e,t,n,r,i=.6,a=6){this.neu({x:e,y:t,z:-.75,vy:n*.7,form:w5.Feuer,zug:3,g0:n*1.2,g1:n*2.8,dauer:i,vd:.4},r,1);for(let o=0;o<a;o++){let s=o/a*6.283+Math.random()*.8,c=n*(2.2+Math.random()*2.6);this.neu({x:e+Math.cos(s)*n*.3,y:t+Math.sin(s)*n*.3,z:-.55-Math.random()*.3,vx:Math.cos(s)*c,vy:Math.sin(s)*c+n*1.1,form:w5.Feuer,zug:4,schwer:-1.6,g0:n*.6,g1:n*(1.3+Math.random()*.7),dauer:i*(.65+Math.random()*.5),vd:Math.random()-.5},r,1)}}glut(e,t,n,r,i=1){for(let a=0;a<n;a++){let n=Math.random()*6.283,a=(1+Math.random()*4)*i;this.neu({x:e,y:t,z:(Math.random()-.3)*1.4,vx:Math.cos(n)*a+.8,vy:Math.sin(n)*a+1.6,vz:(Math.random()-.5)*1.5,form:w5.Weich,zug:1.5,schwer:-.5-Math.random()*.9,g0:.13+Math.random()*.1,g1:.05,dauer:.8+Math.random()*1.1,glut:1},r,1)}}streifen(e,t,n,r,i=1,a=.2,o=Math.PI/2){this.neu({x:e,y:t,z:.6,form:w5.Funke,vx:Math.sin(o)*.001,vy:Math.cos(o)*.001,zug:0,streck:n/.42,g0:.42,g1:.1,dauer:a,glut:1},r,i)}rauswurf(e,t,n,r,i,a){let o=Math.atan2(r,n)-Math.PI/2,s=new Z(5,4.6,3.8);for(let[c,l,u,d]of[[.22,i,.9,.85],[.085,s,a?.4:1,.6]])this.neu({x:e+n*7,y:t+r*7,z:.2,form:w5.Saeule,dreh:o,streck:c,g0:15,g1:19,dauer:d,glut:1},l,u);for(let a=0;a<3;a++)this.neu({x:e+n*a*1.8,y:t+r*a*1.8,z:.3,form:w5.Ring,dreh:0,g0:1,g1:7-a*1.4,dauer:.5+a*.12,glut:.9},i,.8);for(let a=0;a<46;a++){let o=Math.atan2(r,n)+(Math.random()-.5)*1.1,c=6+Math.random()*22;this.neu({x:e,y:t,z:.4,vx:Math.cos(o)*c,vy:Math.sin(o)*c,form:w5.Funke,zug:2,schwer:5,streck:6,g0:.17,g1:.03,dauer:.5+Math.random()*.6,glut:1},a%3?i:s,1)}}scherben(e,t,n){for(let r=0;r<34;r++){let i=r/34*6.283+Math.random()*.3,a=4+Math.random()*7;this.neu({x:e+Math.cos(i)*.8,y:t+Math.sin(i)*.9,z:.3,vx:Math.cos(i)*a,vy:Math.sin(i)*a+2,vz:(Math.random()-.5)*4,form:w5.Funke,zug:2.4,schwer:13,streck:2.2,g0:.2,g1:.06,dauer:.55+Math.random()*.5,glut:1},n,1)}this.neu({x:e,y:t,z:.4,form:w5.Ring,dreh:0,g0:1.2,g1:6,dauer:.42,glut:.9},n,.9)}funken(e,t,n,r,i=5){for(let a=0;a<n;a++){let n=Math.random()*6.28,a=i*(.4+Math.random());this.neu({x:e,y:t,z:.2,vx:Math.cos(n)*a,vy:Math.sin(n)*a,vz:(Math.random()-.5)*a*.4,form:w5.Funke,zug:3.5,schwer:7,streck:5,g0:.09,g1:.02,dauer:.3+Math.random()*.3,glut:1},r,1)}}};function e7(e){let t=new E0(1,1),n=new g2;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),n.setAttribute(`uv`,t.getAttribute(`uv`));let r=new Float32Array(e*4);for(let e=0;e<r.length;e++)r[e]=Math.random();n.setAttribute(`aD`,new h_(r,4)),n.instanceCount=e;let i=new Tg(n,new lv({...T5,uniforms:{uZeit:$.uZeit,uWeg:$.uWeg},vertexShader:`attribute vec4 aD; varying vec2 vU; varying vec4 vF; varying float vArt; uniform float uZeit,uWeg;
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
      void main(){ float a=vArt>.5?smoothstep(0.,.2,(1.-vU.x*vU.x)*.62-abs(vU.y)):pow(max(1.-length(vU),0.),2.); a*=vF.a; if(a<.01) discard; gl_FragColor=vec4(vF.rgb*a,a*step(.5,vArt)); }`}));return i.frustumCulled=!1,i.renderOrder=75,i}function t7(e,t){[t,26+(t>>3)].forEach((t,n)=>{e.children[n].geometry.instanceCount=t})}function n7(e){let t=new pp,n={uZeit:$.uZeit,uBoe:$.uBoe},r=(e,r,i,a)=>{let o=new g2,s=new Float32Array(r*4);o.index=e.index,o.setAttribute(`position`,e.getAttribute(`position`)),o.setAttribute(`uv`,e.getAttribute(`uv`));for(let e=0;e<s.length;e++)s[e]=Math.random();o.setAttribute(`aD`,new h_(s,4)),o.instanceCount=r;let c=new Tg(o,new lv({...T5,uniforms:n,vertexShader:i,fragmentShader:a}));c.frustumCulled=!1,c.renderOrder=76,t.add(c)},i=`attribute vec4 aD; varying vec2 vU; varying float vA; varying vec3 vC; uniform float uZeit,uBoe;`;return r(new E0(1,1),e,`${i}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(24.,36.,aD.y); vec2 d=normalize(vec2(r,-.34-.12*aD.w));
      float z=mix(-9.,5.,aD.z); float x=mod(aD.x*52.+uZeit*v,52.)-26.; float y=mod(aD.w*19.-uZeit*v*.38,19.)-6.;
      vec4 e=viewMatrix*vec4(x*r,y,z,1.); float l=mix(.7,1.9,aD.y); e.xy+=d*position.x*l+vec2(-d.y,d.x)*position.y*.032;
      vA=smoothstep(.15+.6*aD.x,.4+.6*aD.x,st)*mix(.28,.70,aD.y); vC=vec3(.85,1.15,1.75); gl_Position=projectionMatrix*e; }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*smoothstep(-1.,.8,vU.x)*smoothstep(1.,.85,vU.x)*vA; gl_FragColor=vec4(vC*a,a*.35); }`),r(new E0(1,1),26+(e>>3),`${i}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(10.,17.,aD.y); float w=mod(aD.x*40.+uZeit*v,40.);
      vec3 p=vec3((w-20.)*r, mix(-1.,8.5,aD.w)+sin(w*.5+aD.z*30.)*.8+sin(w*1.3+aD.x*9.)*.25, mix(-5.,3.4,aD.z));
      float t=uZeit*(7.+aD.x*8.)+aD.z*50., f=abs(cos(t*.8))*.8+.2, c=cos(t), s=sin(t); vec2 q=mat2(c,s,-s,c)*(position.xy*vec2(1.25,f));
      vA=smoothstep(.1+.5*aD.y,.3+.5*aD.y,st)*smoothstep(0.,3.,w)*smoothstep(40.,37.,w);
      vC=(aD.x<.4?vec3(.95,.30,.10):aD.x<.7?vec3(1.15,.62,.12):vec3(.30,.42,.12))*(.45+.7*f);
      vec4 e=viewMatrix*vec4(p,1.); e.xy+=q*mix(.16,.34,aD.y); gl_Position=projectionMatrix*e; }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=smoothstep(0.,.15,(1.-vU.x*vU.x)*.62-abs(vU.y))*vA; if(a<.01) discard; float rippe=1.-.35*smoothstep(.08,.0,abs(vU.y)); gl_FragColor=vec4(vC*rippe*a,a); }`),r(new E0(1,1,40,1),9,`${i}
    vec2 bahn(float s,float l){ float a=smoothstep(.45,.80,s)*6.2832*step(.35,aD.y); float r=.30+.35*aD.x; return vec2(s*l+sin(a)*r,(1.-cos(a))*r+sin(s*5.+aD.z*20.)*.22); }
    void main(){ float r=sign(uBoe), st=abs(uBoe); float takt=uZeit*mix(.55,.9,aD.w)+aD.x*7.; float lauf=fract(takt), nr=floor(takt); float h=fract(sin(nr*12.9+aD.y*78.)*4375.5);
      float s=uv.x, l=mix(4.5,8.,aD.w); vec2 p=bahn(s,l), n=normalize(bahn(s+.01,l)-p); n=vec2(-n.y,n.x);
      vec3 w=vec3((mix(-19.,12.,fract(h*7.3))+lauf*5.)*r+p.x*r, mix(-.6,7.5,h)+p.y, -1.4); w.xy+=vec2(n.x*r,n.y)*position.y*.075*sin(s*3.1416);
      vU=vec2(s,uv.y*2.-1.); float k=lauf*1.7; vA=smoothstep(k-.75,k-.25,s)*smoothstep(k,k-.08,s)*smoothstep(.3,.8,st); vC=vec3(1.05,1.15,1.5);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,`varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*vA*.62; gl_FragColor=vec4(vC*a,a*.5); }`),t}function r7(e,t){let n=new E0(1,1),r=new g2;r.index=n.index,r.setAttribute(`position`,n.getAttribute(`position`)),r.setAttribute(`uv`,n.getAttribute(`uv`));let i=[],a=[...e].sort((e,t)=>e.z-t.z);for(let e of a)for(let n=0;n<t;n++)i.push(e.x,e.y,e.z,n/t+e.x*7.3%1);r.setAttribute(`aO`,new h_(new Float32Array(i),4)),r.instanceCount=i.length/4;let o=new Tg(r,new lv({...T5,uniforms:{uZeit:$.uZeit,uBoe:$.uBoe,uPinsel:$.uPinsel,uDunstWarm:$.uDunstWarm,uDunstKalt:$.uDunstKalt},vertexShader:`attribute vec4 aO; varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform float uZeit,uBoe;
      void main(){ float gr=clamp(-aO.z*.045,.42,2.6); float l=fract(aO.w+uZeit*.085); vU=uv*2.-1.; vS=aO.w; 
        vec3 p=aO.xyz; p.y+=l*4.2*gr; p.x+=(l*l*4.6+sin(l*7.+aO.x+uZeit*.4)*.28*l+uBoe*l*5.5)*gr; p.y-=abs(uBoe)*l*2.6*gr; 
        vA=smoothstep(0.,.12,l)*pow(1.-l,1.4); vW=clamp(.5-p.x*.012,0.,1.);
        vec4 e=viewMatrix*vec4(p,1.); e.xy+=position.xy*mix(.35,2.7,pow(l,.75))*gr; gl_Position=projectionMatrix*e; }`,fragmentShader:`varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform sampler2D uPinsel; uniform vec3 uDunstWarm,uDunstKalt;
      void main(){ float n=texture2D(uPinsel,vU*.17+vS*1.7).r; float d=length(vU)+(n-.5)*1.25; float a=smoothstep(.95,.1,d)*vA*.40; if(a<.004) discard;
        float li=smoothstep(.5,-.7,vU.x*.8-vU.y*.55+(n-.5)*1.4); vec3 c=mix(vec3(.12,.09,.22),mix(vec3(.62,.27,.27),uDunstWarm*1.2,vW),li); gl_FragColor=vec4(c*a,a); }`}));return o.frustumCulled=!1,o.renderOrder=60,o}var i7=`
attribute vec4 aDaten;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
uniform float uZeit; uniform float uWind; uniform float uBoe;
#ifdef FARBPLAETZE
uniform vec3 uPlaetze[FARBPLAETZE];
#endif
#include <common>
#include <skinning_pars_vertex>
void main() {
  vFarbe = color.rgb;
  #ifdef FARBPLAETZE
    // Entwürfe in der Dia-Show: Die Punkte tragen nur die Nummer ihres Farbplatzes und eine Helligkeit
    // (Blau genau 0). Haut und Haare tragen echte Farben.
    if (color.b < 0.004) vFarbe = uPlaetze[int(color.r * 16.0)] * color.g * 2.0;
  #endif
  vWerte = vec2(uv.x, 1.0 - uv.y);
  vRuhe = position;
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
}`,a7=`
precision highp sampler2DShadow;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
uniform float uZeit, uBlitz, uBoe, uNass, uOrt, uGrau; uniform vec3 uStrahl, uSonne, uSonneHimmel, uSonnenfarbe, uHimmelslicht, uBodenlicht, uRand, uDunstWarm, uDunstKalt;
uniform sampler2D uPinsel;
uniform float uTreffer;
${g5}
#ifndef ART_STADT
uniform vec4 uKnall[3]; uniform vec3 uKnallfarbe[3];
#endif
#ifdef ART_FIGUR
uniform vec3 uKante, uSpieler;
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
  #ifdef ART_FIGUR
    // Scheinwerfer in der Spielerfarbe, schräg von hinten oben: weich auf Haar, Schultern und Rücken
    float schein = smoothstep(0.12, 0.80, rand + strich * 0.14) * smoothstep(-0.35, 0.60, N.y * 0.80 + abs(N.x) * 0.45);
    #ifdef METALL
      // Dunkles Metall würde sonst ganz rot oder blau: nur eine schmale helle Kante
      schein = smoothstep(0.52, 0.95, rand) * smoothstep(-0.35, 0.60, N.y * 0.80 + abs(N.x) * 0.45) * 0.9;
    #endif
    // Es verdrängt dort das übrige Licht, sonst würde Blau auf Gelb nur weiß
    c = mix(c, uSpieler * (0.34 + 0.40 * dot(basis, vec3(0.33))) + basis * 0.06, uKampf * schein * mix(0.55, 0.92, ao));
  #endif
  c = mix(c, vec3(4.0), uTreffer);
  #ifdef ART_FIGUR
    // Im Sturm kippt das Bild ins Blaue. Die Kämpfer behalten ihre Farben und heben sich ab.
    c *= mix(vec3(1.0), vec3(2.0, 1.42, 1.02), abs(uBoe));
  #endif
  gl_FragColor = vec4(c, 1.0);
}`;function o7(e,t,n={}){let r=e===`laub`||e===`stoff`||e===`vogel`;return new lv({vertexShader:i7,fragmentShader:a7,uniforms:{...$,uTreffer:{value:0},...n},defines:{[`ART_${e.toUpperCase()}`]:1,SCHATTEN:t,...r?{BEIDSEITIG:1}:{}},vertexColors:!0,side:r?2:0})}var s7=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})();function c7(e){let t=new Map,n=new Map,r=e.clone();return l7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function l7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)l7(e.children[r],t.children[r],n)}function u7(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vh;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=d7(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=d7(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function d7(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ic:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new th(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function f7(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var p7=class extends hy{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new b7(e)}),this.register(function(e){return new x7(e)}),this.register(function(e){return new S7(e)}),this.register(function(e){return new i9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new w7(e)}),this.register(function(e){return new T7(e)}),this.register(function(e){return new E7(e)}),this.register(function(e){return new e9(e)}),this.register(function(e){return new y7(e)}),this.register(function(e){return new t9(e)}),this.register(function(e){return new C7(e)}),this.register(function(e){return new r9(e)}),this.register(function(e){return new n9(e)}),this.register(function(e){return new _7(e)}),this.register(function(e){return new s9(e,g7.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new s9(e,g7.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new c9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=h2.extractUrlBase(e);a=h2.resolveURL(t,this.path)}else a=h2.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new vy(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===l9){try{a[g7.KHR_BINARY_GLTF]=new f9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[g7.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new lS(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case g7.KHR_MATERIALS_UNLIT:a[t]=new v7;break;case g7.KHR_DRACO_MESH_COMPRESSION:a[t]=new p9(i,this.dracoLoader);break;case g7.KHR_TEXTURE_TRANSFORM:a[t]=new m9;break;case g7.KHR_MESH_QUANTIZATION:a[t]=new h9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function m7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function h7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var g7={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_7=class{constructor(e){this.parser=e,this.name=g7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Z(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gu);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new m2(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new d2(s),o.distance=c;break;case`spot`:o=new l2(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},v7=class{constructor(){this.name=g7.KHR_MATERIALS_UNLIT}getMaterialType(){return sg}extendParams(e,t,n){let r=[];e.color=new Z(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gu),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,hu))}return Promise.all(r)}},y7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},b7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new q(e,e)}return Promise.all(r)}},x7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},S7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_DISPERSION}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},C7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},w7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_SHEEN}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Z(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gu)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,hu)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},T7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},E7=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_VOLUME}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Z().setRGB(i[0],i[1],i[2],gu),Promise.all(r)}},e9=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_IOR}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},t9=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_SPECULAR}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Z().setRGB(i[0],i[1],i[2],gu),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,hu)),Promise.all(r)}},n9=class{constructor(e){this.parser=e,this.name=g7.EXT_MATERIALS_BUMP}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},r9=class{constructor(e){this.parser=e,this.name=g7.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return h7(this.parser,e,this.name)===null?null:fv}extendMaterialParams(e,t){let n=h7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},i9=class{constructor(e){this.parser=e,this.name=g7.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},a9=class{constructor(e){this.parser=e,this.name=g7.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},o9=class{constructor(e){this.parser=e,this.name=g7.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},c9=class{constructor(e){this.name=g7.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==y9.TRIANGLES&&e.mode!==y9.TRIANGLE_STRIP&&e.mode!==y9.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new X,n=new J,a=new hd,s=new J(1,1,1),c=new C_(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new h_(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new vh,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new h_(t.array,t.itemSize,t.normalized))}fp.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},l9=`glTF`,u9=12,d9={JSON:0x4e4f534a,BIN:5130562},f9=class{constructor(e){this.name=g7.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,u9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-u9,i=new DataView(e,u9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===d9.JSON){let r=new Uint8Array(e,u9+a,t);this.content=n.decode(r)}else if(r===d9.BIN){let n=u9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},p9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=g7.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=w9[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=w9[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=b9[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gu,n)})})}},m9=class{constructor(){this.name=g7.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},h9=class{constructor(){this.name=g7.KHR_MESH_QUANTIZATION}},g9=class extends yv{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},_9=new hd,v9=class extends g9{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return _9.fromArray(i).normalize().toArray(i),i}},y9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},b9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x9={9728:ys,9729:Ss,9984:bs,9985:Cs,9986:xs,9987:ws},S9={33071:_s,33648:vs,10497:gs},C9={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},w9={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},T9={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},E9={CUBICSPLINE:void 0,LINEAR:ou,STEP:au},eS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new dv({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function iS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function aS(e){let t,n=e.extensions&&e.extensions[g7.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+oS(n.attributes):e.indices+`:`+oS(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+oS(e.targets[n]);return t}function oS(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function sS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var cS=new X,lS=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new xy(this.options.manager):new v2(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vy(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nS(i,a,r),rS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[g7.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(h2.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=C9[r.type],t=b9[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new th(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=C9[r.type],o=b9[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yh(f,u/s),t.cache.add(n,c)),p=new Sh(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new th(f,a,d);if(r.sparse!==void 0){let t=C9.SCALAR,n=b9[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new th(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=x9[n.magFilter]||1006,t.minFilter=x9[n.minFilter]||1008,t.wrapS=S9[n.wrapS]||1e3,t.wrapT=S9[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new af(e);t.needsUpdate=!0,n(t)}),t.load(h2.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),rS(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[g7.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[g7.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[g7.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _1,tg.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new r1,tg.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return dv}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[g7.KHR_MATERIALS_UNLIT]){let e=r[g7.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Z(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gu),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,hu)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||eS.OPAQUE;if(l===eS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===eS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==sg&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new q(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==sg&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==sg){let e=i.emissiveFactor;o.emissive=new Z().setRGB(e[0],e[1],e[2],gu)}return i.emissiveTexture!==void 0&&a!==sg&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,hu)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rS(n,i),t.associations.set(n,{materials:e}),i.extensions&&nS(r,n,i),n})}createUniqueName(e){let t=o4.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[g7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return uS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=aS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[g7.KHR_DRACO_MESH_COMPRESSION]?i(o):uS(new vh,o,t),o.mode===y9.TRIANGLE_STRIP?e=e.then(e=>f7(e,1)):o.mode===y9.TRIANGLE_FAN&&(e=e.then(e=>f7(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===y9.TRIANGLES||u.mode===y9.TRIANGLE_STRIP||u.mode===y9.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new l_(l,f):new Tg(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===y9.LINES)d=new h1(l,f);else if(u.mode===y9.LINE_STRIP)d=new d1(l,f);else if(u.mode===y9.LINE_LOOP)d=new g1(l,f);else if(u.mode===y9.POINTS)d=new S1(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&iS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rS(d,i),u.extensions&&nS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nS(r,c[0],i),c[0];let l=new pp;i.extensions&&nS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new s2(md.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new f2(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new X;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new m_(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new uy(i,void 0,l);return rS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,cS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new u_:t.length>1?new pp:t.length===1?t[0]:new fp)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rS(o,i),i.extensions&&nS(n,o,i),i.matrix!==void 0){let e=new X;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new pp;n.name&&(i.name=r.createUniqueName(n.name)),rS(i,n),n.extensions&&nS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(c7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof tg||e instanceof af)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(T9[i.path]===T9.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),T9[i.path]){case T9.weights:c=ay;break;case T9.rotation:c=sy;break;case T9.translation:case T9.scale:c=ly;break;default:c=n.itemSize===1?ay:ly}let u=r.interpolation===void 0?ou:E9[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+T9[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=sS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof sy?v9:g9)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=w9[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return xd.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xd.workingColorSpace}" not supported.`),rS(e,t),function(e,t,n){let r=t.attributes,i=new lm;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=sS(b9[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=sS(b9[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ch;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var dS=[[.62,.14,.42],[.09,.1,1.75],[.055,.45,.55],[.975,.62,.85],[.12,.85,1.35],[.07,.2,.75]];function fS(e,t,n=1,r=0){let i=n>1?dS[(n-2)%dS.length]:null;e.traverse(e=>{if(!(e instanceof l_))return;let a=e.geometry.getAttribute(`color`),o=e.geometry.getAttribute(`skinIndex`),s=e.geometry.getAttribute(`skinWeight`),c=a.itemSize,l=new Float32Array(a.count*c),u=new Z,d={h:0,s:0,l:0};for(let f=0;f<a.count;f++){u.setRGB(a.getX(f),a.getY(f),a.getZ(f)).getHSL(d,hu);let p=0;for(let e=1;e<4;e++)s.getComponent(f,e)>s.getComponent(f,p)&&(p=e);let m=e.skeleton.bones[o.getComponent(f,p)]?.name??``,h=d.h<.016||d.h>.93;if(t===`adnaya`){let e=/^(kopf|hals|haar|mund|lid|braue)/.test(m);/^haar|^kopf/.test(m)&&i&&d.h>.03&&d.h<.13&&d.s>.72&&d.l<.68?u.setHSL(i[0],i[1],Math.min(.86,d.l*i[2]),hu):!e&&d.h>.66&&d.h<.78&&d.s>.3?u.setHSL(n>1?r:.44,n>1?.6:.52,d.l*.86,hu):!e&&d.h>.52&&d.h<.63&&d.s>.3?u.setHSL(n>1?r+.5:.86,.34,d.l*.92,hu):!e&&h&&d.s>.45&&u.setHSL(n>1?r+.12:.125,.86,d.l*1.02,hu),l[f*c]=u.r,l[f*c+1]=u.g,l[f*c+2]=u.b,c>3&&(l[f*c+3]=1)}else if(t===`kai`){let e=d.h>.44&&d.h<.56&&d.s>.45,t=d.l<.17;!e&&n===1?u.setHSL(.58,.05,t?d.l*1.1:Math.min(.82,d.l*1.9),hu):e||u.setHSL(r,t?.1:.24,d.l*(t?1:.92),hu),l[f*c]=u.r,l[f*c+1]=u.g,l[f*c+2]=u.b,c>3&&(l[f*c+3]=1)}else if(t===`sojina`)!/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(m)&&d.h>.42&&d.h<.54&&d.s>.35&&u.setHSL(n>1?r:.965,n>1?.58:.66,d.l*(n>1?1.02:1),hu),n>1&&r>.42&&r<.52&&!/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(m)&&d.h>.42&&d.h<.54&&d.s>.35&&u.setHSL(.12,.22,Math.min(.9,.42+d.l*1.1),hu),l[f*c]=u.r,l[f*c+1]=u.g,l[f*c+2]=u.b,c>3&&(l[f*c+3]=1);else if(t===`onno`){let e=n===2,t=!/^(hammer|horn|mund|lid|braue)/.test(m);t&&d.h>.078&&d.h<.14&&d.s>.6?u.setHSL(e?.64:n>1?r:.545,e?.2:n>1?.72:.62,d.l*(e?.42:.72),hu):t&&d.h>.57&&d.h<.64&&d.s>.4&&u.setHSL(e?.125:n>1?r+.45:.005,e?.75:n>1?.4:.62,d.l*(e?1.5:1.15),hu),l[f*c]=u.r,l[f*c+1]=u.g,l[f*c+2]=u.b,c>3&&(l[f*c+3]=1)}else/^(kopf|zopf|pony|locke)/.test(m)&&!h&&d.h<.09&&d.s>.6&&d.l<.6?i?u.setHSL(i[0],i[1],Math.min(.86,d.l*i[2]+(i[2]>1?.15:.02)),hu):u.setHSL(.105+d.h*.3,.72,Math.min(.8,.22+d.l*1.05),hu):h&&d.s>.6&&!/^(kopf|mund|lid|braue)/.test(m)?u.setHSL(n>1?r:.575,.88,d.l*1.06,hu):d.h>.47&&d.h<.57&&d.s>.5?u.setHSL(n>1?r+.04:.95,n>1?.5:.62,d.l*(n>1?.8:1.12),hu):d.h>.57&&d.h<.68&&d.s>.35&&!/^(kopf|mund|lid|braue)/.test(m)&&u.setHSL(.07,.24,d.l*1.05,hu),l[f*c]=u.r,l[f*c+1]=u.g,l[f*c+2]=u.b,c>3&&(l[f*c+3]=1)}e.geometry=e.geometry.clone(),e.userData.eigen=!0,e.geometry.setAttribute(`color`,new th(l,c))})}var pS=[],mS=e=>pS.filter(t=>t.figur===e),hS=e=>`./skins/${e.id}.webp`;function gS(e,t){return new Promise((n,r)=>{let i=indexedDB.open(`crush-skins`,1);i.onupgradeneeded=()=>{i.result.createObjectStore(`skins`,{keyPath:`id`})},i.onerror=()=>r(i.error),i.onsuccess=()=>{let a=i.result,o=a.transaction(`skins`,e),s=t(o.objectStore(`skins`));o.oncomplete=()=>{a.close(),n(s.result)},o.onerror=o.onabort=()=>{a.close(),r(o.error)}}})}async function _S(e){try{return(await gS(`readonly`,e=>e.getAll())).filter(t=>t.figur===e).sort((e,t)=>t.zeit-e.zeit)}catch{return[]}}async function vS(e){await gS(`readwrite`,t=>t.put(e)),xo.skin[e.figur]?.id===e.id&&xS(e.figur,e)}async function yS(e){await gS(`readwrite`,t=>t.delete(e.id)),xo.skin[e.figur]?.id===e.id&&xS(e.figur,null)}async function bS(e,t){let n=mS(e).find(e=>e.id===t);return n?hS(n):(await _S(e)).find(e=>e.id===t)?.bild??``}function xS(e,t){wo({skin:{...xo.skin,[e]:t?{id:t.id,code:t.code}:void 0},...t?{kleid:{...xo.kleid,[e]:0}}:{}})}var SS=e=>xo.skin[e]?.code??``,CS=`float h(float n){ return fract(sin(n)*43758.5453); }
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
`,wS=`
varying vec3 vR; ${g5}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uBlitz, uBlitzArt; uniform vec3 uSonneHimmel, uBlitzOrt, uDunstWarm, uDunstKalt;
${CS}vec3 wolke(vec2 uv){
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
}`,TS=dt.hell+dt.daemmert+dt.nacht,ES={uZenit:{value:new Z},uMitte:{value:new Z},uHorizont:{value:new Z},uWolkenhell:{value:new Z},uWolkendunkel:{value:new Z},uSonnenort:{value:new J},uMondort:{value:new J(.33,.235,0)},uNachtanteil:{value:0}},eC={sonne:[2.3,1.1,.62],himmel:[.2,.2,.42],boden:[.17,.1,.13],rand:[2.9,1.45,.95],warm:[1.05,.46,.32],kalt:[.2,.17,.32],zenit:[.1,.2,.52],mitte:[.62,.34,.5],horizont:[1.65,.72,.36],hell:[2,.85,.62],dunkel:[.36,.22,.42],nacht:0},tC={sonne:[.52,.82,1.5],himmel:[.105,.17,.42],boden:[.05,.085,.13],rand:[.9,1.6,3],warm:[.13,.22,.36],kalt:[.03,.06,.125],zenit:[.01,.022,.085],mitte:[.03,.07,.19],horizont:[.11,.2,.34],hell:[.34,.5,.8],dunkel:[.022,.04,.095],nacht:1},nC=[{um:0,...eC},{um:420,sonne:[2.25,1.62,1.02],himmel:[.22,.3,.52],boden:[.15,.13,.11],rand:[2.4,1.8,1.2],warm:[.85,.62,.42],kalt:[.21,.3,.46],zenit:[.09,.28,.72],mitte:[.36,.56,.84],horizont:[1.18,.86,.6],hell:[1.75,1.42,1.1],dunkel:[.46,.46,.62],nacht:0},{um:1150,sonne:[2.45,2.02,1.38],himmel:[.2,.33,.62],boden:[.14,.16,.11],rand:[2,1.95,1.7],warm:[.46,.62,.72],kalt:[.17,.33,.5],zenit:[.045,.21,.68],mitte:[.13,.42,.95],horizont:[.5,.76,1.02],hell:[1.15,1.2,1.25],dunkel:[.36,.5,.74],nacht:0},{um:1850,sonne:[2.4,1.62,.86],himmel:[.21,.28,.52],boden:[.17,.13,.11],rand:[2.7,1.8,.95],warm:[1,.66,.36],kalt:[.28,.32,.48],zenit:[.06,.2,.6],mitte:[.42,.48,.7],horizont:[1.35,.86,.46],hell:[2,1.35,.85],dunkel:[.42,.36,.52],nacht:0},{um:2330,sonne:[2.7,.98,.34],himmel:[.17,.17,.46],boden:[.2,.08,.12],rand:[3.3,1.3,.55],warm:[1.25,.4,.16],kalt:[.17,.1,.28],zenit:[.055,.1,.36],mitte:[.68,.24,.34],horizont:[2.1,.68,.16],hell:[2.5,.85,.36],dunkel:[.3,.13,.3],nacht:0},{um:2500,sonne:[1.1,.52,.72],himmel:[.14,.15,.44],boden:[.1,.07,.14],rand:[1.7,1,1.7],warm:[.52,.2,.3],kalt:[.09,.08,.22],zenit:[.025,.04,.18],mitte:[.22,.12,.34],horizont:[.8,.28,.32],hell:[.85,.4,.55],dunkel:[.1,.07,.2],nacht:.45},{um:dt.hell+dt.daemmert+60,...tC},{um:TS-dt.kraeht-60,...tC},{um:TS-60,sonne:[1.25,.72,.85],himmel:[.16,.17,.42],boden:[.11,.08,.14],rand:[1.9,1.2,1.7],warm:[.72,.32,.36],kalt:[.13,.12,.27],zenit:[.04,.08,.3],mitte:[.34,.19,.42],horizont:[1.15,.46,.38],hell:[1.3,.6,.62],dunkel:[.18,.12,.3],nacht:.35},{um:TS,...eC}];function rC(e){let t=0;for(;t<nC.length-2&&e>=nC[t+1].um;)t++;let n=nC[t],r=nC[t+1],i=Math.min(1,Math.max(0,(e-n.um)/(r.um-n.um))),a=i*i*(3-2*i),o=(e,t)=>e.setRGB(n[t][0]+(r[t][0]-n[t][0])*a,n[t][1]+(r[t][1]-n[t][1])*a,n[t][2]+(r[t][2]-n[t][2])*a);o($.uSonnenfarbe.value,`sonne`),o($.uHimmelslicht.value,`himmel`),o($.uBodenlicht.value,`boden`),o($.uRand.value,`rand`),o($.uDunstWarm.value,`warm`),o($.uDunstKalt.value,`kalt`),o(ES.uZenit.value,`zenit`),o(ES.uMitte.value,`mitte`),o(ES.uHorizont.value,`horizont`),o(ES.uWolkenhell.value,`hell`),o(ES.uWolkendunkel.value,`dunkel`);let s=n.nacht+(r.nacht-n.nacht)*a,c=dt.hell+dt.daemmert;ES.uNachtanteil.value=s;let l=e>TS-dt.kraeht?(e-TS)/c:e/(c-60),u=ES.uSonnenort.value;u.set(-.6+1.16*l,.012+.21*Math.sin(Math.PI*Math.min(1.1,Math.max(-.1,l))),Math.max(0,1-s*1.6)*(1-.72*Math.sin(Math.PI*Math.min(1,Math.max(0,l)))));let d=ES.uMondort.value,f=(e-c)/dt.nacht;d.set(-.015-.12*f,.095+.045*Math.sin(Math.PI*Math.min(1,Math.max(0,.1+f*.8))),s);let p=s>.5?d:u;return h5.set(Math.sin(p.x)*Math.cos(p.y),Math.sin(Math.max(.03,p.y)),-Math.cos(p.x)*Math.cos(p.y)).normalize(),s}var iC=`
varying vec3 vR; ${g5}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uNachtanteil; uniform vec3 uZenit, uMitte, uHorizont, uWolkenhell, uWolkendunkel, uSonnenort, uMondort, uDunstWarm, uDunstKalt;
${CS}vec3 wolke(vec2 uv){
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
}`,aC=`
varying vec3 vR; ${g5}
uniform sampler2D uPinsel, uErde; uniform float uZeit, uRoll; uniform vec3 uSonne2;
${CS}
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
}`,oC=`
varying vec3 vR; ${g5}
uniform sampler2D uPinsel; uniform float uZeit;
${CS}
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
}`,sC=`
varying vec3 vR; ${g5}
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
}`,cC=class{netz;tag;nacht=null;all=null;erde=null;burg=null;unruhig=!0;u;naechster=2.2;staerke=0;rest=0;flackern=0;constructor(e){this.u={uZeit:$.uZeit,uWeg:$.uWeg,uPinsel:$.uPinsel,uSonneHimmel:$.uSonneHimmel,uDunstWarm:$.uDunstWarm,uDunstKalt:$.uDunstKalt,uErde:{value:null},uRoll:{value:0},uSonne2:{value:new J},...ES,uWolken:{value:e},uBlitz:{value:0},uBlitzArt:{value:0},uBlitzOrt:{value:new J(.4,.15,-1).normalize()}},this.tag=this.material(sC),this.netz=new Tg(new ev(100,24,16),this.tag),this.netz.frustumCulled=!1,this.netz.renderOrder=50}material(e){return new lv({uniforms:this.u,side:1,depthWrite:!1,vertexShader:`varying vec3 vR; void main(){ vR=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:e})}zeige(e){if(e===`traeger`&&!this.u.uErde.value){let e=new xy().load(`./erde.webp`);e.wrapS=gs,e.generateMipmaps=!1,e.minFilter=Ss,this.u.uErde.value=e}this.netz.material=e===`burgruine`?this.burg??=this.material(iC):e===`traeger`?this.erde??=this.material(aC):e===`traummond`?this.all??=this.material(oC):e===`leuchtturm`?this.nacht??=this.material(wS):this.tag,this.unruhig=e===`dachgarten`}lage(e,t,n){this.u.uRoll.value=e,this.u.uSonne2.value.set(t*.5,.15+.05*(1-t*t),n)}schritt(e,t){if(this.naechster-=e*(1+3*Math.abs($.uBoe.value)),this.naechster<=0&&this.unruhig){this.naechster=3+Math.random()*6,this.rest=.35+Math.random()*.5,this.staerke=.6+Math.random()*.4,this.u.uBlitzArt.value=Math.random();let e=-.1+Math.random()*.75,t=.12+Math.random()*.1;this.u.uBlitzOrt.value.set(Math.sin(e),Math.tan(t),-Math.cos(e)).normalize()}this.rest-=e;let n=this.rest>0?this.staerke*(.35+.65*Math.random()):0;this.flackern+=(n-this.flackern)*Math.min(1,e*(n>this.flackern?40:7)),this.u.uBlitz.value=this.flackern*(t?.25:1),$.uBlitz.value=this.u.uBlitz.value*.16}einschlag(){this.rest=.22,this.naechster=Math.max(this.naechster,1.2),this.staerke=1.5,this.u.uBlitzArt.value=Math.random()*.4}blitz(){this.rest=.5,this.naechster=5,this.staerke=1,this.u.uBlitzArt.value=.7,this.u.uBlitzOrt.value.set(.2,.2,-1).normalize()}};async function lC(e){let t=await new xy().loadAsync(e);return t.colorSpace=``,t.format=gc,t.wrapS=gs,t.minFilter=ws,t.magFilter=Ss,t.anisotropy=2,t}var uC=.45,dC=34,fC=new class{liste=[];stoss(e,t,n,r){this.liste.length>7&&this.liste.shift(),this.liste.push({x:e,y:t,kraft:n,weite:r,alter:0})}schritt(e){if(this.liste.length){for(let t of this.liste)t.alter+=e;this.liste=this.liste.filter(e=>e.alter<uC)}}wehe(e,t){for(let n of this.liste){let r=e.x-n.x,i=e.y-n.y,a=Math.hypot(r,i),o=n.alter-a/dC;if(o<0||a>n.weite)continue;let s=n.kraft*(1-a/n.weite)*Math.exp(-o*8),c=Math.max(a,.15);t.x+=r/c*s,t.y+=i/c*s*.7+s*.18,t.z+=Math.sin(o*31+e.y*5)*s*.22}}leere(){this.liste=[]}},pC=`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`;function mC(e,t){return new lv({vertexShader:pC,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var hC=class{r;szene=null;stufen=[];strahl=null;kamera=new f2(-1,1,1,-1,0,1);flaeche=new Tg(new E0(2,2));buehne=new xp;sonne=new J;hell=mC(`varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); vec3 s=min(texture2D(t,u+o*px).rgb,vec3(12.)); c+=s/(1.+max(s.r,max(s.g,s.b))*.25); }
      c*=.25; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.85,2.2,l); gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new q}});runter=mC(`varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=texture2D(t,u).rgb*4.; c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new q}});hoch=mC(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float s;
    void main(){ vec3 c=vec3(0.); c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb;
      c=c*2.+texture2D(t,u+px*vec2(2,0)).rgb+texture2D(t,u-px*vec2(2,0)).rgb+texture2D(t,u+px*vec2(0,2)).rgb+texture2D(t,u-px*vec2(0,2)).rgb; gl_FragColor=vec4(c/12.*s,1.); }`,{t:{value:null},px:{value:new q},s:{value:.8}});strahlen=mC(`varying vec2 u; uniform sampler2D t; uniform vec2 ort; uniform float an;
    void main(){ vec2 d=(ort-u)/22.; vec2 p=u+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); vec3 c=vec3(0.); float w=1.;
      for(int i=0;i<20;i++){ c+=min(texture2D(t,p).rgb,vec3(2.5))*w; w*=.94; p+=d; } gl_FragColor=vec4(c*an/13.,1.); }`,{t:{value:null},ort:{value:new q},an:{value:0}});schluss;wellen=[new of,new of,new of];einschlag=new of;einschlagFarbe=new Z(1,1,1);fahrt=[];kulisse=new Tg(new E0(2,2),new lv({vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D t,alt; uniform float misch; uniform vec3 wo;
      vec3 weich(sampler2D b){ vec2 r=vec2(.0016/wo.z,.0016); vec3 c=min(texture2D(b,u).rgb,vec3(8.)); for(int i=0;i<8;i++){ float w=float(i)*2.4; c+=min(texture2D(b,u+r*sqrt(float(i)+.7)*.62*vec2(cos(w),sin(w))).rgb,vec3(8.)); } return c/9.; }
      void main(){ vec3 c=weich(t); if(misch<1.) c=mix(weich(alt),c,misch); vec2 d=(u-wo.xy)*vec2(wo.z,1.); c*=mix(.24,.40,exp(-dot(d,d)*4.)); gl_FragColor=vec4(c,1.); }`,uniforms:{t:{value:null},alt:{value:null},misch:{value:1},wo:{value:new J(.75,.5,16/9)}},depthTest:!1,depthWrite:!1}));constructor(e){this.r=e,this.kulisse.frustumCulled=!1,this.kulisse.renderOrder=-1e3,this.kulisse.layers.set(3),this.schluss=mC(`varying vec2 u; uniform sampler2D t,g,s; uniform float scharf; uniform vec2 px; uniform float mitStrahl,zeit,dunkel,boe,nacht,uOrt,uGrau; uniform vec2 aus; uniform vec4 wellen[3]; uniform vec4 einschlag; uniform vec3 einschlagFarbe;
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
        c+=texture2D(g,u).rgb*.55;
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
      }`,{scharf:{value:0},px:{value:new q},uOrt:$.uOrt,uGrau:$.uGrau,t:{value:null},g:{value:null},s:{value:null},mitStrahl:{value:0},zeit:{value:0},dunkel:{value:0},nacht:{value:0},boe:{value:0},aus:{value:new q(16/9,1)},wellen:{value:this.wellen},einschlag:{value:this.einschlag},einschlagFarbe:{value:this.einschlagFarbe}}),this.buehne.add(this.flaeche),this.flaeche.frustumCulled=!1}groesse(e,t,n,r=1){this.weg();let i=n.sparfarben&&this.r.extensions.has(`EXT_color_buffer_float`),a={type:i?uc:ac,format:i?fc:pc,minFilter:Ss,magFilter:Ss,depthBuffer:!1};this.schluss.uniforms.scharf.value=r<.9?Math.min(.9,(1-r)*1.6):0,this.schluss.uniforms.px.value.set(1/e,1/t),this.schluss.uniforms.aus.value.set(e/t,1),this.szene=new cf(e,t,{...a,depthBuffer:!0,resolveDepthBuffer:!1,samples:n.kantenglaettung});let o=Math.max(2,e>>2),s=Math.max(2,t>>2);for(let e=0;e<n.glanzStufen;e++)this.stufen.push(new cf(o,s,a)),o=Math.max(2,o>>1),s=Math.max(2,s>>1);n.strahlen&&(this.strahl=new cf(Math.max(2,Math.floor(e/n.strahlen)),Math.max(2,Math.floor(t/n.strahlen)),a))}male(e,t,n=!1){this.flaeche.material=e,e.blending=n?2:0,e.transparent=n,this.r.setRenderTarget(t),this.r.render(this.buehne,this.kamera)}async probe(e,t,n,r){let i=this.r,a=e=>new Promise(t=>setTimeout(t,e));if(!this.szene||!n())return;i.setRenderTarget(this.szene);let o=i.compileAsync(e,t);i.setRenderTarget(null),r(),await o,await a(900);for(let e of[...i.info.programs??[]]){if(!n())return;r(),e.getUniforms(),await a(30)}this.szene&&n()&&(i.setRenderTarget(this.szene),i.render(e,t),i.setRenderTarget(null),r())}schneide(){this.fahrt.reverse()}ohneFahrt(){this.fahrt.forEach(e=>e.dispose()),this.fahrt=[]}zeichneFahrt(e,t,n){let r=this.szene;this.fahrt.length||(this.fahrt=[0,1].map(()=>new cf(r.width,r.height,{type:r.texture.type,format:r.texture.format,minFilter:Ss,magFilter:Ss,depthBuffer:!0,resolveDepthBuffer:!1,samples:r.samples})));let[i,a]=this.fahrt,o=this.kulisse.material.uniforms;this.r.setRenderTarget(i),this.r.clear(),this.r.render(e,t),o.t.value=i.texture,o.alt.value=a.texture,o.misch.value=n,o.wo.value.set(t.aspect>1.2?.75:.5,.52,t.aspect)}zeichne(e,t,n,r,i=0,a=null){let o=this.szene;if(!o)return;let s=this.r;a&&this.zeichneFahrt(e,t,a.misch),s.setRenderTarget(o),s.clear(),s.render(e,a?.kamera??t);let[c]=this.stufen;if(!c)return;let l=(e,t,n=1)=>{e.uniforms.t.value=t.texture,(e.uniforms.px?.value)?.set(n/t.width,n/t.height)};l(this.hell,o,1),this.male(this.hell,c);for(let e=1;e<this.stufen.length;e++)l(this.runter,this.stufen[e-1]),this.male(this.runter,this.stufen[e]);if(this.strahl){this.sonne.copy(h5).multiplyScalar(500).add(t.position).project(t);let e=this.strahlen.uniforms;e.ort.value.set(this.sonne.x*.5+.5,this.sonne.y*.5+.5),e.an.value=Math.max(0,1-Math.max(0,Math.abs(this.sonne.x)-.9)*1.2)*+(this.sonne.z<1),e.t.value=(this.stufen[1]??c).texture,this.male(this.strahlen,this.strahl)}for(let e=this.stufen.length-1;e>0;e--)l(this.hoch,this.stufen[e],.5),this.male(this.hoch,this.stufen[e-1],!0);let u=this.schluss.uniforms;u.t.value=o.texture,u.g.value=c.texture,u.s.value=this.strahl?.texture??c.texture,u.mitStrahl.value=+!!this.strahl,u.zeit.value=n,u.dunkel.value=r,u.nacht.value=i<.01?0:i,u.boe.value=Math.abs($.uBoe.value),this.male(this.schluss,null)}weg(){[this.szene,this.strahl,...this.stufen].forEach(e=>e?.dispose()),this.szene=this.strahl=null,this.stufen=[],this.ohneFahrt()}};function gC(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#808080`,t.fillRect(0,0,256,256);let n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<620;e++){let e=r()*256,n=r()*256,i=(r()-.5)*1.1+.5,a=24+r()*52,o=3+r()*11,s=r()>.5;for(let r of[-256,0,256])for(let c of[-256,0,256])if(!(e+r<-90||e+r>346||n+c<-90||n+c>346)){t.save(),t.translate(e+r,n+c),t.rotate(i);for(let e=0;e<5;e++)t.fillStyle=s?`rgba(255,255,255,${.05+e%3*.02})`:`rgba(0,0,0,${.05+e%3*.02})`,t.beginPath(),t.ellipse(e*2-4,(e-2)*o*.4,a*(.4+.12*(e*7%4)),o*.28,0,0,7),t.fill();t.restore()}}let i=new T1(e);return i.colorSpace=``,i.wrapS=i.wrapT=gs,i.minFilter=ws,i.anisotropy=4,i}var _C=[`niedrig`,`mittel`,`hoch`,`sehrhoch`],vC={niedrig:{aufloesung:1,feiner:0,kantenglaettung:2,sparfarben:!0,schatten:0,schattenFest:1024,schattenNah:512,strahlen:0,glanzStufen:3,teilchen:130,regen:200,treibgut:38,stadt:.55,dreiecke:.5},mittel:{aufloesung:1.5,feiner:0,kantenglaettung:2,sparfarben:!0,schatten:1,schattenFest:2048,schattenNah:1024,strahlen:8,glanzStufen:4,teilchen:260,regen:480,treibgut:67,stadt:.8,dreiecke:.7},hoch:{aufloesung:2,feiner:0,kantenglaettung:4,sparfarben:!1,schatten:2,schattenFest:2048,schattenNah:2048,strahlen:8,glanzStufen:5,teilchen:420,regen:900,treibgut:109,stadt:1,dreiecke:1},sehrhoch:{aufloesung:3,feiner:1.4,kantenglaettung:4,sparfarben:!1,schatten:3,schattenFest:4096,schattenNah:2048,strahlen:4,glanzStufen:6,teilchen:640,regen:1400,treibgut:109,stadt:1,dreiecke:1}},yC=`crush-brawlers-stufe`,bC=864e5;function xC(){try{let e=JSON.parse(localStorage.getItem(yC)??`null`);return e&&_C.includes(e.stufe)&&e.bis>Date.now()?e:null}catch{return null}}function SC(e){try{localStorage.setItem(yC,JSON.stringify(e))}catch{}}var CC=()=>matchMedia(`(pointer: coarse)`).matches;function wC(e){let t=_C[_C.indexOf(e)-1];if(!t)return null;let n=xC(),r=n?.zuviel===e?Math.min(3,(n.mal??0)+1):1;return SC({stufe:t,bis:Date.now()+30*bC,zuviel:e,mal:r,wieder:Date.now()+[0,bC/96,bC,7*bC][r]}),t}function TC(e){let t=_C[_C.indexOf(e)+1],n=xC();return!t||t===`sehrhoch`&&CC()||n?.zuviel===t&&(n.wieder??0)>Date.now()?null:(SC({...n,stufe:t,bis:Date.now()+30*bC}),t)}function EC(){let e=xC();if(e)return e.stufe;let t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??4;return CC()?t<=4&&n<=3?`niedrig`:`mittel`:t>=6?`hoch`:`mittel`}var ew=7,tw=16,nw=class{runter;neu;faktor=1;summe=0;anzahl=0;schonzeit=2;gut=0;voll=0;geduld=ew;probe=-1;ziel=1/54;vorher=0;versuche=0;constructor(e,t){this.runter=e,this.neu=t}get reif(){return this.voll>=tw&&this.ziel===1/54}setze(e){this.faktor=e,this.schonzeit=.8,this.neu()}bild(e){if(e>.25)return;if(this.schonzeit>0){this.schonzeit-=e;return}if(this.summe+=e,this.anzahl++,this.summe<1.5)return;let t=this.summe/this.anzahl;if(this.summe=this.anzahl=0,t<=this.ziel)this.vorher=this.versuche=0,this.probe>=0&&++this.probe>6&&(this.probe=-1,this.geduld=Math.max(ew,this.geduld>>1)),this.faktor>.97?this.voll++:++this.gut>this.geduld&&(this.gut=this.probe=0,this.setze(this.faktor>.88?1:this.faktor*1.12));else{if(this.gut=this.voll=0,this.probe>=0&&(this.probe=-1,this.geduld=Math.min(160,this.geduld*3)),this.vorher===0)this.vorher=t;else if(++this.versuche>=2&&t>this.vorher*.94){this.ziel=t*1.12,this.vorher=this.versuche=0,this.setze(1);return}this.faktor>.66?this.setze(Math.max(.6,this.faktor*Math.max(.75,1/60/t))):this.runter()?this.setze(.9):this.faktor>.45&&this.setze(this.faktor*.85)}}zurueck(){this.faktor=1,this.schonzeit=2,this.ziel=1/54,this.geduld=ew,this.probe=-1,this.summe=this.anzahl=this.gut=this.voll=this.vorher=this.versuche=0}},rw=30,iw=.42,aw=class{breit;netz;punkte=[];ort=new th(new Float32Array(180),3).setUsage(xu);wert=new th(new Float32Array(240),4).setUsage(xu);geo=new vh;weg=0;constructor(e,t){this.breit=t,this.geo.setAttribute(`position`,this.ort),this.geo.setAttribute(`wert`,this.wert);let n=[];for(let e=0;e<29;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);this.geo.setIndex(n),this.netz=new Tg(this.geo,new lv({uniforms:{f:{value:e},uPinsel:$.uPinsel},side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 wert; varying vec4 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 w; uniform vec3 f; uniform sampler2D uPinsel;
        void main(){ float n=texture2D(uPinsel,vec2(w.z*.10,w.x*.42+.3)).r, borste=texture2D(uPinsel,vec2(w.z*.05+.5,w.x*1.7)).r;
          float rand=smoothstep(1.,.45,abs(w.x)+(n-.5)*.9), faser=smoothstep(.30+w.w*.36,.62+w.w*.30,borste*.55+n*.45+.12);
          float a=rand*faser*w.y*(1.-w.w)*.66; if(a<.004) discard;
          gl_FragColor=vec4(f*(.42+.40*smoothstep(.5,.0,abs(w.x)))*a,a*.72); }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=61,this.netz.matrixAutoUpdate=!1,this.netz.visible=!1,this.netz.layers.set(2)}schritt(e,t,n){let r=this.punkte;for(let t of r)t.alter+=e;for(;r[0]&&r[0].alter>iw;)r.shift();let i=r[r.length-1],a=i?Math.hypot(t.x-i.x,t.y-i.y):1;if(i&&a>2.4&&(r.length=0),a>.1&&(n>0||i&&i.kraft>0)){let e=r.length>=rw?r.shift():{x:0,y:0,kraft:0,alter:0,weg:0};this.weg+=Math.min(a,1),e.x=t.x,e.y=t.y,e.kraft=n,e.alter=0,e.weg=this.weg,r.push(e)}let o=r.length;if(this.netz.visible=o>2,!(o<3)){for(let e=0;e<o;e++){let t=r[Math.max(0,e-2)],n=r[Math.min(o-1,e+2)],i=r[e],a=Math.hypot(n.x-t.x,n.y-t.y)||1,s=i.alter/iw,c=this.breit*(1-.55*s),l=-(n.y-t.y)/a*c,u=(n.x-t.x)/a*c,d=i.kraft*Math.min(1,e/3);this.ort.setXYZ(e*2,i.x+l,i.y+u,-.35),this.ort.setXYZ(e*2+1,i.x-l,i.y-u,-.35),this.wert.setXYZW(e*2,1,d,i.weg,s),this.wert.setXYZW(e*2+1,-1,d,i.weg,s)}this.geo.setDrawRange(0,(o-1)*6),this.ort.needsUpdate=this.wert.needsUpdate=!0}}leere(){this.punkte.length=0,this.netz.visible=!1}raeumeAuf(){this.geo.dispose(),this.netz.material.dispose()}},ow=new Z(.1,2.3,2),sw=new Z(1.5,4,3.7),cw=[[`fa3`,64],[`fb3`,36],[`fc3`,8],[`fd3`,-22]],lw=new J(0,1,0),uw=new J(0,0,-1),dw=new J(0,0,1),fw=Math.PI/180,pw=class{b;ruhe;welt=new hd;constructor(e){this.b=e,this.ruhe=e.quaternion.clone(),e.getWorldQuaternion(this.welt)}dreh(e){this.b.quaternion.copy(this.welt).invert().multiply(e).multiply(this.welt).premultiply(this.ruhe)}},mw=class{teilchen;federn=[];wurzeln=[];duesen;k;auf=0;schub=0;schlag=0;takt=0;neigt=0;folgt=0;zielt;a=new hd;c=new hd;p=new J;r=new J;constructor(e,t){this.teilchen=t;let n=this.k=t=>{let n=e.get(t);if(!n)throw Error(`Knochen fehlt: ${t}`);return n};for(let[e,t]of[[`L`,1],[`R`,-1]]){this.wurzeln.push({g:new pw(n(`fluegel${e}`)),q:t});for(let[r,i]of cw)this.federn.push({g:new pw(n(r+e)),q:t,w:i})}this.zielt=[`brust`,`oberarmR`].map(e=>({b:n(e),vor:new hd,an:!1})),this.duesen=[n(`dueseL`),n(`dueseR`)]}ziele(e,t,n){this.zielt[0].an=this.zielt[1].an=!1;let r=n.strahlt||n.lage===H.Angriff&&n.angriff===w.Super&&n.zeit>12;if(this.folgt+=(+!!r-this.folgt)*(1-Math.exp(-e*(r?22:10))),!r&&this.folgt<.01){this.folgt=0;return}this.neigt+=((n.strahlt?Math.atan(n.strahlWinkel/100):0)-this.neigt)*(1-Math.exp(-e*18)),this.kippe(this.zielt[0],this.neigt*n.blick*.5*this.folgt),this.r.set(0,1,0).transformDirection(this.k(`muendung`).matrixWorld);let i=Math.atan2(this.r.y,this.r.x*n.blick),a=this.neigt+(n.strahlt?Math.sin(t*71)*.006:0)-i;Math.abs(a)<1.2&&this.kippe(this.zielt[1],a*n.blick*this.folgt)}kippe(e,t){e.vor.copy(e.b.quaternion),e.an=!0,e.b.parent.getWorldQuaternion(this.c),this.a.setFromAxisAngle(dw,t).multiply(this.c),e.b.quaternion.premultiply(this.c.invert().multiply(this.a)),e.b.updateMatrixWorld(!0)}stelle(e,t,n,r){for(let e of this.zielt)e.an&&=(e.b.quaternion.copy(e.vor),!1);let i=n.lage===H.Angriff,a=i&&(n.angriff===w.SpezialSturz||n.angriff===w.LuftTief)&&n.boden<0,o=i&&n.angriff===w.SpezialHoch&&n.zeit>=7&&n.zeit<24,s=i&&(n.angriff===w.SpezialSeite||n.angriff===w.Lauf)&&n.zeit>7&&n.zeit<26,c=i&&n.angriff===w.Super&&n.boden<0,l=n.fliegt||o||a&&n.zeit<12||c?1:0;this.auf+=(l-this.auf)*(1-Math.exp(-e*(l?15:9))),l===0&&this.auf<.03&&(this.auf=0);let u=o||a?1.35:n.fliegt?.75+(r>1?.3:0):s?.8:n.boden<0&&r>4?.35:0;this.schub+=(u-this.schub)*(1-Math.exp(-e*24)),this.schlag+=e*(n.fliegt?7.5:3);let d=this.auf,f=Math.sin(this.schlag)*9*d;for(let{g:e,q:t}of this.wurzeln)this.a.setFromAxisAngle(uw,-t*(6+f)*fw*d),this.c.setFromAxisAngle(lw,t*(16+5*Math.cos(this.schlag))*fw*d),e.dreh(this.c.multiply(this.a));for(let{g:e,q:t,w:n}of this.federn)this.a.setFromAxisAngle(uw,t*(n-(n>20?84:-86))*(1-d)*fw),e.dreh(this.a),e.b.scale.setScalar(d>.02?.52+.48*d:.001);let p=.88+.12*Math.sin(t*61)+.08*Math.sin(t*97);this.duesen.forEach(e=>e.scale.set(Math.max(.001,Math.min(1,this.schub)*.9),Math.max(.001,this.schub*p*1.15),Math.max(.001,Math.min(1,this.schub)*.9)))}muendung(e,t=0){return e.set(0,t,0).applyMatrix4(this.k(`muendung`).matrixWorld)}glimme(e,t,n){if(e<=0)return;let r=this.teilchen,i=xo.ruhig;this.takt-=e;let a=this.takt<=0;if(a&&(this.takt=.018),this.schub>.2)for(let e of this.duesen)e.getWorldPosition(this.p),this.r.set(0,1,0).transformDirection(e.matrixWorld),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.1,form:w5.Weich,g0:.75*this.schub,g1:.7*this.schub,dauer:.03,glut:1},ow,.32),a&&r.neu({x:this.p.x+this.r.x*.2,y:this.p.y+this.r.y*.2,z:this.p.z-.1,vx:this.r.x*6+(Math.random()-.5),vy:this.r.y*6+(Math.random()-.5),form:w5.Funke,zug:3,streck:5,g0:.09*this.schub,g1:.02,dauer:.22,glut:1},sw,.7);let o=n.lage===H.Angriff,s=o&&n.angriff===w.SpezialStand&&n.zeit<13,c=o&&n.angriff===w.Super&&n.zeit>8&&!n.strahlt&&n.strahlRest===0;if(s||c){let e=c?Math.min(1,(n.zeit-8)/17):Math.min(1,.25+n.ladung/40),o=c?.35+e*1.15:.25+e*.5;this.muendung(this.p,c?.15+e*.45:.08);let s=1+.08*Math.sin(t*47);if(r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.2,form:w5.Weich,g0:o*1.7*s,g1:o*1.7,dauer:.03,glut:1},ow,i?.22:.38),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.25,form:w5.Weich,g0:o*.75*s,g1:o*.7,dauer:.03,glut:1},sw,.9),a)for(let e=0;e<(c?3:1);e++){let e=Math.random()*6.28,t=.6+o*.8;r.neu({x:this.p.x+Math.cos(e)*t,y:this.p.y+Math.sin(e)*t,z:.35,vx:-Math.cos(e)*t*6,vy:-Math.sin(e)*t*6,form:w5.Funke,streck:7,zug:.3,g0:.07,g1:.03,dauer:.15,glut:1},sw,.9)}}if(n.strahlRest>0&&!n.strahlt){this.muendung(this.p,.05);let e=.75+.12*Math.sin(t*19);r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.2,form:w5.Weich,g0:e,g1:e,dauer:.03,glut:1},ow,.5),r.neu({x:this.p.x,y:this.p.y,z:this.p.z+.25,form:w5.Weich,g0:e*.4,g1:e*.4,dauer:.03,glut:1},sw,.9),a&&Math.random()<.4&&r.neu({x:this.p.x,y:this.p.y,z:.3,vx:(Math.random()-.5)*1.5,vy:1.2+Math.random(),form:w5.Funke,streck:4,zug:1,g0:.06,g1:.02,dauer:.35,glut:1},sw,.8)}let l=this.k(`klinge`);if(l.scale.y>.3){this.p.set(0,.62,0).applyMatrix4(l.matrixWorld);let e=.9+.05*Math.sin(t*31);r.neu({x:this.p.x,y:this.p.y,z:this.p.z-.1,form:w5.Weich,g0:e,g1:e,dauer:.03,glut:1},ow,.1)}}ruhe(){this.auf=this.schub=0}},hw={anstrengung:{braue:24,lid:14,mund:.55},schrei:{braue:28,lid:6,mund:1},schmerz:{braue:20,lid:56,mund:.8},schreck:{braue:-24,lid:-14,mund:1},sorge:{braue:-14,lid:4,mund:.18},freude:{braue:-9,lid:26,mund:.5},zugekniffen:{braue:26,lid:62,mund:.12},luftholen:{braue:16,lid:22,mund:.22},lachen:{braue:-14,lid:44,mund:.95},wach:{braue:10,lid:0,mund:0}},gw=null,_w=class{hart;zaeh;w=0;v=0;constructor(e,t){this.hart=e,this.zaeh=t}schritt(e,t=0){let n=Math.max(1,Math.ceil(e/.012)),r=e/n;for(let e=0;e<n;e++)this.v+=((t-this.w)*this.hart-this.v*this.zaeh)*r,this.w+=this.v*r;return this.w}},vw=class{modell;mund;ruecken;gesicht;beuge=new _w(150,13);neige=new _w(150,13);nick=new _w(210,13);halter=new pp;offen;gierKopf=0;nickKopf=0;staerke=0;jetzt={braue:0,lid:0,mund:0};stand=[];mundBasis=new J(1,1,1);mundGesetzt=new J;t={a:new J,quer:new J,hoch:new J,vor:new J,q:new hd,p:new hd,d:new hd};constructor(e,t,n,r){this.modell=t,this.mund=r;let i=(...t)=>{let n=t.map(t=>e.get(t)).find(Boolean);if(!n)throw Error(`Knochen fehlt: ${t[0]}`);return n};t.updateWorldMatrix(!0,!0);let a=i(`kopf`),o=a.matrixWorld.clone().invert().multiply(t.matrixWorld);this.offen=new Tg(function(){if(gw)return gw;let e=new ev(1,20,14),t=e.getAttribute(`position`),n=t.count,r=new Float32Array(n*3),i=new Float32Array(n*2);for(let e=0;e<n;e++){let n=t.getX(e),a=t.getY(e),o=t.getZ(e);t.setY(e,a>0?a*.55:a);let s=a>.42&&o>0,c=a<-.45&&o>0&&Math.abs(n)<.62;r.set(s?[.86,.82,.74]:c?[.55,.1,.12]:[.085,.012,.022],e*3),i.set([s?1:.7,1],e*2)}return e.setAttribute(`color`,new th(r,3)),e.setAttribute(`uv`,new th(i,2)),gw=e}(),n),this.halter.matrixAutoUpdate=!1,this.halter.matrix.copy(o).multiply(new X().makeTranslation(0,r.y,r.z)).multiply(new X().makeRotationX(r.neigt)),this.offen.layers.set(1),this.offen.frustumCulled=!1,this.offen.visible=!1,this.halter.add(this.offen),a.add(this.halter);let s=t.getWorldQuaternion(new hd).invert(),c=e=>({knochen:e,ruhe:e.quaternion.clone(),raum:s.clone().multiply(e.getWorldQuaternion(new hd))});this.ruecken=[i(`bauch`),i(`brust`),i(`hals`),i(`kopf`)],this.gesicht={lider:[c(i(`lidL`,`lid.L`)),c(i(`lidR`,`lid.R`))],brauen:[[c(i(`braueL`,`braue.L`)),1],[c(i(`braueR`,`braue.R`)),-1]],mund:i(`mund`)};for(let e of[...this.ruecken,...this.gesicht.lider.map(e=>e.knochen),...this.gesicht.brauen.map(e=>e[0].knochen)])this.stand.push({knochen:e,basis:e.quaternion.clone(),gesetzt:new hd(9,9,9,9)})}treffer(e,t,n,r){let i=Math.hypot(e,t)||1,a=5+n*13;this.beuge.v+=e/i*r*-a*.9-t/i*a*.25,this.nick.v+=e/i*r*a*1.1-t/i*a*.8,this.neige.v+=(Math.random()-.5)*a*.7}rueckstoss(e){this.beuge.v-=2+e*5,this.nick.v+=1+e*3}schritt(e,t,n,r,i,a,o,s){let{a:c,quer:l,hoch:u,vor:d,q:f,p,d:m}=this.t;for(let e of this.stand)e.knochen.quaternion.equals(e.gesetzt)?e.knochen.quaternion.copy(e.basis):e.basis.copy(e.knochen.quaternion);let h=this.gesicht.mund.scale;h.equals(this.mundGesetzt)?h.copy(this.mundBasis):this.mundBasis.copy(h),this.ruecken[0].updateMatrixWorld(!0),this.modell.getWorldQuaternion(f),l.set(1,0,0).applyQuaternion(f),u.set(0,1,0),d.set(0,0,1).applyQuaternion(f);let g=md.clamp(n*-.0042,-.3,.3),_=Math.sin(t*(3.1+a*3.4)),v=md.clamp(this.beuge.schritt(e,g),-.75,.75)*s+a*(.17+.05*_),y=md.clamp(this.neige.schritt(e),-.5,.5)*s,b=md.clamp(this.nick.schritt(e,g*.5),-.8,.8)*s+a*(.12-.05*_),x=0,S=0;if(r&&i>0){c.setFromMatrixPosition(this.ruecken[3].matrixWorld).negate().add(r);let e=c.dot(l),t=c.dot(d),n=c.y;t>-.4*Math.abs(e)&&(x=md.clamp(Math.atan2(e,Math.max(t,.05)),-.62,.62)*i,S=md.clamp(-Math.atan2(n,Math.hypot(e,t)+.6),-.55,.45)*i)}let C=1-Math.exp(-e*9);this.gierKopf+=(x-this.gierKopf)*C,this.nickKopf+=(S-this.nickKopf)*C;let w=[[v*.42,y*.4,this.gierKopf*.05],[v*.58,y*.6,this.gierKopf*.15],[b*.45+this.nickKopf*.4,y*.3,this.gierKopf*.35],[b*.55+this.nickKopf*.6-v*.25,y*.3,this.gierKopf*.45]];this.ruecken.forEach((e,t)=>{let[n,r,i]=w[t];Math.abs(n)+Math.abs(r)+Math.abs(i)<1e-4||(m.setFromAxisAngle(l,n).multiply(f.setFromAxisAngle(d,r)).multiply(f.setFromAxisAngle(u,i)),e.parent.getWorldQuaternion(p),e.quaternion.premultiply(f.copy(p).invert().multiply(m).multiply(p)),e.updateMatrix(),e.matrixWorld.multiplyMatrices(e.parent.matrixWorld,e.matrix))}),this.ruecken[0].updateMatrixWorld(!0),this.zeigeMiene(e,o);for(let e of this.stand)e.gesetzt.copy(e.knochen.quaternion);this.mundGesetzt.copy(h)}zeigeMiene(e,t){let{a:n,q:r,d:i}=this.t,a=this.gesicht;if(this.staerke=md.damp(this.staerke,+!!t,16,e),t)for(let n of[`braue`,`lid`,`mund`])this.jetzt[n]=md.damp(this.jetzt[n],t[n],22,e);let o=this.jetzt.mund*this.staerke,s=this.mund;if(this.offen.visible=o>.08,this.offen.scale.set(s.breit*(1.08-.25*o)*Math.min(1,o*4),s.hoch*o,.016),this.offen.position.set(0,-s.hoch*.35*o,0),this.staerke<.01)return;let c=(e,t,a,o,s)=>{i.setFromAxisAngle(n.set(t,a,o),md.degToRad(s)),r.copy(e.raum).invert().multiply(i).multiply(e.raum).premultiply(e.ruhe),e.knochen.quaternion.slerp(r,this.staerke)};for(let e of a.lider)c(e,1,0,0,this.jetzt.lid);for(let[e,t]of a.brauen)c(e,0,0,1,this.jetzt.braue*t);let l=this.jetzt.mund;a.mund.scale.lerp(n.set(1-.2*l,1,1),this.staerke);for(let e of[...a.lider,...a.brauen.map(e=>e[0])])e.knochen.updateMatrixWorld(!0);a.mund.updateMatrixWorld(!0)}},yw=1/240,bw=14,xw=24,Sw=new J(0,1,0),Cw=class{glieder;dick;hindernisse;traeger;p;alt;laenge;leicht;hier=new J;davor=new J;richtung=new J;richtungAlt=new J;neu=!0;stelle=new J;mit=new J;fahrt=new J;t={a:new J,b:new J,s:new J,w:new J,q:new hd,r:new hd,d:new hd};constructor(e,t,n,r,i){this.glieder=e,this.dick=n,this.hindernisse=r,this.traeger=i,this.laenge=e.map((n,r)=>e[r+1]?.position.length()??t),this.p=Array.from({length:e.length+1},()=>new J),this.alt=this.p.map(()=>new J),this.leicht=this.p.map((t,n)=>n===0?0:n===e.length?.1:n===e.length-1?.25:1)}loslassen(){this.neu=!0}schritt(e,t,n,r,i=0){let{a,b:o,s,q:c}=this.t,l=this.glieder[0],u=l.parent;this.davor.copy(this.hier),this.richtungAlt.copy(this.richtung),u.matrixWorld.decompose(a,c,s);let d=s.y;this.hier.copy(l.position).applyMatrix4(u.matrixWorld),this.richtung.copy(Sw).applyQuaternion(this.t.d.copy(c).multiply(l.quaternion.identity())),this.hier.distanceToSquared(this.davor)>9&&(this.neu=!0);let f=this.p.length;if(this.neu){this.davor.copy(this.hier),this.richtungAlt.copy(this.richtung);let e=this.hier.y;for(let t=0;t<f;t++)this.p[t].set(this.hier.x,e,this.hier.z),this.alt[t].copy(this.p[t]),e-=(this.laenge[t]??0)*d;this.neu=!1,this.stelle.setFromMatrixPosition(this.traeger.matrixWorld)}a.setFromMatrixPosition(this.traeger.matrixWorld),this.mit.copy(this.hier).sub(this.davor).sub(a).add(this.stelle).multiplyScalar(.88*(1-Math.min(1,t))),this.fahrt.copy(a).sub(this.stelle),this.stelle.copy(a);let p=Math.min(e,1/15),m=Math.ceil(p/yw-.01),h=m>0?p/m:0,g=this.t.w.set(r*.5,0,0);fC.wehe(this.p[f-1],g),g.multiplyScalar(.9);let _=t>0?0:1-Math.exp(-3*h);m>0&&this.fahrt.divideScalar(m);for(let e=1;e<=m;e++){let r=e/m,s=Math.exp(-.5*h);for(let e=1;e<f;e++){let t=this.p[e],n=this.alt[e];a.copy(t).sub(n).multiplyScalar(s),a.lerp(this.fahrt,_),a.clampLength(0,45*h),t.addScaledVector(this.mit,1/m),n.copy(t),t.add(a),t.addScaledVector(g,h*h),t.y-=(xw-i)*h*h}if(this.p[0].lerpVectors(this.davor,this.hier,r),t>0){let e=1-Math.exp(-h*70*t);o.lerpVectors(this.richtungAlt,this.richtung,r).normalize(),a.copy(this.p[0]);for(let t=1;t<f;t++)this.p[t].lerp(a.addScaledVector(o,this.laenge[t-1]*d),e)}for(let e=0;e<bw;e++)for(let e=1;e<f;e++){let t=this.p[e-1],n=this.p[e],r=this.leicht[e-1],i=this.leicht[e];a.copy(n).sub(t);let o=a.length()||1e-6,s=(o-this.laenge[e-1]*d)/o/(r+i);t.addScaledVector(a,s*r),n.addScaledVector(a,-s*i)}for(let e=1;e<f;e++){let r=this.p[e],i=e>=f-2?this.dick*d:.02;if(r.y<n+i&&r.y>n-.6&&(r.y=n+i,this.alt[e].lerp(r,.06)),t<.5)for(let e of this.hindernisse){a.setFromMatrixPosition(e.knochen.matrixWorld);let t=r.distanceTo(a),n=e.r+i*.7;t<n&&t>1e-4&&r.sub(a).multiplyScalar(n/t).add(a)}}}let v=this.t.q,y=this.t.r,b=this.t.d;u.matrixWorld.decompose(a,v,s),this.glieder.forEach((e,t)=>{a.copy(this.p[t+1]).sub(this.p[t]).normalize(),o.copy(Sw).applyQuaternion(v),y.copy(b.setFromUnitVectors(o,a)).multiply(v),e.quaternion.copy(v.invert()).multiply(y),e.updateMatrix(),e.updateWorldMatrix(!1,!0),v.copy(y)})}},ww=26,Tw=3,Ew=.15,eT=class{netz;proben=[];ort=new th(new Float32Array(456),3).setUsage(xu);wert=new th(new Float32Array(304),2).setUsage(xu);geo=new vh;t=new J;constructor(e){this.geo.setAttribute(`position`,this.ort),this.geo.setAttribute(`wert`,this.wert);let t=[];for(let e=0;e<75;e++)t.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);this.geo.setIndex(t),this.geo.setDrawRange(0,0),this.netz=new Tg(this.geo,new lv({uniforms:{f:{value:e}},side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,vertexShader:`attribute vec2 wert; varying vec2 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 w; uniform vec3 f; void main(){ float k=pow(clamp(w.x,0.,1.),2.4)*max(w.y,0.); float kante=smoothstep(.80,.97,w.x); gl_FragColor=vec4((f*.75*k+(f*.55+vec3(1.0,.9,.8))*kante*w.y*w.y)*smoothstep(1.,.985,w.x),1.); }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=78,this.netz.layers.set(2)}schritt(e,t,n){for(let t of this.proben)t.alter+=e;for(;this.proben[0]&&this.proben[0].alter>Ew;)this.proben.shift();if(t&&n){let e=this.proben[this.proben.length-1];if(!e||e.a.distanceToSquared(t)>9e-4){let e=this.proben.length>=ww?this.proben.shift():{a:new J,i:new J,alter:0};e.a.copy(t),e.i.copy(n),e.alter=0,this.proben.push(e)}}let r=this.proben.length;if(this.netz.visible=r>1,r<2)return;let i=0,a=(e,t,n)=>{let i=t=>this.proben[Math.min(r-1,Math.max(0,t))][e],a=i(t-1),o=i(t),s=i(t+1),c=i(t+2),l=n*n,u=l*n,d=(e,t,r,i)=>.5*(2*t+(r-e)*n+(2*e-5*t+4*r-i)*l+(3*t-e-3*r+i)*u);return this.t.set(d(a.x,o.x,s.x,c.x),d(a.y,o.y,s.y,c.y),d(a.z,o.z,s.z,c.z))};for(let e=0;e<r-1;e++)for(let t=0;t<Tw+ +(e===r-2);t++){let n=t/Tw,r=this.proben[e].alter*(1-n)+this.proben[e+1].alter*n,o=Math.max(0,1-r/Ew)*Math.min(1,(e+n)/1.5),s=a(`i`,e,n);this.ort.setXYZ(i*2,s.x,s.y,s.z),this.wert.setXY(i*2,0,o);let c=a(`a`,e,n);this.ort.setXYZ(i*2+1,c.x,c.y,c.z),this.wert.setXY(i*2+1,1,o),i++}this.geo.setDrawRange(0,(i-1)*6),this.ort.needsUpdate=this.wert.needsUpdate=!0}leere(){this.proben.length=0,this.netz.visible=!1}},tT=new ev(1,40,28),nT=class{gross;netz;u={uFarbe:{value:new Z},uAn:{value:0},uKraft:{value:1},uTreffer:{value:0},uPerfekt:{value:0},uOrt:{value:new J(0,0,1)},uZeit:$.uZeit};groesse=1;constructor(e,t,n){this.gross=n;let r=Math.max(e.r,e.g,e.b);this.u.uFarbe.value.setRGB((e.r/r)**1.35*2.6,(e.g/r)**1.35*2.6,(e.b/r)**1.35*2.6),this.netz=new Tg(tT,new lv({...T5,uniforms:this.u,vertexShader:`varying vec3 vN; varying vec3 vB; varying vec3 vO;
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
        }`})),this.netz.layers.set(2),this.netz.renderOrder=72,this.netz.position.y=t,this.netz.visible=!1}treffer(e,t,n){this.u.uTreffer.value=1,n&&(this.u.uPerfekt.value=1,this.u.uAn.value=1),this.u.uOrt.value.set(e,t,.55).normalize()}weg(){this.u.uAn.value=0}schritt(e,t,n){let r=this.u;r.uAn.value+=(+!!t-r.uAn.value)*(1-Math.exp(-e*(t?38:16))),r.uTreffer.value=Math.max(0,r.uTreffer.value-e*3.4),r.uPerfekt.value=Math.max(0,r.uPerfekt.value-e*3),r.uKraft.value=n;let i=.6+.52*Math.sqrt(n);this.groesse+=(i-this.groesse)*(1-Math.exp(-e*18));let a=this.gross*this.groesse*(.8+.2*r.uAn.value)*(1-.07*r.uTreffer.value*r.uTreffer.value);this.netz.scale.set(a,a*1.04,a),this.netz.visible=r.uAn.value>.02}},rT=(e,t)=>({kette:[1,2,3,4].map(t=>`schal_${e}${t}`),schwer:t,luft:2.7,reibung:4,feder:[26,5,2,1],knick:72,flattern:.6,dick:.03}),iT=e=>({kette:[`pony_${e}1`,`pony_${e}2`],schwer:4,luft:1.8,reibung:9,feder:[520,210],knick:48,flattern:.35,dick:0}),aT=e=>({kette:[1,2,3,4].map(t=>`mantel_${e}${t}`),schwer:20,luft:1.8,reibung:4.5,feder:[80,26,11,6],knick:40,flattern:.45,dick:.03}),oT=e=>({kette:[`haar_${e}1`,`haar_${e}2`],schwer:9,luft:1.8,reibung:8,feder:[260,80],knick:48,flattern:.2,dick:0}),sT=e=>({kette:[`haar_${e}1`,`haar_${e}2`],schwer:10,luft:2.5,reibung:4.5,feder:[150,48],knick:64,flattern:.3,dick:0}),cT=e=>({kette:[`mantel_${e}1`,`mantel_${e}2`],schwer:10,luft:2.9,reibung:5,feder:[120,34],knick:56,flattern:.4,dick:.01}),lT=(e,t)=>({kette:[1,2,3].map(t=>`haar_${e}${t}`),schwer:13,luft:1.7,reibung:6,feder:[t,t*.3,t*.12],knick:55,flattern:.18,dick:.015}),uT=e=>({kette:[1,2,3].map(t=>`rock_${e}${t}`),schwer:15,luft:2,reibung:5,feder:[120,40,16],knick:44,flattern:.28,dick:.03}),dT={tilda:{teile:[{kette:[`zopf1`,`zopf2`,`zopf3`,`zopf4`,`zopf5`],schwer:18,luft:1.75,reibung:5,feder:[120,26,8,4,3],knick:62,flattern:.15,dick:.04},iT(`l`),iT(`r`),{kette:[`locke1`,`locke2`],schwer:6,luft:2,reibung:7,feder:[220,60],knick:60,flattern:.5,dick:0},rT(`a`,17),rT(`b`,19)],koerper:[{knochen:`kopf`,ort:[0,1.617,.005],r:.195},{knochen:`hals`,ort:[0,1.41,-.01],r:.11},{knochen:`brust`,ort:[0,1.24,0],r:.165},{knochen:`bauch`,ort:[0,1.07,0],r:.155},{knochen:`huefte`,ort:[0,.9,0],r:.17}]},onno:{teile:[{kette:[`bart1`,`bart2`,`bart3`],schwer:12,luft:2.3,reibung:7,feder:[150,45,18],knick:58,flattern:.15,dick:.05},aT(`vl`),aT(`vr`),aT(`sl`),aT(`sr`),aT(`hl`),aT(`hr`),oT(`l`),oT(`r`),oT(`h`)],koerper:[{knochen:`brust`,ort:[0,1.28,.02],r:.19},{knochen:`huefte`,ort:[0,.82,0],r:.17},{knochen:`oberschenkelL`,ort:[.135,.66,0],r:.17},{knochen:`oberschenkelR`,ort:[-.135,.66,0],r:.17},{knochen:`unterschenkelL`,ort:[.147,.46,0],r:.165},{knochen:`unterschenkelR`,ort:[-.147,.46,0],r:.165}]},adnaya:{teile:[...[`vl`,`sl`,`hl`,`vr`,`sr`,`hr`].map(sT),...[`v`,`l`,`h`,`r`].map(cT)],koerper:[{knochen:`huefte`,ort:[0,.32,.005],r:.1},{knochen:`oberschenkelL`,ort:[.055,.25,0],r:.075},{knochen:`oberschenkelR`,ort:[-.055,.25,0],r:.075}]},sojina:{teile:[...[`vl`,`vr`,`sl`,`sr`,`hl`,`hr`].map(uT),lT(`vl`,90),lT(`vr`,90),lT(`hl`,70),lT(`hr`,70),lT(`m`,70),{kette:[`flecht1`,`flecht2`,`flecht3`,`flecht4`],schwer:18,luft:1.2,reibung:5,feder:[70,22,9,5],knick:60,flattern:.08,dick:.03},{kette:[`ohr1`,`ohr2`],schwer:20,luft:.8,reibung:3,feder:[10,6],knick:60,flattern:0,dick:0}],koerper:[{knochen:`brust`,ort:[0,1.36,-.01],r:.15},{knochen:`bauch`,ort:[0,1.18,-.01],r:.115},{knochen:`huefte`,ort:[0,.98,-.01],r:.15},{knochen:`oberschenkelL`,ort:[.095,.78,.01],r:.135},{knochen:`oberschenkelR`,ort:[-.095,.78,.01],r:.135},{knochen:`unterschenkelL`,ort:[.1,.52,.02],r:.125},{knochen:`unterschenkelR`,ort:[-.1,.52,.02],r:.125},{knochen:`unterschenkelL`,ort:[.104,.32,0],r:.1},{knochen:`unterschenkelR`,ort:[-.104,.32,0],r:.1}]},kai:{teile:[],koerper:[{knochen:`huefte`,ort:[0,1.16,0],r:.2}]}},fT=[...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`mantel_${e}${t}`),schwer:10,luft:2.2,reibung:5,feder:[170,70,30],knick:46,flattern:.3,dick:.05})),...[`l`,`r`].map(e=>({kette:[`vogel_${e}1`,`vogel_${e}2`],schwer:3,luft:1.2,reibung:3.5,feder:[170,120],knick:38,flattern:.1,dick:0})),{kette:[`haenge1`,`haenge2`],schwer:22,luft:.7,reibung:4,feder:[30,14],knick:50,flattern:0,dick:.06}],pT=[...[`L`,`R`].map(e=>({kette:[1,2,3,4].map(t=>`flechte${t}${e}`),schwer:12,luft:1.4,reibung:5.5,feder:[170,70,26,12],knick:50,flattern:.1,dick:.03})),{kette:[1,2,3,4,5].map(e=>`seite${e}`),schwer:13,luft:1.2,reibung:5.5,feder:[200,80,30,14,9],knick:48,flattern:.08,dick:.045},{kette:[1,2,3,4,5].map(e=>`hoch${e}`),schwer:9,luft:1.9,reibung:5,feder:[240,70,24,10,6],knick:55,flattern:.25,dick:.05},...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`umhang_${e}${t}`),schwer:10,luft:2.3,reibung:5,feder:[150,60,26],knick:50,flattern:.35,dick:.05})),...[`L`,`R`].map(e=>({kette:[`ohr1${e}`,`ohr2${e}`],schwer:20,luft:.6,reibung:3,feder:[10,40],knick:55,flattern:0,dick:0})),{kette:[`haenge1`,`haenge2`],schwer:20,luft:.8,reibung:4,feder:[30,14],knick:55,flattern:0,dick:.02}],mT=[...[`l`,`m`,`r`].map(e=>({kette:[1,2,3].map(t=>`umhang_${e}${t}`),schwer:11,luft:2.1,reibung:5,feder:[160,65,28],knick:50,flattern:.3,dick:.05})),{kette:[`ohr1`,`ohr2`],schwer:20,luft:.6,reibung:3,feder:[10,40],knick:55,flattern:0,dick:0},{kette:[`haenge1`,`haenge2`],schwer:20,luft:.6,reibung:4,feder:[30,14],knick:55,flattern:0,dick:.03},{kette:[`anhang1`,`anhang2`],schwer:20,luft:.6,reibung:4,feder:[26,14],knick:55,flattern:0,dick:.03}],hT=[{knochen:`hammer`,ort:[-.09,1.28,-.07],r:.135,gepaeck:`w`},...[[`J`,1.24,-.18,.16],[`J`,1.06,-.18,.17],[`K`,1.26,-.09,.17],[`K`,1.03,-.09,.17],[`L`,1.24,-.06,.185],[`L`,1,-.1,.2],[`M`,1.22,-.12,.17],[`M`,1.03,-.12,.17]].map(([e,t,n,r])=>({knochen:`brust`,ort:[0,t,n],r,gepaeck:e}))];function gT(e,t){let n=dT[e],r=e===`sojina`?fT:e===`tilda`?pT:e===`onno`?mT:[];return r.length?{koerper:e===`tilda`?[...n.koerper,...hT]:n.koerper,teile:[...n.teile,...r.filter(e=>e.kette.every(t))]}:n}var _T=1/120,vT=new J(0,1,0),yT=.22,bT=class{ketten=[];kugeln=[];neu=!0;haube=!1;gepaeck=``;traeger;stelle=new J;fahrt=new J;t={a:new J,b:new J,c:new J,s:new J,m:new X,w:new J,m2:new J,f:new J,q:new hd,r:new hd,d:new hd};constructor(e,t){let n=t=>{let n=e.get(t);if(!n)throw Error(`Knochen fehlt: ${t}`);return n};t.teile.forEach((e,t)=>{let r=e.kette.map(n),i=r.map((e,t)=>({knochen:e,ruhe:e.quaternion.clone(),laenge:(r[t+1]??e).position.length(),p:new J,v:new J,q:new hd}));this.ketten.push({teil:e,eltern:r[0].parent,glieder:i,ort:new J,ortAlt:new J,dreh:new hd,drehAlt:new hd,mitte:new J,wirbel:new J,mass:1,ph:t*1.7})});let r=n(t.koerper[0].knochen);for(;r.parent?.isBone;)r=r.parent;let i=r.parent;i.updateWorldMatrix(!0,!0),this.traeger=i;let a=new X().copy(i.matrixWorld);for(let{knochen:e,ort:r,r:i,gepaeck:o}of t.koerper){let t=n(e),s=new J(...r).applyMatrix4(a).applyMatrix4(new X().copy(t.matrixWorld).invert());this.kugeln.push({gepaeck:o,knochen:t,lokal:s,r:i,ort:new J,alt:new J})}}loslassen(){this.neu=!0}schritt(e,t,n,r=0){let{a:i,b:a,c:o,s,q:c,r:l,d:u,w:d,f}=this.t;for(let e of this.kugeln)e.alt.copy(e.ort),e.ort.copy(e.lokal).applyMatrix4(e.knochen.matrixWorld);for(let e of this.ketten)e.ortAlt.copy(e.ort),e.drehAlt.copy(e.dreh),e.eltern.matrixWorld.decompose(i,e.dreh,s),e.mass=s.y,e.mitte.copy(i),e.ort.copy(e.glieder[0].knochen.position).applyMatrix4(e.eltern.matrixWorld),e.ort.distanceToSquared(e.ortAlt)>9&&(this.neu=!0);let p=this.neu;if(this.neu=!1,i.setFromMatrixPosition(this.traeger.matrixWorld),this.fahrt.copy(i).sub(this.stelle),this.stelle.copy(i),p&&this.fahrt.set(0,0,0),p)for(let e of this.kugeln)e.alt.copy(e.ort);let m=p?.6:Math.min(e,1/15),h=Math.max(1,Math.ceil(m/_T-.01)),g=m/h;for(let e of this.ketten){let{teil:_,glieder:v,mass:y}=e;p&&(e.ortAlt.copy(e.ort),e.drehAlt.copy(e.dreh));let b=_.reibung,x=g>0?1/(g*h):0,S=(e.ort.x-e.ortAlt.x)*x,C=(e.ort.y-e.ortAlt.y)*x,w=(e.ort.z-e.ortAlt.z)*x,T=md.degToRad(_.knick),E=this.haube&&_.kette[0].startsWith(`haar_`)?.06:1,D=E<1&&_.kette[0].startsWith(`haar_v`)?.15:1,O=this.t.m2.set(S,C,w).addScaledVector(this.fahrt,-x).multiplyScalar(.65*g);u.copy(e.drehAlt).invert().premultiply(e.dreh),u.w<0&&u.set(-u.x,-u.y,-u.z,-u.w),o.set(u.x,u.y,u.z).multiplyScalar(2*x).clampLength(0,15),p?e.wirbel.set(0,0,0):e.wirbel.lerp(o,1-Math.exp(-m*22));let k=this.gepaeck!==``&&/^(schal|zopf|hoch)/.test(_.kette[0]);d.copy(n),fC.wehe(e.ort,d);for(let n=1;n<=(g>0?h:0);n++){let m=n/h;i.lerpVectors(e.ortAlt,e.ort,m),c.slerpQuaternions(e.drehAlt,e.dreh,m);for(let x=0;x<v.length;x++){let A=v[x],j=A.laenge*y;c.multiply(A.ruhe);let M=a.copy(vT).applyQuaternion(c);p&&n===1&&(A.p.copy(i).addScaledVector(M,j),A.v.set(0,0,0));let N=_.flattern,ee=t-(h-n)*g,P=Math.sin(ee*7.3+e.ph-x*1.2)+.6*Math.sin(ee*11.9+e.ph*2-x*1.9),te=Math.min(1,.12+A.v.length()*.1)*N*9,ne=_.luft*(1+x*.12),re=_.feder[x]??0;if(o.copy(i).addScaledVector(M,j).sub(A.p).multiplyScalar(re),f.copy(A.p).sub(e.mitte),o.addScaledVector(f,yT*e.wirbel.lengthSq()).addScaledVector(e.wirbel,-.22*e.wirbel.dot(f)),o.x+=(d.x-A.v.x)*ne+(S-A.v.x)*b+P*te*.35,o.y+=(d.y-A.v.y)*ne+(C-A.v.y)*b-_.schwer+r+P*te*.6,o.z+=(d.z-A.v.z)*ne+(w-A.v.z)*b+Math.cos(ee*5.7+e.ph-x)*te*.6,A.p.add(O),s.copy(A.p),A.v.addScaledVector(o,g),A.p.addScaledVector(A.v,g),_.dick>0)for(let e of this.kugeln){if(e.gepaeck&&!(k&&this.gepaeck.includes(e.gepaeck)))continue;o.lerpVectors(e.alt,e.ort,m);let t=o.distanceTo(A.p),n=(e.r+_.dick)*y;t<n&&t>1e-5&&A.p.sub(o).multiplyScalar(n/t).add(o)}o.copy(A.p).sub(i),o.lengthSq()<1e-10&&o.copy(M),o.normalize();let ie=M.angleTo(o);u.setFromUnitVectors(M,o);let ae=T*(x?D:E);ie>ae&&(l.identity().slerp(u,ae/ie),u.copy(l),o.copy(M).applyQuaternion(u)),A.p.copy(i).addScaledVector(o,j),A.v.copy(A.p).sub(s).divideScalar(g),A.v.lengthSq()>1600&&A.v.setLength(40),c.premultiply(u),A.q.copy(c),i.copy(A.p)}}c.copy(e.dreh);for(let e of v)e.knochen.quaternion.copy(c.invert()).multiply(e.q),e.knochen.updateMatrix(),e.knochen.updateWorldMatrix(!1,!1),c.copy(e.q)}}},xT={jetzt:e.plattformen},ST=`stehen.gehen.rennen.absprung.steigen.gipfel.fallen.landen.salto.wenden.haengen.hochziehen.leicht.nach.seite.hoch.tief.lauf.lneutral.lvorn.lhinten.lhoch.ltief.wseite.whoch.wtief.getroffen.taumeln.liegen.sieg.schild.rolle.ausweichen.luftweichen.greifen.halten.stossen.gehalten.benommen.wurfvorn.wurfzurueck.wurfhoch.wurftief.sstand.sseite.shoch.stief.sturz.super.zielen.flug`.split(`.`),CT=[`zielen`,`flug`],wT={tilda:{schlaege:[[`leicht`,`faust`],[`nach`,`fuss`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`fuss`],[`lauf`,`fuss`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`fuss`],[`shoch`,`faust`],[`stief`,null],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`hammer`,.68,`hammer`,.2],faust:[`handR`,.16,`unterarmR`,.05],fuss:[`fussR`,.17,`unterschenkelR`,.06]},rennt:3.7,geht:1.75,breite:.86,kopf:1.1,mitte:.95,gross:1,mund:{y:1.503,z:.17,neigt:.45,breit:.031,hoch:.036}},onno:{schlaege:[[`leicht`,`faust`],[`nach`,`hammer`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`hammer`],[`lauf`,`faust`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`hammer`],[`shoch`,null],[`stief`,null],[`super`,null],[`sturz`,`hammer`]],ausgeholt:10,waffe:{hammer:[`kette6`,.32,`kette2`,0],faust:[`handL`,.18,`unterarmL`,.02],fuss:[`fussR`,.19,`unterschenkelR`,.04]},rennt:3.4,geht:1.6,breite:1.06,kopf:1.3,mitte:.95,gross:1,mund:{y:1.588,z:.226,neigt:.1,breit:.04,hoch:.04},lampe:[`kette6`,.22],kette:{glieder:[1,2,3,4,5,6].map(e=>`kette${e}`),ende:.36,dick:.13,koerper:[[`oberschenkelL`,.15],[`oberschenkelR`,.15],[`bauch`,.24],[`brust`,.25],[`kopf`,.22]]}},adnaya:{schlaege:[[`leicht`,null],[`nach`,null],[`seite`,null],[`hoch`,null],[`tief`,`fuss`],[`lauf`,null],[`lneutral`,null],[`lvorn`,null],[`lhinten`,null],[`lhoch`,null],[`ltief`,null],[`wseite`,null],[`whoch`,null],[`wtief`,null]],spezial:[[`sstand`,null],[`sseite`,null],[`shoch`,null],[`stief`,null],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`handR`,.08,`unterarmR`,0],faust:[`handR`,.08,`unterarmR`,0],fuss:[`fussR`,.1,`unterschenkelR`,0]},rennt:1.9,geht:.72,breite:.7,kopf:.6,mitte:.52,gross:.56,mund:{y:.613,z:.15,neigt:.35,breit:.026,hoch:.04},ruft:!0,weg:.74},kai:{schlaege:[[`leicht`,`faust`],[`nach`,`fuss`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`fuss`],[`lauf`,`fuss`],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`fuss`],[`lhoch`,null],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,null],[`wtief`,`hammer`]],spezial:[[`sstand`,null],[`sseite`,`fuss`],[`shoch`,null],[`stief`,`hammer`],[`super`,null],[`sturz`,null]],ausgeholt:8,waffe:{hammer:[`klinge`,1.28,`klinge`,.3],faust:[`muendung`,.05,`unterarmR`,.1],fuss:[`fussR`,.24,`unterschenkelR`,.06]},rennt:4.4,geht:2.1,breite:1.12,kopf:1.46,mitte:1.12,gross:1.22,mund:{y:1.98,z:.12,neigt:0,breit:0,hoch:0},exo:!0},sojina:{schlaege:[[`leicht`,`hammer`],[`nach`,`hammer`],[`seite`,`hammer`],[`hoch`,`hammer`],[`tief`,`hammer`],[`lauf`,null],[`lneutral`,`hammer`],[`lvorn`,`hammer`],[`lhinten`,`hammer`],[`lhoch`,`hammer`],[`ltief`,`hammer`],[`wseite`,`hammer`],[`whoch`,`hammer`],[`wtief`,`hammer`]],spezial:[[`sstand`,`hammer`],[`sseite`,null],[`shoch`,`hammer`],[`stief`,`hammer`],[`super`,null],[`sturz`,null]],ausgeholt:7,waffe:{hammer:[`griff`,1,`griff`,.3],faust:[`handL`,.16,`unterarmL`,.05],fuss:[`fussR`,.17,`unterschenkelR`,.06]},rennt:3.9,geht:1.85,breite:.92,kopf:1.22,mitte:1.02,gross:1.08,mund:{y:1.503,z:.155,neigt:.4,breit:.03,hoch:.034},weg:.76}},TT=new Z(3.4,1.9,.7),ET=[`wurfvorn`,`wurfzurueck`,`wurfhoch`,`wurftief`],eE=new Z(4.2,2.1,.7),tE=new Z(1,.72,.62),nE=class{name;teilchen;farbe;gruppe=new pp;mitte=new J;dreh=new pp;kipp=new pp;mixer;akt={};gewicht={};weiches;wind=new J;material;fleck;farbspur;gier=1.12;fest=null;vor=0;staucht=1;stauchV=0;salto=9;kreiselt=!1;lande=9;landeStaerke=0;schrittWeg=0;letztX=0;spur=0;auraZeit=0;da=!0;bogen;waffe;aussehen;werte;knochen=new Map;lampe;kette;exo;straff=0;bodenHoehe=-999;pa=new J;pi=new J;blitz=0;schwungZeit=-1;taumel=0;stoss=9;blase;ausdruck;lehnt=0;lehntV=0;jubel=0;vxAlt=0;schau=null;constructor(e,t,n,r,i,a=new Z(3.2,.42,.34),o=a,s=null){this.name=e,this.teilchen=i,this.farbe=a,this.material=o7(`figur`,r,{uKante:{value:a.clone().multiplyScalar(.34).lerp(new Z(.22,.42,1),.3)},uSpieler:{value:o}});let c=this.knochen,l=wT[e];l.exo&&(this.material.defines.METALL=1),this.aussehen=l,this.werte=Se[e],t.traverse(e=>{e instanceof l_&&(e.material=this.material,e.frustumCulled=!1,e.layers.set(1)),e.isBone&&c.set(e.name,e)}),this.farbspur=new aw(o,.18+.34*l.gross),this.gruppe.add(this.farbspur.netz),this.dreh.add(t),this.kipp.add(this.dreh),this.gruppe.add(this.kipp);let u=(...e)=>e.map(e=>{let t=c.get(e);if(!t)throw Error(`Knochen fehlt: ${e}`);return t});this.weiches=new bT(c,s?gT(e,e=>c.has(e)):dT[e]),s&&Object.assign(this.weiches,s),this.exo=l.exo?new mw(c,i):null,this.ausdruck=new vw(c,t,this.material,l.mund);let d=e=>u(e)[0],f=e=>{let[t,n,r,i]=l.waffe[e];return{aussen:[d(t),n],innen:[d(r),i]}};this.waffe={hammer:f(`hammer`),faust:f(`faust`),fuss:f(`fuss`)};let p=l.kette;this.kette=p?new Cw(u(...p.glieder),p.ende,p.dick,p.koerper.map(([e,t])=>({knochen:d(e),r:t})),this.gruppe):null,this.lampe=l.lampe?[d(l.lampe[0]),l.lampe[1]]:null,this.bogen=new eT(a),this.gruppe.add(this.bogen.netz),this.blase=new nT(a,l.mitte,.4+.6*l.gross),this.gruppe.add(this.blase.netz),this.bogen.netz.matrixAutoUpdate=!1,this.mixer=new l4(t);let m=/^(zopf|pony|locke|schal_|bart|mantel|kette|haar_|fluegel|f[abcd]3|duese|muendung)/;for(let e of ST){let t=(n.find(t=>t.name===e)??(CT.includes(e)?n.find(e=>e.name===`stehen`):void 0))?.clone();if(!t)throw Error(`Bewegung fehlt: ${e}`);t.tracks=t.tracks.filter(e=>!m.test(e.name));let r=this.mixer.clipAction(t);r.play(),r.timeScale=0,this.gewicht[e]=+(e===`stehen`),r.setEffectiveWeight(this.gewicht[e]),this.akt[e]=r}let h=document.createElement(`canvas`);h.width=h.height=64,this.fleck=new Tg(new E0(1.5,.8).rotateX(-Math.PI/2),new sg({color:1707042,transparent:!0,depthWrite:!1,opacity:.5}));let g=this.fleck.material;g.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vQ; void main() { vQ=uv*2.-1.;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec2 vQ; void main() {`).replace(`#include <opaque_fragment>`,`diffuseColor.a*=pow(max(1.-dot(vQ,vQ),0.),1.3);
#include <opaque_fragment>`)},this.fleck.layers.set(2),this.fleck.renderOrder=20,this.gruppe.add(this.fleck)}raeumeAuf(){this.mixer.stopAllAction(),this.material.dispose(),this.farbspur.raeumeAuf(),this.gruppe.traverse(e=>{e instanceof l_&&(e.skeleton.dispose(),e.userData.eigen&&e.geometry.dispose())})}ort(e,t,n){let r=this.knochen.get(e);return r?n.set(0,t,0).applyMatrix4(r.matrixWorld):n.copy(this.mitte)}get drehung(){return this.gier}trifft(e){this.ausdruck.rueckstoss(e),this.lehntV-=1.2+e*2.6}freue(){this.jubel=1.7}stosse(){this.stoss=0}ereignis(e,t){let n=t.x/1e3,r=t.y/1e3,i=this.teilchen,a=this.aussehen.mitte;switch(e.art){case`sprung`:this.stauchV=5.5,this.staucht=Math.max(this.staucht,1),i.staub(n,r,7,.75);break;case`doppelsprung`:this.salto=0,this.kreiselt=this.werte.luftspruenge>1&&t.doppelsprungFrei===0,this.stauchV=5,i.ring(new J(n,r+.1,0),eE,2.6,.32,3.2),i.funken(n,r+.4,12,eE,4.2);break;case`landung`:this.lande=0,this.salto=9,this.landeStaerke=e.hart?1:.62,this.stauchV=e.hart?-8.5:-4.6,i.staub(n,r,e.hart?20:9,e.hart?1.55:.8),e.hart&&i.ring(new J(n,r+.06,.5),new Z(1.5,.8,.42),4.6,.32,5.5);break;case`wende`:i.staub(n+t.vx/300,r,9,.9,Math.sign(t.vx)||1);break;case`antritt`:i.staub(n,r,6,.7,-t.blick);break;case`schnellfall`:i.funken(n,r+1.2,7,new Z(3,2.6,2.2),2.4),this.stauchV=4;break;case`kante`:this.salto=9,this.stauchV=-1.6,i.staub(e.x/1e3,e.y/1e3+.02,6,.55,t.blick),i.funken(e.x/1e3,e.y/1e3+.05,5,eE,2.2);break;case`hochziehen`:i.staub(n+t.blick*.4,r+this.werte.kante.tiefe/1e3,4,.5,-t.blick);break;case`erscheinen`:this.weiches.loslassen(),this.kette?.loslassen(),this.exo?.ruhe(),i.neu({x:n,y:8.6,z:-.1,form:w5.Saeule,dreh:0,streck:.24,g0:9,g1:10,dauer:.95,glut:1},this.farbe,.8),i.funken(n,6.4,22,eE,5),this.bogen.leere();break;case`schlag`:this.salto=9,this.lande=9,e.angriff>=w.WuchtSeite&&e.angriff<=w.WuchtTief&&(i.staub(n,r,10,1.1),this.stauchV=3);break;case`superbereit`:i.ring(new J(n,r+a,.3),this.farbe,4.2,.4),i.ring(new J(n,r+.05,.3),eE,4.4,.45,5),i.funken(n,r+1,20,eE,6),this.blitz=.6;break;case`treffer`:this.salto=9,this.lande=9,this.taumel=0,this.ausdruck.treffer(e.stossX,e.stossY,Math.min(1,e.wucht/560),t.blick),this.blitz=e.angriff===w.Super&&e.wucht<200?.35:1,this.stauchV=-3.5,this.blase.weg();break;case`schild`:this.salto=this.lande=9,this.stauchV=-2,i.ring(new J(n,r+a,.3),this.farbe,2.8*this.aussehen.gross,.2);break;case`block`:this.blase.treffer(e.x/1e3-n,e.y/1e3-r-this.aussehen.mitte,e.perfekt),this.stauchV=-1.6,this.ausdruck.treffer(-t.blick,0,Math.min(.6,e.schaden*.03),t.blick);break;case`schildbruch`:this.blase.weg(),this.blitz=1,i.scherben(n,r+a,this.farbe);break;case`ausweichen`:this.salto=this.lande=9,this.stauchV=2.5,e.luft?i.ring(new J(n,r+a,.2),new Z(2.4,2.8,3.6),2.4,.26):i.staub(n,r,8,.8,t.lage===H.Rolle?-t.weichtAus:0);break;case`griff`:this.salto=this.lande=9;break;case`gepackt`:this.salto=this.lande=9,this.stauchV=2.5,i.funken(n,r+a*1.3,8,eE,3);break;case`griffstoss`:this.blitz=.6,this.stauchV=-2,this.ausdruck.treffer(-t.blick,.4,.2,t.blick);break;case`losgerissen`:i.ring(new J(n+t.blick*.36,r+1,.3),eE,2.6,.24),i.staub(n,r,6,.7);break;case`aufprall`:this.stauchV=t.boden<0?3:-5,this.ausdruck.treffer(0,.5,.5,t.blick);break;case`auftauchen`:this.stauchV=5}}zeigeAusdruck(e,t,n,r,i,a){let o=n.lage,s=Math.min(1,n.prozent/this.werte.rauswurfAb),c=o===H.Stehen||o===H.Gehen||o===H.Schild;this.jubel=Math.max(0,this.jubel-e);let l=null;o===H.Getroffen?l=n.starre>0||n.zeit<12?hw.schmerz:n.taumelt?hw.schreck:hw.schmerz:o===H.Schild&&this.aussehen.ruft?l=hw.zugekniffen:o===H.Angriff&&this.aussehen.ruft?l=n.laedt>0||n.angriff===w.SpezialStand&&n.zeit<10?hw.luftholen:n.zielRest>0?hw.lachen:n.zeit<=a+4||n.zeit<16?n.angriff===w.SpezialSeite||n.angriff===w.SpezialHoch?hw.lachen:hw.schrei:null:o===H.Angriff?l=n.laedt>0?hw.anstrengung:n.zeit<=a+4?n.angriff>=w.WuchtSeite&&n.angriff<=w.WuchtTief||n.angriff===w.Super?hw.schrei:hw.anstrengung:null:o===H.Gehalten?l=hw.schreck:o===H.Liegen?l=hw.schmerz:o===H.Sieg||this.jubel>0?l=hw.freude:o===H.Haengen||o===H.Hochziehen||o===H.Halten?l=hw.anstrengung:n.boden<0&&(n.y<-900||i<-17)?l=hw.schreck:s>=1&&(l=hw.sorge);let u=c||o===H.Landen||o===H.Wenden?1:o===H.Luft||o===H.Rennen||o===H.Absprung?.75:o===H.Angriff?.25:0,d=Math.abs(r-this.vxAlt)<9&&e>0?(r-this.vxAlt)/Math.max(e,1/48):0;this.vxAlt=r;let f=c?md.smoothstep(s,.45,1):0;this.ausdruck.schritt(n.starre>0?e*.35:e,t,o===H.Getroffen?0:d*n.blick,this.schau,u,f,l,o===H.Haengen||o===H.Hochziehen?.3:1)}schwebt=0;schritt(e,t,n,r,i){let a=Ca(n),o=Ca(r),s=Math.abs(r.x-n.x)>1500||Math.abs(o-a)>1500?1:i,c=md.lerp(n.x,r.x,s)/1e3,l=md.lerp(a,o,s)/1e3,u=r.vx*.06,d=r.vy*.06;if(this.da=r.lage!==H.Besiegt,this.gruppe.visible=this.da&&r.versteckt===0,!this.gruppe.visible){this.da&&this.mitte.set(c,l+this.aussehen.mitte,0);return}let p=r.starre>0&&r.lage===H.Getroffen?.055:r.laedt>0?.006+r.ladung*4e-4:0;this.gruppe.position.set(c+Math.sin(t*190)*p,l,this.vor),this.salto+=e,this.lande+=e,this.stoss+=e,this.blase.schritt(e,r.lage===H.Schild,r.schild/nt.voll);let m=r.lage===H.Haengen||r.lage===H.Hochziehen;this.fest===null?this.gier+=(r.blick*(m?1.42:r.lage===H.Angriff||r.lage===H.Getroffen||r.lage===H.Rolle||r.lage>=H.Greifen?this.exo&&r.lage===H.Angriff&&(r.angriff===w.SpezialStand||r.angriff===w.Super)?Math.PI/2:1.34:r.lage===H.Sieg?.5:1.12)*(m?1:this.aussehen.weg??1)-this.gier)*(1-Math.exp(-e*20)):this.gier=this.fest,this.dreh.rotation.y=this.gier;let h=r.lage===H.Gehalten&&r.boden<0&&r.partner>=0;this.dreh.rotation.z=h?md.damp(this.dreh.rotation.z,r.blick*1.25,13,e):md.damp(this.dreh.rotation.z,r.boden<0&&!m&&r.lage!==H.Getroffen?md.clamp(-u*.014,-.3,.3)+this.schwebt*(Math.sin(t*.9+c)*.13-md.clamp(u*.05,-.4,.4)):0,this.schwebt>.3?4:9,e);let g=m?1:r.lage===H.Absprung?.9:r.boden<0?1+Math.min(.1,Math.abs(d)*.0055):1;this.stauchV+=((g-this.staucht)*420-this.stauchV*26)*Math.min(e,.025),this.staucht=md.clamp(this.staucht+this.stauchV*Math.min(e,.025),.74,1.24);let _=r.lage===H.Angriff?this.werte.angriffe[r.angriff]??ua(r,this.werte):void 0,v=0;if(_&&!_.sturz&&_.schaden>0&&r.angriff!==w.SpezialHoch){let e=_.wucht?1:.55,t=r.angriff===w.LuftHinten?-1:1;r.laedt>0?v=-.1-r.ladung*.0014:r.zeit<_.anlauf-2?v=-.15*e*t:r.zeit<=_.anlauf+_.aktiv+2&&(v=.24*e*t)}let y=r.starre>0?0:Math.min(e,.025);this.lehntV+=((v-this.lehnt)*520-this.lehntV*25)*y,this.lehnt=md.clamp(this.lehnt+this.lehntV*y,-.4,.4),this.kipp.rotation.z=0,m||(this.kipp.rotation.z=-this.lehnt*r.blick,this.gruppe.position.x+=this.lehnt*r.blick*.42);let b=this.aussehen.ruft&&r.lage===H.Angriff&&r.ladung>0&&(r.laedt>0||r.angriff===w.SpezialStand&&r.zeit<9)?Math.min(44,r.ladung)*.0042:0,x=1/Math.sqrt(this.staucht)+b;this.dreh.scale.set(x,this.staucht+b*.5,x);let S={},C=r.boden<0,T=22,E=r.lage===H.Angriff?this.aussehen.schlaege[r.angriff]??this.aussehen.spezial[r.angriff-w.SpezialStand]:void 0,D=this.werte.angriffe[r.angriff]??ua(r,this.werte),O=this.aussehen.ausgeholt,k=n.lage===r.lage&&n.angriff===r.angriff&&r.zeit>=n.zeit?md.lerp(n.zeit,r.zeit,s):r.zeit,A=xa(r);if(A){let e=md.smoothstep(Math.abs(u),1,5);S.zielen=1-e,S.rennen=e,T=16}else if(E&&D){let e=D.anlauf+D.aktiv+D.ende,t=k,n=D.gebaut;n&&(e+=n-D.aktiv,t=k<=D.anlauf?k:k<D.anlauf+D.aktiv?D.anlauf+(k-D.anlauf)*n/D.aktiv:k+n-D.aktiv),D.wucht&&(t=r.laedt>0?Math.min(r.ladung,O):k<D.anlauf?O+k*(D.anlauf-O)/D.anlauf:k),S[E[0]]=1,T=75,this.akt[E[0]].time=Math.min(t/e,.995)*this.akt[E[0]].getClip().duration}else if(r.lage===H.Getroffen)T=90,r.taumelt?(S.taumeln=1,r.starre===0&&(this.taumel+=e*md.clamp(Math.hypot(u,d)*.11,.9,2.6)),this.akt.taumeln.time=this.taumel%1*this.akt.taumeln.getClip().duration):(S.getroffen=1,this.akt.getroffen.time=Math.min(k/20,.6)*this.akt.getroffen.getClip().duration);else if(r.lage===H.Liegen)S.liegen=1,T=40,this.akt.liegen.time=Math.min(k/V.liegen,.995)*this.akt.liegen.getClip().duration;else if(r.lage===H.Schild||r.lage===H.Benommen||r.lage===H.Gehalten)S[r.lage===H.Schild?`schild`:r.lage===H.Benommen?`benommen`:`gehalten`]=1,T=r.lage===H.Benommen?12:45;else if(r.lage===H.Rolle||r.lage===H.Ausweichen||r.lage===H.LuftAusweichen){let e=r.lage===H.Rolle?`rolle`:r.lage===H.Ausweichen?`ausweichen`:`luftweichen`,t=Math.min(k/ha(r).dauer,.995);S[e]=1,T=50,this.akt[e].time=(r.lage===H.Rolle&&r.weichtAus!==r.blick?.995-t:t)*this.akt[e].getClip().duration}else if(r.lage===H.Greifen)S.greifen=1,T=70,this.akt.greifen.time=md.clamp(k/ot.dauer,0,.995)*this.akt.greifen.getClip().duration;else if(r.lage===H.Halten){let e=this.stoss<.2;S[e?`stossen`:`halten`]=1,T=50,e&&(this.akt.stossen.time=this.stoss/.2*this.akt.stossen.getClip().duration*.99)}else if(r.lage===H.Werfen){let e=r.angriff-w.WurfVorn,t=ET[e]??`wurfvorn`,n=this.werte.wuerfe[e];S[t]=1,T=60,n&&(this.akt[t].time=Math.min(k/(n.anlauf+n.ende),.995)*this.akt[t].getClip().duration)}else if(r.lage===H.Sieg)S.sieg=1,T=9;else if(m)S[r.lage===H.Haengen?`haengen`:`hochziehen`]=1,T=38;else if(C){if(this.salto<.42)S[this.kreiselt?`lneutral`:`salto`]=1,T=40;else if(r.fliegt)S.flug=1,T=14;else{let e=md.smoothstep(d,1.5,9),t=md.smoothstep(-d,.5,8);S.steigen=e,S.fallen=t,S.gipfel=Math.max(0,1-e-t),T=16}}else if(r.lage===H.Absprung)S.absprung=1,T=60;else if(r.lage===H.Wenden)S.wenden=1,T=34;else{let e=Math.abs(u),t=r.lage===H.Rennen||r.lage===H.Gehen,n=md.smoothstep(e,4.2,6.2),i=t?Math.min(1,e/.9)*(1-n):md.smoothstep(e,1.5,4)*(1-n);S.rennen=n,S.gehen=i;let a=Math.max(0,1-n-i),o=this.lande<.55?this.landeStaerke:0;S.landen=a*o,S.stehen=a*(1-o),this.lande<.1&&(T=45)}let j=0;for(let t of ST)this.gewicht[t]+=((S[t]??0)-this.gewicht[t])*(1-Math.exp(-e*T)),j+=this.gewicht[t];let M=Math.abs(c-this.letztX),N=e=>this.akt[e].getClip().duration,ee=A?-1:1,P=(e,t)=>{this.akt[e].time=(this.akt[e].time+t+N(e))%N(e)};P(`stehen`,e),P(`haengen`,e),P(`sieg`,e),P(`zielen`,e),P(`flug`,e),P(`schild`,e),P(`halten`,e),P(`gehalten`,e),P(`benommen`,e),this.akt.hochziehen.time=Math.min(1,(r.zeit+i)/Te.ziehDauer)*N(`hochziehen`)*.995,P(`steigen`,e),P(`gipfel`,e),P(`fallen`,e*1.4),M<1&&(P(`rennen`,ee*(M/this.aussehen.rennt)*N(`rennen`)),P(`gehen`,M/this.aussehen.geht*N(`gehen`))),this.akt.absprung.time=Math.min(1,(r.zeit+i)/this.werte.absprungDauer)*N(`absprung`)*.98,this.akt.salto.time=Math.min(this.salto/.44,.99)*N(`salto`),this.kreiselt&&this.salto<.42&&(this.akt.lneutral.time=Math.min(this.salto/.44,.99)*N(`lneutral`)),this.akt.landen.time=Math.min(this.lande/.56,.99)*N(`landen`);for(let e of ST)this.akt[e].setEffectiveWeight(this.gewicht[e]/j);this.exo?.stelle(r.starre>0?0:e,t,r,d);let te=E?.[1],ne=E&&te&&D&&r.laedt===0&&k>=D.anlauf-2&&k<=D.anlauf+D.aktiv+2,re=r.starre>0?0:e,ie=te===`hammer`||r.lage===H.Angriff&&(r.angriff===w.SpezialStand||r.angriff===w.Super);this.straff=ie&&D&&r.laedt===0&&k>=D.anlauf-4&&k<=D.anlauf+D.aktiv+1?1:Math.max(0,this.straff-e*9);let ae=r.boden<0&&r.starre===0?md.clamp((r.vy-n.vy)*.001*48*48,-60,0):0,oe=e=>this.kette?.schritt(e,this.straff,this.bodenHoehe,$.uWind.value+$.uBoe.value*9,ae);if(ne){let{aussen:e,innen:t}=this.waffe[te],n=this.akt[E[0]],r=n.time,i=this.schwungZeit>=0&&this.schwungZeit<r?this.schwungZeit:r,a=r-i>.001?this.exo?5:3:1;for(let o=1;o<=a;o++)n.time=i+(r-i)*o/a,this.mixer.update(0),this.gruppe.updateMatrixWorld(!0),oe(re/a),this.pa.set(0,e[1],0).applyMatrix4(e[0].matrixWorld),this.pi.set(0,t[1],0).applyMatrix4(t[0].matrixWorld),this.bogen.schritt(re/a,this.pa,this.pi);this.schwungZeit=r}else this.schwungZeit=-1,this.bogen.schritt(re,null,null),this.mixer.update(0),this.gruppe.updateMatrixWorld(!0),oe(re);if(this.exo?.ziele(r.starre>0?0:e,t,r),this.exo?.glimme(r.starre>0?0:e,t,r),this.zeigeAusdruck(e,t,r,u,d,_?_.anlauf+_.aktiv:0),this.weiches.schritt(e,t,this.wind.set($.uWind.value*(1.4+Math.sin(t*.8))+$.uBoe.value*(8.5+2.5*Math.sin(t*9+this.mitte.x)),0,0),ae*md.smoothstep(d,-2,3)),this.lampe&&e>0){let e=this.pa.set(0,this.lampe[1],0).applyMatrix4(this.lampe[0].matrixWorld),n=1.15+.07*Math.sin(t*13)+r.ladung*(r.laedt>0?.03:0)+(r.lage===H.Angriff&&r.angriff===w.SpezialStand?Math.min(k,18)*.07:0);this.teilchen.neu({x:e.x,y:e.y,z:e.z+.12,form:w5.Weich,g0:n,g1:n,dauer:.03,glut:1},TT,.3)}let se=this.aussehen.gross,ce=Math.hypot(u,d);if(r.lage===H.Getroffen&&r.taumelt&&r.starre===0&&ce>9&&(this.spur-=e,this.spur<=0)){this.spur=.016;let e=l+this.aussehen.mitte;this.teilchen.neu({x:c+(Math.random()-.5)*.3,y:e+(Math.random()-.5)*.3,z:-.25,vx:u*.05,vy:d*.05,form:w5.Staub,g0:.75,g1:1.25,zug:1,dauer:.42,vd:2},tE,.5),this.teilchen.neu({x:c,y:e+(Math.random()-.5)*.7,z:-.2,vx:u*.25,vy:d*.25,form:w5.Funke,g0:.16,g1:.03,streck:12,zug:1,dauer:.26,glut:1},this.farbe,.9)}if(r.laedt>0&&(this.spur-=e,this.spur<=0)){this.spur=.045;let e=Math.random()*6.28;this.teilchen.neu({x:c+Math.cos(e)*1.1,y:l+this.aussehen.mitte+Math.sin(e)*1.1,z:.3,vx:-Math.cos(e)*4.4,vy:-Math.sin(e)*4.4,form:w5.Funke,g0:.06,g1:.05,streck:7,zug:.5,dauer:.22,glut:1},eE,.9)}let le=r.super>=et.voll&&r.leben>0&&r.lage!==H.Erscheinen;if(le&&e>0&&(this.auraZeit-=e,this.auraZeit<=0)){this.auraZeit=.045;let e=t*4.4,n=Math.random()*2-1;this.teilchen.neu({x:c+n*.55,y:l+.05,z:Math.random()*.6-.3,vx:-n*.4,vy:2.4+Math.random()*2.2,form:w5.Funke,streck:7,zug:.5,g0:.09,g1:.02,dauer:.55,glut:1},this.farbe,.85);for(let t of[0,Math.PI])this.teilchen.neu({x:c+Math.cos(e+t)*.62,y:l+this.aussehen.mitte+Math.sin(e*.7+t)*.55*se,z:Math.sin(e+t)*.6,form:w5.Weich,g0:.24,g1:.05,dauer:.32,glut:1},eE,.8)}if(r.lage===H.Benommen&&(this.spur-=e,this.spur<=0)){this.spur=.02;for(let e=0;e<3;e++){let n=t*5.2+e*2.094;this.teilchen.neu({x:c+r.blick*.3+Math.cos(n)*.46*(.4+.6*se),y:l+1.66*(.2+.8*se)+Math.sin(n)*.12,z:Math.sin(n)*.4+.45,form:w5.Funke,streck:1,g0:.3,g1:.05,dauer:.26,glut:1},eE,1)}}(r.lage===H.Rolle||r.lage===H.LuftAusweichen)&&ga(r)&&(this.spur-=e,this.spur<=0&&(this.spur=.024,this.teilchen.neu({x:c+(Math.random()-.5)*.4,y:l+.25*se+Math.random()*1.3*se,z:-.2,vx:u*.35+.001,vy:d*.35,form:w5.Funke,streck:11,g0:.07,g1:.02,dauer:.22,glut:.9},this.farbe,.7))),!C&&Math.abs(u)>6&&(this.schrittWeg+=M,this.schrittWeg>1.85&&(this.schrittWeg=0,this.teilchen.staub(c-r.blick*.2,l,3,.5,-r.blick))),this.spur-=e,r.schnellfall&&this.spur<=0&&(this.spur=.022,this.teilchen.neu({x:c+(Math.random()-.5)*.6,y:l+1.9*se+Math.random()*.4,z:-.2,vy:-3,vx:.001,form:w5.Funke,streck:9,g0:.1,g1:.02,dauer:.24,glut:.9},this.farbe,.7)),this.letztX=c,this.mitte.set(c,l+this.aussehen.mitte,0);let ue=r.lage===H.Erscheinen,de=ue?1-Math.min(1,r.zeit/32):0;this.blitz=Math.max(0,this.blitz-e*12);let F=r.schutz>0&&r.lage!==H.Haengen?.035+.035*Math.sin(t*26):0,fe=r.lage>=H.Ausweichen&&r.lage<=H.LuftAusweichen&&ga(r)?.028:0,pe=r.laedt>0?(.012+r.ladung*9e-4)*(1+Math.sin(t*50)):0;this.material.uniforms.uTreffer.value=Math.max(de*.9,this.blitz*(xo.ruhig?.15:.42),F,pe,fe,le?.012+.012*Math.sin(t*7):0),$.uKampf.value>0&&!ue&&r.leben>0?this.farbspur.schritt(re,this.mitte,md.smoothstep(Math.max(ce,ne?Math.abs(u)*2:0),5,10.5)):this.farbspur.leere();let me=-999,he=0;for(let e of xT.jetzt)if(c*1e3>=e.links&&c*1e3<=e.rechts&&e.oben<=r.y+60){let t=f(e,c*1e3)/1e3;t>me&&(me=t,he=e.profil?Math.atan((f(e,c*1e3+150)-f(e,c*1e3-150))/300):0)}this.bodenHoehe=me;let ge=l-me;this.fleck.visible=ge<9,this.fleck.position.set(0,-ge+.015,.02),this.fleck.rotation.z=he;let _e=(1+ge*.1)*(.35+.65*this.aussehen.gross);this.fleck.scale.set(_e,1,_e),this.fleck.material.opacity=.62/(1+ge*.42)}},rE=[`localhost`,`127.0.0.1`].includes(location.hostname)?`ws://localhost:8787`:`wss://raum.crush-brawlers.workers.dev`,iE=`BBZQUtS68rUBWWFock83IEcc4Wtmpaov52GiVvbjW_O9-AB6QoSpmMubX1j4dauy48ugqLvap7DY4EHHjXbOZaw`,aE=class extends Error{grund;constructor(e){super(e),this.grund=e}},oE=`crush-brawlers-konto`,sE=e=>new TextEncoder().encode(e),cE=e=>[...new Uint8Array(e)].map(e=>e.toString(16).padStart(2,`0`)).join(``);async function lE(e,t){let n=e.trim().toLowerCase(),r=await crypto.subtle.importKey(`raw`,sE(t.normalize(`NFKC`)),`PBKDF2`,!1,[`deriveBits`]);return{mail:cE(await crypto.subtle.digest(`SHA-256`,sE(`crush-brawlers mail ${n}`))),geheim:cE(await crypto.subtle.deriveBits({name:`PBKDF2`,hash:`SHA-256`,salt:sE(`crush-brawlers ${n}`),iterations:6e5},r,256))}}var uE=new class{profil=null;zeichen=``;mail=``;constructor(){try{let e=JSON.parse(localStorage.getItem(oE)??`{}`);typeof e.zeichen==`string`&&(this.zeichen=e.zeichen),typeof e.mail==`string`&&(this.mail=e.mail)}catch{}}get angemeldet(){return this.zeichen!==``}async ruf(e,t={},n=12e3){let r;try{r=await fetch(`${rE.replace(/^ws/,`http`)}/konto/${e}`,{method:`POST`,headers:{Authorization:`Bearer ${this.zeichen}`},body:t instanceof Blob?t:JSON.stringify(t),signal:AbortSignal.timeout(n)})}catch{throw new aE(`netz`)}let i=await r.json().catch(()=>({}));if(r.ok)return i;throw r.status===401&&this.merke(``,``),new aE(i.fehler??`netz`)}merke(e,t){this.zeichen=e,this.mail=t,e||(this.profil=null);try{e?localStorage.setItem(oE,JSON.stringify({zeichen:e,mail:t})):localStorage.removeItem(oE)}catch{}}async anmelden(e,t,n,r){let i=await lE(e,t),a=await this.ruf(n===void 0?`an`:`neu`,{...i,name:n,bild:r});this.merke(a.zeichen,e.trim().toLowerCase()),this.profil=a}async lade(){this.angemeldet&&(this.profil=await this.ruf(`ich`))}async abmelden(){await this.ruf(`ab`).catch(()=>void 0),this.merke(``,``)}async loesche(e){await this.ruf(`weg`,{geheim:(await lE(this.mail,e)).geheim}),this.merke(``,``)}async nenneUm(e){this.profil=await this.ruf(`name`,{name:e})}async setzeBild(e){this.profil=await this.ruf(`bild`,e)}async schicke(e,t){await this.ruf(`post`,{text:e,art:t})}async diktatFrei(){await this.ruf(`diktat`,{},5e3)}async diktat(e,t){return(await this.ruf(`diktat?s=${t}`,e,6e4)).text}async schickeAnhang(e,t){return(await this.ruf(`w${e}`,t,6e4)).nr}async fassungen(e){return(await this.ruf(`klang`,{figur:e})).fassungen}async holeAnhang(e,t){let{daten:n}=await this.ruf(`w${e}`,{nr:t},3e4);return new Blob([Uint8Array.from(atob(n),e=>e.charCodeAt(0))],{type:e===`bild`?`image/jpeg`:`audio/wav`})}wuensche(e){return this.ruf(`wunsch`,e)}clan(e){return this.ruf(`clan`,e)}liste(e){return this.ruf(`liste`,{figur:e})}suche(e,t,n=!1){return this.ruf(`suche`,{figur:e,fassung:t,ende:n})}},dE={de:{dazu:`Bild einfügen`,moment:`Das Bild wird hochgeladen …`,weg:`Bild entfernen`,gross:`Bild groß ansehen`,zu:`Schließen`,fehlt:`Dieses Bild gibt es nicht mehr.`,unlesbar:`Dieses Bild kann dein Browser nicht lesen. Mach am besten ein Bildschirmfoto davon.`,voll:`Das Textfeld ist voll. Kürze den Text, dann passt das Bild.`,abgemeldet:`Für Bilder musst du in diesem Browser im Spiel angemeldet sein.`,nurTeam:`Bilder einfügen geht nur im Clan HenSoKai.`,zuoft:`Das waren sehr viele Bilder. Bitte in ein paar Minuten noch einmal.`,netz:`Das Hochladen hat nicht geklappt. Versuch es bitte noch einmal.`},en:{dazu:`Add picture`,moment:`Uploading the picture …`,weg:`Remove picture`,gross:`View picture`,zu:`Close`,fehlt:`This picture no longer exists.`,unlesbar:`Your browser cannot read this picture. Try a screenshot of it instead.`,voll:`The text field is full. Shorten the text to make room for the picture.`,abgemeldet:`You need to be signed in to add pictures.`,nurTeam:`Only the HenSoKai clan can add pictures.`,zuoft:`That was a lot of pictures. Please try again in a few minutes.`,netz:`The upload did not work. Please try again.`}},fE=e=>dE[document.documentElement.lang===`en`?`en`:`de`][e],pE=/\[Bild (\d{1,9})\]/g,mE=e=>[...new Set([...e.matchAll(pE)].map(e=>Number(e[1])))],hE=1280,gE=38e4;async function _E(e){let t=await createImageBitmap(e),n=Math.min(1,hE/Math.max(t.width,t.height)),r=.85;try{for(let e=0;e<8;e++){let e=document.createElement(`canvas`),i=e.getContext(`2d`);e.width=Math.max(1,Math.round(t.width*n)),e.height=Math.max(1,Math.round(t.height*n)),i.fillStyle=`#fff`,i.fillRect(0,0,e.width,e.height),i.drawImage(t,0,0,e.width,e.height);let a=await new Promise(t=>e.toBlob(t,`image/jpeg`,r));if(!a)break;if(a.size<=gE)return a;r>.6?r-=.12:n*=.75}}finally{t.close()}throw Error(`zu groß`)}var vE=new Map;function yE(e){let t=vE.get(e);return t||(vE.set(e,t=uE.holeAnhang(`bild`,e).then(e=>URL.createObjectURL(e))),t.catch(()=>vE.delete(e))),t}function bE(e){let t=document.createElement(`dialog`),n=document.createElement(`img`),r=document.createElement(`button`);t.className=`wunschbild`,n.src=e,n.alt=``,r.type=`button`,r.textContent=fE(`zu`),t.append(n,r);for(let e of[`keydown`,`keyup`,`pointerdown`,`wheel`])t.addEventListener(e,e=>e.stopPropagation());t.addEventListener(`click`,e=>{e.stopPropagation(),t.close()}),t.addEventListener(`close`,e=>{e.stopPropagation(),t.remove()}),document.body.append(t),t.showModal()}function xE(e,t){let n=document.createElement(`div`);n.className=`bilderreihe`;for(let r of mE(e)){let e=document.createElement(`span`),i=document.createElement(`button`),a=document.createElement(`img`),o=document.createElement(`small`);if(i.type=`button`,i.title=fE(`gross`),i.setAttribute(`aria-label`,`${fE(`gross`)} ${r}`),i.disabled=!0,a.alt=``,o.textContent=String(r),i.append(a,o),e.append(i),yE(r).then(e=>{a.src=e,i.disabled=!1,i.onclick=t=>{t.stopPropagation(),bE(e)}},()=>{i.title=fE(`fehlt`),o.textContent=`${r} ?`}),t){let n=document.createElement(`button`);n.type=`button`,n.className=`weg`,n.textContent=`×`,n.title=fE(`weg`),n.setAttribute(`aria-label`,`${fE(`weg`)} ${r}`),n.onclick=e=>{e.stopPropagation(),t(r)},e.append(n)}n.append(e)}return n}var SE={de:{mikro:`Diktieren`,hoere:`Ich höre zu …`,schreibe:`Wird aufgeschrieben …`,moment:`Einen Moment …`,fertig:`Fertig`,abbruch:`Abbrechen`,nochmal:`Noch einmal versuchen`,neu:`Noch einmal sprechen`,zu:`Schließen`,gesperrt:`Das Mikrofon ist gesperrt. Tippe oben neben der Adresse auf das Symbol und erlaube das Mikrofon.`,keins:`Ich finde kein Mikrofon.`,stumm:`Ich habe nichts gehört. Sprich etwas näher am Mikrofon.`,abgemeldet:`Zum Diktieren musst du im Spiel angemeldet sein.`,nurTeam:`Diktieren geht nur im Clan HenSoKai.`,zuoft:`Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.`,netz:`Das hat nicht geklappt. Deine Aufnahme ist noch da.`,offline:`Keine Verbindung. Versuch es gleich noch einmal.`,leer:`Die freien Minuten sind gerade aufgebraucht. Sprich es bitte noch einmal, jetzt schreibt dein Browser mit.`,keineErkennung:`Für heute sind die freien Minuten aufgebraucht. Nimm bis morgen das Mikrofon auf deiner Tastatur.`},en:{mikro:`Dictate`,hoere:`Listening …`,schreibe:`Writing it down …`,moment:`One moment …`,fertig:`Done`,abbruch:`Cancel`,nochmal:`Try again`,neu:`Speak again`,zu:`Close`,gesperrt:`The microphone is blocked. Tap the icon next to the address and allow the microphone.`,keins:`No microphone found.`,stumm:`I did not hear anything. Speak a little closer to the microphone.`,abgemeldet:`You need to be signed in to dictate.`,nurTeam:`Only the HenSoKai clan can dictate.`,zuoft:`That was a lot. Please try again in a few minutes.`,netz:`That did not work. Your recording is still here.`,offline:`No connection. Please try again in a moment.`,leer:`The free minutes have just run out. Please say it again, your browser is writing now.`,keineErkennung:`The free minutes for today are used up. Use the microphone on your keyboard until tomorrow.`}},CE=e=>SE[document.documentElement.lang===`en`?`en`:`de`][e],wE=120,TE=16e3,EE=()=>!!document.querySelector(`dialog.diktat`);function eD(e,t=()=>e){let n=document.createElement(`div`);return n.className=`mitMikro`,e.replaceWith(n),n.append(e,function(e){let t=document.createElement(`button`);return t.type=`button`,t.className=`mikro`,t.title=CE(`mikro`),t.setAttribute(`aria-label`,t.title),t.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>`,t.addEventListener(`click`,t=>{t.stopPropagation(),EE()||aD(e)}),t}(t)),function(e,t,n){let r=document.createElement(`button`),i=document.createElement(`input`),a=document.createElement(`p`);r.type=`button`,r.className=`bildknopf`,r.title=fE(`dazu`),r.setAttribute(`aria-label`,r.title),r.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor"/><path d="m4 17.5 5-4.5 3.5 3 3.5-4 5 5"/></svg>`,i.type=`file`,i.accept=`image/*`,i.multiple=!0,i.hidden=!0,a.className=`bildsagt`,a.setAttribute(`role`,`status`);let o=xE(``),s=``,c=()=>{let e=mE(t.value).join();if(e===s)return;s=e;let n=xE(t.value,e=>{t.value=t.value.replaceAll(`[Bild ${e}]`,``).replace(/ {2,}/g,` `).trim(),t.dispatchEvent(new Event(`input`,{bubbles:!0}))});o.replaceWith(n),o=n},l=async e=>{if(!e.length||r.disabled)return;r.disabled=!0,a.textContent=fE(`moment`);let i=``;for(let r of e.slice(0,6))try{let e=await _E(r).catch(()=>null);if(!e){i=`unlesbar`;continue}let a=await uE.schickeAnhang(`bild`,e),o=n()??t,s=`${o.value&&!/\s$/.test(o.value)?` `:``}[Bild ${a}]`;if(vE.set(a,Promise.resolve(URL.createObjectURL(e))),o.maxLength>0&&o.value.length+s.length>o.maxLength){i=`voll`;break}o.value+=s,o.dispatchEvent(new Event(`input`,{bubbles:!0}))}catch(e){let t=e instanceof aE?e.grund:`netz`;i=t in dE.de?t:`netz`;break}a.textContent=i?fE(i):``,r.disabled=!1},u=e=>[...e?.files??[]].filter(e=>e.type.startsWith(`image/`));r.addEventListener(`click`,e=>{e.stopPropagation(),i.click()}),i.addEventListener(`click`,e=>e.stopPropagation()),i.addEventListener(`change`,e=>{e.stopPropagation();let t=[...i.files??[]];i.value=``,l(t)}),t.addEventListener(`paste`,e=>{let t=u(e.clipboardData);t.length&&(e.preventDefault(),l(t))}),e.addEventListener(`dragover`,t=>{t.dataTransfer?.types.includes(`Files`)&&(t.preventDefault(),e.classList.add(`zieht`))}),e.addEventListener(`dragleave`,()=>e.classList.remove(`zieht`)),e.addEventListener(`drop`,t=>{e.classList.remove(`zieht`);let n=u(t.dataTransfer);n.length&&(t.preventDefault(),l(n))}),t.addEventListener(`input`,c),e.append(r,i,a,o),c(),queueMicrotask(c)}(n,e,t),n}var tD=()=>{let e=window;return e.SpeechRecognition??e.webkitSpeechRecognition},nD=()=>document.documentElement.lang===`en`&&!navigator.language.startsWith(`de`)?`en`:`de`;function rD(e,t,n=e.selectionStart,r=e.selectionEnd){let i=e.value.slice(0,n),a=e.value.slice(r),o=(i&&!/\s$/.test(i)?` `:``)+t+(a&&!/^\s/.test(a)?` `:``);e.maxLength>0&&(o=o.slice(0,Math.max(0,e.maxLength-i.length-a.length))),e.value=i+o+a,e.setSelectionRange(i.length+o.length,i.length+o.length),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}async function iD(e){let t=await new OfflineAudioContext(1,1,TE).decodeAudioData(await e.arrayBuffer());if(t.duration<.3)return null;let n=new OfflineAudioContext(1,Math.ceil(t.duration*TE),TE),r=n.createBufferSource();r.buffer=t,r.connect(n.destination),r.start();let i=(await n.startRendering()).getChannelData(0),a=0;for(let e of i)a=Math.max(a,Math.abs(e));if(a<.012)return null;let o=new DataView(new ArrayBuffer(44+i.length*2)),s=(e,t)=>[...t].forEach((t,n)=>o.setUint8(e+n,t.charCodeAt(0)));s(0,`RIFF`),o.setUint32(4,36+i.length*2,!0),s(8,`WAVEfmt `),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,TE,!0),o.setUint32(28,TE*2,!0),o.setUint16(32,2,!0),o.setUint16(34,16,!0),s(36,`data`),o.setUint32(40,i.length*2,!0);let c=Math.min(8,.9/a)*32767;return i.forEach((e,t)=>o.setInt16(44+t*2,Math.max(-32768,Math.min(32767,e*c)),!0)),new Blob([o],{type:`audio/wav`})}async function aD(e){let t=e(),n=t?.selectionStart??0,r=t?.selectionEnd??0,i=t?.value??``,a=document.createElement(`dialog`),o=document.createElement(`p`),s=document.createElement(`p`),c=document.createElement(`canvas`),l=document.createElement(`div`),u=document.createElement(`button`),d=document.createElement(`button`);a.className=`diktat`,s.className=`zeit`,d.className=`haupt`,u.type=d.type=`button`,o.setAttribute(`role`,`status`),l.append(u,d),a.append(o,s,c,l);let f,p,m,h=0,g=!1,_=()=>{cancelAnimationFrame(h),f?.getTracks().forEach(e=>e.stop()),p?.close().catch(()=>void 0),f=p=void 0,m&&=(m.onend=m.onresult=m.onerror=null,m.abort(),void 0)},v=()=>{g=!0,_(),a.close(),a.remove()},y=e=>{_(),o.textContent=CE(e),s.textContent=``,c.hidden=!0,d.hidden=!0,u.hidden=!1,u.textContent=CE(`zu`)};a.addEventListener(`cancel`,e=>{e.preventDefault(),v()});for(let e of[`keydown`,`keyup`,`pointerdown`,`click`])a.addEventListener(e,e=>e.stopPropagation());u.onclick=v,u.textContent=CE(`abbruch`),d.textContent=CE(`fertig`),d.disabled=!0,o.textContent=CE(`moment`),document.body.append(a),a.showModal();let b=t=>{let a=e();v(),a&&(a.value===i?rD(a,t,n,r):rD(a,t,a.value.length,a.value.length))},x=()=>{let e=tD();if(!e)return y(`keineErkennung`);let t=``,n=``,r=!1,i=0;c.hidden=!0,d.hidden=!1,d.disabled=!1,d.textContent=CE(`fertig`),u.textContent=CE(`abbruch`),o.textContent=CE(`hoere`),s.textContent=``;let a=()=>{s.textContent=`${t} ${n}`.trim()},l=()=>{let o=m=new e;o.lang=nD()===`de`?`de-DE`:`en-US`,o.continuous=!1,o.interimResults=!0,o.onresult=e=>{n=Array.from(e.results,e=>e[0].transcript).join(` `).replace(/\s+/g,` `).trim(),i=0,a()},o.onerror=e=>{e.error===`not-allowed`?y(`gesperrt`):e.error===`audio-capture`?y(`keins`):e.error===`service-not-allowed`||e.error===`language-not-supported`?y(`keineErkennung`):e.error===`network`&&y(`offline`)},o.onend=()=>{t=`${t} ${n}`.trim(),n=``,a(),r||++i>6?t?b(t):y(`stumm`):l()},o.start()};d.onclick=()=>{d.disabled=!0,r=!0,o.textContent=CE(`schreibe`),m?.stop(),setTimeout(()=>{if(!g&&m){let e=`${t} ${n}`.trim();e?b(e):y(`stumm`)}},4e3)},l()};if(!uE.angemeldet)return y(`abgemeldet`);try{await uE.diktatFrei()}catch(e){let t=e instanceof aE?e.grund:`netz`;return g?void 0:t===`leer`?x():y(t===`abgemeldet`||t===`nurTeam`||t===`zuoft`?t:`offline`)}if(g)return;try{f=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}})}catch(e){return g?void 0:y(e instanceof DOMException&&e.name===`NotAllowedError`?`gesperrt`:`keins`)}if(g)return _();let S=new MediaRecorder(f),C=[],w=performance.now();S.ondataavailable=e=>{e.data.size&&C.push(e.data)},p=new AudioContext;let T=p.createAnalyser(),E=new Float32Array(1024),D=[],O=c.getContext(`2d`);p.createMediaStreamSource(f).connect(T),T.fftSize=1024,c.width=400*devicePixelRatio,c.height=72*devicePixelRatio;let k=0,A=e=>{h=requestAnimationFrame(A);let t=(e-w)/1e3;if(t>=wE)return d.click();if(e-k<50)return;k=e,T.getFloatTimeDomainData(E),D.push(Math.min(1,Math.sqrt(E.reduce((e,t)=>e+t*t,0)/E.length)*7));let n=c.width/48;D.length>48&&D.shift(),O.clearRect(0,0,c.width,c.height),O.fillStyle=`#ffc861`,D.forEach((e,t)=>{let r=Math.max(n*.5,e*c.height);O.beginPath(),O.roundRect(c.width-(D.length-t)*n,(c.height-r)/2,n*.55,r,n*.27),O.fill()}),s.textContent=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,`0`)}`};h=requestAnimationFrame(A),S.start(1e3),o.textContent=CE(`hoere`),d.disabled=!1;let j=null,M=async()=>{o.textContent=CE(`schreibe`),s.textContent=``,d.hidden=!0,c.hidden=!0;try{j??=await iD(new Blob(C,{type:S.mimeType}));let e=j&&await uE.diktat(j,nD());if(g)return;if(!e)return y(`stumm`);b(e)}catch(e){if(g)return;let t=e instanceof aE?e.grund:`netz`;if(t===`leer`&&tD()){y(`leer`),d.hidden=!1,d.disabled=!1,d.textContent=CE(`neu`),d.onclick=x;return}y(t===`leer`?`keineErkennung`:t===`abgemeldet`||t===`nurTeam`||t===`zuoft`?t:`netz`),j&&t!==`abgemeldet`&&t!==`nurTeam`&&t!==`leer`&&(d.hidden=!1,d.disabled=!1,d.textContent=CE(`nochmal`),d.onclick=()=>void M())}};d.onclick=()=>{d.disabled=!0,d.onclick=null,S.onstop=()=>{_(),M()},S.state===`inactive`?(_(),M()):S.stop()}}export{p5 as $,wn as $n,n as $r,es as $t,bS as A,oi as An,F as Ar,og as At,s7 as B,ii as Bn,C as Br,tv as Bt,hC as C,sa as Cn,Ee as Cr,Tg as Ct,rC as D,fa as Dn,rt as Dr,Eh as Dt,lC as E,na as En,et as Er,s2 as Et,mS as F,yr as Fn,k as Fr,m_ as Ft,r7 as G,sr as Gn,p as Gr,fs as Gt,w5 as H,er as Hn,_ as Hr,J as Ht,fS as I,_r as In,b as Ir,l_ as It,e7 as J,ur as Jn,u as Jr,os as Jt,t7 as K,dr as Kn,v as Kr,us as Kt,p7 as L,ri as Ln,y as Lr,ev as Lt,vS as M,fi as Mn,ye as Mr,hu as Mt,xS as N,di as Nn,A as Nr,xp as Nt,yS as O,ga as On,fe as Or,E0 as Ot,hS as P,vr as Pn,w as Pr,lv as Pt,v5 as Q,or as Qn,r as Qr,ns as Qt,u7 as R,ni as Rn,x as Rr,m4 as Rt,gC as S,Si as Sn,V as Sr,X as St,cC as T,ua as Tn,tt as Tr,fp as Tt,E5 as U,ir as Un,m as Ur,of as Ut,o7 as V,En as Vn,g as Vr,q as Vt,T5 as W,Tn as Wn,h as Wr,ss as Wt,C5 as X,lr as Xn,e as Xr,ts as Xt,g5 as Y,fr as Yn,o as Yr,is as Yt,$ as Z,pr as Zn,t as Zr,To as Zt,_C as _,Ca as _n,ht as _r,g2 as _t,uE as a,Co as an,ft as ar,vh as at,wC as b,yi as bn,Se as br,ps as bt,wT as c,so as cn,gn as cr,Z as ct,bT as d,fo as dn,mn as dr,i0 as dt,f as ei,rs as en,nn as er,l4 as et,gT as f,mi as fn,sn as fr,xu as ft,vC as g,oa as gn,fn as gr,h_ as gt,sw as h,pi as hn,dn as hr,pp as ht,aE as i,wo as in,rn as ir,th as it,_S as j,li as jn,be as jr,d4 as jt,SS as k,_i as kn,ge as kr,hd as kt,nE as l,ho as ln,cn as lr,a0 as lt,ow as m,gi as mn,_n as mr,ih as mt,eD as n,go as nn,vt as nr,u_ as nt,iE as o,xo as on,ln as or,h0 as ot,Cw as p,H as pn,gt as pr,bf as pt,n7 as q,mr as qn,d as qr,ds as qt,xE as r,vo as rn,dt as rr,n0 as rt,rE as s,co as sn,vn as sr,r0 as st,EE as t,l as ti,_o as tn,xt as tr,S2 as tt,xT as u,uo as un,on as ur,h4 as ut,nw as v,bi as vn,ut as vr,C_ as vt,fC as w,xa as wn,nt as wr,sg as wt,TC as x,xi as xn,ot as xr,md as xt,EC as y,Sa as yn,B as yr,gu as yt,c7 as z,ai as zn,S as zr,ms as zt};