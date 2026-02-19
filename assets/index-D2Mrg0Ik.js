(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const ar="182",Ol=0,Dr=1,Bl=2,fs=1,Xo=2,Di=3,yn=0,Ft=1,dt=2,Mn=0,di=1,la=2,Lr=3,Ur=4,kl=5,Gn=100,zl=101,Vl=102,Gl=103,Hl=104,Wl=200,Xl=201,ql=202,Yl=203,ca=204,ha=205,Kl=206,$l=207,jl=208,Zl=209,Jl=210,Ql=211,ec=212,tc=213,nc=214,ua=0,da=1,fa=2,pi=3,pa=4,ma=5,ga=6,_a=7,qo=0,ic=1,sc=2,cn=0,Yo=1,Ko=2,$o=3,rr=4,jo=5,Zo=6,Jo=7,Qo=300,Kn=301,mi=302,va=303,xa=304,Ts=306,Ma=1e3,xn=1001,Sa=1002,Tt=1003,ac=1004,Xi=1005,Et=1006,Is=1007,Xn=1008,Ht=1009,el=1010,tl=1011,Oi=1012,or=1013,un=1014,on=1015,En=1016,lr=1017,cr=1018,Bi=1020,nl=35902,il=35899,sl=1021,al=1022,Kt=1023,Tn=1026,qn=1027,rl=1028,hr=1029,gi=1030,ur=1031,dr=1033,ps=33776,ms=33777,gs=33778,_s=33779,ya=35840,Ea=35841,Ta=35842,ba=35843,wa=36196,Aa=37492,Ra=37496,Ca=37488,Pa=37489,Ia=37490,Da=37491,La=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,ka=37814,za=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Ka=36494,$a=36495,ja=36283,Za=36284,Ja=36285,Qa=36286,rc=3200,ol=0,oc=1,In="",Gt="srgb",_i="srgb-linear",xs="linear",Qe="srgb",jn=7680,Nr=519,lc=512,cc=513,hc=514,fr=515,uc=516,dc=517,pr=518,fc=519,Fr=35044,Or="300 es",ln=2e3,Ms=2001;function ll(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pc(){const s=Ss("canvas");return s.style.display="block",s}const Br={};function kr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Re(...s){const e="THREE."+s.shift();console.warn(e,...s)}function qe(...s){const e="THREE."+s.shift();console.error(e,...s)}function ki(...s){const e=s.join(" ");e in Br||(Br[e]=!0,Re(...s))}function mc(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zr=1234567;const Ui=Math.PI/180,vi=180/Math.PI;function Si(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[s&255]+wt[s>>8&255]+wt[s>>16&255]+wt[s>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function mr(s,e){return(s%e+e)%e}function gc(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _c(s,e,t){return s!==e?(t-s)/(e-s):0}function Ni(s,e,t){return(1-t)*s+t*e}function vc(s,e,t,n){return Ni(s,e,1-Math.exp(-t*n))}function xc(s,e=1){return e-Math.abs(mr(s,e*2)-e)}function Mc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Sc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yc(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ec(s,e){return s+Math.random()*(e-s)}function Tc(s){return s*(.5-Math.random())}function bc(s){s!==void 0&&(zr=s);let e=zr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wc(s){return s*Ui}function Ac(s){return s*vi}function Rc(s){return(s&s-1)===0&&s!==0}function Cc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ic(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),f=r((e-n)/2),p=a((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Dc={DEG2RAD:Ui,RAD2DEG:vi,generateUUID:Si,clamp:ze,euclideanModulo:mr,mapLinear:gc,inverseLerp:_c,lerp:Ni,damp:vc,pingpong:xc,smoothstep:Mc,smootherstep:Sc,randInt:yc,randFloat:Ec,randFloatSpread:Tc,seededRandom:bc,degToRad:wc,radToDeg:Ac,isPowerOfTwo:Rc,ceilPowerOfTwo:Cc,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:Ic,normalize:Pt,denormalize:hi};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],p=a[r+1],g=a[r+2],v=a[r+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=l*f+c*p+h*g+u*v;m<0&&(f=-f,p=-p,g=-g,v=-v,m=-m);let d=1-o;if(m<.9995){const E=Math.acos(m),S=Math.sin(E);d=Math.sin(d*E)/S,o=Math.sin(o*E)/S,l=l*d+f*o,c=c*d+p*o,h=h*d+g*o,u=u*d+v*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+g*o,u=u*d+v*o;const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],p=a[r+2],g=a[r+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),f=l(n/2),p=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vr.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ds.copy(this).projectOnVector(e),this.sub(Ds)}reflect(e){return this.sub(Ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ds=new I,Vr=new Vi;class De{constructor(e,t,n,i,a,r,o,l,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],d=i[6],E=i[1],S=i[4],y=i[7],b=i[2],A=i[5],R=i[8];return a[0]=r*v+o*E+l*b,a[3]=r*m+o*S+l*A,a[6]=r*d+o*y+l*R,a[1]=c*v+h*E+u*b,a[4]=c*m+h*S+u*A,a[7]=c*d+h*y+u*R,a[2]=f*v+p*E+g*b,a[5]=f*m+p*S+g*A,a[8]=f*d+p*y+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,f=o*l-h*a,p=c*a-r*l,g=t*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*r)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ls.makeScale(e,t)),this}rotate(e){return this.premultiply(Ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ls=new De,Gr=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hr=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lc(){const s={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Qe&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Qe&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?xs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return ki("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return ki("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_i]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:Gr,fromXYZ:Hr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Gr,fromXYZ:Hr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),s}const He=Lc();function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zn;class Uc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zn===void 0&&(Zn=Ss("canvas")),Zn.width=e.width,Zn.height=e.height;const i=Zn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Zn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ss("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Sn(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nc=0;class gr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Us(i[r].image)):a.push(Us(i[r]))}else a=Us(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function Us(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}let Fc=0;const Ns=new I;class Dt extends Mi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=xn,i=xn,a=Et,r=Xn,o=Kt,l=Ht,c=Dt.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Si(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Qo;Dt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,i=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,y=(p+1)/2,b=(d+1)/2,A=(h+f)/4,R=(u+v)/4,L=(g+m)/4;return S>y&&S>b?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=A/n,a=R/n):y>b?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=A/i,a=L/i):b<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(b),n=R/a,i=L/a),this.set(n,i,a,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oc extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Dt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cl extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bc extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qt{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,jt):jt.fromBufferAttribute(a,r),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qi.copy(n.boundingBox)),qi.applyMatrix4(e.matrixWorld),this.union(qi)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),Yi.subVectors(this.max,bi),Jn.subVectors(e.a,bi),Qn.subVectors(e.b,bi),ei.subVectors(e.c,bi),bn.subVectors(Qn,Jn),wn.subVectors(ei,Qn),Nn.subVectors(Jn,ei);let t=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-Nn.z,Nn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,Nn.z,0,-Nn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-Nn.y,Nn.x,0];return!Fs(t,Jn,Qn,ei,Yi)||(t=[1,0,0,0,1,0,0,0,1],!Fs(t,Jn,Qn,ei,Yi))?!1:(Ki.crossVectors(bn,wn),t=[Ki.x,Ki.y,Ki.z],Fs(t,Jn,Qn,ei,Yi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pn=[new I,new I,new I,new I,new I,new I,new I,new I],jt=new I,qi=new Qt,Jn=new I,Qn=new I,ei=new I,bn=new I,wn=new I,Nn=new I,bi=new I,Yi=new I,Ki=new I,Fn=new I;function Fs(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Fn.fromArray(s,a);const o=i.x*Math.abs(Fn.x)+i.y*Math.abs(Fn.y)+i.z*Math.abs(Fn.z),l=e.dot(Fn),c=t.dot(Fn),h=n.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kc=new Qt,wi=new I,Os=new I;class _r{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kc.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wi.subVectors(e,this.center);const t=wi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(wi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wi.copy(e.center).add(Os)),this.expandByPoint(wi.copy(e.center).sub(Os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mn=new I,Bs=new I,$i=new I,An=new I,ks=new I,ji=new I,zs=new I;class zc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Bs.copy(e).add(t).multiplyScalar(.5),$i.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Bs);const a=e.distanceTo(t)*.5,r=-this.direction.dot($i),o=An.dot(this.direction),l=-An.dot($i),c=An.lengthSq(),h=Math.abs(1-r*r);let u,f,p,g;if(h>0)if(u=r*l-o,f=r*o-l,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bs).addScaledVector($i,f),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);const n=mn.dot(this.direction),i=mn.dot(mn)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,i,a){ks.subVectors(t,e),ji.subVectors(n,e),zs.crossVectors(ks,ji);let r=this.direction.dot(zs),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;An.subVectors(this.origin,e);const l=o*this.direction.dot(ji.crossVectors(An,ji));if(l<0)return null;const c=o*this.direction.dot(ks.cross(An));if(c<0||l+c>r)return null;const h=-o*An.dot(zs);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,i,a,r,o,l,c,h,u,f,p,g,v,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,u,f,p,g,v,m)}set(e,t,n,i,a,r,o,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ti.setFromMatrixColumn(e,0).length(),a=1/ti.setFromMatrixColumn(e,1).length(),r=1/ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=r*h,p=r*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-r*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=v-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,p=r*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,p=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=r*l,p=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=r*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vc,e,Gc)}lookAt(e,t,n){const i=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Rn.crossVectors(n,zt),Rn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Rn.crossVectors(n,zt)),Rn.normalize(),Zi.crossVectors(zt,Rn),i[0]=Rn.x,i[4]=Zi.x,i[8]=zt.x,i[1]=Rn.y,i[5]=Zi.y,i[9]=zt.y,i[2]=Rn.z,i[6]=Zi.z,i[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],E=n[3],S=n[7],y=n[11],b=n[15],A=i[0],R=i[4],L=i[8],x=i[12],T=i[1],P=i[5],O=i[9],B=i[13],X=i[2],W=i[6],G=i[10],V=i[14],Z=i[3],ue=i[7],oe=i[11],de=i[15];return a[0]=r*A+o*T+l*X+c*Z,a[4]=r*R+o*P+l*W+c*ue,a[8]=r*L+o*O+l*G+c*oe,a[12]=r*x+o*B+l*V+c*de,a[1]=h*A+u*T+f*X+p*Z,a[5]=h*R+u*P+f*W+p*ue,a[9]=h*L+u*O+f*G+p*oe,a[13]=h*x+u*B+f*V+p*de,a[2]=g*A+v*T+m*X+d*Z,a[6]=g*R+v*P+m*W+d*ue,a[10]=g*L+v*O+m*G+d*oe,a[14]=g*x+v*B+m*V+d*de,a[3]=E*A+S*T+y*X+b*Z,a[7]=E*R+S*P+y*W+b*ue,a[11]=E*L+S*O+y*G+b*oe,a[15]=E*x+S*B+y*V+b*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15],E=l*p-c*f,S=o*p-c*u,y=o*f-l*u,b=r*p-c*h,A=r*f-l*h,R=r*u-o*h;return t*(v*E-m*S+d*y)-n*(g*E-m*b+d*A)+i*(g*S-v*b+d*R)-a*(g*y-v*A+m*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],E=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,S=g*f*c-h*m*c-g*l*p+r*m*p+h*l*d-r*f*d,y=h*v*c-g*u*c+g*o*p-r*v*p-h*o*d+r*u*d,b=g*u*l-h*v*l-g*o*f+r*v*f+h*o*m-r*u*m,A=t*E+n*S+i*y+a*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=E*R,e[1]=(v*f*a-u*m*a-v*i*p+n*m*p+u*i*d-n*f*d)*R,e[2]=(o*m*a-v*l*a+v*i*c-n*m*c-o*i*d+n*l*d)*R,e[3]=(u*l*a-o*f*a-u*i*c+n*f*c+o*i*p-n*l*p)*R,e[4]=S*R,e[5]=(h*m*a-g*f*a+g*i*p-t*m*p-h*i*d+t*f*d)*R,e[6]=(g*l*a-r*m*a-g*i*c+t*m*c+r*i*d-t*l*d)*R,e[7]=(r*f*a-h*l*a+h*i*c-t*f*c-r*i*p+t*l*p)*R,e[8]=y*R,e[9]=(g*u*a-h*v*a-g*n*p+t*v*p+h*n*d-t*u*d)*R,e[10]=(r*v*a-g*o*a+g*n*c-t*v*c-r*n*d+t*o*d)*R,e[11]=(h*o*a-r*u*a-h*n*c+t*u*c+r*n*p-t*o*p)*R,e[12]=b*R,e[13]=(h*v*i-g*u*i+g*n*f-t*v*f-h*n*m+t*u*m)*R,e[14]=(g*o*i-r*v*i-g*n*l+t*v*l+r*n*m-t*o*m)*R,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,f=a*c,p=a*h,g=a*u,v=r*h,m=r*u,d=o*u,E=l*c,S=l*h,y=l*u,b=n.x,A=n.y,R=n.z;return i[0]=(1-(v+d))*b,i[1]=(p+y)*b,i[2]=(g-S)*b,i[3]=0,i[4]=(p-y)*A,i[5]=(1-(f+d))*A,i[6]=(m+E)*A,i[7]=0,i[8]=(g+S)*R,i[9]=(m-E)*R,i[10]=(1-(f+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;if(e.x=i[12],e.y=i[13],e.z=i[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let a=ti.set(i[0],i[1],i[2]).length();const r=ti.set(i[4],i[5],i[6]).length(),o=ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),Zt.copy(this);const c=1/a,h=1/r,u=1/o;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=h,Zt.elements[5]*=h,Zt.elements[6]*=h,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=ln,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===ln)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ms)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=ln,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===ln)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ms)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ti=new I,Zt=new mt,Vc=new I(0,0,0),Gc=new I(1,1,1),Rn=new I,Zi=new I,zt=new I,Wr=new mt,Xr=new Vi;class nn{constructor(e=0,t=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xr.setFromEuler(this),this.setFromQuaternion(Xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hc=0;const qr=new I,ni=new Vi,gn=new mt,Ji=new I,Ai=new I,Wc=new I,Xc=new Vi,Yr=new I(1,0,0),Kr=new I(0,1,0),$r=new I(0,0,1),jr={type:"added"},qc={type:"removed"},ii={type:"childadded",child:null},Vs={type:"childremoved",child:null};class bt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new I,t=new nn,n=new Vi,i=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new De}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(Yr,e)}rotateY(e){return this.rotateOnAxis(Kr,e)}rotateZ(e){return this.rotateOnAxis($r,e)}translateOnAxis(e,t){return qr.copy(e).applyQuaternion(this.quaternion),this.position.add(qr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yr,e)}translateY(e){return this.translateOnAxis(Kr,e)}translateZ(e){return this.translateOnAxis($r,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ji.copy(e):Ji.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ai,Ji,this.up):gn.lookAt(Ji,Ai,this.up),this.quaternion.setFromRotationMatrix(gn),i&&(gn.extractRotation(i.matrixWorld),ni.setFromRotationMatrix(gn),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jr),ii.child=e,this.dispatchEvent(ii),ii.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qc),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jr),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,e,Wc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,Xc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new I,_n=new I,Gs=new I,vn=new I,si=new I,ai=new I,Zr=new I,Hs=new I,Ws=new I,Xs=new I,qs=new ft,Ys=new ft,Ks=new ft;class en{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jt.subVectors(e,t),i.cross(Jt);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Jt.subVectors(i,t),_n.subVectors(n,t),Gs.subVectors(e,t);const r=Jt.dot(Jt),o=Jt.dot(_n),l=Jt.dot(Gs),c=_n.dot(_n),h=_n.dot(Gs),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,vn.x),l.addScaledVector(r,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return qs.setScalar(0),Ys.setScalar(0),Ks.setScalar(0),qs.fromBufferAttribute(e,t),Ys.fromBufferAttribute(e,n),Ks.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(qs,a.x),r.addScaledVector(Ys,a.y),r.addScaledVector(Ks,a.z),r}static isFrontFacing(e,t,n,i){return Jt.subVectors(n,t),_n.subVectors(e,t),Jt.cross(_n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Jt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;si.subVectors(i,n),ai.subVectors(a,n),Hs.subVectors(e,n);const l=si.dot(Hs),c=ai.dot(Hs);if(l<=0&&c<=0)return t.copy(n);Ws.subVectors(e,i);const h=si.dot(Ws),u=ai.dot(Ws);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(si,r);Xs.subVectors(e,a);const p=si.dot(Xs),g=ai.dot(Xs);if(g>=0&&p<=g)return t.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ai,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Zr.subVectors(a,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Zr,o);const d=1/(m+v+f);return r=v*d,o=f*d,t.copy(n).addScaledVector(si,r).addScaledVector(ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function $s(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=mr(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=$s(r,a,e+1/3),this.g=$s(r,a,e),this.b=$s(r,a,e-1/3)}return He.colorSpaceToWorking(this,i),this}setStyle(e,t=Gt){function n(a){a!==void 0&&parseFloat(a)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=ul[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return He.workingToColorSpace(At.copy(this),e),Math.round(ze(At.r*255,0,255))*65536+Math.round(ze(At.g*255,0,255))*256+Math.round(ze(At.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(At.copy(this),t);const n=At.r,i=At.g,a=At.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Gt){He.workingToColorSpace(At.copy(this),e);const t=At.r,n=At.g,i=At.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Qi);const n=Ni(Cn.h,Qi.h,t),i=Ni(Cn.s,Qi.s,t),a=Ni(Cn.l,Qi.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Ve;Ve.NAMES=ul;let Yc=0;class Gi extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=di,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bs extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new I,es=new ke;let Kc=0;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fr,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXY(t,es.x,es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),a=Pt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fr&&(e.usage=this.usage),e}}class dl extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fl extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $c=0;const Xt=new mt,js=new bt,ri=new I,Vt=new Qt,Ri=new Qt,yt=new I;class Ot extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ll(e)?fl:dl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new De().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return js.lookAt(e),js.updateMatrix(),this.applyMatrix4(js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];Vt.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ri.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Vt.min,Ri.min),Vt.expandByPoint(yt),yt.addVectors(Vt.max,Ri.max),Vt.expandByPoint(yt)):(Vt.expandByPoint(Ri.min),Vt.expandByPoint(Ri.max))}Vt.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)yt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(yt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yt.fromBufferAttribute(o,c),l&&(ri.fromBufferAttribute(e,c),yt.add(ri)),i=Math.max(i,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;const c=new I,h=new I,u=new I,f=new ke,p=new ke,g=new ke,v=new I,m=new I;function d(L,x,T){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,x),g.fromBufferAttribute(a,T),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[L].add(v),o[x].add(v),o[T].add(v),l[L].add(m),l[x].add(m),l[T].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,x=E.length;L<x;++L){const T=E[L],P=T.start,O=T.count;for(let B=P,X=P+O;B<X;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new I,y=new I,b=new I,A=new I;function R(L){b.fromBufferAttribute(i,L),A.copy(b);const x=o[L];S.copy(x),S.sub(b.multiplyScalar(b.dot(x))).normalize(),y.crossVectors(A,x);const P=y.dot(l[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,x=E.length;L<x;++L){const T=E[L],P=T.start,O=T.count;for(let B=P,X=P+O;B<X;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new I,a=new I,r=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new hn(f,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jr=new mt,On=new zc,ts=new _r,Qr=new I,ns=new I,is=new I,ss=new I,Zs=new I,as=new I,eo=new I,rs=new I;class j extends bt{constructor(e=new Ot,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){as.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Zs.fromBufferAttribute(u,e),r?as.addScaledVector(Zs,h):as.addScaledVector(Zs.sub(t),h))}t.add(as)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(a),On.copy(e.ray).recast(e.near),!(ts.containsPoint(On.origin)===!1&&(On.intersectSphere(ts,Qr)===null||On.origin.distanceToSquared(Qr)>(e.far-e.near)**2))&&(Jr.copy(a).invert(),On.copy(e.ray).applyMatrix4(Jr),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=r[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,b=S;y<b;y+=3){const A=o.getX(y),R=o.getX(y+1),L=o.getX(y+2);i=os(this,d,e,n,c,h,u,A,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const E=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=os(this,r,e,n,c,h,u,E,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=r[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,b=S;y<b;y+=3){const A=y,R=y+1,L=y+2;i=os(this,d,e,n,c,h,u,A,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const E=m,S=m+1,y=m+2;i=os(this,r,e,n,c,h,u,E,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function jc(s,e,t,n,i,a,r,o){let l;if(e.side===Ft?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===yn,o),l===null)return null;rs.copy(o),rs.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(rs);return c<t.near||c>t.far?null:{distance:c,point:rs.clone(),object:s}}function os(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,ns),s.getVertexPosition(l,is),s.getVertexPosition(c,ss);const h=jc(s,e,t,n,ns,is,ss,eo);if(h){const u=new I;en.getBarycoord(eo,ns,is,ss,u),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,u,new ke)),a&&(h.uv1=en.getInterpolatedAttribute(a,o,l,c,u,new ke)),r&&(h.normal=en.getInterpolatedAttribute(r,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};en.getNormal(ns,is,ss,f.normal),h.face=f,h.barycoord=u}return h}class $e extends Ot{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,a,4),g("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(v,m,d,E,S,y,b,A,R,L,x){const T=y/R,P=b/L,O=y/2,B=b/2,X=A/2,W=R+1,G=L+1;let V=0,Z=0;const ue=new I;for(let oe=0;oe<G;oe++){const de=oe*P-B;for(let Oe=0;Oe<W;Oe++){const Ue=Oe*T-O;ue[v]=Ue*E,ue[m]=de*S,ue[d]=X,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[m]=0,ue[d]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Oe/R),u.push(1-oe/L),V+=1}}for(let oe=0;oe<L;oe++)for(let de=0;de<R;de++){const Oe=f+de+W*oe,Ue=f+de+W*(oe+1),lt=f+(de+1)+W*(oe+1),rt=f+(de+1)+W*oe;l.push(Oe,Ue,rt),l.push(Ue,lt,rt),Z+=6}o.addGroup(p,Z,x),p+=Z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){const e={};for(let t=0;t<s.length;t++){const n=xi(s[t]);for(const i in n)e[i]=n[i]}return e}function Zc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const Jc={clone:xi,merge:It};var Qc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rt extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qc,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=Zc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let ml=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const Pn=new I,to=new ke,no=new ke;class Nt extends ml{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ui*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vi*2*Math.atan(Math.tan(Ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,to,no),t.subVectors(no,to)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ui*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oi=-90,li=1;class th extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nt(oi,li,e,t);i.layers=this.layers,this.add(i);const a=new Nt(oi,li,e,t);a.layers=this.layers,this.add(a);const r=new Nt(oi,li,e,t);r.layers=this.layers,this.add(r);const o=new Nt(oi,li,e,t);o.layers=this.layers,this.add(o);const l=new Nt(oi,li,e,t);l.layers=this.layers,this.add(l);const c=new Nt(oi,li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gl extends Dt{constructor(e=[],t=Kn,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _l extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $e(5,5,5),a=new Rt({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Mn});a.uniforms.tEquirect.value=t;const r=new j(i,a),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Et),new th(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class pt extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nh={type:"move"};class Js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class vr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new vr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vl extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ih extends Dt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=Tt,h=Tt,u,f){super(null,r,o,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qs=new I,sh=new I,ah=new De;class Vn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Qs.subVectors(n,t).cross(sh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Qs),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ah.getNormalMatrix(e),i=this.coplanarPoint(Qs).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new _r,rh=new ke(.5,.5),ls=new I;class xr{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,a=new Vn,r=new Vn){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],p=a[7],g=a[8],v=a[9],m=a[10],d=a[11],E=a[12],S=a[13],y=a[14],b=a[15];if(i[0].setComponents(c-r,p-h,d-g,b-E).normalize(),i[1].setComponents(c+r,p+h,d+g,b+E).normalize(),i[2].setComponents(c+o,p+u,d+v,b+S).normalize(),i[3].setComponents(c-o,p-u,d-v,b-S).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,p-f,d-m,b-y).normalize();else if(i[4].setComponents(c-l,p-f,d-m,b-y).normalize(),t===ln)i[5].setComponents(c+l,p+f,d+m,b+y).normalize();else if(t===Ms)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);const t=rh.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ls.x=i.normal.x>0?e.max.x:e.min.x,ls.y=i.normal.y>0?e.max.y:e.min.y,ls.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ls)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zi extends Dt{constructor(e,t,n=un,i,a,r,o=Tt,l=Tt,c,h=Tn,u=1){if(h!==Tn&&h!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class oh extends zi{constructor(e,t=un,n=Kn,i,a,r=Tt,o=Tt,l,c=Tn){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xl extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mr extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new I,h=new ke;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends Ot{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;E(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function E(){const y=new I,b=new I;let A=0;const R=(t-e)/n;for(let L=0;L<=a;L++){const x=[],T=L/a,P=T*(t-e)+e;for(let O=0;O<=i;O++){const B=O/i,X=B*l+o,W=Math.sin(X),G=Math.cos(X);b.x=P*W,b.y=-T*n+m,b.z=P*G,u.push(b.x,b.y,b.z),y.set(W,R,G).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-T),x.push(g++)}v.push(x)}for(let L=0;L<i;L++)for(let x=0;x<a;x++){const T=v[x][L],P=v[x+1][L],O=v[x+1][L+1],B=v[x][L+1];(e>0||x!==0)&&(h.push(T,P,B),A+=3),(t>0||x!==a-1)&&(h.push(P,O,B),A+=3)}c.addGroup(d,A,0),d+=A}function S(y){const b=g,A=new ke,R=new I;let L=0;const x=y===!0?e:t,T=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*T,0),f.push(0,T,0),p.push(.5,.5),g++;const P=g;for(let O=0;O<=i;O++){const X=O/i*l+o,W=Math.cos(X),G=Math.sin(X);R.x=x*G,R.y=m*T,R.z=x*W,u.push(R.x,R.y,R.z),f.push(0,T,0),A.x=W*.5+.5,A.y=G*.5*T+.5,p.push(A.x,A.y),g++}for(let O=0;O<i;O++){const B=b+O,X=P+O;y===!0?h.push(X,X+1,B):h.push(X+1,X,B),L+=3}c.addGroup(d,L,y===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dn extends Ye{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new dn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sr extends Ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(a.slice(),3)),this.setAttribute("uv",new ot(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const S=new I,y=new I,b=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],S),p(t[A+1],y),p(t[A+2],b),l(S,y,b,E)}function l(E,S,y,b){const A=b+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const x=E.clone().lerp(y,L/A),T=S.clone().lerp(y,L/A),P=A-L;for(let O=0;O<=P;O++)O===0&&L===A?R[L][O]=x:R[L][O]=x.clone().lerp(T,O/P)}for(let L=0;L<A;L++)for(let x=0;x<2*(A-L)-1;x++){const T=Math.floor(x/2);x%2===0?(f(R[L][T+1]),f(R[L+1][T]),f(R[L][T])):(f(R[L][T+1]),f(R[L+1][T+1]),f(R[L+1][T]))}}function c(E){const S=new I;for(let y=0;y<a.length;y+=3)S.x=a[y+0],S.y=a[y+1],S.z=a[y+2],S.normalize().multiplyScalar(E),a[y+0]=S.x,a[y+1]=S.y,a[y+2]=S.z}function h(){const E=new I;for(let S=0;S<a.length;S+=3){E.x=a[S+0],E.y=a[S+1],E.z=a[S+2];const y=m(E)/2/Math.PI+.5,b=d(E)/Math.PI+.5;r.push(y,1-b)}g(),u()}function u(){for(let E=0;E<r.length;E+=6){const S=r[E+0],y=r[E+2],b=r[E+4],A=Math.max(S,y,b),R=Math.min(S,y,b);A>.9&&R<.1&&(S<.2&&(r[E+0]+=1),y<.2&&(r[E+2]+=1),b<.2&&(r[E+4]+=1))}}function f(E){a.push(E.x,E.y,E.z)}function p(E,S){const y=E*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){const E=new I,S=new I,y=new I,b=new I,A=new ke,R=new ke,L=new ke;for(let x=0,T=0;x<a.length;x+=9,T+=6){E.set(a[x+0],a[x+1],a[x+2]),S.set(a[x+3],a[x+4],a[x+5]),y.set(a[x+6],a[x+7],a[x+8]),A.set(r[T+0],r[T+1]),R.set(r[T+2],r[T+3]),L.set(r[T+4],r[T+5]),b.copy(E).add(S).add(y).divideScalar(3);const P=m(b);v(A,T+0,E,P),v(R,T+2,S,P),v(L,T+4,y,P)}}function v(E,S,y,b){b<0&&E.x===1&&(r[S]=E.x-1),y.x===0&&y.z===0&&(r[S]=b/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.vertices,e.indices,e.radius,e.detail)}}class ys extends Sr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ys(e.radius,e.detail)}}class $t extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const E=d*f-r;for(let S=0;S<c;S++){const y=S*u-a;g.push(y,-E,0),v.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){const S=E+c*d,y=E+c*(d+1),b=E+1+c*(d+1),A=E+1+c*d;p.push(S,y,A),p.push(y,b,A)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.widthSegments,e.heightSegments)}}class ct extends Ot{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new I,f=new I,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const E=[],S=d/n;let y=0;d===0&&r===0?y=.5/t:d===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){const A=b/t;u.x=-e*Math.cos(i+A*a)*Math.sin(r+S*o),u.y=e*Math.cos(r+S*o),u.z=e*Math.sin(i+A*a)*Math.sin(r+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-S),E.push(c++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){const S=h[d][E+1],y=h[d][E],b=h[d+1][E],A=h[d+1][E+1];(d!==0||r>0)&&p.push(S,y,A),(d!==n-1||l<Math.PI)&&p.push(y,b,A)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yi extends Ot{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*a,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,E=(i+1)*p+g;r.push(v,m,E),r.push(m,d,E)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lh extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ch extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hh extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yr extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const ea=new mt,io=new I,so=new I;class Ml{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Ht,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;io.setFromMatrixPosition(e.matrixWorld),t.position.copy(io),so.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(so),t.updateMatrixWorld(),ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class uh extends Ml{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=vi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class dh extends yr{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class fh extends Ml{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}}class Sl extends yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Er extends ml{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ph extends yr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class mh extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ao(s,e,t,n){const i=_h(n);switch(t){case sl:return s*e;case rl:return s*e/i.components*i.byteLength;case hr:return s*e/i.components*i.byteLength;case gi:return s*e*2/i.components*i.byteLength;case ur:return s*e*2/i.components*i.byteLength;case al:return s*e*3/i.components*i.byteLength;case Kt:return s*e*4/i.components*i.byteLength;case dr:return s*e*4/i.components*i.byteLength;case ps:case ms:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gs:case _s:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:case ba:return Math.max(s,16)*Math.max(e,8)/4;case ya:case Ta:return Math.max(s,8)*Math.max(e,8)/2;case wa:case Aa:case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ia:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Ka:case $a:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ja:case Za:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ja:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _h(s){switch(s){case Ht:case el:return{byteLength:1,components:1};case Oi:case tl:case En:return{byteLength:2,components:1};case lr:case cr:return{byteLength:2,components:4};case un:case or:case on:return{byteLength:4,components:1};case nl:case il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ar}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ar);function yl(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function vh(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mh=`#ifdef USE_ALPHAHASH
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
#endif`,Sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Th=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ah=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ph=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dh=`#ifdef USE_IRIDESCENCE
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
#endif`,Lh=`#ifdef USE_BUMPMAP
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Hh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$h="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Qh=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,su=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,au=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,uu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,_u=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Su=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Au=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ru=`#if defined( USE_POINTS_UV )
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
#endif`,Cu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Du=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uu=`#ifdef USE_MORPHTARGETS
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
#endif`,Nu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vu=`#ifdef USE_NORMALMAP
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
#endif`,Gu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ju=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ju=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ed=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,nd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,id=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,sd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ad=`#ifdef USE_SKINNING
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
#endif`,rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,od=`#ifdef USE_SKINNING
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
#endif`,ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dd=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fd=`#ifdef USE_TRANSMISSION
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xd=`uniform sampler2D t2D;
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`#include <common>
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
}`,bd=`#if DEPTH_PACKING == 3200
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
}`,wd=`#define DISTANCE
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
}`,Ad=`#define DISTANCE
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
void main () {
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pd=`uniform float scale;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Ud=`#define LAMBERT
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
}`,Nd=`#define LAMBERT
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
}`,Fd=`#define MATCAP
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
}`,Od=`#define MATCAP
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
}`,Bd=`#define NORMAL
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
}`,kd=`#define NORMAL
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
}`,zd=`#define PHONG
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
}`,Vd=`#define PHONG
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
}`,Gd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Wd=`#define TOON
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
}`,Xd=`#define TOON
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
}`,qd=`uniform float size;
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
}`,Yd=`uniform vec3 diffuse;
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
}`,Kd=`#include <common>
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
}`,$d=`uniform vec3 color;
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
}`,jd=`uniform float rotation;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:xh,alphahash_pars_fragment:Mh,alphamap_fragment:Sh,alphamap_pars_fragment:yh,alphatest_fragment:Eh,alphatest_pars_fragment:Th,aomap_fragment:bh,aomap_pars_fragment:wh,batching_pars_vertex:Ah,batching_vertex:Rh,begin_vertex:Ch,beginnormal_vertex:Ph,bsdfs:Ih,iridescence_fragment:Dh,bumpmap_pars_fragment:Lh,clipping_planes_fragment:Uh,clipping_planes_pars_fragment:Nh,clipping_planes_pars_vertex:Fh,clipping_planes_vertex:Oh,color_fragment:Bh,color_pars_fragment:kh,color_pars_vertex:zh,color_vertex:Vh,common:Gh,cube_uv_reflection_fragment:Hh,defaultnormal_vertex:Wh,displacementmap_pars_vertex:Xh,displacementmap_vertex:qh,emissivemap_fragment:Yh,emissivemap_pars_fragment:Kh,colorspace_fragment:$h,colorspace_pars_fragment:jh,envmap_fragment:Zh,envmap_common_pars_fragment:Jh,envmap_pars_fragment:Qh,envmap_pars_vertex:eu,envmap_physical_pars_fragment:uu,envmap_vertex:tu,fog_vertex:nu,fog_pars_vertex:iu,fog_fragment:su,fog_pars_fragment:au,gradientmap_pars_fragment:ru,lightmap_pars_fragment:ou,lights_lambert_fragment:lu,lights_lambert_pars_fragment:cu,lights_pars_begin:hu,lights_toon_fragment:du,lights_toon_pars_fragment:fu,lights_phong_fragment:pu,lights_phong_pars_fragment:mu,lights_physical_fragment:gu,lights_physical_pars_fragment:_u,lights_fragment_begin:vu,lights_fragment_maps:xu,lights_fragment_end:Mu,logdepthbuf_fragment:Su,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Eu,logdepthbuf_vertex:Tu,map_fragment:bu,map_pars_fragment:wu,map_particle_fragment:Au,map_particle_pars_fragment:Ru,metalnessmap_fragment:Cu,metalnessmap_pars_fragment:Pu,morphinstance_vertex:Iu,morphcolor_vertex:Du,morphnormal_vertex:Lu,morphtarget_pars_vertex:Uu,morphtarget_vertex:Nu,normal_fragment_begin:Fu,normal_fragment_maps:Ou,normal_pars_fragment:Bu,normal_pars_vertex:ku,normal_vertex:zu,normalmap_pars_fragment:Vu,clearcoat_normal_fragment_begin:Gu,clearcoat_normal_fragment_maps:Hu,clearcoat_pars_fragment:Wu,iridescence_pars_fragment:Xu,opaque_fragment:qu,packing:Yu,premultiplied_alpha_fragment:Ku,project_vertex:$u,dithering_fragment:ju,dithering_pars_fragment:Zu,roughnessmap_fragment:Ju,roughnessmap_pars_fragment:Qu,shadowmap_pars_fragment:ed,shadowmap_pars_vertex:td,shadowmap_vertex:nd,shadowmask_pars_fragment:id,skinbase_vertex:sd,skinning_pars_vertex:ad,skinning_vertex:rd,skinnormal_vertex:od,specularmap_fragment:ld,specularmap_pars_fragment:cd,tonemapping_fragment:hd,tonemapping_pars_fragment:ud,transmission_fragment:dd,transmission_pars_fragment:fd,uv_pars_fragment:pd,uv_pars_vertex:md,uv_vertex:gd,worldpos_vertex:_d,background_vert:vd,background_frag:xd,backgroundCube_vert:Md,backgroundCube_frag:Sd,cube_vert:yd,cube_frag:Ed,depth_vert:Td,depth_frag:bd,distance_vert:wd,distance_frag:Ad,equirect_vert:Rd,equirect_frag:Cd,linedashed_vert:Pd,linedashed_frag:Id,meshbasic_vert:Dd,meshbasic_frag:Ld,meshlambert_vert:Ud,meshlambert_frag:Nd,meshmatcap_vert:Fd,meshmatcap_frag:Od,meshnormal_vert:Bd,meshnormal_frag:kd,meshphong_vert:zd,meshphong_frag:Vd,meshphysical_vert:Gd,meshphysical_frag:Hd,meshtoon_vert:Wd,meshtoon_frag:Xd,points_vert:qd,points_frag:Yd,shadow_vert:Kd,shadow_frag:$d,sprite_vert:jd,sprite_frag:Zd},le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},rn={basic:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:It([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:It([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:It([le.points,le.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:It([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:It([le.common,le.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:It([le.sprite,le.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:It([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:It([le.lights,le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};rn.physical={uniforms:It([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const cs={r:0,b:0,g:0},kn=new nn,Jd=new mt;function Qd(s,e,t,n,i,a,r){const o=new Ve(0);let l=a===!0?0:1,c,h,u=null,f=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1;const b=g(S);b===null?d(o,l):b&&b.isColor&&(d(b,1),y=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Ts)?(h===void 0&&(h=new j(new $e(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:xi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),kn.copy(y.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(kn)),h.material.toneMapped=He.getTransfer(b.colorSpace)!==Qe,(u!==b||f!==b.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new j(new $t(2,2),new Rt({name:"BackgroundMaterial",uniforms:xi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=He.getTransfer(b.colorSpace)!==Qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(cs,pl(s)),n.buffers.color.setClear(cs.r,cs.g,cs.b,y,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:v,addToRenderList:m,dispose:E}}function ef(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(T,P,O,B,X){let W=!1;const G=u(B,O,P);a!==G&&(a=G,c(a.object)),W=p(T,B,O,X),W&&g(T,B,O,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(T,P,O,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,P,O){const B=O.wireframe===!0;let X=n[T.id];X===void 0&&(X={},n[T.id]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let G=W[B];return G===void 0&&(G=f(l()),W[B]=G),G}function f(T){const P=[],O=[],B=[];for(let X=0;X<t;X++)P[X]=0,O[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:T,attributes:{},index:null}}function p(T,P,O,B){const X=a.attributes,W=P.attributes;let G=0;const V=O.getAttributes();for(const Z in V)if(V[Z].location>=0){const oe=X[Z];let de=W[Z];if(de===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),oe===void 0||oe.attribute!==de||de&&oe.data!==de.data)return!0;G++}return a.attributesNum!==G||a.index!==B}function g(T,P,O,B){const X={},W=P.attributes;let G=0;const V=O.getAttributes();for(const Z in V)if(V[Z].location>=0){let oe=W[Z];oe===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor));const de={};de.attribute=oe,oe&&oe.data&&(de.data=oe.data),X[Z]=de,G++}a.attributes=X,a.attributesNum=G,a.index=B}function v(){const T=a.newAttributes;for(let P=0,O=T.length;P<O;P++)T[P]=0}function m(T){d(T,0)}function d(T,P){const O=a.newAttributes,B=a.enabledAttributes,X=a.attributeDivisors;O[T]=1,B[T]===0&&(s.enableVertexAttribArray(T),B[T]=1),X[T]!==P&&(s.vertexAttribDivisor(T,P),X[T]=P)}function E(){const T=a.newAttributes,P=a.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==T[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function S(T,P,O,B,X,W,G){G===!0?s.vertexAttribIPointer(T,P,O,X,W):s.vertexAttribPointer(T,P,O,B,X,W)}function y(T,P,O,B){v();const X=B.attributes,W=O.getAttributes(),G=P.defaultAttributeValues;for(const V in W){const Z=W[V];if(Z.location>=0){let ue=X[V];if(ue===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),ue!==void 0){const oe=ue.normalized,de=ue.itemSize,Oe=e.get(ue);if(Oe===void 0)continue;const Ue=Oe.buffer,lt=Oe.type,rt=Oe.bytesPerElement,Y=lt===s.INT||lt===s.UNSIGNED_INT||ue.gpuType===or;if(ue.isInterleavedBufferAttribute){const J=ue.data,me=J.stride,Ie=ue.offset;if(J.isInstancedInterleavedBuffer){for(let ve=0;ve<Z.locationSize;ve++)d(Z.location+ve,J.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<Z.locationSize;ve++)m(Z.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let ve=0;ve<Z.locationSize;ve++)S(Z.location+ve,de/Z.locationSize,lt,oe,me*rt,(Ie+de/Z.locationSize*ve)*rt,Y)}else{if(ue.isInstancedBufferAttribute){for(let J=0;J<Z.locationSize;J++)d(Z.location+J,ue.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let J=0;J<Z.locationSize;J++)m(Z.location+J);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let J=0;J<Z.locationSize;J++)S(Z.location+J,de/Z.locationSize,lt,oe,de*rt,de/Z.locationSize*J*rt,Y)}}else if(G!==void 0){const oe=G[V];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(Z.location,oe);break;case 3:s.vertexAttrib3fv(Z.location,oe);break;case 4:s.vertexAttrib4fv(Z.location,oe);break;default:s.vertexAttrib1fv(Z.location,oe)}}}}E()}function b(){L();for(const T in n){const P=n[T];for(const O in P){const B=P[O];for(const X in B)h(B[X].object),delete B[X];delete P[O]}delete n[T]}}function A(T){if(n[T.id]===void 0)return;const P=n[T.id];for(const O in P){const B=P[O];for(const X in B)h(B[X].object),delete B[X];delete P[O]}delete n[T.id]}function R(T){for(const P in n){const O=n[P];if(O[T.id]===void 0)continue;const B=O[T.id];for(const X in B)h(B[X].object),delete B[X];delete O[T.id]}}function L(){x(),r=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:x,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function tf(s,e,t){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nf(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==Kt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ht&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==on&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:A}}function sf(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Vn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||a&&!m)a?h(null):c();else{const E=a?0:n,S=E*4;let y=d.clippingState||null;l.value=y,y=h(g,f,S,p);for(let b=0;b!==S;++b)y[b]=t[b];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,y=p;S!==v;++S,y+=4)r.copy(u[S]).applyMatrix4(E,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function af(s){let e=new WeakMap;function t(r,o){return o===va?r.mapping=Kn:o===xa&&(r.mapping=mi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===va||o===xa)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new _l(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Dn=4,ro=[.125,.215,.35,.446,.526,.582],Hn=20,rf=256,Ci=new Er,oo=new Ve;let ta=null,na=0,ia=0,sa=!1;const of=new I;class lo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=of}=a;ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ho(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ta,na,ia),this._renderer.xr.enabled=sa,e.scissorTest=!1,ci(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kn||e.mapping===mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:En,format:Kt,colorSpace:_i,depthBuffer:!1},i=co(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=co(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=lf(a)),this._blurMaterial=hf(a,e,t),this._ggxMaterial=cf(a,e,t)}return i}_compileMaterial(e){const t=new j(new Ot,e);this._renderer.compile(t,Ci)}_sceneToCubeUV(e,t,n,i,a){const l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(oo),u.toneMapping=cn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new j(new $e,new bs({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let d=!1;const E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,d=!0):(m.color.copy(oo),d=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[S],a.y,a.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[S],a.z)):(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[S]));const b=this._cubeSize;ci(i,y*b,S>2?b:0,b,b),u.setRenderTarget(i),d&&u.render(v,l),u.render(e,l)}u.toneMapping=p,u.autoClear=f,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Kn||e.mapping===mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ho());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;ci(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Ci)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,p=u*f,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-Dn?n-g+Dn:0),d=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ci(a,m,d,3*v,2*v),i.setRenderTarget(a),i.render(o,Ci),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,ci(e,m,d,3*v,2*v),i.setRenderTarget(e),i.render(o,Ci)}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Hn-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):Hn;m>Hn&&Re(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hn}`);const d=[];let E=0;for(let R=0;R<Hn;++R){const L=R/v,x=Math.exp(-L*L/2);d.push(x),R===0?E+=x:R<m&&(E+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const y=this._sizeLods[i],b=3*y*(i>S-Dn?i-S+Dn:0),A=4*(this._cubeSize-y);ci(t,b,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Ci)}}function lf(s){const e=[],t=[],n=[];let i=s;const a=s-Dn+1+ro.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Dn?l=ro[r-s+Dn-1]:r===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,E=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,L=A>2?0:-1,x=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(x,v*g*A),S.set(f,m*g*A);const T=[A,A,A,A,A,A];y.set(T,d*g*A)}const b=new Ot;b.setAttribute("position",new hn(E,v)),b.setAttribute("uv",new hn(S,m)),b.setAttribute("faceIndex",new hn(y,d)),n.push(new j(b,null)),i>Dn&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function co(s,e,t){const n=new tn(s,e,t);return n.texture.mapping=Ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ci(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function cf(s,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ws(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function hf(s,e,t){const n=new Float32Array(Hn),i=new I(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function ho(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function uo(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function ws(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function uf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===va||l===xa,h=l===Kn||l===mi;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new lo(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new lo(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function df(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ki("WebGLRenderer: "+n+" extension not supported."),i}}}function ff(s,e,t,n){const i={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete i[f.id];const p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const E=p.array;v=p.version;for(let S=0,y=E.length;S<y;S+=3){const b=E[S+0],A=E[S+1],R=E[S+2];f.push(b,A,A,R,R,b)}}else if(g!==void 0){const E=g.array;v=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){const b=S+0,A=S+1,R=S+2;f.push(b,A,A,R,R,b)}}else return;const m=new(ll(f)?fl:dl)(f,1);m.version=v;const d=a.get(u);d&&e.remove(d),a.set(u,m)}function h(u){const f=a.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function pf(s,e,t){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){s.drawElements(n,p,a,f*r),t.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,a,f*r,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/r,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,v,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*v[E];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:qe("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function gf(s,e,t){const n=new WeakMap,i=new ft;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let T=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var p=T;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const R=new Float32Array(b*A*4*u),L=new cl(R,b,A,u);L.type=on,L.needsUpdate=!0;const x=y*4;for(let P=0;P<u;P++){const O=d[P],B=E[P],X=S[P],W=b*A*4*P;for(let G=0;G<O.count;G++){const V=G*x;g===!0&&(i.fromBufferAttribute(O,G),R[W+V+0]=i.x,R[W+V+1]=i.y,R[W+V+2]=i.z,R[W+V+3]=0),v===!0&&(i.fromBufferAttribute(B,G),R[W+V+4]=i.x,R[W+V+5]=i.y,R[W+V+6]=i.z,R[W+V+7]=0),m===!0&&(i.fromBufferAttribute(X,G),R[W+V+8]=i.x,R[W+V+9]=i.y,R[W+V+10]=i.z,R[W+V+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new ke(b,A)},n.set(o,f),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function _f(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const vf={[Yo]:"LINEAR_TONE_MAPPING",[Ko]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[rr]:"ACES_FILMIC_TONE_MAPPING",[Zo]:"AGX_TONE_MAPPING",[Jo]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function xf(s,e,t,n,i){const a=new tn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),r=new tn(e,t,{type:En,depthBuffer:!1,stencilBuffer:!1}),o=new Ot;o.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ot([0,2,0,0,2,0],2));const l=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new j(o,l),h=new Er(-1,1,1,-1,0,1);let u=null,f=null,p=!1,g,v=null,m=[],d=!1;this.setSize=function(E,S){a.setSize(E,S),r.setSize(E,S);for(let y=0;y<m.length;y++){const b=m[y];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){m=E,d=m.length>0&&m[0].isRenderPass===!0;const S=a.width,y=a.height;for(let b=0;b<m.length;b++){const A=m[b];A.setSize&&A.setSize(S,y)}},this.begin=function(E,S){if(p||E.toneMapping===cn&&m.length===0)return!1;if(v=S,S!==null){const y=S.width,b=S.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return d===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=cn,!0},this.hasRenderPass=function(){return d},this.end=function(E,S){E.toneMapping=g,p=!0;let y=a,b=r;for(let A=0;A<m.length;A++){const R=m[A];if(R.enabled!==!1&&(R.render(E,b,y,S),R.needsSwap!==!1)){const L=y;y=b,b=L}}if(u!==E.outputColorSpace||f!==E.toneMapping){u=E.outputColorSpace,f=E.toneMapping,l.defines={},He.getTransfer(u)===Qe&&(l.defines.SRGB_TRANSFER="");const A=vf[f];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(c,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const El=new Dt,er=new zi(1,1),Tl=new cl,bl=new Bc,wl=new gl,fo=[],po=[],mo=new Float32Array(16),go=new Float32Array(9),_o=new Float32Array(4);function Ei(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=fo[i];if(a===void 0&&(a=new Float32Array(i),fo[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Mt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function As(s,e){let t=po[e];t===void 0&&(t=new Int32Array(e),po[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),Mt(t,e)}}function yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),Mt(t,e)}}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),Mt(t,e)}}function Tf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;_o.set(n),s.uniformMatrix2fv(this.addr,!1,_o),Mt(t,n)}}function bf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;go.set(n),s.uniformMatrix3fv(this.addr,!1,go),Mt(t,n)}}function wf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;mo.set(n),s.uniformMatrix4fv(this.addr,!1,mo),Mt(t,n)}}function Af(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Rf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),Mt(t,e)}}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),Mt(t,e)}}function Pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),Mt(t,e)}}function If(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Df(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),Mt(t,e)}}function Lf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),Mt(t,e)}}function Uf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),Mt(t,e)}}function Nf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(er.compareFunction=t.isReversedDepthBuffer()?pr:fr,a=er):a=El,t.setTexture2D(e||a,i)}function Ff(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bl,i)}function Of(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wl,i)}function Bf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tl,i)}function kf(s){switch(s){case 5126:return Mf;case 35664:return Sf;case 35665:return yf;case 35666:return Ef;case 35674:return Tf;case 35675:return bf;case 35676:return wf;case 5124:case 35670:return Af;case 35667:case 35671:return Rf;case 35668:case 35672:return Cf;case 35669:case 35673:return Pf;case 5125:return If;case 36294:return Df;case 36295:return Lf;case 36296:return Uf;case 35678:case 36198:case 36298:case 36306:case 35682:return Nf;case 35679:case 36299:case 36307:return Ff;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return Bf}}function zf(s,e){s.uniform1fv(this.addr,e)}function Vf(s,e){const t=Ei(e,this.size,2);s.uniform2fv(this.addr,t)}function Gf(s,e){const t=Ei(e,this.size,3);s.uniform3fv(this.addr,t)}function Hf(s,e){const t=Ei(e,this.size,4);s.uniform4fv(this.addr,t)}function Wf(s,e){const t=Ei(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Xf(s,e){const t=Ei(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qf(s,e){const t=Ei(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Yf(s,e){s.uniform1iv(this.addr,e)}function Kf(s,e){s.uniform2iv(this.addr,e)}function $f(s,e){s.uniform3iv(this.addr,e)}function jf(s,e){s.uniform4iv(this.addr,e)}function Zf(s,e){s.uniform1uiv(this.addr,e)}function Jf(s,e){s.uniform2uiv(this.addr,e)}function Qf(s,e){s.uniform3uiv(this.addr,e)}function ep(s,e){s.uniform4uiv(this.addr,e)}function tp(s,e,t){const n=this.cache,i=e.length,a=As(t,i);xt(n,a)||(s.uniform1iv(this.addr,a),Mt(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=er:r=El;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function np(s,e,t){const n=this.cache,i=e.length,a=As(t,i);xt(n,a)||(s.uniform1iv(this.addr,a),Mt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||bl,a[r])}function ip(s,e,t){const n=this.cache,i=e.length,a=As(t,i);xt(n,a)||(s.uniform1iv(this.addr,a),Mt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||wl,a[r])}function sp(s,e,t){const n=this.cache,i=e.length,a=As(t,i);xt(n,a)||(s.uniform1iv(this.addr,a),Mt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Tl,a[r])}function ap(s){switch(s){case 5126:return zf;case 35664:return Vf;case 35665:return Gf;case 35666:return Hf;case 35674:return Wf;case 35675:return Xf;case 35676:return qf;case 5124:case 35670:return Yf;case 35667:case 35671:return Kf;case 35668:case 35672:return $f;case 35669:case 35673:return jf;case 5125:return Zf;case 36294:return Jf;case 36295:return Qf;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}class rp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kf(t.type)}}class op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ap(t.type)}}class lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function vo(s,e){s.seq.push(e),s.map[e.id]=e}function cp(s,e,t){const n=s.name,i=n.length;for(aa.lastIndex=0;;){const a=aa.exec(n),r=aa.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){vo(t,c===void 0?new rp(o,s,e):new op(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new lp(o),vo(t,u)),t=u}}}class vs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);cp(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function xo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const hp=37297;let up=0;function dp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Mo=new De;function fp(s){He._getMatrix(Mo,He.workingColorSpace,s);const e=`mat3( ${Mo.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(s)){case xs:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function So(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+dp(s.getShaderSource(e),o)}else return a}function pp(s,e){const t=fp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const mp={[Yo]:"Linear",[Ko]:"Reinhard",[$o]:"Cineon",[rr]:"ACESFilmic",[Zo]:"AgX",[Jo]:"Neutral",[jo]:"Custom"};function gp(s,e){const t=mp[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hs=new I;function _p(){He.getLuminanceCoefficients(hs);const s=hs.x.toFixed(4),e=hs.y.toFixed(4),t=hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Li).join(`
`)}function xp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Li(s){return s!==""}function yo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sp=/^[ \t]*#include +<([\w\d./]+)>/gm;function tr(s){return s.replace(Sp,Ep)}const yp=new Map;function Ep(s,e){let t=Le[e];if(t===void 0){const n=yp.get(e);if(n!==void 0)t=Le[n],Re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tr(t)}const Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function To(s){return s.replace(Tp,bp)}function bp(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function bo(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const wp={[fs]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function Ap(s){return wp[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rp={[Kn]:"ENVMAP_TYPE_CUBE",[mi]:"ENVMAP_TYPE_CUBE",[Ts]:"ENVMAP_TYPE_CUBE_UV"};function Cp(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Rp[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Pp={[mi]:"ENVMAP_MODE_REFRACTION"};function Ip(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Pp[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Dp={[qo]:"ENVMAP_BLENDING_MULTIPLY",[ic]:"ENVMAP_BLENDING_MIX",[sc]:"ENVMAP_BLENDING_ADD"};function Lp(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dp[s.combine]||"ENVMAP_BLENDING_NONE"}function Up(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Np(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Ap(t),c=Cp(t),h=Ip(t),u=Lp(t),f=Up(t),p=vp(t),g=xp(a),v=i.createProgram();let m,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Li).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Li).join(`
`),d.length>0&&(d+=`
`)):(m=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Li).join(`
`),d=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?Le.tonemapping_pars_fragment:"",t.toneMapping!==cn?gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),_p(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Li).join(`
`)),r=tr(r),r=yo(r,t),r=Eo(r,t),o=tr(o),o=yo(o,t),o=Eo(o,t),r=To(r),o=To(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Or?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Or?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=E+m+r,y=E+d+o,b=xo(i,i.VERTEX_SHADER,S),A=xo(i,i.FRAGMENT_SHADER,y);i.attachShader(v,b),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(P){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v)||"",B=i.getShaderInfoLog(b)||"",X=i.getShaderInfoLog(A)||"",W=O.trim(),G=B.trim(),V=X.trim();let Z=!0,ue=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,A);else{const oe=So(i,b,"vertex"),de=So(i,A,"fragment");qe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+oe+`
`+de)}else W!==""?Re("WebGLProgram: Program Info Log:",W):(G===""||V==="")&&(ue=!1);ue&&(P.diagnostics={runnable:Z,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:V,prefix:d}})}i.deleteShader(b),i.deleteShader(A),L=new vs(i,v),x=Mp(i,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(v,hp)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=up++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let Fp=0;class Op{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bp(e),t.set(e,n)),n}}class Bp{constructor(e){this.id=Fp++,this.code=e,this.usedTimes=0}}function kp(s,e,t,n,i,a,r){const o=new hl,l=new Op,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,T,P,O,B){const X=O.fog,W=B.geometry,G=x.isMeshStandardMaterial?O.environment:null,V=(x.isMeshStandardMaterial?t:e).get(x.envMap||G),Z=V&&V.mapping===Ts?V.image.height:null,ue=g[x.type];x.precision!==null&&(p=i.getMaxPrecision(x.precision),p!==x.precision&&Re("WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=oe!==void 0?oe.length:0;let Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let Ue,lt,rt,Y;if(ue){const Ze=rn[ue];Ue=Ze.vertexShader,lt=Ze.fragmentShader}else Ue=x.vertexShader,lt=x.fragmentShader,l.update(x),rt=l.getVertexShaderID(x),Y=l.getFragmentShaderID(x);const J=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,ve=B.isBatchedMesh===!0,We=!!x.map,St=!!x.matcap,Ge=!!V,je=!!x.aoMap,tt=!!x.lightMap,Ne=!!x.bumpMap,gt=!!x.normalMap,C=!!x.displacementMap,_t=!!x.emissiveMap,Ke=!!x.metalnessMap,it=!!x.roughnessMap,Me=x.anisotropy>0,w=x.clearcoat>0,_=x.dispersion>0,U=x.iridescence>0,q=x.sheen>0,$=x.transmission>0,H=Me&&!!x.anisotropyMap,ye=w&&!!x.clearcoatMap,ie=w&&!!x.clearcoatNormalMap,xe=w&&!!x.clearcoatRoughnessMap,Ae=U&&!!x.iridescenceMap,ee=U&&!!x.iridescenceThicknessMap,ae=q&&!!x.sheenColorMap,_e=q&&!!x.sheenRoughnessMap,Se=!!x.specularMap,se=!!x.specularColorMap,Fe=!!x.specularIntensityMap,D=$&&!!x.transmissionMap,he=$&&!!x.thicknessMap,te=!!x.gradientMap,fe=!!x.alphaMap,Q=x.alphaTest>0,K=!!x.alphaHash,ne=!!x.extensions;let Ce=cn;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=s.toneMapping);const st={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:lt,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:ve,batchingColor:ve&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:_i,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:St,envMap:Ge,envMapMode:Ge&&V.mapping,envMapCubeUVHeight:Z,aoMap:je,lightMap:tt,bumpMap:Ne,normalMap:gt,displacementMap:C,emissiveMap:_t,normalMapObjectSpace:gt&&x.normalMapType===oc,normalMapTangentSpace:gt&&x.normalMapType===ol,metalnessMap:Ke,roughnessMap:it,anisotropy:Me,anisotropyMap:H,clearcoat:w,clearcoatMap:ye,clearcoatNormalMap:ie,clearcoatRoughnessMap:xe,dispersion:_,iridescence:U,iridescenceMap:Ae,iridescenceThicknessMap:ee,sheen:q,sheenColorMap:ae,sheenRoughnessMap:_e,specularMap:Se,specularColorMap:se,specularIntensityMap:Fe,transmission:$,transmissionMap:D,thicknessMap:he,gradientMap:te,opaque:x.transparent===!1&&x.blending===di&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:Q,alphaHash:K,combine:x.combine,mapUv:We&&v(x.map.channel),aoMapUv:je&&v(x.aoMap.channel),lightMapUv:tt&&v(x.lightMap.channel),bumpMapUv:Ne&&v(x.bumpMap.channel),normalMapUv:gt&&v(x.normalMap.channel),displacementMapUv:C&&v(x.displacementMap.channel),emissiveMapUv:_t&&v(x.emissiveMap.channel),metalnessMapUv:Ke&&v(x.metalnessMap.channel),roughnessMapUv:it&&v(x.roughnessMap.channel),anisotropyMapUv:H&&v(x.anisotropyMap.channel),clearcoatMapUv:ye&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(x.sheenRoughnessMap.channel),specularMapUv:Se&&v(x.specularMap.channel),specularColorMapUv:se&&v(x.specularColorMap.channel),specularIntensityMapUv:Fe&&v(x.specularIntensityMap.channel),transmissionMapUv:D&&v(x.transmissionMap.channel),thicknessMapUv:he&&v(x.thicknessMap.channel),alphaMapUv:fe&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(gt||Me),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(We||fe),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ce,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===Qe,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===Qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dt,flipSided:x.side===Ft,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function d(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(E(T,x),S(T,x),T.push(s.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function E(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function S(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const T=g[x.type];let P;if(T){const O=rn[T];P=Jc.clone(O.uniforms)}else P=x.uniforms;return P}function b(x,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new Np(s,T,x,a),h.push(P),u.set(T,P)),P}function A(x){if(--x.usedTimes===0){const T=h.indexOf(x);h[T]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:b,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function zp(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function Vp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ao(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u,f,p,g,v,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,g,v,m){const d=r(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(u,f,p,g,v,m){const d=r(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Vp),n.length>1&&n.sort(f||wo),i.length>1&&i.sort(f||wo)}function h(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function Gp(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new Ao,s.set(n,[r])):i>=a.length?(r=new Ao,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function Hp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ve};break;case"SpotLight":t={position:new I,direction:new I,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Wp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Xp=0;function qp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Yp(s){const e=new Hp,t=Wp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new mt,r=new mt;function o(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,E=0,S=0,y=0,b=0,A=0,R=0;c.sort(qp);for(let x=0,T=c.length;x<T;x++){const P=c[x],O=P.color,B=P.intensity,X=P.distance;let W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gi?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);R++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(B),G.distance=X,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;const V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=V.matrix,P.castShadow){const Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=W,y++}v++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(O).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=R,n.version=Xp++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){const S=c[d];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(S.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(S.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Ro(s){const e=new Yp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Kp(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new Ro(s),e.set(i,[o])):a>=r.length?(o=new Ro(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const $p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jp=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zp=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Jp=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Co=new mt,Pi=new I,ra=new I;function Qp(s,e,t){let n=new xr;const i=new ke,a=new ke,r=new ft,o=new ch,l=new hh,c={},h=t.maxTextureSize,u={[yn]:Ft,[Ft]:yn,[dt]:dt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:$p,fragmentShader:jp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new j(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let d=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;A.type===Xo&&(Re("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),A.type=fs);const x=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Mn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=d!==this.type;B&&R.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(W=>W.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,W=A.length;X<W;X++){const G=A[X],V=G.shadow;if(V===void 0){Re("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const Z=V.getFrameExtents();if(i.multiply(Z),a.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/Z.x),i.x=a.x*Z.x,V.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/Z.y),i.y=a.y*Z.y,V.mapSize.y=a.y)),V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Di){if(G.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new tn(i.x,i.y,{format:gi,type:En,minFilter:Et,magFilter:Et,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new zi(i.x,i.y,on),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Tn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else{G.isPointLight?(V.map=new _l(i.x),V.map.depthTexture=new oh(i.x,un)):(V.map=new tn(i.x,i.y),V.map.depthTexture=new zi(i.x,i.y,un)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Tn;const oe=s.state.buffers.depth.getReversed();this.type===fs?(V.map.depthTexture.compareFunction=oe?pr:fr,V.map.depthTexture.minFilter=Et,V.map.depthTexture.magFilter=Et):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt)}V.camera.updateProjectionMatrix()}const ue=V.map.isWebGLCubeRenderTarget?6:1;for(let oe=0;oe<ue;oe++){if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,oe),s.clear();else{oe===0&&(s.setRenderTarget(V.map),s.clear());const de=V.getViewport(oe);r.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),O.viewport(r)}if(G.isPointLight){const de=V.camera,Oe=V.matrix,Ue=G.distance||de.far;Ue!==de.far&&(de.far=Ue,de.updateProjectionMatrix()),Pi.setFromMatrixPosition(G.matrixWorld),de.position.copy(Pi),ra.copy(de.position),ra.add(Zp[oe]),de.up.copy(Jp[oe]),de.lookAt(ra),de.updateMatrixWorld(),Oe.makeTranslation(-Pi.x,-Pi.y,-Pi.z),Co.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Co,de.coordinateSystem,de.reversedDepth)}else V.updateMatrices(G);n=V.getFrustum(),y(R,L,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&E(V,L),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(x,T,P)};function E(A,R){const L=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new tn(i.x,i.y,{format:gi,type:En})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,L,p,v,null)}function S(A,R,L,x){let T=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)T=P;else if(T=L.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=T.uuid,B=R.uuid;let X=c[O];X===void 0&&(X={},c[O]=X);let W=X[B];W===void 0&&(W=T.clone(),X[B]=W,R.addEventListener("dispose",b)),T=W}if(T.visible=R.visible,T.wireframe=R.wireframe,x===Di?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=s.properties.get(T);O.light=L}return T}function y(A,R,L,x,T){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const B=e.update(A),X=A.material;if(Array.isArray(X)){const W=B.groups;for(let G=0,V=W.length;G<V;G++){const Z=W[G],ue=X[Z.materialIndex];if(ue&&ue.visible){const oe=S(A,ue,x,T);A.onBeforeShadow(s,A,R,L,B,oe,Z),s.renderBufferDirect(L,null,B,oe,A,Z),A.onAfterShadow(s,A,R,L,B,oe,Z)}}}else if(X.visible){const W=S(A,X,x,T);A.onBeforeShadow(s,A,R,L,B,W,null),s.renderBufferDirect(L,null,B,W,A,null),A.onAfterShadow(s,A,R,L,B,W,null)}}const O=A.children;for(let B=0,X=O.length;B<X;B++)y(O[B],R,L,x,T)}function b(A){A.target.removeEventListener("dispose",b);for(const L in c){const x=c[L],T=A.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}const em={[ua]:da,[fa]:ga,[pa]:_a,[pi]:ma,[da]:ua,[ga]:fa,[_a]:pa,[ma]:pi};function tm(s,e){function t(){let D=!1;const he=new ft;let te=null;const fe=new ft(0,0,0,0);return{setMask:function(Q){te!==Q&&!D&&(s.colorMask(Q,Q,Q,Q),te=Q)},setLocked:function(Q){D=Q},setClear:function(Q,K,ne,Ce,st){st===!0&&(Q*=Ce,K*=Ce,ne*=Ce),he.set(Q,K,ne,Ce),fe.equals(he)===!1&&(s.clearColor(Q,K,ne,Ce),fe.copy(he))},reset:function(){D=!1,te=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,te=null,fe=null,Q=null;return{setReversed:function(K){if(he!==K){const ne=e.get("EXT_clip_control");K?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),he=K;const Ce=Q;Q=null,this.setClear(Ce)}},getReversed:function(){return he},setTest:function(K){K?J(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(K){te!==K&&!D&&(s.depthMask(K),te=K)},setFunc:function(K){if(he&&(K=em[K]),fe!==K){switch(K){case ua:s.depthFunc(s.NEVER);break;case da:s.depthFunc(s.ALWAYS);break;case fa:s.depthFunc(s.LESS);break;case pi:s.depthFunc(s.LEQUAL);break;case pa:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case _a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=K}},setLocked:function(K){D=K},setClear:function(K){Q!==K&&(he&&(K=1-K),s.clearDepth(K),Q=K)},reset:function(){D=!1,te=null,fe=null,Q=null,he=!1}}}function i(){let D=!1,he=null,te=null,fe=null,Q=null,K=null,ne=null,Ce=null,st=null;return{setTest:function(Ze){D||(Ze?J(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(Ze){he!==Ze&&!D&&(s.stencilMask(Ze),he=Ze)},setFunc:function(Ze,sn,fn){(te!==Ze||fe!==sn||Q!==fn)&&(s.stencilFunc(Ze,sn,fn),te=Ze,fe=sn,Q=fn)},setOp:function(Ze,sn,fn){(K!==Ze||ne!==sn||Ce!==fn)&&(s.stencilOp(Ze,sn,fn),K=Ze,ne=sn,Ce=fn)},setLocked:function(Ze){D=Ze},setClear:function(Ze){st!==Ze&&(s.clearStencil(Ze),st=Ze)},reset:function(){D=!1,he=null,te=null,fe=null,Q=null,K=null,ne=null,Ce=null,st=null}}}const a=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,E=null,S=null,y=null,b=null,A=null,R=new Ve(0,0,0),L=0,x=!1,T=null,P=null,O=null,B=null,X=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,V=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=V>=2);let ue=null,oe={};const de=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),Ue=new ft().fromArray(de),lt=new ft().fromArray(Oe);function rt(D,he,te,fe){const Q=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<te;ne++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(he+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return K}const Y={};Y[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),J(s.DEPTH_TEST),r.setFunc(pi),Ne(!1),gt(Dr),J(s.CULL_FACE),je(Mn);function J(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ie(D,he){return u[D]!==he?(s.bindFramebuffer(D,he),u[D]=he,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function ve(D,he){let te=p,fe=!1;if(D){te=f.get(he),te===void 0&&(te=[],f.set(he,te));const Q=D.textures;if(te.length!==Q.length||te[0]!==s.COLOR_ATTACHMENT0){for(let K=0,ne=Q.length;K<ne;K++)te[K]=s.COLOR_ATTACHMENT0+K;te.length=Q.length,fe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,fe=!0);fe&&s.drawBuffers(te)}function We(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const St={[Gn]:s.FUNC_ADD,[zl]:s.FUNC_SUBTRACT,[Vl]:s.FUNC_REVERSE_SUBTRACT};St[Gl]=s.MIN,St[Hl]=s.MAX;const Ge={[Wl]:s.ZERO,[Xl]:s.ONE,[ql]:s.SRC_COLOR,[ca]:s.SRC_ALPHA,[Jl]:s.SRC_ALPHA_SATURATE,[jl]:s.DST_COLOR,[Kl]:s.DST_ALPHA,[Yl]:s.ONE_MINUS_SRC_COLOR,[ha]:s.ONE_MINUS_SRC_ALPHA,[Zl]:s.ONE_MINUS_DST_COLOR,[$l]:s.ONE_MINUS_DST_ALPHA,[Ql]:s.CONSTANT_COLOR,[ec]:s.ONE_MINUS_CONSTANT_COLOR,[tc]:s.CONSTANT_ALPHA,[nc]:s.ONE_MINUS_CONSTANT_ALPHA};function je(D,he,te,fe,Q,K,ne,Ce,st,Ze){if(D===Mn){v===!0&&(me(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),D!==kl){if(D!==m||Ze!==x){if((d!==Gn||y!==Gn)&&(s.blendEquation(s.FUNC_ADD),d=Gn,y=Gn),Ze)switch(D){case di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case la:s.blendFunc(s.ONE,s.ONE);break;case Lr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ur:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case la:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lr:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ur:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}E=null,S=null,b=null,A=null,R.set(0,0,0),L=0,m=D,x=Ze}return}Q=Q||he,K=K||te,ne=ne||fe,(he!==d||Q!==y)&&(s.blendEquationSeparate(St[he],St[Q]),d=he,y=Q),(te!==E||fe!==S||K!==b||ne!==A)&&(s.blendFuncSeparate(Ge[te],Ge[fe],Ge[K],Ge[ne]),E=te,S=fe,b=K,A=ne),(Ce.equals(R)===!1||st!==L)&&(s.blendColor(Ce.r,Ce.g,Ce.b,st),R.copy(Ce),L=st),m=D,x=!1}function tt(D,he){D.side===dt?me(s.CULL_FACE):J(s.CULL_FACE);let te=D.side===Ft;he&&(te=!te),Ne(te),D.blending===di&&D.transparent===!1?je(Mn):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){T!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),T=D)}function gt(D){D!==Ol?(J(s.CULL_FACE),D!==P&&(D===Dr?s.cullFace(s.BACK):D===Bl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),P=D}function C(D){D!==O&&(G&&s.lineWidth(D),O=D)}function _t(D,he,te){D?(J(s.POLYGON_OFFSET_FILL),(B!==he||X!==te)&&(s.polygonOffset(he,te),B=he,X=te)):me(s.POLYGON_OFFSET_FILL)}function Ke(D){D?J(s.SCISSOR_TEST):me(s.SCISSOR_TEST)}function it(D){D===void 0&&(D=s.TEXTURE0+W-1),ue!==D&&(s.activeTexture(D),ue=D)}function Me(D,he,te){te===void 0&&(ue===null?te=s.TEXTURE0+W-1:te=ue);let fe=oe[te];fe===void 0&&(fe={type:void 0,texture:void 0},oe[te]=fe),(fe.type!==D||fe.texture!==he)&&(ue!==te&&(s.activeTexture(te),ue=te),s.bindTexture(D,he||Y[D]),fe.type=D,fe.texture=he)}function w(){const D=oe[ue];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function $(){try{s.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function H(){try{s.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function ye(){try{s.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function ie(){try{s.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function xe(){try{s.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Ae(){try{s.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function ee(){try{s.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function ae(D){Ue.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ue.copy(D))}function _e(D){lt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),lt.copy(D))}function Se(D,he){let te=c.get(he);te===void 0&&(te=new WeakMap,c.set(he,te));let fe=te.get(D);fe===void 0&&(fe=s.getUniformBlockIndex(he,D.name),te.set(D,fe))}function se(D,he){const fe=c.get(he).get(D);l.get(he)!==fe&&(s.uniformBlockBinding(he,fe,D.__bindingPointIndex),l.set(he,fe))}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,oe={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,E=null,S=null,y=null,b=null,A=null,R=new Ve(0,0,0),L=0,x=!1,T=null,P=null,O=null,B=null,X=null,Ue.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:J,disable:me,bindFramebuffer:Ie,drawBuffers:ve,useProgram:We,setBlending:je,setMaterial:tt,setFlipSided:Ne,setCullFace:gt,setLineWidth:C,setPolygonOffset:_t,setScissorTest:Ke,activeTexture:it,bindTexture:Me,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:Ae,texImage3D:ee,updateUBOMapping:Se,uniformBlockBinding:se,texStorage2D:ie,texStorage3D:xe,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:H,compressedTexSubImage3D:ye,scissor:ae,viewport:_e,reset:Fe}}function nm(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):Ss("canvas")}function v(w,_,U){let q=1;const $=Me(w);if(($.width>U||$.height>U)&&(q=U/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const H=Math.floor(q*$.width),ye=Math.floor(q*$.height);u===void 0&&(u=g(H,ye));const ie=_?g(H,ye):u;return ie.width=H,ie.height=ye,ie.getContext("2d").drawImage(w,0,0,H,ye),Re("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+ye+")."),ie}else return"data"in w&&Re("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){s.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(w,_,U,q,$=!1){if(w!==null){if(s[w]!==void 0)return s[w];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let H=_;if(_===s.RED&&(U===s.FLOAT&&(H=s.R32F),U===s.HALF_FLOAT&&(H=s.R16F),U===s.UNSIGNED_BYTE&&(H=s.R8)),_===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(H=s.R8UI),U===s.UNSIGNED_SHORT&&(H=s.R16UI),U===s.UNSIGNED_INT&&(H=s.R32UI),U===s.BYTE&&(H=s.R8I),U===s.SHORT&&(H=s.R16I),U===s.INT&&(H=s.R32I)),_===s.RG&&(U===s.FLOAT&&(H=s.RG32F),U===s.HALF_FLOAT&&(H=s.RG16F),U===s.UNSIGNED_BYTE&&(H=s.RG8)),_===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(H=s.RG8UI),U===s.UNSIGNED_SHORT&&(H=s.RG16UI),U===s.UNSIGNED_INT&&(H=s.RG32UI),U===s.BYTE&&(H=s.RG8I),U===s.SHORT&&(H=s.RG16I),U===s.INT&&(H=s.RG32I)),_===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(H=s.RGB8UI),U===s.UNSIGNED_SHORT&&(H=s.RGB16UI),U===s.UNSIGNED_INT&&(H=s.RGB32UI),U===s.BYTE&&(H=s.RGB8I),U===s.SHORT&&(H=s.RGB16I),U===s.INT&&(H=s.RGB32I)),_===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),U===s.UNSIGNED_INT&&(H=s.RGBA32UI),U===s.BYTE&&(H=s.RGBA8I),U===s.SHORT&&(H=s.RGBA16I),U===s.INT&&(H=s.RGBA32I)),_===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),_===s.RGBA){const ye=$?xs:He.getTransfer(q);U===s.FLOAT&&(H=s.RGBA32F),U===s.HALF_FLOAT&&(H=s.RGBA16F),U===s.UNSIGNED_BYTE&&(H=ye===Qe?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(w,_){let U;return w?_===null||_===un||_===Bi?U=s.DEPTH24_STENCIL8:_===on?U=s.DEPTH32F_STENCIL8:_===Oi&&(U=s.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===un||_===Bi?U=s.DEPTH_COMPONENT24:_===on?U=s.DEPTH_COMPONENT32F:_===Oi&&(U=s.DEPTH_COMPONENT16),U}function b(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tt&&w.minFilter!==Et?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){const _=w.target;_.removeEventListener("dispose",A),L(_),_.isVideoTexture&&h.delete(_)}function R(w){const _=w.target;_.removeEventListener("dispose",R),T(_)}function L(w){const _=n.get(w);if(_.__webglInit===void 0)return;const U=w.source,q=f.get(U);if(q){const $=q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&x(w),Object.keys(q).length===0&&f.delete(U)}n.remove(w)}function x(w){const _=n.get(w);s.deleteTexture(_.__webglTexture);const U=w.source,q=f.get(U);delete q[_.__cacheKey],r.memory.textures--}function T(w){const _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let $=0;$<_.__webglFramebuffer[q].length;$++)s.deleteFramebuffer(_.__webglFramebuffer[q][$]);else s.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)s.deleteFramebuffer(_.__webglFramebuffer[q]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const U=w.textures;for(let q=0,$=U.length;q<$;q++){const H=n.get(U[q]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(U[q])}n.remove(w)}let P=0;function O(){P=0}function B(){const w=P;return w>=i.maxTextures&&Re("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function X(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function W(w,_){const U=n.get(w);if(w.isVideoTexture&&Ke(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){const q=w.image;if(q===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(U,w,_);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+_)}function G(w,_){const U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Y(U,w,_);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+_)}function V(w,_){const U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Y(U,w,_);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+_)}function Z(w,_){const U=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&U.__version!==w.version){J(U,w,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+_)}const ue={[Ma]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},oe={[Tt]:s.NEAREST,[ac]:s.NEAREST_MIPMAP_NEAREST,[Xi]:s.NEAREST_MIPMAP_LINEAR,[Et]:s.LINEAR,[Is]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},de={[lc]:s.NEVER,[fc]:s.ALWAYS,[cc]:s.LESS,[fr]:s.LEQUAL,[hc]:s.EQUAL,[pr]:s.GEQUAL,[uc]:s.GREATER,[dc]:s.NOTEQUAL};function Oe(w,_){if(_.type===on&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Et||_.magFilter===Is||_.magFilter===Xi||_.magFilter===Xn||_.minFilter===Et||_.minFilter===Is||_.minFilter===Xi||_.minFilter===Xn)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ue[_.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ue[_.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ue[_.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,oe[_.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,de[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Tt||_.minFilter!==Xi&&_.minFilter!==Xn||_.type===on&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ue(w,_){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));const q=_.source;let $=f.get(q);$===void 0&&($={},f.set(q,$));const H=X(_);if(H!==w.__cacheKey){$[H]===void 0&&($[H]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,U=!0),$[H].usedTimes++;const ye=$[w.__cacheKey];ye!==void 0&&($[w.__cacheKey].usedTimes--,ye.usedTimes===0&&x(_)),w.__cacheKey=H,w.__webglTexture=$[H].texture}return U}function lt(w,_,U){return Math.floor(Math.floor(w/U)/_)}function rt(w,_,U,q){const H=w.updateRanges;if(H.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,U,q,_.data);else{H.sort((ee,ae)=>ee.start-ae.start);let ye=0;for(let ee=1;ee<H.length;ee++){const ae=H[ye],_e=H[ee],Se=ae.start+ae.count,se=lt(_e.start,_.width,4),Fe=lt(ae.start,_.width,4);_e.start<=Se+1&&se===Fe&&lt(_e.start+_e.count-1,_.width,4)===se?ae.count=Math.max(ae.count,_e.start+_e.count-ae.start):(++ye,H[ye]=_e)}H.length=ye+1;const ie=s.getParameter(s.UNPACK_ROW_LENGTH),xe=s.getParameter(s.UNPACK_SKIP_PIXELS),Ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ee=0,ae=H.length;ee<ae;ee++){const _e=H[ee],Se=Math.floor(_e.start/4),se=Math.ceil(_e.count/4),Fe=Se%_.width,D=Math.floor(Se/_.width),he=se,te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Fe,D,he,te,U,q,_.data)}w.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function Y(w,_,U){let q=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=s.TEXTURE_3D);const $=Ue(w,_),H=_.source;t.bindTexture(q,w.__webglTexture,s.TEXTURE0+U);const ye=n.get(H);if(H.version!==ye.__version||$===!0){t.activeTexture(s.TEXTURE0+U);const ie=He.getPrimaries(He.workingColorSpace),xe=_.colorSpace===In?null:He.getPrimaries(_.colorSpace),Ae=_.colorSpace===In||ie===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ee=v(_.image,!1,i.maxTextureSize);ee=it(_,ee);const ae=a.convert(_.format,_.colorSpace),_e=a.convert(_.type);let Se=S(_.internalFormat,ae,_e,_.colorSpace,_.isVideoTexture);Oe(q,_);let se;const Fe=_.mipmaps,D=_.isVideoTexture!==!0,he=ye.__version===void 0||$===!0,te=H.dataReady,fe=b(_,ee);if(_.isDepthTexture)Se=y(_.format===qn,_.type),he&&(D?t.texStorage2D(s.TEXTURE_2D,1,Se,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Se,ee.width,ee.height,0,ae,_e,null));else if(_.isDataTexture)if(Fe.length>0){D&&he&&t.texStorage2D(s.TEXTURE_2D,fe,Se,Fe[0].width,Fe[0].height);for(let Q=0,K=Fe.length;Q<K;Q++)se=Fe[Q],D?te&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,se.width,se.height,ae,_e,se.data):t.texImage2D(s.TEXTURE_2D,Q,Se,se.width,se.height,0,ae,_e,se.data);_.generateMipmaps=!1}else D?(he&&t.texStorage2D(s.TEXTURE_2D,fe,Se,ee.width,ee.height),te&&rt(_,ee,ae,_e)):t.texImage2D(s.TEXTURE_2D,0,Se,ee.width,ee.height,0,ae,_e,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,Fe[0].width,Fe[0].height,ee.depth);for(let Q=0,K=Fe.length;Q<K;Q++)if(se=Fe[Q],_.format!==Kt)if(ae!==null)if(D){if(te)if(_.layerUpdates.size>0){const ne=ao(se.width,se.height,_.format,_.type);for(const Ce of _.layerUpdates){const st=se.data.subarray(Ce*ne/se.data.BYTES_PER_ELEMENT,(Ce+1)*ne/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Ce,se.width,se.height,1,ae,st)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,ae,se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,ee.depth,0,se.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,ae,_e,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,ee.depth,0,ae,_e,se.data)}else{D&&he&&t.texStorage2D(s.TEXTURE_2D,fe,Se,Fe[0].width,Fe[0].height);for(let Q=0,K=Fe.length;Q<K;Q++)se=Fe[Q],_.format!==Kt?ae!==null?D?te&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,se.width,se.height,ae,se.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Se,se.width,se.height,0,se.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?te&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,se.width,se.height,ae,_e,se.data):t.texImage2D(s.TEXTURE_2D,Q,Se,se.width,se.height,0,ae,_e,se.data)}else if(_.isDataArrayTexture)if(D){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,ee.width,ee.height,ee.depth),te)if(_.layerUpdates.size>0){const Q=ao(ee.width,ee.height,_.format,_.type);for(const K of _.layerUpdates){const ne=ee.data.subarray(K*Q/ee.data.BYTES_PER_ELEMENT,(K+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,ae,_e,ne)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ae,_e,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,ee.width,ee.height,ee.depth,0,ae,_e,ee.data);else if(_.isData3DTexture)D?(he&&t.texStorage3D(s.TEXTURE_3D,fe,Se,ee.width,ee.height,ee.depth),te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ae,_e,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Se,ee.width,ee.height,ee.depth,0,ae,_e,ee.data);else if(_.isFramebufferTexture){if(he)if(D)t.texStorage2D(s.TEXTURE_2D,fe,Se,ee.width,ee.height);else{let Q=ee.width,K=ee.height;for(let ne=0;ne<fe;ne++)t.texImage2D(s.TEXTURE_2D,ne,Se,Q,K,0,ae,_e,null),Q>>=1,K>>=1}}else if(Fe.length>0){if(D&&he){const Q=Me(Fe[0]);t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height)}for(let Q=0,K=Fe.length;Q<K;Q++)se=Fe[Q],D?te&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ae,_e,se):t.texImage2D(s.TEXTURE_2D,Q,Se,ae,_e,se);_.generateMipmaps=!1}else if(D){if(he){const Q=Me(ee);t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height)}te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,_e,ee)}else t.texImage2D(s.TEXTURE_2D,0,Se,ae,_e,ee);m(_)&&d(q),ye.__version=H.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function J(w,_,U){if(_.image.length!==6)return;const q=Ue(w,_),$=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+U);const H=n.get($);if($.version!==H.__version||q===!0){t.activeTexture(s.TEXTURE0+U);const ye=He.getPrimaries(He.workingColorSpace),ie=_.colorSpace===In?null:He.getPrimaries(_.colorSpace),xe=_.colorSpace===In||ye===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ae=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let K=0;K<6;K++)!Ae&&!ee?ae[K]=v(_.image[K],!0,i.maxCubemapSize):ae[K]=ee?_.image[K].image:_.image[K],ae[K]=it(_,ae[K]);const _e=ae[0],Se=a.convert(_.format,_.colorSpace),se=a.convert(_.type),Fe=S(_.internalFormat,Se,se,_.colorSpace),D=_.isVideoTexture!==!0,he=H.__version===void 0||q===!0,te=$.dataReady;let fe=b(_,_e);Oe(s.TEXTURE_CUBE_MAP,_);let Q;if(Ae){D&&he&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Fe,_e.width,_e.height);for(let K=0;K<6;K++){Q=ae[K].mipmaps;for(let ne=0;ne<Q.length;ne++){const Ce=Q[ne];_.format!==Kt?Se!==null?D?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,Fe,Ce.width,Ce.height,0,Ce.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,0,0,Ce.width,Ce.height,Se,se,Ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,Fe,Ce.width,Ce.height,0,Se,se,Ce.data)}}}else{if(Q=_.mipmaps,D&&he){Q.length>0&&fe++;const K=Me(ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Fe,K.width,K.height)}for(let K=0;K<6;K++)if(ee){D?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ae[K].width,ae[K].height,Se,se,ae[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Fe,ae[K].width,ae[K].height,0,Se,se,ae[K].data);for(let ne=0;ne<Q.length;ne++){const st=Q[ne].image[K].image;D?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,0,0,st.width,st.height,Se,se,st.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,Fe,st.width,st.height,0,Se,se,st.data)}}else{D?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,se,ae[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Fe,Se,se,ae[K]);for(let ne=0;ne<Q.length;ne++){const Ce=Q[ne];D?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,0,0,Se,se,Ce.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,Fe,Se,se,Ce.image[K])}}}m(_)&&d(s.TEXTURE_CUBE_MAP),H.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function me(w,_,U,q,$,H){const ye=a.convert(U.format,U.colorSpace),ie=a.convert(U.type),xe=S(U.internalFormat,ye,ie,U.colorSpace),Ae=n.get(_),ee=n.get(U);if(ee.__renderTarget=_,!Ae.__hasExternalTextures){const ae=Math.max(1,_.width>>H),_e=Math.max(1,_.height>>H);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,H,xe,ae,_e,_.depth,0,ye,ie,null):t.texImage2D($,H,xe,ae,_e,0,ye,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),_t(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,$,ee.__webglTexture,0,C(_)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,$,ee.__webglTexture,H),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(w,_,U){if(s.bindRenderbuffer(s.RENDERBUFFER,w),_.depthBuffer){const q=_.depthTexture,$=q&&q.isDepthTexture?q.type:null,H=y(_.stencilBuffer,$),ye=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(_),H,_.width,_.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(_),H,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,H,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,w)}else{const q=_.textures;for(let $=0;$<q.length;$++){const H=q[$],ye=a.convert(H.format,H.colorSpace),ie=a.convert(H.type),xe=S(H.internalFormat,ye,ie,H.colorSpace);_t(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(_),xe,_.width,_.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(_),xe,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,xe,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(w,_,U){const q=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(_.depthTexture);if($.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q){if($.__webglInit===void 0&&($.__webglInit=!0,_.depthTexture.addEventListener("dispose",A)),$.__webglTexture===void 0){$.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,_.depthTexture);const Ae=a.convert(_.depthTexture.format),ee=a.convert(_.depthTexture.type);let ae;_.depthTexture.format===Tn?ae=s.DEPTH_COMPONENT24:_.depthTexture.format===qn&&(ae=s.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ae,_.width,_.height,0,Ae,ee,null)}}else W(_.depthTexture,0);const H=$.__webglTexture,ye=C(_),ie=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+U:s.TEXTURE_2D,xe=_.depthTexture.format===qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Tn)_t(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ie,H,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ie,H,0);else if(_.depthTexture.format===qn)_t(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ie,H,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ie,H,0);else throw new Error("Unknown depthTexture format")}function We(w){const _=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){const $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let q=0;q<6;q++)ve(_.__webglFramebuffer[q],w,q);else{const q=w.texture.mipmaps;q&&q.length>0?ve(_.__webglFramebuffer[0],w,0):ve(_.__webglFramebuffer,w,0)}else if(U){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=s.createRenderbuffer(),Ie(_.__webglDepthbuffer[q],w,!1);else{const $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}else{const q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Ie(_.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function St(w,_,U){const q=n.get(w);_!==void 0&&me(q.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&We(w)}function Ge(w){const _=w.texture,U=n.get(w),q=n.get(_);w.addEventListener("dispose",R);const $=w.textures,H=w.isWebGLCubeRenderTarget===!0,ye=$.length>1;if(ye||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=_.version,r.memory.textures++),H){U.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[ie]=[];for(let xe=0;xe<_.mipmaps.length;xe++)U.__webglFramebuffer[ie][xe]=s.createFramebuffer()}else U.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)U.__webglFramebuffer[ie]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ie=0,xe=$.length;ie<xe;ie++){const Ae=n.get($[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),r.memory.textures++)}if(w.samples>0&&_t(w)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){const xe=$[ie];U.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[ie]);const Ae=a.convert(xe.format,xe.colorSpace),ee=a.convert(xe.type),ae=S(xe.internalFormat,Ae,ee,xe.colorSpace,w.isXRRenderTarget===!0),_e=C(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ae,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,U.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(U.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)me(U.__webglFramebuffer[ie][xe],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe);else me(U.__webglFramebuffer[ie],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ie=0,xe=$.length;ie<xe;ie++){const Ae=$[ie],ee=n.get(Ae);let ae=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,ee.__webglTexture),Oe(ae,Ae),me(U.__webglFramebuffer,w,Ae,s.COLOR_ATTACHMENT0+ie,ae,0),m(Ae)&&d(ae)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Oe(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)me(U.__webglFramebuffer[xe],w,_,s.COLOR_ATTACHMENT0,ie,xe);else me(U.__webglFramebuffer,w,_,s.COLOR_ATTACHMENT0,ie,0);m(_)&&d(ie),t.unbindTexture()}w.depthBuffer&&We(w)}function je(w){const _=w.textures;for(let U=0,q=_.length;U<q;U++){const $=_[U];if(m($)){const H=E(w),ye=n.get($).__webglTexture;t.bindTexture(H,ye),d(H),t.unbindTexture()}}}const tt=[],Ne=[];function gt(w){if(w.samples>0){if(_t(w)===!1){const _=w.textures,U=w.width,q=w.height;let $=s.COLOR_BUFFER_BIT;const H=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(w),ie=_.length>1;if(ie)for(let Ae=0;Ae<_.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const xe=w.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<_.length;Ae++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);const ee=n.get(_[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,U,q,0,0,U,q,$,s.NEAREST),l===!0&&(tt.length=0,Ne.length=0,tt.push(s.COLOR_ATTACHMENT0+Ae),w.depthBuffer&&w.resolveDepthBuffer===!1&&(tt.push(H),Ne.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<_.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);const ee=n.get(_[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function C(w){return Math.min(i.maxSamples,w.samples)}function _t(w){const _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(w){const _=r.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function it(w,_){const U=w.colorSpace,q=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==_i&&U!==In&&(He.getTransfer(U)===Qe?(q!==Kt||$!==Ht)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",U)),_}function Me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=Z,this.rebindTextures=St,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=me,this.useMultisampledRTT=_t,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function im(s,e){function t(n,i=In){let a;const r=He.getTransfer(i);if(n===Ht)return s.UNSIGNED_BYTE;if(n===lr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===il)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===el)return s.BYTE;if(n===tl)return s.SHORT;if(n===Oi)return s.UNSIGNED_SHORT;if(n===or)return s.INT;if(n===un)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===En)return s.HALF_FLOAT;if(n===sl)return s.ALPHA;if(n===al)return s.RGB;if(n===Kt)return s.RGBA;if(n===Tn)return s.DEPTH_COMPONENT;if(n===qn)return s.DEPTH_STENCIL;if(n===rl)return s.RED;if(n===hr)return s.RED_INTEGER;if(n===gi)return s.RG;if(n===ur)return s.RG_INTEGER;if(n===dr)return s.RGBA_INTEGER;if(n===ps||n===ms||n===gs||n===_s)if(r===Qe)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ps)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ps)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ms)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_s)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ea||n===Ta||n===ba)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ya)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===Da)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===wa||n===Aa)return r===Qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ra)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ca)return a.COMPRESSED_R11_EAC;if(n===Pa)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return a.COMPRESSED_RG11_EAC;if(n===Da)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===La)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return r===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ka||n===$a)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ya)return r===Qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Za||n===Ja||n===Qa)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===ja)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,am=`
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

}`;class rm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rt({vertexShader:sm,fragmentShader:am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class om extends Mi{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new rm,d={},E=t.getContextAttributes();let S=null,y=null;const b=[],A=[],R=new ke;let L=null;const x=new Nt;x.viewport=new ft;const T=new Nt;T.viewport=new ft;const P=[x,T],O=new mh;let B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=b[Y];return J===void 0&&(J=new Js,b[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=b[Y];return J===void 0&&(J=new Js,b[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=b[Y];return J===void 0&&(J=new Js,b[Y]=J),J.getHandSpace()};function W(Y){const J=A.indexOf(Y.inputSource);if(J===-1)return;const me=b[J];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||r),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<b.length;Y++){const J=A[Y];J!==null&&(A[Y]=null,b[Y].disconnect(J))}B=null,X=null,m.reset();for(const Y in d)delete d[Y];e.setRenderTarget(S),p=null,f=null,u=null,i=null,y=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,ve=null;E.depth&&(ve=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=E.stencil?qn:Tn,Ie=E.stencil?Bi:un);const We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(We),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:Kt,type:Ht,depthTexture:new zi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new tn(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let J=0;J<Y.removed.length;J++){const me=Y.removed[J],Ie=A.indexOf(me);Ie>=0&&(A[Ie]=null,b[Ie].disconnect(me))}for(let J=0;J<Y.added.length;J++){const me=Y.added[J];let Ie=A.indexOf(me);if(Ie===-1){for(let We=0;We<b.length;We++)if(We>=A.length){A.push(me),Ie=We;break}else if(A[We]===null){A[We]=me,Ie=We;break}if(Ie===-1)break}const ve=b[Ie];ve&&ve.connect(me)}}const Z=new I,ue=new I;function oe(Y,J,me){Z.setFromMatrixPosition(J.matrixWorld),ue.setFromMatrixPosition(me.matrixWorld);const Ie=Z.distanceTo(ue),ve=J.projectionMatrix.elements,We=me.projectionMatrix.elements,St=ve[14]/(ve[10]-1),Ge=ve[14]/(ve[10]+1),je=(ve[9]+1)/ve[5],tt=(ve[9]-1)/ve[5],Ne=(ve[8]-1)/ve[0],gt=(We[8]+1)/We[0],C=St*Ne,_t=St*gt,Ke=Ie/(-Ne+gt),it=Ke*-Ne;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(Ke),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Me=St+Ke,w=Ge+Ke,_=C-it,U=_t+(Ie-it),q=je*Ge/w*Me,$=tt*Ge/w*Me;Y.projectionMatrix.makePerspective(_,U,q,$,Me,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(me=m.depthFar)),O.near=T.near=x.near=J,O.far=T.far=x.far=me,(B!==O.near||X!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,X=O.far),O.layers.mask=Y.layers.mask|6,x.layers.mask=O.layers.mask&3,T.layers.mask=O.layers.mask&5;const Ie=Y.parent,ve=O.cameras;de(O,Ie);for(let We=0;We<ve.length;We++)de(ve[We],Ie);ve.length===2?oe(O,x,T):O.projectionMatrix.copy(x.projectionMatrix),Oe(Y,O,Ie)};function Oe(Y,J,me){me===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let Ue=null;function lt(Y,J){if(h=J.getViewerPose(c||r),g=J,h!==null){const me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ie=!1;me.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Ge=0;Ge<me.length;Ge++){const je=me[Ge];let tt=null;if(p!==null)tt=p.getViewport(je);else{const gt=u.getViewSubImage(f,je);tt=gt.viewport,Ge===0&&(e.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(y))}let Ne=P[Ge];Ne===void 0&&(Ne=new Nt,Ne.layers.enable(Ge),Ne.viewport=new ft,P[Ge]=Ne),Ne.matrix.fromArray(je.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(je.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(tt.x,tt.y,tt.width,tt.height),Ge===0&&(O.matrix.copy(Ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(Ne)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Ge=u.getDepthInformation(me[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ge=0;Ge<me.length;Ge++){const je=me[Ge].camera;if(je){let tt=d[je];tt||(tt=new xl,d[je]=tt);const Ne=u.getCameraImage(je);tt.sourceTexture=Ne}}}}for(let me=0;me<b.length;me++){const Ie=A[me],ve=b[me];Ie!==null&&ve!==void 0&&ve.update(Ie,J,c||r)}Ue&&Ue(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const rt=new yl;rt.setAnimationLoop(lt),this.setAnimationLoop=function(Y){Ue=Y},this.dispose=function(){}}}const zn=new nn,lm=new mt;function cm(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,pl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,E,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(m,d):d.isMeshToonMaterial?(a(m,d),u(m,d)):d.isMeshPhongMaterial?(a(m,d),h(m,d)):d.isMeshStandardMaterial?(a(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(a(m,d),g(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),v(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ft&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ft&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const E=e.get(d),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,zn.copy(y),zn.x*=-1,zn.y*=-1,zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),m.envMapRotation.value.setFromMatrix4(lm.makeRotationFromEuler(zn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ft&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hm(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const y=S.program;n.uniformBlockBinding(E,y)}function c(E,S){let y=i[E.id];y===void 0&&(g(E),y=h(E),i[E.id]=y,E.addEventListener("dispose",m));const b=S.program;n.updateUBOMapping(E,b);const A=e.render.frame;a[E.id]!==A&&(f(E),a[E.id]=A)}function h(E){const S=u();E.__bindingPointIndex=S;const y=s.createBuffer(),b=E.__size,A=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function u(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const S=i[E.id],y=E.uniforms,b=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,R=y.length;A<R;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,T=L.length;x<T;x++){const P=L[x];if(p(P,A,x,b)===!0){const O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let W=0;W<B.length;W++){const G=B[W],V=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,O+X,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,X),X+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(E,S,y,b){const A=E.value,R=S+"_"+y;if(b[R]===void 0)return typeof A=="number"||typeof A=="boolean"?b[R]=A:b[R]=A.clone(),!0;{const L=b[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return b[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(E){const S=E.uniforms;let y=0;const b=16;for(let R=0,L=S.length;R<L;R++){const x=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,P=x.length;T<P;T++){const O=x[T],B=Array.isArray(O.value)?O.value:[O.value];for(let X=0,W=B.length;X<W;X++){const G=B[X],V=v(G),Z=y%b,ue=Z%V.boundary,oe=Z+ue;y+=ue,oe!==0&&b-oe<V.storage&&(y+=b-oe),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=V.storage}}}const A=y%b;return A>0&&(y+=b-A),E.__size=y,E.__cache={},this}function v(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Re("WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete a[S.id]}function d(){for(const E in i)s.deleteBuffer(i[E]);r=[],i={},a={}}return{bind:l,update:c,dispose:d}}const um=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let an=null;function dm(){return an===null&&(an=new ih(um,16,16,gi,En),an.name="DFG_LUT",an.minFilter=Et,an.magFilter=Et,an.wrapS=xn,an.wrapT=xn,an.generateMipmaps=!1,an.needsUpdate=!0),an}class fm{constructor(e={}){const{canvas:t=pc(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ht}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const v=p,m=new Set([dr,ur,hr]),d=new Set([Ht,un,Oi,Bi,lr,cr]),E=new Uint32Array(4),S=new Int32Array(4);let y=null,b=null;const A=[],R=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Gt;let P=0,O=0,B=null,X=-1,W=null;const G=new ft,V=new ft;let Z=null;const ue=new Ve(0);let oe=0,de=t.width,Oe=t.height,Ue=1,lt=null,rt=null;const Y=new ft(0,0,de,Oe),J=new ft(0,0,de,Oe);let me=!1;const Ie=new xr;let ve=!1,We=!1;const St=new mt,Ge=new I,je=new ft,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function gt(){return B===null?Ue:1}let C=n;function _t(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ar}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),C===null){const N="webgl2";if(C=_t(N,M),C===null)throw _t(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw qe("WebGLRenderer: "+M.message),M}let Ke,it,Me,w,_,U,q,$,H,ye,ie,xe,Ae,ee,ae,_e,Se,se,Fe,D,he,te,fe,Q;function K(){Ke=new df(C),Ke.init(),te=new im(C,Ke),it=new nf(C,Ke,e,te),Me=new tm(C,Ke),it.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),w=new mf(C),_=new zp,U=new nm(C,Ke,Me,_,it,te,w),q=new af(x),$=new uf(x),H=new vh(C),fe=new ef(C,H),ye=new ff(C,H,w,fe),ie=new _f(C,ye,H,w),Fe=new gf(C,it,U),_e=new sf(_),xe=new kp(x,q,$,Ke,it,fe,_e),Ae=new cm(x,_),ee=new Gp,ae=new Kp(Ke),se=new Qd(x,q,$,Me,ie,g,l),Se=new Qp(x,ie,it),Q=new hm(C,w,it,Me),D=new tf(C,Ke,w),he=new pf(C,Ke,w),w.programs=xe.programs,x.capabilities=it,x.extensions=Ke,x.properties=_,x.renderLists=ee,x.shadowMap=Se,x.state=Me,x.info=w}K(),v!==Ht&&(L=new xf(v,t.width,t.height,i,a));const ne=new om(x,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=Ke.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ke.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(M){M!==void 0&&(Ue=M,this.setSize(de,Oe,!1))},this.getSize=function(M){return M.set(de,Oe)},this.setSize=function(M,N,z=!0){if(ne.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}de=M,Oe=N,t.width=Math.floor(M*Ue),t.height=Math.floor(N*Ue),z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(de*Ue,Oe*Ue).floor()},this.setDrawingBufferSize=function(M,N,z){de=M,Oe=N,Ue=z,t.width=Math.floor(M*z),t.height=Math.floor(N*z),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===Ht){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(G)},this.getViewport=function(M){return M.copy(Y)},this.setViewport=function(M,N,z,k){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,N,z,k),Me.viewport(G.copy(Y).multiplyScalar(Ue).round())},this.getScissor=function(M){return M.copy(J)},this.setScissor=function(M,N,z,k){M.isVector4?J.set(M.x,M.y,M.z,M.w):J.set(M,N,z,k),Me.scissor(V.copy(J).multiplyScalar(Ue).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){Me.setScissorTest(me=M)},this.setOpaqueSort=function(M){lt=M},this.setTransparentSort=function(M){rt=M},this.getClearColor=function(M){return M.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,z=!0){let k=0;if(M){let F=!1;if(B!==null){const re=B.texture.format;F=m.has(re)}if(F){const re=B.texture.type,pe=d.has(re),ce=se.getClearColor(),ge=se.getClearAlpha(),Ee=ce.r,we=ce.g,Te=ce.b;pe?(E[0]=Ee,E[1]=we,E[2]=Te,E[3]=ge,C.clearBufferuiv(C.COLOR,0,E)):(S[0]=Ee,S[1]=we,S[2]=Te,S[3]=ge,C.clearBufferiv(C.COLOR,0,S))}else k|=C.COLOR_BUFFER_BIT}N&&(k|=C.DEPTH_BUFFER_BIT),z&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),se.dispose(),ee.dispose(),ae.dispose(),_.dispose(),q.dispose(),$.dispose(),ie.dispose(),fe.dispose(),Q.dispose(),xe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",br),ne.removeEventListener("sessionend",wr),Ln.stop()};function Ce(M){M.preventDefault(),kr("WebGLRenderer: Context Lost."),T=!0}function st(){kr("WebGLRenderer: Context Restored."),T=!1;const M=w.autoReset,N=Se.enabled,z=Se.autoUpdate,k=Se.needsUpdate,F=Se.type;K(),w.autoReset=M,Se.enabled=N,Se.autoUpdate=z,Se.needsUpdate=k,Se.type=F}function Ze(M){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function sn(M){const N=M.target;N.removeEventListener("dispose",sn),fn(N)}function fn(M){Cl(M),_.remove(M)}function Cl(M){const N=_.get(M).programs;N!==void 0&&(N.forEach(function(z){xe.releaseProgram(z)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,z,k,F,re){N===null&&(N=tt);const pe=F.isMesh&&F.matrixWorld.determinant()<0,ce=Il(M,N,z,k,F);Me.setMaterial(k,pe);let ge=z.index,Ee=1;if(k.wireframe===!0){if(ge=ye.getWireframeAttribute(z),ge===void 0)return;Ee=2}const we=z.drawRange,Te=z.attributes.position;let Be=we.start*Ee,et=(we.start+we.count)*Ee;re!==null&&(Be=Math.max(Be,re.start*Ee),et=Math.min(et,(re.start+re.count)*Ee)),ge!==null?(Be=Math.max(Be,0),et=Math.min(et,ge.count)):Te!=null&&(Be=Math.max(Be,0),et=Math.min(et,Te.count));const ht=et-Be;if(ht<0||ht===1/0)return;fe.setup(F,k,ce,z,ge);let ut,nt=D;if(ge!==null&&(ut=H.get(ge),nt=he,nt.setIndex(ut)),F.isMesh)k.wireframe===!0?(Me.setLineWidth(k.wireframeLinewidth*gt()),nt.setMode(C.LINES)):nt.setMode(C.TRIANGLES);else if(F.isLine){let be=k.linewidth;be===void 0&&(be=1),Me.setLineWidth(be*gt()),F.isLineSegments?nt.setMode(C.LINES):F.isLineLoop?nt.setMode(C.LINE_LOOP):nt.setMode(C.LINE_STRIP)}else F.isPoints?nt.setMode(C.POINTS):F.isSprite&&nt.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ki("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const be=F._multiDrawStarts,Je=F._multiDrawCounts,Xe=F._multiDrawCount,Bt=ge?H.get(ge).bytesPerElement:1,$n=_.get(k).currentProgram.getUniforms();for(let kt=0;kt<Xe;kt++)$n.setValue(C,"_gl_DrawID",kt),nt.render(be[kt]/Bt,Je[kt])}else if(F.isInstancedMesh)nt.renderInstances(Be,ht,F.count);else if(z.isInstancedBufferGeometry){const be=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Je=Math.min(z.instanceCount,be);nt.renderInstances(Be,ht,Je)}else nt.render(Be,ht)};function Tr(M,N,z){M.transparent===!0&&M.side===dt&&M.forceSinglePass===!1?(M.side=Ft,M.needsUpdate=!0,Wi(M,N,z),M.side=yn,M.needsUpdate=!0,Wi(M,N,z),M.side=dt):Wi(M,N,z)}this.compile=function(M,N,z=null){z===null&&(z=M),b=ae.get(z),b.init(N),R.push(b),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(b.pushLight(F),F.castShadow&&b.pushShadow(F))}),M!==z&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(b.pushLight(F),F.castShadow&&b.pushShadow(F))}),b.setupLights();const k=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const re=F.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const ce=re[pe];Tr(ce,z,F),k.add(ce)}else Tr(re,z,F),k.add(re)}),b=R.pop(),k},this.compileAsync=function(M,N,z=null){const k=this.compile(M,N,z);return new Promise(F=>{function re(){if(k.forEach(function(pe){_.get(pe).currentProgram.isReady()&&k.delete(pe)}),k.size===0){F(M);return}setTimeout(re,10)}Ke.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Rs=null;function Pl(M){Rs&&Rs(M)}function br(){Ln.stop()}function wr(){Ln.start()}const Ln=new yl;Ln.setAnimationLoop(Pl),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(M){Rs=M,ne.setAnimationLoop(M),M===null?Ln.stop():Ln.start()},ne.addEventListener("sessionstart",br),ne.addEventListener("sessionend",wr),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;const z=ne.enabled===!0&&ne.isPresenting===!0,k=L!==null&&(B===null||z)&&L.begin(x,B);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,N,B),b=ae.get(M,R.length),b.init(N),R.push(b),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ie.setFromProjectionMatrix(St,ln,N.reversedDepth),We=this.localClippingEnabled,ve=_e.init(this.clippingPlanes,We),y=ee.get(M,A.length),y.init(),A.push(y),ne.enabled===!0&&ne.isPresenting===!0){const pe=x.xr.getDepthSensingMesh();pe!==null&&Cs(pe,N,-1/0,x.sortObjects)}Cs(M,N,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(lt,rt),Ne=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ne&&se.addToRenderList(y,M),this.info.render.frame++,ve===!0&&_e.beginShadows();const F=b.state.shadowsArray;if(Se.render(F,M,N),ve===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&L.hasRenderPass())===!1){const pe=y.opaque,ce=y.transmissive;if(b.setupLights(),N.isArrayCamera){const ge=N.cameras;if(ce.length>0)for(let Ee=0,we=ge.length;Ee<we;Ee++){const Te=ge[Ee];Rr(pe,ce,M,Te)}Ne&&se.render(M);for(let Ee=0,we=ge.length;Ee<we;Ee++){const Te=ge[Ee];Ar(y,M,Te,Te.viewport)}}else ce.length>0&&Rr(pe,ce,M,N),Ne&&se.render(M),Ar(y,M,N)}B!==null&&O===0&&(U.updateMultisampleRenderTarget(B),U.updateRenderTargetMipmap(B)),k&&L.end(x),M.isScene===!0&&M.onAfterRender(x,M,N),fe.resetDefaultState(),X=-1,W=null,R.pop(),R.length>0?(b=R[R.length-1],ve===!0&&_e.setGlobalState(x.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function Cs(M,N,z,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ie.intersectsSprite(M)){k&&je.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);const pe=ie.update(M),ce=M.material;ce.visible&&y.push(M,pe,ce,z,je.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ie.intersectsObject(M))){const pe=ie.update(M),ce=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),je.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),je.copy(pe.boundingSphere.center)),je.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(ce)){const ge=pe.groups;for(let Ee=0,we=ge.length;Ee<we;Ee++){const Te=ge[Ee],Be=ce[Te.materialIndex];Be&&Be.visible&&y.push(M,pe,Be,z,je.z,Te)}}else ce.visible&&y.push(M,pe,ce,z,je.z,null)}}const re=M.children;for(let pe=0,ce=re.length;pe<ce;pe++)Cs(re[pe],N,z,k)}function Ar(M,N,z,k){const{opaque:F,transmissive:re,transparent:pe}=M;b.setupLightsView(z),ve===!0&&_e.setGlobalState(x.clippingPlanes,z),k&&Me.viewport(G.copy(k)),F.length>0&&Hi(F,N,z),re.length>0&&Hi(re,N,z),pe.length>0&&Hi(pe,N,z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Rr(M,N,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){const Be=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new tn(1,1,{generateMipmaps:!0,type:Be?En:Ht,minFilter:Xn,samples:it.samples,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace})}const re=b.state.transmissionRenderTarget[k.id],pe=k.viewport||G;re.setSize(pe.z*x.transmissionResolutionScale,pe.w*x.transmissionResolutionScale);const ce=x.getRenderTarget(),ge=x.getActiveCubeFace(),Ee=x.getActiveMipmapLevel();x.setRenderTarget(re),x.getClearColor(ue),oe=x.getClearAlpha(),oe<1&&x.setClearColor(16777215,.5),x.clear(),Ne&&se.render(z);const we=x.toneMapping;x.toneMapping=cn;const Te=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),ve===!0&&_e.setGlobalState(x.clippingPlanes,k),Hi(M,z,k),U.updateMultisampleRenderTarget(re),U.updateRenderTargetMipmap(re),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let et=0,ht=N.length;et<ht;et++){const ut=N[et],{object:nt,geometry:be,material:Je,group:Xe}=ut;if(Je.side===dt&&nt.layers.test(k.layers)){const Bt=Je.side;Je.side=Ft,Je.needsUpdate=!0,Cr(nt,z,k,be,Je,Xe),Je.side=Bt,Je.needsUpdate=!0,Be=!0}}Be===!0&&(U.updateMultisampleRenderTarget(re),U.updateRenderTargetMipmap(re))}x.setRenderTarget(ce,ge,Ee),x.setClearColor(ue,oe),Te!==void 0&&(k.viewport=Te),x.toneMapping=we}function Hi(M,N,z){const k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,re=M.length;F<re;F++){const pe=M[F],{object:ce,geometry:ge,group:Ee}=pe;let we=pe.material;we.allowOverride===!0&&k!==null&&(we=k),ce.layers.test(z.layers)&&Cr(ce,N,z,ge,we,Ee)}}function Cr(M,N,z,k,F,re){M.onBeforeRender(x,N,z,k,F,re),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(x,N,z,k,M,re),F.transparent===!0&&F.side===dt&&F.forceSinglePass===!1?(F.side=Ft,F.needsUpdate=!0,x.renderBufferDirect(z,N,k,F,M,re),F.side=yn,F.needsUpdate=!0,x.renderBufferDirect(z,N,k,F,M,re),F.side=dt):x.renderBufferDirect(z,N,k,F,M,re),M.onAfterRender(x,N,z,k,F,re)}function Wi(M,N,z){N.isScene!==!0&&(N=tt);const k=_.get(M),F=b.state.lights,re=b.state.shadowsArray,pe=F.state.version,ce=xe.getParameters(M,F.state,re,N,z),ge=xe.getProgramCacheKey(ce);let Ee=k.programs;k.environment=M.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(M.isMeshStandardMaterial?$:q).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ee===void 0&&(M.addEventListener("dispose",sn),Ee=new Map,k.programs=Ee);let we=Ee.get(ge);if(we!==void 0){if(k.currentProgram===we&&k.lightsStateVersion===pe)return Ir(M,ce),we}else ce.uniforms=xe.getUniforms(M),M.onBeforeCompile(ce,x),we=xe.acquireProgram(ce,ge),Ee.set(ge,we),k.uniforms=ce.uniforms;const Te=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=_e.uniform),Ir(M,ce),k.needsLights=Ll(M),k.lightsStateVersion=pe,k.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=we,k.uniformsList=null,we}function Pr(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=vs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Ir(M,N){const z=_.get(M);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Il(M,N,z,k,F){N.isScene!==!0&&(N=tt),U.resetTextureUnits();const re=N.fog,pe=k.isMeshStandardMaterial?N.environment:null,ce=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:_i,ge=(k.isMeshStandardMaterial?$:q).get(k.envMap||pe),Ee=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,we=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!z.morphAttributes.position,Be=!!z.morphAttributes.normal,et=!!z.morphAttributes.color;let ht=cn;k.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ht=x.toneMapping);const ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=ut!==void 0?ut.length:0,be=_.get(k),Je=b.state.lights;if(ve===!0&&(We===!0||M!==W)){const Ct=M===W&&k.id===X;_e.setState(k,M,Ct)}let Xe=!1;k.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Je.state.version||be.outputColorSpace!==ce||F.isBatchedMesh&&be.batching===!1||!F.isBatchedMesh&&be.batching===!0||F.isBatchedMesh&&be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&be.instancing===!1||!F.isInstancedMesh&&be.instancing===!0||F.isSkinnedMesh&&be.skinning===!1||!F.isSkinnedMesh&&be.skinning===!0||F.isInstancedMesh&&be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&be.instancingMorph===!1&&F.morphTexture!==null||be.envMap!==ge||k.fog===!0&&be.fog!==re||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==_e.numPlanes||be.numIntersection!==_e.numIntersection)||be.vertexAlphas!==Ee||be.vertexTangents!==we||be.morphTargets!==Te||be.morphNormals!==Be||be.morphColors!==et||be.toneMapping!==ht||be.morphTargetsCount!==nt)&&(Xe=!0):(Xe=!0,be.__version=k.version);let Bt=be.currentProgram;Xe===!0&&(Bt=Wi(k,N,F));let $n=!1,kt=!1,Ti=!1;const at=Bt.getUniforms(),Lt=be.uniforms;if(Me.useProgram(Bt.program)&&($n=!0,kt=!0,Ti=!0),k.id!==X&&(X=k.id,kt=!0),$n||W!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),at.setValue(C,"projectionMatrix",M.projectionMatrix),at.setValue(C,"viewMatrix",M.matrixWorldInverse);const Ut=at.map.cameraPosition;Ut!==void 0&&Ut.setValue(C,Ge.setFromMatrixPosition(M.matrixWorld)),it.logarithmicDepthBuffer&&at.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&at.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,kt=!0,Ti=!0)}if(be.needsLights&&(Je.state.directionalShadowMap.length>0&&at.setValue(C,"directionalShadowMap",Je.state.directionalShadowMap,U),Je.state.spotShadowMap.length>0&&at.setValue(C,"spotShadowMap",Je.state.spotShadowMap,U),Je.state.pointShadowMap.length>0&&at.setValue(C,"pointShadowMap",Je.state.pointShadowMap,U)),F.isSkinnedMesh){at.setOptional(C,F,"bindMatrix"),at.setOptional(C,F,"bindMatrixInverse");const Ct=F.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),at.setValue(C,"boneTexture",Ct.boneTexture,U))}F.isBatchedMesh&&(at.setOptional(C,F,"batchingTexture"),at.setValue(C,"batchingTexture",F._matricesTexture,U),at.setOptional(C,F,"batchingIdTexture"),at.setValue(C,"batchingIdTexture",F._indirectTexture,U),at.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(C,"batchingColorTexture",F._colorsTexture,U));const Wt=z.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&Fe.update(F,z,Bt),(kt||be.receiveShadow!==F.receiveShadow)&&(be.receiveShadow=F.receiveShadow,at.setValue(C,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Lt.envMap.value=ge,Lt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Lt.envMapIntensity.value=N.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=dm()),kt&&(at.setValue(C,"toneMappingExposure",x.toneMappingExposure),be.needsLights&&Dl(Lt,Ti),re&&k.fog===!0&&Ae.refreshFogUniforms(Lt,re),Ae.refreshMaterialUniforms(Lt,k,Ue,Oe,b.state.transmissionRenderTarget[M.id]),vs.upload(C,Pr(be),Lt,U)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(vs.upload(C,Pr(be),Lt,U),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&at.setValue(C,"center",F.center),at.setValue(C,"modelViewMatrix",F.modelViewMatrix),at.setValue(C,"normalMatrix",F.normalMatrix),at.setValue(C,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Ct=k.uniformsGroups;for(let Ut=0,Ps=Ct.length;Ut<Ps;Ut++){const Un=Ct[Ut];Q.update(Un,Bt),Q.bind(Un,Bt)}}return Bt}function Dl(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Ll(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,N,z){const k=_.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),_.get(M.texture).__webglTexture=N,_.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const z=_.get(M);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Ul=C.createFramebuffer();this.setRenderTarget=function(M,N=0,z=0){B=M,P=N,O=z;let k=null,F=!1,re=!1;if(M){const ce=_.get(M);if(ce.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(C.FRAMEBUFFER,ce.__webglFramebuffer),G.copy(M.viewport),V.copy(M.scissor),Z=M.scissorTest,Me.viewport(G),Me.scissor(V),Me.setScissorTest(Z),X=-1;return}else if(ce.__webglFramebuffer===void 0)U.setupRenderTarget(M);else if(ce.__hasExternalTextures)U.rebindTextures(M,_.get(M.texture).__webglTexture,_.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const we=M.depthTexture;if(ce.__boundDepthTexture!==we){if(we!==null&&_.has(we)&&(M.width!==we.image.width||M.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(M)}}const ge=M.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(re=!0);const Ee=_.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?k=Ee[N][z]:k=Ee[N],F=!0):M.samples>0&&U.useMultisampledRTT(M)===!1?k=_.get(M).__webglMultisampledFramebuffer:Array.isArray(Ee)?k=Ee[z]:k=Ee,G.copy(M.viewport),V.copy(M.scissor),Z=M.scissorTest}else G.copy(Y).multiplyScalar(Ue).floor(),V.copy(J).multiplyScalar(Ue).floor(),Z=me;if(z!==0&&(k=Ul),Me.bindFramebuffer(C.FRAMEBUFFER,k)&&Me.drawBuffers(M,k),Me.viewport(G),Me.scissor(V),Me.setScissorTest(Z),F){const ce=_.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,z)}else if(re){const ce=N;for(let ge=0;ge<M.textures.length;ge++){const Ee=_.get(M.textures[ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ge,Ee.__webglTexture,z,ce)}}else if(M!==null&&z!==0){const ce=_.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ce.__webglTexture,z)}X=-1},this.readRenderTargetPixels=function(M,N,z,k,F,re,pe,ce=0){if(!(M&&M.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){Me.bindFramebuffer(C.FRAMEBUFFER,ge);try{const Ee=M.textures[ce],we=Ee.format,Te=Ee.type;if(!it.textureFormatReadable(we)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Te)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&z>=0&&z<=M.height-F&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ce),C.readPixels(N,z,k,F,te.convert(we),te.convert(Te),re))}finally{const Ee=B!==null?_.get(B).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(M,N,z,k,F,re,pe,ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if(N>=0&&N<=M.width-k&&z>=0&&z<=M.height-F){Me.bindFramebuffer(C.FRAMEBUFFER,ge);const Ee=M.textures[ce],we=Ee.format,Te=Ee.type;if(!it.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.bufferData(C.PIXEL_PACK_BUFFER,re.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ce),C.readPixels(N,z,k,F,te.convert(we),te.convert(Te),0);const et=B!==null?_.get(B).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,et);const ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await mc(C,ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,re),C.deleteBuffer(Be),C.deleteSync(ht),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,z=0){const k=Math.pow(2,-z),F=Math.floor(M.image.width*k),re=Math.floor(M.image.height*k),pe=N!==null?N.x:0,ce=N!==null?N.y:0;U.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,pe,ce,F,re),Me.unbindTexture()};const Nl=C.createFramebuffer(),Fl=C.createFramebuffer();this.copyTextureToTexture=function(M,N,z=null,k=null,F=0,re=null){re===null&&(F!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=F,F=0):re=0);let pe,ce,ge,Ee,we,Te,Be,et,ht;const ut=M.isCompressedTexture?M.mipmaps[re]:M.image;if(z!==null)pe=z.max.x-z.min.x,ce=z.max.y-z.min.y,ge=z.isBox3?z.max.z-z.min.z:1,Ee=z.min.x,we=z.min.y,Te=z.isBox3?z.min.z:0;else{const Wt=Math.pow(2,-F);pe=Math.floor(ut.width*Wt),ce=Math.floor(ut.height*Wt),M.isDataArrayTexture?ge=ut.depth:M.isData3DTexture?ge=Math.floor(ut.depth*Wt):ge=1,Ee=0,we=0,Te=0}k!==null?(Be=k.x,et=k.y,ht=k.z):(Be=0,et=0,ht=0);const nt=te.convert(N.format),be=te.convert(N.type);let Je;N.isData3DTexture?(U.setTexture3D(N,0),Je=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(U.setTexture2DArray(N,0),Je=C.TEXTURE_2D_ARRAY):(U.setTexture2D(N,0),Je=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const Xe=C.getParameter(C.UNPACK_ROW_LENGTH),Bt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),$n=C.getParameter(C.UNPACK_SKIP_PIXELS),kt=C.getParameter(C.UNPACK_SKIP_ROWS),Ti=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ut.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ee),C.pixelStorei(C.UNPACK_SKIP_ROWS,we),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const at=M.isDataArrayTexture||M.isData3DTexture,Lt=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const Wt=_.get(M),Ct=_.get(N),Ut=_.get(Wt.__renderTarget),Ps=_.get(Ct.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Ut.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let Un=0;Un<ge;Un++)at&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_.get(M).__webglTexture,F,Te+Un),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_.get(N).__webglTexture,re,ht+Un)),C.blitFramebuffer(Ee,we,pe,ce,Be,et,pe,ce,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||_.has(M)){const Wt=_.get(M),Ct=_.get(N);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Nl),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fl);for(let Ut=0;Ut<ge;Ut++)at?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,F,Te+Ut):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,F),Lt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.__webglTexture,re,ht+Ut):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ct.__webglTexture,re),F!==0?C.blitFramebuffer(Ee,we,pe,ce,Be,et,pe,ce,C.COLOR_BUFFER_BIT,C.NEAREST):Lt?C.copyTexSubImage3D(Je,re,Be,et,ht+Ut,Ee,we,pe,ce):C.copyTexSubImage2D(Je,re,Be,et,Ee,we,pe,ce);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Lt?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Je,re,Be,et,ht,pe,ce,ge,nt,be,ut.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Je,re,Be,et,ht,pe,ce,ge,nt,ut.data):C.texSubImage3D(Je,re,Be,et,ht,pe,ce,ge,nt,be,ut):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,re,Be,et,pe,ce,nt,be,ut.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,re,Be,et,ut.width,ut.height,nt,ut.data):C.texSubImage2D(C.TEXTURE_2D,re,Be,et,pe,ce,nt,be,ut);C.pixelStorei(C.UNPACK_ROW_LENGTH,Xe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$n),C.pixelStorei(C.UNPACK_SKIP_ROWS,kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ti),re===0&&N.generateMipmaps&&C.generateMipmap(Je),Me.unbindTexture()},this.initRenderTarget=function(M){_.get(M).__webglFramebuffer===void 0&&U.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?U.setTextureCube(M,0):M.isData3DTexture?U.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?U.setTexture2DArray(M,0):U.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){P=0,O=0,B=null,Me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}class pm{constructor(){this.renderer=new fm({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xo,this.renderer.toneMapping=rr,this.renderer.toneMappingExposure=1.2,this.renderer.outputColorSpace=Gt,document.body.insertBefore(this.renderer.domElement,document.body.firstChild),window.addEventListener("resize",()=>this.onResize())}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight)}render(e,t){this.renderer.render(e,t)}get domElement(){return this.renderer.domElement}get threeRenderer(){return this.renderer}}class mm{constructor(){this.camera=new Nt(70,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,1.6,0),this.bobTime=0,this.bobIntensity=0,this.baseFov=70,this.fearIntensity=0,window.addEventListener("resize",()=>this.onResize())}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}update(e,t,n){t?this.bobIntensity=Math.min(this.bobIntensity+e*3,1):this.bobIntensity=Math.max(this.bobIntensity-e*3,0),this.bobTime+=e*6*this.bobIntensity;const i=Math.sin(this.bobTime)*.03*this.bobIntensity;Math.cos(this.bobTime*.5)*.015*this.bobIntensity,this.camera.position.y=1.6+i,this.fearIntensity=Dc.lerp(this.fearIntensity,n,e*2),this.camera.fov=this.baseFov+this.fearIntensity*5+Math.sin(Date.now()*.003)*this.fearIntensity*2,this.camera.updateProjectionMatrix()}get threeCamera(){return this.camera}}class gm{constructor(){this.keys={},this.mouseMovement={x:0,y:0},this.isLocked=!1,this.pulsePressed=!1,this.interactPressed=!1,this.mouseDown=!1,window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&(e.preventDefault(),this.pulsePressed=!0),e.code==="KeyE"&&(this.interactPressed=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("mousedown",e=>{this.isLocked&&e.button===0&&(this.mouseDown=!0)}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseDown=!1)}),window.addEventListener("mousemove",e=>{this.isLocked&&(this.mouseMovement.x+=e.movementX,this.mouseMovement.y+=e.movementY)}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement!==null})}requestPointerLock(e){e.requestPointerLock()}consumeMouseMovement(){const e={x:this.mouseMovement.x,y:this.mouseMovement.y};return this.mouseMovement.x=0,this.mouseMovement.y=0,e}peekMouseMovement(){return{x:this.mouseMovement.x,y:this.mouseMovement.y}}consumePulse(){return this.pulsePressed?(this.pulsePressed=!1,!0):!1}consumeInteract(){return this.interactPressed?(this.interactPressed=!1,!0):!1}get forward(){return this.keys.KeyW||this.keys.ArrowUp}get backward(){return this.keys.KeyS||this.keys.ArrowDown}get left(){return this.keys.KeyA||this.keys.ArrowLeft}get right(){return this.keys.KeyD||this.keys.ArrowRight}get sprint(){return this.keys.ShiftLeft||this.keys.ShiftRight}get isMoving(){return this.forward||this.backward||this.left||this.right}}class _m{constructor(e,t){this.camera=e.threeCamera,this.input=t,this.position=new I(0,1.6,0),this.velocity=new I,this.euler=new nn(0,0,0,"YXZ"),this.moveSpeed=2.5,this.sprintSpeed=4,this.mouseSensitivity=.002,this.friction=8,this.radius=.3,this.colliders=[]}setColliders(e){this.colliders=e}update(e){const t=this.input.consumeMouseMovement();this.euler.setFromQuaternion(this.camera.quaternion),this.euler.y-=t.x*this.mouseSensitivity,this.euler.x-=t.y*this.mouseSensitivity,this.euler.x=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,this.euler.x)),this.camera.quaternion.setFromEuler(this.euler);const n=this.input.sprint?this.sprintSpeed:this.moveSpeed,i=new I,a=new I(0,0,-1).applyQuaternion(this.camera.quaternion);a.y=0,a.normalize();const r=new I(1,0,0).applyQuaternion(this.camera.quaternion);r.y=0,r.normalize(),this.input.forward&&i.add(a),this.input.backward&&i.sub(a),this.input.right&&i.add(r),this.input.left&&i.sub(r),i.length()>0&&(i.normalize(),this.velocity.x+=i.x*n*e*10,this.velocity.z+=i.z*n*e*10),this.velocity.x-=this.velocity.x*this.friction*e,this.velocity.z-=this.velocity.z*this.friction*e;const o=this.position.clone();if(o.x+=this.velocity.x*e,o.z+=this.velocity.z*e,!this.checkCollision(o))this.position.copy(o);else{const l=this.position.clone();l.x+=this.velocity.x*e,this.checkCollision(l)||(this.position.x=l.x);const c=this.position.clone();c.z+=this.velocity.z*e,this.checkCollision(c)||(this.position.z=c.z)}this.camera.position.x=this.position.x,this.camera.position.z=this.position.z}checkCollision(e){for(const t of this.colliders){const n=new I(Math.max(t.min.x,Math.min(e.x,t.max.x)),e.y,Math.max(t.min.z,Math.min(e.z,t.max.z)));if(e.distanceTo(n)<this.radius)return!0}return!1}}function qt(s,e={}){const t=new Ve(s||3355456);return new Pe({color:t,roughness:e.roughness||.9,metalness:e.metalness||.05,emissive:t.clone().multiplyScalar(.02),emissiveIntensity:.3,side:e.side||yn})}function nr(s){const e=new Ve(s);return new Pe({color:e,roughness:.6,metalness:.2,emissive:e.clone().multiplyScalar(.08),emissiveIntensity:1})}const ir={moss:{name:"Mossy Stone",wallColor:4876874,floorColor:3824186,ceilingColor:2771498,propColor:5929562,accentColor:6982218,fogColor:660746,fogDensity:.012,ambientColor:660746,ambientIntensity:.65,candleColor:16755268,candleIntensity:1.5},fire:{name:"Burning Temple",wallColor:6959136,floorColor:4859157,ceilingColor:3807754,propColor:9061680,accentColor:11162912,fogColor:1377536,fogDensity:.01,ambientColor:1378821,ambientIntensity:.7,candleColor:16733440,candleIntensity:2},void:{name:"The Void",wallColor:2759242,floorColor:1706554,ceilingColor:1051178,propColor:3811930,accentColor:5913226,fogColor:327696,fogDensity:.008,ambientColor:656661,ambientIntensity:.6,candleColor:8930559,candleIntensity:1.8}};function Al(s){return s<=3?"moss":s<=6?"fire":"void"}function vm(s){return ir[s]||ir.moss}class ui{constructor(e,t,n,i){this.x=e,this.z=t,this.w=n,this.h=i,this.left=null,this.right=null,this.room=null}split(e,t,n){if(e>=t||this.w<n*2||this.h<n*2){this.createRoom(n);return}if(this.w>this.h?!1:this.h>this.w?!0:Math.random()>.5){const a=this.z+n+Math.floor(Math.random()*(this.h-n*2));this.left=new ui(this.x,this.z,this.w,a-this.z),this.right=new ui(this.x,a,this.w,this.z+this.h-a)}else{const a=this.x+n+Math.floor(Math.random()*(this.w-n*2));this.left=new ui(this.x,this.z,a-this.x,this.h),this.right=new ui(a,this.z,this.x+this.w-a,this.h)}this.left.split(e+1,t,n),this.right.split(e+1,t,n)}createRoom(e){const t=Math.max(1,Math.floor((this.w-e)*.3)),n=Math.max(1,Math.floor((this.h-e)*.3)),i=e+Math.floor(Math.random()*t),a=e+Math.floor(Math.random()*n),r=this.x+Math.floor(Math.random()*Math.max(1,this.w-i)),o=this.z+Math.floor(Math.random()*Math.max(1,this.h-a));this.room={x:r,z:o,w:i,h:a}}getLeaves(){if(!this.left&&!this.right)return[this];let e=[];return this.left&&(e=e.concat(this.left.getLeaves())),this.right&&(e=e.concat(this.right.getLeaves())),e}getRoom(){if(this.room)return this.room;if(this.left){const e=this.left.getRoom();if(e)return e}if(this.right){const e=this.right.getRoom();if(e)return e}return null}}function sr(s,e,t){if(!s.left||!s.right)return;sr(s.left,e,t),sr(s.right,e,t);const n=s.left.getRoom(),i=s.right.getRoom();if(!n||!i)return;const a=Math.floor(n.x+n.w/2),r=Math.floor(n.z+n.h/2),o=Math.floor(i.x+i.w/2),l=Math.floor(i.z+i.h/2),c=2;Math.random()>.5?(Po(e,t,a,o,r,c),Io(e,t,o,r,l,c)):(Io(e,t,a,r,l,c),Po(e,t,a,o,l,c))}function Po(s,e,t,n,i,a){const r=Math.min(t,n),o=Math.max(t,n);for(let l=r;l<=o;l++)for(let c=0;c<a;c++){const h=(i+c)*e+l;h>=0&&h<s.length&&(s[h]=2)}}function Io(s,e,t,n,i,a){const r=Math.min(n,i),o=Math.max(n,i);for(let l=r;l<=o;l++)for(let c=0;c<a;c++){const h=l*e+(t+c);h>=0&&h<s.length&&(s[h]=2)}}const Do=["tatami","corridor","storage"];function xm(){return Do[Math.floor(Math.random()*Do.length)]}function Mm(s,e,t,n){const i=new pt,a=new j(new Ye(.2,.25,.8,6),n);a.position.y=.4,i.add(a);const r=new j(new ct(.18,6,6),n);r.position.y=.95,i.add(r);const o=new j(new dn(.22,.15,6),n);return o.position.y=1.15,i.add(o),i.position.set(e,0,t),s.add(i),i}function Sm(s,e,t,n){const i=new pt,a=new j(new $e(1.2,.3,.8),n);a.position.y=.15,i.add(a);const r=new j(new $e(.8,.5,.6),n);r.position.y=.55,r.rotation.z=.1,i.add(r);const o=new j(new $e(1,.1,.9),n);return o.position.y=.85,o.rotation.z=-.05,i.add(o),i.position.set(e,0,t),s.add(i),i}function Lo(s,e,t,n){const i=new pt;for(let a=0;a<4+Math.floor(Math.random()*4);a++){const r=.1+Math.random()*.2,o=new j(new $e(r,r*.6,r*.8),n);o.position.set((Math.random()-.5)*1.2,r*.3,(Math.random()-.5)*1.2),o.rotation.set(Math.random(),Math.random(),Math.random()),i.add(o)}return i.position.set(e,0,t),s.add(i),i}function ym(s,e,t,n){const i=new pt,a=new j(new $e(.4,.3,.6),n);a.position.set(0,.15,0),a.rotation.z=.3,i.add(a);const r=new j(new ct(.12,5,5),n);r.position.set(.25,.2,0),i.add(r);for(let o=0;o<3;o++){const l=new j(new Ye(.02,.02,.4,4),n);l.position.set((Math.random()-.5)*.6,.05,(Math.random()-.5)*.4),l.rotation.z=Math.random()*Math.PI,i.add(l)}return i.position.set(e,0,t),s.add(i),i}function Uo(s,e,t,n){const i=new pt,a=new j(new ct(.2,6,4,0,Math.PI*2,0,Math.PI*.6),n);a.position.y=.12,i.add(a);const r=new j(new Ye(.08,.15,.25,6),n);r.position.y=.35,i.add(r);for(let o=0;o<4;o++){const l=new j(new $e(.04,.08,.03),n),c=o/4*Math.PI*2;l.position.set(Math.cos(c)*.07,.5,Math.sin(c)*.07),l.rotation.z=(Math.random()-.5)*.5,i.add(l)}return i.position.set(e,0,t),s.add(i),i}function No(s,e,t,n){const i=new pt,a=new Pe({color:2760725,roughness:.95,metalness:0,emissive:657413,emissiveIntensity:.2,side:dt}),r=new j(new $t(.4,.8),a);r.position.y=2.2,i.add(r);const o=new Pe({color:5917232,roughness:.8}),l=new j(new Ye(.015,.015,.5,4),o);l.rotation.z=Math.PI/2,l.position.y=2.6,i.add(l);const c=new j(new Ye(.015,.015,.45,4),o);return c.rotation.z=Math.PI/2,c.position.y=1.8,i.add(c),i.position.set(e,0,t),s.add(i),i}function Fo(s,e,t){const n=new pt,i=new Pe({color:14540236,roughness:.95,metalness:0,side:dt}),a=4+Math.floor(Math.random()*3);for(let r=0;r<a;r++){const o=new j(new $t(.18,.25),i);o.position.set((Math.random()-.5)*1,.02,(Math.random()-.5)*1),o.rotation.x=-Math.PI/2,o.rotation.z=Math.random()*Math.PI,n.add(o)}return n.position.set(e,0,t),s.add(n),n}function Em(s,e,t,n){const i=new pt,a=new Pe({color:6967344,roughness:.9,metalness:0}),r=new j(new $e(.6,.5,.6),a);r.position.y=.25,r.castShadow=!0,i.add(r);const o=new Pe({color:5914656,roughness:.95}),l=new j(new $e(.62,.06,.06),o);l.position.set(0,.25,-.31),i.add(l);const c=new j(new $e(.06,.52,.06),o);return c.position.set(0,.25,-.31),i.add(c),i.position.set(e,0,t),s.add(i),i}function Tm(s,e,t,n){const i=new pt,a=new Pe({color:5915952,roughness:.85,metalness:.05}),r=new j(new Ye(.25,.3,.7,8),a);r.position.y=.35,r.castShadow=!0,i.add(r);const o=new Pe({color:6710886,metalness:.6,roughness:.4});for(const l of[.15,.35,.55]){const c=new j(new yi(.27,.012,4,12),o);c.position.y=l,c.rotation.x=Math.PI/2,i.add(c)}return i.position.set(e,0,t),s.add(i),i}function bm(s,e,t){const n=new pt;n.userData.isSaveShrine=!0;const i=new Pe({color:14535816,roughness:.4,metalness:.3,emissive:16763972,emissiveIntensity:.8}),a=new j(new Ye(.6,.7,.3,8),i);a.position.y=.15,n.add(a);const r=new j(new Ye(.2,.3,1.2,6),i);r.position.y=.9,n.add(r);const o=new j(new ct(.22,8,8),i);o.position.y=1.6,n.add(o);const l=new Pe({color:16768358,emissive:16755200,emissiveIntensity:2,transparent:!0,opacity:.6}),c=new j(new yi(.35,.03,8,24),l);c.position.y=1.7,n.add(c);const h=new Sl(16763972,3,12,1.5);return h.position.y=1.5,n.add(h),n.position.set(e,0,t),s.add(n),n}class wm{constructor(e){this.scene=e,this.meshes=[],this.colliders=[],this.materials=[],this.rooms=[],this.spawnPoints=[],this.playerSpawn=new I(0,1.6,0),this.cellSize=2,this.candleLights=[],this.saveShrines=[],this.doors=[],this.hidingSpots=[]}clear(){for(const e of this.meshes)this.scene.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose&&t.material.dispose()});for(const e of this.candleLights)this.scene.remove(e);this.meshes=[],this.colliders=[],this.materials=[],this.rooms=[],this.spawnPoints=[],this.candleLights=[],this.saveShrines=[],this.doors=[],this.hidingSpots=[]}generate(e,t){this.clear();const n=Al(e),i=ir[n];let a,r,o;e<=3?(a=40,r=40,o=4):e<=6?(a=50,r=50,o=5):e<=9?(a=60,r=60,o=5):(a=35,r=35,o=3);const l=5,c=new Array(a*r).fill(0),h=new ui(0,0,a,r);h.split(0,o,l);const u=h.getLeaves();for(const b of u){if(!b.room)continue;const A=b.room;for(let R=A.z;R<A.z+A.h&&R<r;R++)for(let L=A.x;L<A.x+A.w&&L<a;L++)c[R*a+L]=1;this.rooms.push({x:A.x*this.cellSize,z:A.z*this.cellSize,w:A.w*this.cellSize,h:A.h*this.cellSize,cx:(A.x+A.w/2)*this.cellSize,cz:(A.z+A.h/2)*this.cellSize,type:xm()})}sr(h,c,a);const f=qt(i.wallColor),p=qt(i.floorColor,{roughness:.95}),g=qt(i.ceilingColor),v=qt(i.propColor),m=qt(i.accentColor,{metalness:.15});this.materials.push(f,p,g,v,m);const d=qt(4876858,{roughness:.95}),E=qt(9075290),S=qt(5915952,{roughness:.9}),y=qt(5592405,{roughness:.95});this.materials.push(d,E,S,y),this.buildFloorAndCeiling(c,a,r,p,g),this.buildWalls(c,a,r,f),this.placeRoomDecorations(i,d,S,y,v),this.placeProps(i,v,m),this.placeCandles(i),this.placeSaveShrines(),this.placeDoors(c,a,r,f),this.placeHidingSpots(i),this.rooms.length>0&&this.playerSpawn.set(this.rooms[0].cx,1.6,this.rooms[0].cz);for(let b=2;b<this.rooms.length;b++)this.spawnPoints.push(new I(this.rooms[b].cx,0,this.rooms[b].cz));return{colliders:this.colliders,materials:this.materials,rooms:this.rooms,spawnPoints:this.spawnPoints,playerSpawn:this.playerSpawn,biome:i,biomeId:n,saveShrines:this.saveShrines,doors:this.doors,hidingSpots:this.hidingSpots,grid:c,gridW:a,gridH:r}}buildFloorAndCeiling(e,t,n,i,a){const r=this.cellSize,o=3.5;for(let l=0;l<n;l++){let c=-1;for(let h=0;h<=t;h++){const u=h<t&&e[l*t+h]>0;if(u&&c===-1)c=h;else if(!u&&c!==-1){const f=h-c,p=new $e(f*r,.2,r),g=new j(p,i);g.position.set((c+f/2)*r,-.1,(l+.5)*r),g.receiveShadow=!0,this.scene.add(g),this.meshes.push(g);const v=new $e(f*r,.15,r),m=new j(v,a);m.position.set((c+f/2)*r,o,(l+.5)*r),this.scene.add(m),this.meshes.push(m),c=-1}}}}buildWalls(e,t,n,i){const a=this.cellSize,r=3.5,o=.25;for(let l=0;l<n;l++){let c=-1;for(let h=0;h<=t;h++){const u=h<t&&l<n?e[l*t+h]>0:!1,f=l>0?e[(l-1)*t+h]>0:!1,p=h<t&&(u&&!f||!u&&f);if(p&&c===-1)c=h;else if(!p&&c!==-1){const g=h-c,v=new j(new $e(g*a,r,o),i);v.position.set((c+g/2)*a,r/2,l*a),v.castShadow=!0,v.receiveShadow=!0,this.scene.add(v),this.meshes.push(v),v.updateMatrixWorld(),this.colliders.push(new Qt().setFromObject(v)),c=-1}}}for(let l=0;l<t;l++){let c=-1;for(let h=0;h<=n;h++){const u=h<n&&l<t?e[h*t+l]>0:!1,f=l>0?e[h*t+(l-1)]>0:!1,p=h<n&&(u&&!f||!u&&f);if(p&&c===-1)c=h;else if(!p&&c!==-1){const g=h-c,v=new j(new $e(o,r,g*a),i);v.position.set(l*a,r/2,(c+g/2)*a),v.castShadow=!0,v.receiveShadow=!0,this.scene.add(v),this.meshes.push(v),v.updateMatrixWorld(),this.colliders.push(new Qt().setFromObject(v)),c=-1}}}}placeRoomDecorations(e,t,n,i,a){for(const r of this.rooms){const o=r.type||"tatami";if(o==="tatami"){const l=Math.floor(r.w/2);for(let c=0;c<=l;c++){const h=new j(new $e(.05,.02,r.h-.5),t);h.position.set(r.x+1+c*2,.01,r.z+r.h/2),this.scene.add(h),this.meshes.push(h)}}else if(o==="corridor"){const l=new Pe({color:5917242,roughness:.7,metalness:.1});this.materials.push(l);const c=Math.floor(r.w/4);for(let h=0;h<c;h++)for(const u of[r.z+.5,r.z+r.h-.5]){const f=new j(new Ye(.12,.12,3.5,8),l);f.position.set(r.x+2+h*4,1.75,u),f.castShadow=!0,this.scene.add(f),this.meshes.push(f),this.colliders.push(new Qt().setFromCenterAndSize(new I(r.x+2+h*4,1.75,u),new I(.3,3.5,.3)))}}}for(const r of this.rooms){const o=new Pe({color:0,transparent:!0,opacity:.25,side:dt,depthWrite:!1}),l=[{x:r.x+r.w/2,z:r.z+.1,w:r.w,h:.6},{x:r.x+r.w/2,z:r.z+r.h-.1,w:r.w,h:.6},{x:r.x+.1,z:r.z+r.h/2,w:.6,h:r.h},{x:r.x+r.w-.1,z:r.z+r.h/2,w:.6,h:r.h}];for(const c of l){const h=new j(new $t(c.w,c.h),o);h.rotation.x=-Math.PI/2,h.position.set(c.x,.01,c.z),this.scene.add(h),this.meshes.push(h)}}}placeProps(e,t,n){const i=[(o,l,c)=>Mm(o,l,c,t),(o,l,c)=>Sm(o,l,c,t),(o,l,c)=>Lo(o,l,c,t),(o,l,c)=>ym(o,l,c,t),(o,l,c)=>Uo(o,l,c,t),(o,l,c)=>No(o,l,c),(o,l,c)=>Fo(o,l,c)],a=[(o,l,c)=>Em(o,l,c),(o,l,c)=>Tm(o,l,c),(o,l,c)=>Lo(o,l,c,t)],r=[(o,l,c)=>No(o,l,c),(o,l,c)=>Uo(o,l,c,t),(o,l,c)=>Fo(o,l,c)];for(let o=0;o<this.rooms.length;o++){const l=this.rooms[o],c=l.w*l.h,h=Math.min(5,Math.max(2,Math.floor(c/30)));let u;l.type==="storage"?u=[...a,...i.slice(0,3)]:l.type==="tatami"?u=[...r,...i.slice(0,4)]:u=i;for(let f=0;f<h;f++){const p=l.x+2+Math.random()*(l.w-4),g=l.z+2+Math.random()*(l.h-4),v=u[Math.floor(Math.random()*u.length)],m=v(this.scene,p,g);this.meshes.push(m),m.children.length>2&&this.colliders.push(new Qt().setFromCenterAndSize(new I(p,1,g),new I(1.2,3,1.2)))}}}placeCandles(e){const t=e.candleColor||16755268,n=e.candleIntensity||1.5;for(let i=0;i<this.rooms.length;i++){const a=this.rooms[i],r=a.w*a.h,o=Math.min(4,Math.max(1,Math.floor(r/30)));for(let l=0;l<o;l++){const c=a.x+1.5+Math.random()*(a.w-3),h=a.z+1.5+Math.random()*(a.h-3),u=new pt,f=new Pe({color:14538944,roughness:.8,metalness:0}),p=new j(new Ye(.03,.04,.25,6),f);p.position.y=.125,u.add(p);const g=new Pe({color:t,emissive:t,emissiveIntensity:3,transparent:!0,opacity:.9}),v=new j(new ct(.04,4,4),g);v.scale.set(.7,1.5,.7),v.position.y=.3,u.add(v),u.position.set(c,0,h),this.scene.add(u),this.meshes.push(u);const m=new Sl(t,n,8,2);m.position.set(c,1.2,h),m.userData.baseIntensity=n,m.userData.flickerPhase=Math.random()*Math.PI*2,this.scene.add(m),this.candleLights.push(m)}}}placeSaveShrines(){if(this.rooms.length===0)return;const e=this.rooms[0],t=bm(this.scene,e.cx+2,e.cz);this.meshes.push(t),this.saveShrines.push({position:new I(e.cx+2,0,e.cz),mesh:t})}placeDoors(e,t,n,i){const a=this.cellSize,r=3.5,o=qt(3811866,{roughness:.9,metalness:0});this.materials.push(o);const l=new Set;for(let c=1;c<n-1;c++)for(let h=1;h<t-1;h++){const u=c*t+h;if(e[u]!==2)continue;const f=[{dx:0,dz:-1,axis:"z"},{dx:0,dz:1,axis:"z"},{dx:-1,dz:0,axis:"x"},{dx:1,dz:0,axis:"x"}];for(const p of f){const g=(c+p.dz)*t+(h+p.dx);if(g<0||g>=e.length||e[g]!==1)continue;const v=`${Math.min(h,h+p.dx)},${Math.min(c,c+p.dz)},${p.axis}`;if(l.has(v))continue;l.add(v);const m=(h+p.dx*.5+.5)*a,d=(c+p.dz*.5+.5)*a;let E,S;p.axis==="z"?E=new $e(a*2,r,.15):E=new $e(.15,r,a*2),S=new j(E,o),S.position.set(m,r/2,d),S.castShadow=!0,S.receiveShadow=!0,this.scene.add(S),this.meshes.push(S),S.updateMatrixWorld();const y=new Qt().setFromObject(S);this.doors.push({mesh:S,collider:y,isOpen:!1,position:new I(m,0,d),axis:p.axis}),this.colliders.push(y);break}}for(;this.doors.length>8;){const c=this.doors.pop();this.scene.remove(c.mesh),c.mesh.geometry.dispose();const h=this.colliders.indexOf(c.collider);h!==-1&&this.colliders.splice(h,1)}}placeHidingSpots(e){const t=qt(2759178,{roughness:.95});this.materials.push(t);for(let n=2;n<this.rooms.length;n++){const i=this.rooms[n],a=Math.floor(Math.random()*4);let r,o;switch(a){case 0:r=i.x+1,o=i.z+1.5+Math.random()*(i.h-3);break;case 1:r=i.x+i.w-1,o=i.z+1.5+Math.random()*(i.h-3);break;case 2:r=i.x+1.5+Math.random()*(i.w-3),o=i.z+1;break;default:r=i.x+1.5+Math.random()*(i.w-3),o=i.z+i.h-1;break}const l=new pt,c=new j(new $e(1,2,.8),t);c.position.y=1,c.castShadow=!0,l.add(c);const h=qt(3810576,{roughness:.85});this.materials.push(h);const u=new j(new $e(.9,1.8,.05),h);u.position.set(0,1,-.43),l.add(u);const f=new Pe({color:8947848,metalness:.7,roughness:.3}),p=new j(new Ye(.015,.015,.12,4),f);p.position.set(.3,1,-.47),p.rotation.x=Math.PI/2,l.add(p),l.position.set(r,0,o),this.scene.add(l),this.meshes.push(l);const g=new Qt().setFromCenterAndSize(new I(r,1,o),new I(1.2,2.5,1));this.colliders.push(g),this.hidingSpots.push({mesh:l,position:new I(r,0,o)})}}updateCandles(e,t){for(const n of this.candleLights){const i=n.userData.flickerPhase,a=1+Math.sin(t*8+i)*.15+Math.sin(t*13+i*2.7)*.1+Math.sin(t*23+i*.3)*.05;n.intensity=n.userData.baseIntensity*Math.max(.5,a)}}}class Am{constructor(){this.ctx=null,this.masterGain=null,this.initialized=!1,this.listener=null}async init(){this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.7,this.masterGain.connect(this.ctx.destination),this.listener=this.ctx.listener,this.listener.positionX&&(this.listener.positionX.value=0,this.listener.positionY.value=1.6,this.listener.positionZ.value=0,this.listener.forwardX.value=0,this.listener.forwardY.value=0,this.listener.forwardZ.value=-1,this.listener.upX.value=0,this.listener.upY.value=1,this.listener.upZ.value=0),this.initialized=!0}updateListener(e,t,n){!this.initialized||!this.listener||(this.listener.positionX?(this.listener.positionX.value=e.x,this.listener.positionY.value=e.y,this.listener.positionZ.value=e.z,this.listener.forwardX.value=t.x,this.listener.forwardY.value=t.y,this.listener.forwardZ.value=t.z,this.listener.upX.value=n.x,this.listener.upY.value=n.y,this.listener.upZ.value=n.z):(this.listener.setPosition(e.x,e.y,e.z),this.listener.setOrientation(t.x,t.y,t.z,n.x,n.y,n.z)))}createSpatialPanner(e,t,n){const i=this.ctx.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=1,i.maxDistance=30,i.rolloffFactor=1.5,i.coneInnerAngle=360,i.coneOuterAngle=360,i.coneOuterGain=.4,i.positionX?(i.positionX.value=e,i.positionY.value=t,i.positionZ.value=n):i.setPosition(e,t,n),i}playPulse(){if(!this.initialized)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(80,e),t.frequency.exponentialRampToValueAtTime(30,e+.3),n.gain.setValueAtTime(.5,e),n.gain.exponentialRampToValueAtTime(.001,e+.4),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="square",i.frequency.setValueAtTime(2e3,e),i.frequency.exponentialRampToValueAtTime(400,e+.08),a.gain.setValueAtTime(.15,e),a.gain.exponentialRampToValueAtTime(.001,e+.1),i.connect(a),a.connect(this.masterGain),i.start(e),i.stop(e+.1);for(let c=0;c<4;c++){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine";const f=.12+c*.1;h.frequency.setValueAtTime(60-c*8,e+f),h.frequency.exponentialRampToValueAtTime(20,e+f+.3),u.gain.setValueAtTime(.12/(c+1),e+f),u.gain.exponentialRampToValueAtTime(.001,e+f+.4),h.connect(u),u.connect(this.masterGain),h.start(e+f),h.stop(e+f+.4)}const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(440,e),r.frequency.exponentialRampToValueAtTime(220,e+.6),o.gain.setValueAtTime(.04,e),o.gain.exponentialRampToValueAtTime(.001,e+.8);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(350,e),l.Q.setValueAtTime(8,e),r.connect(l),l.connect(o),o.connect(this.masterGain),r.start(e),r.stop(e+.8)}startAmbientDrone(){if(!this.initialized)return;const e=this.ctx.currentTime;this.drone=this.ctx.createOscillator(),this.droneGain=this.ctx.createGain(),this.drone.type="sawtooth",this.drone.frequency.setValueAtTime(35,e),this.droneGain.gain.setValueAtTime(.03,e);const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(100,e),t.Q.setValueAtTime(2,e),this.drone.connect(t),t.connect(this.droneGain),this.droneGain.connect(this.masterGain),this.drone.start(e),this.drone2=this.ctx.createOscillator(),this.drone2Gain=this.ctx.createGain(),this.drone2.type="sine",this.drone2.frequency.setValueAtTime(36.5,e),this.drone2Gain.gain.setValueAtTime(.02,e);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(80,e),this.drone2.connect(n),n.connect(this.drone2Gain),this.drone2Gain.connect(this.masterGain),this.drone2.start(e),this.drone3=this.ctx.createOscillator(),this.drone3Gain=this.ctx.createGain(),this.drone3.type="sine",this.drone3.frequency.setValueAtTime(22,e),this.drone3Gain.gain.setValueAtTime(.015,e),this.drone3.connect(this.drone3Gain),this.drone3Gain.connect(this.masterGain),this.drone3.start(e),this.startWhispers()}startWhispers(){this.whisperInterval=setInterval(()=>{Math.random()>.3||this.playWhisper()},4e3+Math.random()*6e3)}playWhisper(){if(!this.initialized)return;const e=this.ctx.currentTime,t=1+Math.random()*2,n=this.ctx.sampleRate*t,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let h=0;h<n;h++)a[h]=(Math.random()*2-1)*.5;const r=this.ctx.createBufferSource();r.buffer=i;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(800+Math.random()*2e3,e),o.Q.setValueAtTime(5+Math.random()*10,e);const l=this.ctx.createGain();l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.04,e+.3),l.gain.linearRampToValueAtTime(.02,e+t*.7),l.gain.linearRampToValueAtTime(0,e+t);const c=this.ctx.createStereoPanner();c.pan.setValueAtTime(Math.random()*2-1,e),r.connect(o),o.connect(l),l.connect(c),c.connect(this.masterGain),r.start(e),r.stop(e+t)}playGhostPresence3D(e,t){if(!this.initialized)return;const n=this.ctx.currentTime,i=this.createSpatialPanner(e.x,e.y,e.z),a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine";const o=180+Math.random()*100;a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o+(Math.random()-.5)*60,n+2),r.gain.setValueAtTime(.08*t,n),r.gain.exponentialRampToValueAtTime(.001,n+2),a.connect(r),r.connect(i),i.connect(this.masterGain),a.start(n),a.stop(n+2);const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(o+3,n),c.gain.setValueAtTime(.06*t,n),c.gain.exponentialRampToValueAtTime(.001,n+2),l.connect(c),c.connect(i),l.start(n),l.stop(n+2);const h=1.5,u=this.ctx.sampleRate*h,f=this.ctx.createBuffer(1,u,this.ctx.sampleRate),p=f.getChannelData(0);for(let d=0;d<u;d++)p[d]=(Math.random()*2-1)*.3;const g=this.ctx.createBufferSource();g.buffer=f;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(600,n),v.Q.setValueAtTime(3,n);const m=this.ctx.createGain();m.gain.setValueAtTime(0,n),m.gain.linearRampToValueAtTime(.05*t,n+.2),m.gain.linearRampToValueAtTime(0,n+h),g.connect(v),v.connect(m),m.connect(i),g.start(n),g.stop(n+h)}playGhostWhisper3D(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=.8+Math.random()*1,i=this.createSpatialPanner(e.x,e.y,e.z),a=this.ctx.sampleRate*n,r=this.ctx.createBuffer(1,a,this.ctx.sampleRate),o=r.getChannelData(0);for(let u=0;u<a;u++)o[u]=(Math.random()*2-1)*.4;const l=this.ctx.createBufferSource();l.buffer=r;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1200+Math.random()*1500,t),c.Q.setValueAtTime(8+Math.random()*8,t);const h=this.ctx.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(.06,t+.1),h.gain.linearRampToValueAtTime(0,t+n),l.connect(c),c.connect(h),h.connect(i),i.connect(this.masterGain),l.start(t),l.stop(t+n)}playGhostStep3D(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=this.createSpatialPanner(e.x,e.y,e.z),i=this.ctx.sampleRate*.12,a=this.ctx.createBuffer(1,i,this.ctx.sampleRate),r=a.getChannelData(0);for(let h=0;h<i;h++){const u=h/this.ctx.sampleRate;r[h]=(Math.random()*2-1)*Math.exp(-u*40)}const o=this.ctx.createBufferSource();o.buffer=a;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(200,t);const c=this.ctx.createGain();c.gain.setValueAtTime(.06,t),c.gain.exponentialRampToValueAtTime(.001,t+.15),o.connect(l),l.connect(c),c.connect(n),n.connect(this.masterGain),o.start(t),o.stop(t+.15)}playJumpScare(){if(!this.initialized)return;const e=this.ctx.currentTime;for(let o=0;o<5;o++){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=o<2?"sawtooth":"square",l.frequency.setValueAtTime(200+o*150+Math.random()*100,e),l.frequency.linearRampToValueAtTime(100+Math.random()*50,e+.8),c.gain.setValueAtTime(.15,e),c.gain.exponentialRampToValueAtTime(.001,e+.6+o*.1),l.connect(c),c.connect(this.masterGain),l.start(e),l.stop(e+.8+o*.1)}const t=this.ctx.sampleRate*.3,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createGain();r.gain.setValueAtTime(.3,e),r.gain.exponentialRampToValueAtTime(.001,e+.3),a.connect(r),r.connect(this.masterGain),a.start(e),a.stop(e+.3)}playCollect(){if(!this.initialized)return;const e=this.ctx.currentTime;[523,659,784].forEach((n,i)=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,e+i*.1),r.gain.setValueAtTime(.1,e+i*.1),r.gain.exponentialRampToValueAtTime(.001,e+i*.1+.5),a.connect(r),r.connect(this.masterGain),a.start(e+i*.1),a.stop(e+i*.1+.5)})}playFootstep(){if(!this.initialized)return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.1,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<t;l++){const c=l/this.ctx.sampleRate;i[l]=(Math.random()*2-1)*Math.exp(-c*30)}const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(300+Math.random()*200,e);const o=this.ctx.createGain();o.gain.setValueAtTime(.08,e),o.gain.exponentialRampToValueAtTime(.001,e+.15),a.connect(r),r.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.15)}playHeartbeat(e){if(!this.initialized)return;const t=this.ctx.currentTime;for(let n=0;n<2;n++){const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine";const r=n*.15;i.frequency.setValueAtTime(n===0?50:40,t+r),a.gain.setValueAtTime(.15*e,t+r),a.gain.exponentialRampToValueAtTime(.001,t+r+.15),i.connect(a),a.connect(this.masterGain),i.start(t+r),i.stop(t+r+.2)}}playPainGasp(){if(!this.initialized)return;const e=this.ctx.currentTime,t=.35,n=this.ctx.sampleRate*t,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let u=0;u<n;u++){const f=u/this.ctx.sampleRate;a[u]=(Math.random()*2-1)*Math.exp(-f*6)*.8}const r=this.ctx.createBufferSource();r.buffer=i;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(900,e),o.Q.setValueAtTime(2,e);const l=this.ctx.createGain();l.gain.setValueAtTime(.2,e),l.gain.exponentialRampToValueAtTime(.001,e+t),r.connect(o),o.connect(l),l.connect(this.masterGain),r.start(e),r.stop(e+t);const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(120,e),c.frequency.exponentialRampToValueAtTime(60,e+.25),h.gain.setValueAtTime(.12,e),h.gain.exponentialRampToValueAtTime(.001,e+.3),c.connect(h),h.connect(this.masterGain),c.start(e),c.stop(e+.3)}playScreamerShriek(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=e?this.createSpatialPanner(e.x,e.y||1,e.z):null,i=n||this.masterGain;n&&n.connect(this.masterGain);for(let u=0;u<3;u++){const f=this.ctx.createOscillator(),p=this.ctx.createGain();f.type="sawtooth",f.frequency.setValueAtTime(1800+u*400+Math.random()*300,t),f.frequency.linearRampToValueAtTime(2500+Math.random()*500,t+.15),f.frequency.linearRampToValueAtTime(800,t+.4),p.gain.setValueAtTime(.08,t),p.gain.exponentialRampToValueAtTime(.001,t+.4),f.connect(p),p.connect(i),f.start(t),f.stop(t+.4)}const a=.2,r=this.ctx.createBuffer(1,this.ctx.sampleRate*a,this.ctx.sampleRate),o=r.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=(Math.random()*2-1)*.6;const l=this.ctx.createBufferSource();l.buffer=r;const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=3e3;const h=this.ctx.createGain();h.gain.setValueAtTime(.12,t),h.gain.exponentialRampToValueAtTime(.001,t+a),l.connect(c),c.connect(h),h.connect(i),l.start(t),l.stop(t+a)}playShadeHum(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=e?this.createSpatialPanner(e.x,e.y||1.5,e.z):null,i=n||this.masterGain;n&&n.connect(this.masterGain);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(60+Math.random()*20,t),r.gain.setValueAtTime(.06,t),r.gain.linearRampToValueAtTime(.08,t+.5),r.gain.exponentialRampToValueAtTime(.001,t+2),a.connect(r),r.connect(i),a.start(t),a.stop(t+2);const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(63+Math.random()*10,t),l.gain.setValueAtTime(.04,t),l.gain.exponentialRampToValueAtTime(.001,t+2),o.connect(l),l.connect(i),o.start(t),o.stop(t+2)}playButcherChains(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=e?this.createSpatialPanner(e.x,e.y||1,e.z):null,i=n||this.masterGain;n&&n.connect(this.masterGain);for(let o=0;o<4;o++){const l=t+o*.15,c=.12,h=this.ctx.createBuffer(1,this.ctx.sampleRate*c,this.ctx.sampleRate),u=h.getChannelData(0);for(let v=0;v<u.length;v++){const m=v/this.ctx.sampleRate;u[v]=(Math.random()*2-1)*Math.exp(-m*25)*.5}const f=this.ctx.createBufferSource();f.buffer=h;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(2e3+Math.random()*3e3,l),p.Q.setValueAtTime(4,l);const g=this.ctx.createGain();g.gain.setValueAtTime(.1,l),g.gain.exponentialRampToValueAtTime(.001,l+c),f.connect(p),p.connect(g),g.connect(i),f.start(l),f.stop(l+c)}const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(40,t),r.gain.setValueAtTime(.15,t),r.gain.exponentialRampToValueAtTime(.001,t+.5),a.connect(r),r.connect(i),a.start(t),a.stop(t+.5)}playDeathCrunch(){if(!this.initialized)return;const e=this.ctx.currentTime;for(let i=0;i<3;i++){const a=e+i*.08,r=.15,o=this.ctx.createBuffer(1,this.ctx.sampleRate*r,this.ctx.sampleRate),l=o.getChannelData(0);for(let f=0;f<l.length;f++){const p=f/this.ctx.sampleRate;l[f]=(Math.random()*2-1)*Math.exp(-p*15)}const c=this.ctx.createBufferSource();c.buffer=o;const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(800+i*300,a);const u=this.ctx.createGain();u.gain.setValueAtTime(.3,a),u.gain.exponentialRampToValueAtTime(.001,a+r),c.connect(h),h.connect(u),u.connect(this.masterGain),c.start(a),c.stop(a+r)}for(let i=0;i<4;i++){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=i<2?"sawtooth":"square",a.frequency.setValueAtTime(300+i*200+Math.random()*150,e),a.frequency.linearRampToValueAtTime(100,e+1.5),r.gain.setValueAtTime(.2,e),r.gain.exponentialRampToValueAtTime(.001,e+1.2),a.connect(r),r.connect(this.masterGain),a.start(e),a.stop(e+1.5)}const t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(30,e),n.gain.setValueAtTime(.4,e),n.gain.exponentialRampToValueAtTime(.001,e+.8),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.8)}playDoorCreak(){if(!this.initialized)return;const e=this.ctx.currentTime,t=.6,n=this.ctx.createBuffer(1,this.ctx.sampleRate*t,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<i.length;l++){const c=l/this.ctx.sampleRate;i[l]=Math.sin(c*400+Math.sin(c*50)*3)*Math.exp(-c*3)*.3}const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(600,e),r.Q.setValueAtTime(3,e);const o=this.ctx.createGain();o.gain.setValueAtTime(.15,e),o.gain.exponentialRampToValueAtTime(.001,e+t),a.connect(r),r.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+t)}playHidingHeartbeat(){if(!this.initialized)return;const e=this.ctx.currentTime;for(let t=0;t<4;t++){const n=e+t*.8;for(let i=0;i<2;i++){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine";const o=i*.15;a.frequency.setValueAtTime(i===0?55:42,n+o),r.gain.setValueAtTime(.25,n+o),r.gain.exponentialRampToValueAtTime(.001,n+o+.18),a.connect(r),r.connect(this.masterGain),a.start(n+o),a.stop(n+o+.25)}}}dispose(){this.whisperInterval&&clearInterval(this.whisperInterval),this.drone&&this.drone.stop(),this.drone2&&this.drone2.stop(),this.drone3&&this.drone3.stop(),this.ctx&&this.ctx.close()}}class Rm{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.fear=0,this.pulseFlash=0,this.renderTarget=new tn(window.innerWidth,window.innerHeight,{minFilter:Et,magFilter:Et,format:Kt}),this.postScene=new vl,this.postCamera=new Er(-1,1,1,-1,0,1),this.postMaterial=new Rt({uniforms:{tDiffuse:{value:null},time:{value:0},fear:{value:0},pulseFlash:{value:0},resolution:{value:new ke(window.innerWidth,window.innerHeight)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float time;
        uniform float fear;
        uniform float pulseFlash;
        uniform vec2 resolution;
        varying vec2 vUv;

        // --- Noise functions for film grain ---
        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float hash13(vec3 p3) {
          p3 = fract(p3 * 0.1031);
          p3 += dot(p3, p3.zyx + 31.32);
          return fract((p3.x + p3.y) * p3.z);
        }

        // Improved film grain — photographic noise pattern
        float filmGrain(vec2 uv, float t) {
          // Temporal variation
          float seed = dot(uv, vec2(12.9898, 78.233)) + t;
          float g1 = hash12(uv * resolution + floor(t * 24.0));
          float g2 = hash12(uv * resolution * 1.5 + floor(t * 24.0) + 100.0);
          // Mix two octaves for more organic grain
          return (g1 * 0.7 + g2 * 0.3) - 0.5;
        }

        void main() {
          vec2 uv = vUv;
          vec2 center = uv - 0.5;

          // === LENS DISTORTION (subtle barrel) ===
          float distortAmount = 0.02 + fear * 0.03;
          float r2 = dot(center, center);
          vec2 distortedUv = uv + center * r2 * distortAmount;

          // === CHROMATIC ABERRATION ===
          // Radial CA — stronger at edges, increases with fear
          float caDist = length(center);
          float caBase = 0.0015 + fear * 0.006 + pulseFlash * 0.003;
          float caAmount = caBase * (1.0 + caDist * 3.0);
          vec2 caDir = normalize(center + 0.0001);

          float r = texture2D(tDiffuse, distortedUv + caDir * caAmount).r;
          float g = texture2D(tDiffuse, distortedUv).g;
          float b = texture2D(tDiffuse, distortedUv - caDir * caAmount).b;
          vec3 color = vec3(r, g, b);

          // === BLOOM (fake) — bright areas bleed ===
          vec3 bloom = vec3(0.0);
          float bloomSize = 0.003;
          for (int i = 0; i < 6; i++) {
            float angle = float(i) * 1.0472; // 60 degrees
            vec2 offset = vec2(cos(angle), sin(angle)) * bloomSize;
            bloom += texture2D(tDiffuse, distortedUv + offset).rgb;
          }
          bloom = bloom / 6.0;
          // Only bloom bright areas
          float brightness = dot(bloom, vec3(0.299, 0.587, 0.114));
          float bloomMask = smoothstep(0.15, 0.5, brightness);
          color += bloom * bloomMask * 0.3;

          // === VIGNETTE (dynamic, fear-responsive) ===
          float vignetteRadius = 0.45 - fear * 0.12;
          float vignetteSoft = 0.55 + fear * 0.15;
          float vignette = 1.0 - smoothstep(vignetteRadius, vignetteRadius + vignetteSoft, length(center) * 1.6);
          // Asymmetric vignette — slightly shifted for unease
          float vignetteShift = sin(time * 0.3) * fear * 0.03;
          float vignette2 = 1.0 - smoothstep(vignetteRadius, vignetteRadius + vignetteSoft,
            length(center + vec2(vignetteShift, vignetteShift * 0.5)) * 1.6);
          vignette = min(vignette, vignette2);
          color *= vignette;

          // === FILM GRAIN (reduced 50%) ===
          float grainStrength = 0.03 + fear * 0.03;
          float grain = filmGrain(uv, time) * grainStrength;
          float luma = dot(color, vec3(0.299, 0.587, 0.114));
          float grainLumaScale = mix(1.2, 0.4, luma);
          color += grain * grainLumaScale;

          // === COLOR GRADING (cold, horror palette) ===
          // Shadows pull to deep blue
          color.b += (1.0 - luma) * 0.03;
          // Midtones slightly desaturated
          float gray = dot(color, vec3(0.299, 0.587, 0.114));
          color = mix(color, vec3(gray), 0.15 + fear * 0.35);
          // Highlights slightly warm (contrast)
          color.r += luma * 0.01;

          // === FEAR EFFECTS ===
          // Red tint bleeds in from edges
          float fearEdge = smoothstep(0.3, 0.8, length(center) * 1.5) * fear;
          color.r += fearEdge * 0.08;
          color.g -= fearEdge * 0.02;
          color.b -= fearEdge * 0.02;

          // Fear flicker — random brightness drops
          float fearFlicker = 1.0 - step(0.98, hash13(vec3(floor(time * 12.0), 0.0, 0.0))) * fear * 0.3;
          color *= fearFlicker;

          // === PULSE FLASH ===
          color += pulseFlash * vec3(0.08, 0.09, 0.12);

          // === FINAL CLAMP ===
          color = clamp(color, 0.0, 1.0);

          gl_FragColor = vec4(color, 1.0);
        }
      `});const i=new j(new $t(2,2),this.postMaterial);this.postScene.add(i),window.addEventListener("resize",()=>{this.renderTarget.setSize(window.innerWidth,window.innerHeight),this.postMaterial.uniforms.resolution.value.set(window.innerWidth,window.innerHeight)})}setFear(e){this.fear=e}triggerPulseFlash(){this.pulseFlash=1}render(){this.pulseFlash=Math.max(0,this.pulseFlash-.03),this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.postMaterial.uniforms.tDiffuse.value=this.renderTarget.texture,this.postMaterial.uniforms.time.value=performance.now()*.001,this.postMaterial.uniforms.fear.value=this.fear,this.postMaterial.uniforms.pulseFlash.value=this.pulseFlash,this.renderer.render(this.postScene,this.postCamera)}}function Cm(s,e){const t=new pt,n=new Rt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
      uniform float time;
      varying vec3 vNormal; varying vec3 vPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPos = position;
        vec3 p = position;
        p += normal * sin(p.y * 8.0 + time * 3.0) * 0.05;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform float opacity;
      varying vec3 vNormal; varying vec3 vPos;
      void main() {
        float edge = pow(1.0 - abs(dot(vNormal, vec3(0,0,1))), 2.0);
        vec3 gold = vec3(0.85, 0.65, 0.13);
        vec3 crystal = vec3(1.0, 0.9, 0.5);
        float shimmer = sin(vPos.y * 20.0 + time * 5.0) * 0.5 + 0.5;
        vec3 col = mix(gold, crystal, shimmer * 0.4 + edge * 0.3);
        col += edge * vec3(1.0, 0.85, 0.3) * 0.5;
        float lines = abs(sin(vPos.y * 30.0 + time * 2.0)) * 0.15;
        col += lines;
        gl_FragColor = vec4(col, opacity * (0.5 + edge * 0.5));
      }`,transparent:!0,side:dt,depthWrite:!1});for(let i=0;i<6;i++){const a=i/6*Math.PI*2,r=new $e(.8,1.2,.08),o=new j(r,n);o.position.set(Math.cos(a)*1.2,0,Math.sin(a)*1.2),o.lookAt(0,0,0),t.add(o)}return t.position.copy(e),t.userData={mat:n,lifetime:3,age:0,type:"earth_shield"},s.add(t),t}function Pm(s,e,t){const n=new Rt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
      varying vec3 vPos; varying vec3 vNorm;
      void main() {
        vPos = position; vNorm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform float opacity;
      varying vec3 vPos; varying vec3 vNorm;
      void main() {
        float fresnel = pow(1.0 - abs(dot(vNorm, vec3(0,0,1))), 3.0);
        vec3 ice = vec3(0.4, 0.7, 0.95);
        vec3 deep = vec3(0.1, 0.2, 0.5);
        vec3 col = mix(deep, ice, fresnel);
        col += vec3(0.3, 0.5, 0.8) * fresnel * 0.5;
        float sparkle = step(0.97, fract(sin(dot(vPos.xy * 50.0, vec2(12.9, 78.2))) * 43758.5));
        col += sparkle * vec3(0.8, 0.9, 1.0);
        gl_FragColor = vec4(col, opacity * (0.6 + fresnel * 0.4));
      }`,transparent:!0,depthWrite:!1}),i=new dn(.08,.5,4);i.rotateX(Math.PI/2);const a=new j(i,n);a.position.copy(e);const r=e.clone().add(t);return a.lookAt(r),a.userData={mat:n,velocity:t.clone().normalize().multiplyScalar(25),lifetime:2,age:0,type:"water_shard",damage:8,hit:!1},s.add(a),a}function Im(s,e){const t=new Rt({uniforms:{time:{value:0},radius:{value:0},maxRadius:{value:5}},vertexShader:`
      uniform float time; uniform float radius;
      varying vec3 vPos; varying float vDist;
      void main() {
        vPos = position;
        vDist = length(position.xz);
        vec3 p = position;
        p.y += sin(length(p.xz) * 5.0 - time * 10.0) * 0.2 * step(vDist, radius);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform float radius; uniform float maxRadius;
      varying vec3 vPos; varying float vDist;
      void main() {
        float ring = 1.0 - smoothstep(radius - 0.5, radius, vDist);
        float edge = smoothstep(radius - 1.0, radius, vDist) * ring;
        vec3 core = vec3(1.0, 0.95, 0.6);
        vec3 flame = vec3(1.0, 0.4, 0.05);
        vec3 outer = vec3(0.6, 0.1, 0.0);
        vec3 col = mix(outer, flame, ring);
        col = mix(col, core, edge * 0.5);
        float flicker = sin(vPos.x * 15.0 + time * 20.0) * sin(vPos.z * 15.0 + time * 18.0) * 0.2;
        col += flicker;
        float alpha = ring * (1.0 - radius / maxRadius) * 0.8;
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,side:dt,depthWrite:!1}),n=new $t(12,12,40,40);n.rotateX(-Math.PI/2);const i=new j(n,t);return i.position.copy(e),i.position.y=.05,i.userData={mat:t,lifetime:1.5,age:0,type:"fire_blast",damage:25,maxRadius:5},s.add(i),i}function Dm(s,e,t){const n=new Rt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
      uniform float time;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vUv = uv; vPos = position;
        vec3 p = position;
        p.y += sin(p.x * 10.0 + time * 15.0) * 0.03;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform float opacity;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        float trail = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
        float edge = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
        vec3 green = vec3(0.2, 0.9, 0.3);
        vec3 teal = vec3(0.1, 0.7, 0.6);
        vec3 col = mix(teal, green, trail);
        float streak = sin(vUv.x * 30.0 - time * 20.0) * 0.3 + 0.7;
        col *= streak;
        col += vec3(0.5, 1.0, 0.5) * pow(edge * trail, 2.0) * 0.3;
        gl_FragColor = vec4(col, opacity * trail * edge * 0.7);
      }`,transparent:!0,side:dt,depthWrite:!1}),i=new $t(.6,.12,8,2),a=new j(i,n);a.position.copy(e);const r=e.clone().add(t);return a.lookAt(r),a.userData={mat:n,velocity:t.clone().normalize().multiplyScalar(35),lifetime:1,age:0,type:"wind_blade",damage:5,hit:!1},s.add(a),a}function Lm(s,e){const t=new Rt({uniforms:{time:{value:0},power:{value:0}},vertexShader:`
      uniform float time; uniform float power;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vUv = uv; vPos = position;
        vec3 p = position;
        float dist = length(p.xz);
        p.y -= power * 2.0 * exp(-dist * 0.5);
        p.y += sin(dist * 8.0 - time * 6.0) * 0.1 * power;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform float power;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        float dist = length(vPos.xz);
        float ring = sin(dist * 6.0 - time * 8.0) * 0.5 + 0.5;
        vec3 dark = vec3(0.05, 0.0, 0.1);
        vec3 purple = vec3(0.4, 0.0, 0.6);
        vec3 edge = vec3(0.6, 0.2, 0.8);
        float fade = exp(-dist * 0.3);
        vec3 col = mix(dark, purple, ring * fade);
        col += edge * pow(fade, 3.0) * 0.4;
        float spiral = sin(atan(vPos.z, vPos.x) * 3.0 + time * 4.0 - dist * 2.0) * 0.2;
        col += spiral * purple * fade;
        gl_FragColor = vec4(col, power * fade * 0.8);
      }`,transparent:!0,side:dt,depthWrite:!1}),n=new $t(10,10,30,30);n.rotateX(-Math.PI/2);const i=new j(n,t);return i.position.copy(e),i.position.y=.1,i.userData={mat:t,lifetime:4,age:0,type:"void_well",damage:3,pullRadius:6,pullForce:5},s.add(i),i}function Um(s,e){const t=s.userData;if(t.age+=e,t.mat.uniforms.time.value+=e,t.type==="earth_shield")t.mat.uniforms.opacity.value=Math.max(0,1-t.age/t.lifetime),s.rotation.y+=e*.5;else if(t.type==="water_shard"||t.type==="wind_blade")s.position.add(t.velocity.clone().multiplyScalar(e)),t.mat.uniforms.opacity.value=Math.max(0,1-t.age/t.lifetime);else if(t.type==="fire_blast"){const n=t.age/t.lifetime*t.maxRadius;t.mat.uniforms.radius.value=n}else if(t.type==="void_well"){const n=Math.min(1,t.age*2),i=Math.max(0,1-(t.age-t.lifetime+1));t.mat.uniforms.power.value=n*i}return t.age<t.lifetime}const Nm={earth:{name:"Earth (Chi)",key:"1",color:"#d4a017",cooldown:4,manaCost:25,unlocked:!0},water:{name:"Water (Sui)",key:"2",color:"#4a90d9",cooldown:.4,manaCost:5,unlocked:!0},fire:{name:"Fire (Ka)",key:"3",color:"#e8531e",cooldown:3,manaCost:30,unlocked:!1},wind:{name:"Wind (Fu)",key:"4",color:"#3dcc5c",cooldown:.15,manaCost:3,unlocked:!1},void_:{name:"Void (Ku)",key:"5",color:"#8b00c9",cooldown:8,manaCost:50,unlocked:!1}};class Fm{constructor(e){this.scene=e,this.elements=JSON.parse(JSON.stringify(Nm)),this.activeElement="earth",this.cooldowns={earth:0,water:0,fire:0,wind:0,void_:0},this.activeAbilities=[],this.stats={earth:{damage:1,range:1,cooldownMult:1},water:{damage:1,range:1,cooldownMult:1},fire:{damage:1,range:1,cooldownMult:1},wind:{damage:1,range:1,cooldownMult:1},void_:{damage:1,range:1,cooldownMult:1}}}selectElement(e){for(const[t,n]of Object.entries(this.elements))if(n.key===e&&n.unlocked)return this.activeElement=t,t;return null}unlockElement(e){this.elements[e]&&(this.elements[e].unlocked=!0)}upgradeStat(e,t,n){this.stats[e]&&(this.stats[e][t]+=n)}canCast(){return this.cooldowns[this.activeElement]<=0}getManaCost(){return this.elements[this.activeElement].manaCost}cast(e,t){const n=this.activeElement;if(this.cooldowns[n]>0)return null;const i=this.elements[n].cooldown*this.stats[n].cooldownMult;this.cooldowns[n]=i;const a=e.clone();a.y=1.2;const r=t.clone();r.y=0,r.normalize();const o=a.clone().add(r.clone().multiplyScalar(4));let l;switch(n){case"earth":l=Cm(this.scene,e);break;case"water":for(let c=-1;c<=1;c++){const h=r.clone();h.applyAxisAngle(new I(0,1,0),c*.15);const u=Pm(this.scene,a.clone(),h);u.userData.damage*=this.stats.water.damage,this.activeAbilities.push(u)}return{type:"water",count:3};case"fire":l=Im(this.scene,o),l.userData.damage*=this.stats.fire.damage,l.userData.maxRadius*=this.stats.fire.range;break;case"wind":l=Dm(this.scene,a.clone(),r),l.userData.damage*=this.stats.wind.damage;break;case"void_":l=Lm(this.scene,o),l.userData.damage*=this.stats.void_.damage,l.userData.pullRadius*=this.stats.void_.range;break}return l&&(l.userData.damage=(l.userData.damage||0)*this.stats[n].damage,this.activeAbilities.push(l)),{type:n}}update(e,t){for(const n in this.cooldowns)this.cooldowns[n]=Math.max(0,this.cooldowns[n]-e);for(let n=this.activeAbilities.length-1;n>=0;n--){const i=this.activeAbilities[n],a=Um(i,e);i.userData.damage&&this.checkHits(i,t),i.userData.type==="void_well"&&i.userData.mat.uniforms.power.value>.1&&this.applyVoidPull(i,t,e),a||(this.scene.remove(i),i.traverse(r=>{r.geometry&&r.geometry.dispose()}),this.activeAbilities.splice(n,1))}}checkHits(e,t){const n=e.userData;if(n.type==="water_shard"||n.type==="wind_blade"){if(n.hit)return;for(const i of t){if(!i.alive)continue;if(e.position.distanceTo(i.position)<1){i.takeDamage(n.damage),n.hit=!0,n.age=n.lifetime;return}}}else if(n.type==="fire_blast"){const i=n.mat.uniforms.radius.value;for(const a of t){if(!a.alive)continue;e.position.distanceTo(a.position)<i&&!a._fireHit&&(a.takeDamage(n.damage),a._fireHit=!0,setTimeout(()=>{a._fireHit=!1},500))}}else if(n.type==="earth_shield")for(const i of t){if(!i.alive)continue;if(e.position.distanceTo(i.position)<2){i.takeDamage(n.damage||5);const r=i.position.clone().sub(e.position).normalize().multiplyScalar(3);i.position.add(r)}}else n.type}applyVoidPull(e,t,n){const i=e.userData,a=i.mat.uniforms.power.value;for(const r of t){if(!r.alive)continue;const o=e.position.clone().sub(r.position);o.y=0;const l=o.length();if(l<i.pullRadius&&l>.3){const c=(1-l/i.pullRadius)*i.pullForce*a;o.normalize().multiplyScalar(c*n),r.position.add(o),r.takeDamage(i.damage*n)}}}getActiveElementInfo(){const e=this.elements[this.activeElement];return{id:this.activeElement,name:e.name,color:e.color,cooldown:this.cooldowns[this.activeElement],maxCooldown:e.cooldown*this.stats[this.activeElement].cooldownMult,ready:this.cooldowns[this.activeElement]<=0}}getUnlockedElements(){return Object.entries(this.elements).filter(([e,t])=>t.unlocked).map(([e,t])=>({id:e,...t,cooldown:this.cooldowns[e]}))}}function Rl(s){switch(s.category){case"stalker":return"screamer";case"caster":case"special":return"shade";case"tank":case"elite":return"butcher";case"boss":return s.speed>2.5?"screamer":"butcher";default:return"screamer"}}const oa={shadow_crawler:{name:"Shadow Crawler",category:"stalker",hp:30,damage:8,speed:4.5,color:3355460,scale:.7,xp:10,lootChance:.3,behavior:"rush",description:"Scuttles along the ground"},wall_spider:{name:"Wall Spider",category:"stalker",hp:20,damage:12,speed:5.5,color:4469589,scale:.6,xp:15,lootChance:.35,behavior:"flank",description:"Crawls walls and leaps"},phase_wraith:{name:"Phase Wraith",category:"stalker",hp:25,damage:10,speed:6,color:5592439,scale:.8,xp:20,lootChance:.4,behavior:"teleport",description:"Blinks in and out of existence"},kodama_imp:{name:"Kodama Imp",category:"stalker",hp:15,damage:6,speed:5,color:4482628,scale:.5,xp:8,lootChance:.25,behavior:"swarm",description:"Tiny forest spirits that attack in groups"},armored_samurai:{name:"Armored Samurai",category:"tank",hp:150,damage:25,speed:1.5,color:8912896,scale:1.4,xp:40,lootChance:.6,behavior:"advance",description:"Heavy spirit warrior with armor"},stone_guardian:{name:"Stone Guardian",category:"tank",hp:200,damage:20,speed:1,color:6710869,scale:1.6,xp:50,lootChance:.7,behavior:"guard",description:"Living stone that guards an area"},iron_oni:{name:"Iron Oni",category:"tank",hp:180,damage:30,speed:1.8,color:10044450,scale:1.5,xp:45,lootChance:.65,behavior:"charge",description:"Massive demon with iron clubs"},cursed_monk:{name:"Cursed Monk",category:"tank",hp:120,damage:15,speed:2,color:5588019,scale:1.2,xp:35,lootChance:.55,behavior:"advance",description:"Corrupted temple monk"},onibi_flame:{name:"Onibi",category:"caster",hp:40,damage:15,speed:2.5,color:4491519,scale:.5,xp:25,lootChance:.5,behavior:"kite",description:"Floating spirit fire that shoots"},yuki_onna:{name:"Yuki-Onna",category:"caster",hp:60,damage:18,speed:2,color:11193582,scale:1.1,xp:30,lootChance:.55,behavior:"kite",description:"Ice woman that freezes the air"},jorougumo:{name:"Jorogumo",category:"caster",hp:50,damage:12,speed:3,color:6693478,scale:.9,xp:28,lootChance:.5,behavior:"trap",description:"Spider demon that sets web traps"},ghost_mage:{name:"Ghost Mage",category:"caster",hp:45,damage:20,speed:2.2,color:6710954,scale:1,xp:32,lootChance:.5,behavior:"kite",description:"Spectral sorcerer"},gashadokuro:{name:"Gashadokuro",category:"elite",hp:300,damage:35,speed:2.5,color:15658700,scale:2,xp:80,lootChance:.8,behavior:"advance",description:"Giant skeleton spirit"},tengu:{name:"Tengu",category:"elite",hp:200,damage:28,speed:4,color:13378082,scale:1.3,xp:70,lootChance:.75,behavior:"divebomb",description:"Winged mountain demon"},nure_onna:{name:"Nure-Onna",category:"elite",hp:250,damage:22,speed:3,color:2254404,scale:1.4,xp:75,lootChance:.8,behavior:"constrict",description:"Snake-woman water demon"},kappa:{name:"Kappa",category:"elite",hp:160,damage:18,speed:3.5,color:3377203,scale:1,xp:55,lootChance:.65,behavior:"rush",description:"River demon with shell armor"},hitodama:{name:"Hitodama",category:"special",hp:10,damage:5,speed:3,color:8965375,scale:.3,xp:5,lootChance:.9,behavior:"drift",description:"Soul flame — easy kill, high loot"},nurikabe:{name:"Nurikabe",category:"special",hp:400,damage:5,speed:.5,color:8947831,scale:2,xp:30,lootChance:.5,behavior:"block",description:"Living wall that blocks paths"},doppelganger:{name:"Doppelganger",category:"special",hp:80,damage:20,speed:3.5,color:14540253,scale:1,xp:60,lootChance:.7,behavior:"mimic",description:"Copies your movement"},obake_lantern:{name:"Chouchin-Obake",category:"special",hp:35,damage:10,speed:2.5,color:16755251,scale:.7,xp:18,lootChance:.45,behavior:"patrol",description:"Haunted lantern that lures"},boss_shinigami:{name:"Shinigami",category:"boss",hp:800,damage:40,speed:3,color:1114146,scale:2.5,xp:300,lootChance:1,behavior:"boss_phase",description:"Death god — Chapter 1 Boss",phases:3},boss_orochi:{name:"Yamata no Orochi",category:"boss",hp:1500,damage:50,speed:2,color:13090,scale:3,xp:500,lootChance:1,behavior:"boss_phase",description:"8-headed serpent — Chapter 3 Boss",phases:4},boss_izanami:{name:"Izanami",category:"boss",hp:2500,damage:60,speed:3.5,color:2228275,scale:2.5,xp:1e3,lootChance:1,behavior:"boss_phase",description:"Goddess of Death — Final Boss",phases:5}};function Oo(s,e){const t=new pt,n=[e],i=new Pe({color:15261136,roughness:.85,metalness:0,emissive:656645,emissiveIntensity:.1});n.push(i);const a=new Pe({color:14540236,roughness:.9,metalness:0,transparent:!0,opacity:.85,side:dt});n.push(a);const r=new j(new dn(.45,1.8,8),a);r.position.y=.9,r.castShadow=!0,t.add(r);for(const p of[-1,1]){const g=new j(new Ye(.06,.12,.9,6),a);g.position.set(p*.35,1.3,-.15),g.rotation.z=p*.4,g.rotation.x=-.6,g.castShadow=!0,t.add(g);const v=new j(new ct(.05,5,5),i);v.position.set(p*.55,.95,-.45),t.add(v);for(let m=0;m<4;m++){const d=new j(new Ye(.008,.006,.12,3),i);d.position.set(p*.55+(m-1.5)*.015,.92,-.52-m*.01),d.rotation.x=-1.3,t.add(d)}}const o=new j(new ct(.2,8,8),i);o.position.y=2,o.castShadow=!0,t.add(o),o.rotation.z=-.15;const l=new Pe({color:327685,roughness:1,metalness:0});n.push(l);for(const p of[-1,1]){const g=new j(new ct(.05,5,5),l);g.position.set(p*.07,2.03,-.16),g.scale.set(1,1.3,.5),t.add(g)}const c=new Pe({color:8912896,emissive:8912896,emissiveIntensity:3});n.push(c);for(const p of[-1,1]){const g=new j(new ct(.015,4,4),c);g.position.set(p*.07,2.03,-.14),t.add(g)}const h=new Pe({color:2228224,emissive:3342336,emissiveIntensity:1.5});n.push(h);const u=new j(new $e(.08,.04,.03),h);u.position.set(0,1.92,-.17),t.add(u);const f=new Pe({color:657930,roughness:1,metalness:0});n.push(f);for(let p=0;p<25;p++){const g=p/25*Math.PI*2,v=.16+Math.random()*.06,m=.6+Math.random()*.4,d=new j(new Ye(.006,.003,m,3),f);d.position.set(Math.cos(g)*v,2.05-m/2,Math.sin(g)*v),d.rotation.x=Math.sin(g)*.15,d.rotation.z=Math.cos(g)*.15,d.userData.hairStrand=!0,d.userData.hairIndex=p,t.add(d)}for(let p=0;p<8;p++){const g=new j(new Ye(.007,.003,.7+Math.random()*.3,3),f);g.position.set((p-3.5)*.025,1.72,-.18),g.rotation.x=-.2,g.userData.hairStrand=!0,g.userData.hairIndex=25+p,t.add(g)}return t.scale.setScalar(s.scale),t.userData.archetype="screamer",{group:t,materials:n}}function Om(s,e){const t=new pt,n=[e],i=new Pe({color:2759178,roughness:.95,metalness:0,side:dt});n.push(i);const a=new j(new Ye(.5,.7,2.2,8),i);a.position.y=1.1,a.castShadow=!0,t.add(a);const r=new j(new $e(1.3,.4,.7),i);r.position.y=2.1,r.castShadow=!0,t.add(r);const o=new Pe({color:1707781,roughness:1,metalness:0});n.push(o);const l=new j(new ct(.35,8,8,0,Math.PI*2,0,Math.PI/2),o);l.position.y=2.5,l.castShadow=!0,t.add(l);const c=new j(new $e(.55,.5,.15),o);c.position.set(0,2.45,-.2),t.add(c);const h=new Pe({color:131074,roughness:1,metalness:0});n.push(h);const u=new j(new ct(.25,6,6),h);u.position.set(0,2.45,-.1),t.add(u);const f=new Pe({color:16716032,emissive:16716032,emissiveIntensity:6});n.push(f);for(const S of[-1,1]){const y=new j(new ct(.03,4,4),f);y.position.set(S*.08,2.5,-.22),t.add(y)}for(const S of[-1,1]){const y=new j(new Ye(.12,.09,1,6),i);y.position.set(S*.7,1.7,0),y.rotation.z=S*.3,y.castShadow=!0,t.add(y);const b=new Pe({color:4864554,roughness:.8,metalness:.1});n.push(b);const A=new j(new $e(.2,.15,.2),b);A.position.set(S*.85,1.1,-.05),A.castShadow=!0,t.add(A)}const p=new Pe({color:3815994,metalness:.7,roughness:.4});n.push(p);const g=new j(new Ye(.04,.035,1.4,6),p);g.position.set(.9,1.4,-.1),g.rotation.z=.2,g.castShadow=!0,t.add(g);const v=new j(new Ye(.1,.06,.5,6),p);v.position.set(.95,.65,-.15),v.rotation.z=.2,t.add(v);const m=new Pe({color:5592405,metalness:.8,roughness:.3});n.push(m);for(let S=0;S<8;S++){const y=S/8*Math.PI*2,b=new j(new dn(.02,.12,4),m);b.position.set(.95+Math.cos(y)*.1,.6+S%2*.15,-.15+Math.sin(y)*.1),b.rotation.z=Math.cos(y)*Math.PI/2,b.rotation.x=Math.sin(y)*Math.PI/2,t.add(b)}const d=new Pe({color:9136404,roughness:.6,metalness:.2});n.push(d);for(let S=0;S<12;S++){const y=S/12*Math.PI*2,b=new j(new ct(.035,4,4),d);b.position.set(Math.cos(y)*.4,2.2+Math.sin(y)*.15,Math.sin(y)*.3),t.add(b)}const E=new Pe({color:5592405,metalness:.8,roughness:.3});n.push(E);for(const S of[-1,1])for(let y=0;y<4;y++){const b=new j(new yi(.04,.012,4,6),E);b.position.set(S*.8,.9-y*.12,.05*y),b.rotation.x=y*.3,t.add(b)}for(const S of[-1,1]){const y=new j(new Ye(.15,.12,1,6),i);y.position.set(S*.25,.4,0),y.castShadow=!0,t.add(y)}return t.scale.setScalar(s.scale),t.userData.archetype="butcher",{group:t,materials:n}}function Bm(s,e){const t=new pt,n=nr(s.color);n.transparent=!0,n.opacity=.25,n.side=dt;const i=[n],a=new j(new dn(.55,2.4,8,1,!0),n);a.position.y=1.2,t.add(a);const r=nr(s.color);r.transparent=!0,r.opacity=.15,r.side=dt,i.push(r);const o=new j(new dn(.48,2.1,8,1,!0),r);o.position.y=1.25,t.add(o);const l=new Pe({color:s.color,emissive:s.color,emissiveIntensity:2.5,transparent:!0,opacity:.7});i.push(l);const c=new j(new ct(.2,8,8),l);c.position.y=1.6,c.userData.isPulsingCore=!0,t.add(c);const h=new Pe({color:15658734,roughness:.3,metalness:.1,emissive:1118481,emissiveIntensity:.3});i.push(h);const u=new j(new ct(.18,8,6),h);u.scale.set(1,1.2,.5),u.position.set(0,1.8,-.12),t.add(u);const f=new Pe({color:0,emissive:0,emissiveIntensity:0});i.push(f);for(const m of[-1,1]){const d=new j(new ct(.05,4,4),f);d.position.set(m*.07,1.83,-.2),t.add(d)}const p=new Pe({color:4491519,emissive:4491519,emissiveIntensity:5});i.push(p);for(const m of[-1,1]){const d=new j(new ct(.02,4,4),p);d.position.set(m*.07,1.83,-.23),t.add(d)}const g=new Pe({color:16777215,emissive:16777215,emissiveIntensity:2});i.push(g);const v=[{x:-.08,y:1.88,z:-.22,rx:0,ry:0,rz:.6,len:.12},{x:-.02,y:1.82,z:-.23,rx:0,ry:0,rz:.3,len:.1},{x:.04,y:1.77,z:-.22,rx:0,ry:0,rz:.8,len:.08},{x:.06,y:1.85,z:-.22,rx:0,ry:0,rz:-.4,len:.06},{x:-.04,y:1.75,z:-.21,rx:0,ry:0,rz:1,len:.07}];for(const m of v){const d=new j(new $e(.005,m.len,.005),g);d.position.set(m.x,m.y,m.z),d.rotation.set(m.rx,m.ry,m.rz),t.add(d)}for(let m=0;m<8;m++){const d=m/8*Math.PI*2,E=.6+Math.random()*.4,S=new j(new Ye(.015,.003,E,3),n);S.position.set(Math.cos(d)*.3,.1,Math.sin(d)*.3),S.rotation.z=Math.cos(d)*.4,S.rotation.x=Math.sin(d)*.3,S.userData.tendrilIndex=m,t.add(S)}if(s.category==="caster"){const m=new Pe({color:s.color,emissive:s.color,emissiveIntensity:3,transparent:!0,opacity:.8});i.push(m);for(let d=0;d<4;d++){const E=new j(new ct(.06,4,4),m);E.position.y=1.5,E.userData.orbAngle=d/4*Math.PI*2,E.userData.orbRadius=.6,t.add(E)}}return t.scale.setScalar(s.scale),t.userData.archetype="shade",{group:t,materials:i}}function km(s,e){const t=new pt,n=[e],i=new j(new Ye(.6,.8,2.8,8),e);i.position.y=1.6,i.castShadow=!0,t.add(i);const a=new Pe({color:2228258,emissive:4456516,emissiveIntensity:1.5});n.push(a);for(let c=0;c<5;c++){const h=c/5*Math.PI*2,u=new j(new dn(.06,.8,4),a);u.position.set(Math.cos(h)*.35,3.2,Math.sin(h)*.35),u.rotation.z=Math.cos(h)*.4,u.castShadow=!0,t.add(u)}const r=new j(new ct(.45,8,8),e);r.position.y=2.9,r.castShadow=!0,t.add(r);const o=new Pe({color:16711935,emissive:16711935,emissiveIntensity:5});n.push(o);const l=[[-.18,3,-.3],[.18,3,-.3],[-.1,2.85,-.35],[.1,2.85,-.35]];for(const[c,h,u]of l){const f=new j(new ct(.06,4,4),o);f.position.set(c,h,u),t.add(f)}for(const c of[-1,1]){const h=new j(new Ye(.14,.1,2,6),e);h.position.set(c*1,1.8,0),h.rotation.z=c*.4,h.castShadow=!0,t.add(h)}return t.scale.setScalar(s.scale),t.userData.archetype="butcher",{group:t,materials:n}}function zm(s){const e=nr(s.color);if(e.roughness=.7,e.metalness=.1,s.category==="boss")return km(s,e);switch(Rl(s)){case"screamer":return Oo(s,e);case"shade":return Bm(s);case"butcher":return Om(s,e);default:return Oo(s,e)}}class Vm{constructor(e,t,n){if(this.scene=e,this.typeDef=t,this.position=n.clone(),this.hp=t.hp,this.maxHp=t.hp,this.damage=t.damage,this.speed=t.speed,this.alive=!0,this.state="idle",this.attackCooldown=0,this.attackRange=t.category==="caster"?8:1.8,this.aggroRange=t.category==="caster"?15:12,this.staggerTimer=0,this.animTimer=0,this.floatPhase=Math.random()*Math.PI*2,this.archetype=Rl(t),this.bossPhase=0,this.bossPhaseThresholds=[],t.phases)for(let r=1;r<=t.phases;r++)this.bossPhaseThresholds.push(1-r/t.phases);const{group:i,materials:a}=zm(t);this.mesh=i,this.materials=a,this.mesh.position.copy(this.position),this.scene.add(this.mesh),this.projectileTimer=2+Math.random()*2,this.lootChance=t.lootChance,this.xpValue=t.xp,this.isBeingWatched=!1,this.rushMultiplier=1,this.jumpscareTriggered=!1,this.jumpscareChance=t.category==="stalker"?.08:.03,this.lightStunTimer=0,this.isLit=!1,this.aggressiveTimer=0,this.baseSpeed=t.speed,this.ambientSoundTimer=2+Math.random()*4}takeDamage(e){if(this.alive){if(this.hp-=e,this.staggerTimer=.15,this.state="stagger",this.materials.forEach(t=>{t.emissive&&(t._origEmissiveIntensity=t.emissiveIntensity,t.emissive.setHex(16777215),t.emissiveIntensity=5)}),this.typeDef.category==="boss"){const t=this.hp/this.maxHp;for(;this.bossPhase<this.bossPhaseThresholds.length&&t<=this.bossPhaseThresholds[this.bossPhase];)this.bossPhase++,this.speed*=1.2,this.damage*=1.15}this.hp<=0&&(this.hp=0,this.alive=!1,this.state="dead")}}checkFlashlightHit(e,t,n,i){if(!n||!this.alive){this.isLit=!1;return}const a=new I().subVectors(this.position,e);a.y=0;const r=a.length();if(r>15||r<.5){this.isLit=!1;return}a.normalize();const o=t.clone();o.y=0,o.normalize();const l=a.dot(o);this.isLit=l>.85&&r<10,this.isLit&&r<8?i==="normal"?(this.lightStunTimer+=.016,this.lightStunTimer>.5&&(this.state="stunned",this.staggerTimer=.5)):i==="uv"&&(this.aggressiveTimer=2,this.speed=this.baseSpeed*1.5,this.lightStunTimer=0):this.lightStunTimer=Math.max(0,this.lightStunTimer-.032)}checkIfWatched(e,t){const n=new I().subVectors(this.position,e);n.y=0;const i=n.length();if(i<.5||i>this.aggroRange){this.isBeingWatched=!1;return}n.normalize();const a=t.clone();a.y=0,a.normalize();const r=n.dot(a);this.isBeingWatched=r>.7}update(e,t,n,i){if(!this.alive)return;if(this.attackCooldown=Math.max(0,this.attackCooldown-e),this.animTimer+=e,this.floatPhase+=e*2,this.ambientSoundTimer-=e,this.aggressiveTimer>0&&(this.aggressiveTimer-=e,this.aggressiveTimer<=0&&(this.speed=this.baseSpeed)),n&&i&&this.checkIfWatched(n,i),this.state==="stunned"){this.staggerTimer-=e,this.staggerTimer<=0&&(this.state="chase",this.lightStunTimer=0),this.updateMeshPosition(e);return}if(this.state==="stagger"){this.staggerTimer-=e,this.staggerTimer<=0&&(this.state="chase"),this.materials.forEach(r=>{r.emissive&&r._origEmissiveIntensity!==void 0&&(r.emissiveIntensity=Math.max(r._origEmissiveIntensity,r.emissiveIntensity-e*8),r.emissiveIntensity<=r._origEmissiveIntensity+.1&&r.emissive.setHex(this.typeDef.color))}),this.updateMeshPosition(e);return}const a=this.position.distanceTo(t);a<this.aggroRange&&(this.state="chase"),(this.state==="chase"||this.state==="stare")&&(this.typeDef.behavior==="rush"||this.typeDef.behavior==="flank"||this.typeDef.behavior==="teleport"||this.typeDef.behavior==="swarm"?this.isBeingWatched?(this.state="stare",this.rushMultiplier=1):(this.state="chase",this.rushMultiplier=Math.min(2.5,this.rushMultiplier+e*2),this.executeBehavior(e,t,a)):this.executeBehavior(e,t,a)),a<this.attackRange&&this.attackCooldown<=0&&(this.state="attack"),this.updateMeshPosition(e)}shouldJumpscare(e){return this.jumpscareTriggered||e>3||e<.5||!this.isBeingWatched?!1:Math.random()<this.jumpscareChance*.016}triggerJumpscare(){this.jumpscareTriggered=!0,setTimeout(()=>{this.alive=!1,this.state="dead"},500)}shouldPlayAmbientSound(){return this.ambientSoundTimer<=0?(this.ambientSoundTimer=3+Math.random()*5,!0):!1}executeBehavior(e,t,n){const i=new I().subVectors(t,this.position);i.y=0,i.normalize();const a=this.typeDef.behavior,r=this.rushMultiplier;switch(a){case"rush":case"advance":case"swarm":this.moveToward(t,this.speed*r,e);break;case"flank":{const l=new I(-i.z,0,i.x),c=t.clone().add(l.multiplyScalar(3));n>3?this.moveToward(c,this.speed*r,e):this.moveToward(t,this.speed*r,e);break}case"teleport":if(Math.random()<e*.5&&n>3){const l=Math.min(n-2,5);this.position.add(i.clone().multiplyScalar(l))}else this.moveToward(t,this.speed*.5*r,e);break;case"kite":n<4?this.moveToward(t,-this.speed,e):n>this.attackRange*.8&&this.moveToward(t,this.speed*.5,e);const o=new I(-i.z,0,i.x);o.multiplyScalar(Math.sin(this.animTimer*2)*this.speed*.3*e),this.position.add(o);break;case"charge":n>5?this.moveToward(t,this.speed*.5,e):this.moveToward(t,this.speed*2.5,e);break;case"guard":n<6&&this.moveToward(t,this.speed,e);break;case"trap":{const l=new I(-i.z,0,i.x);l.multiplyScalar(this.speed*e),this.position.add(l),n>6&&this.moveToward(t,this.speed*.5,e);break}case"divebomb":this.position.y<3&&n>4?(this.position.y+=e*2,this.moveToward(t,this.speed*.3,e)):n<5&&(this.position.y=Math.max(.5,this.position.y-e*8),this.moveToward(t,this.speed*2,e));break;case"constrict":this.moveToward(t,this.speed,e);break;case"drift":this.position.x+=Math.sin(this.animTimer)*e*.5,this.position.z+=Math.cos(this.animTimer*.7)*e*.5,this.position.y=1.5+Math.sin(this.floatPhase)*.3;break;case"block":n<3&&this.moveToward(t,this.speed,e);break;case"mimic":this.moveToward(t,this.speed,e);break;case"patrol":n<5?this.moveToward(t,this.speed*1.5,e):(this.position.x+=Math.sin(this.animTimer*.5)*e*2,this.position.z+=Math.cos(this.animTimer*.3)*e*2);break;case"boss_phase":{const l=this.speed*(1+this.bossPhase*.3);this.moveToward(t,l,e);break}default:this.moveToward(t,this.speed,e)}}moveToward(e,t,n){const i=new I().subVectors(e,this.position);i.y=0,i.length()>.2&&(i.normalize(),this.position.x+=i.x*t*n,this.position.z+=i.z*t*n)}updateMeshPosition(e){switch(this.mesh.position.copy(this.position),this.archetype){case"screamer":if(this.state==="chase"){const t=1+Math.sin(this.animTimer*25)*.04,n=1+Math.cos(this.animTimer*30)*.03,i=1+Math.sin(this.animTimer*22+1)*.04;this.mesh.scale.set(this.typeDef.scale*t,this.typeDef.scale*n,this.typeDef.scale*i)}this.mesh.children.forEach(t=>{if(t.userData.hairStrand){const n=t.userData.hairIndex||0;t.rotation.z=Math.sin(this.animTimer*3+n*.7)*.12,t.rotation.x+=Math.cos(this.animTimer*2.5+n*.5)*.002}});break;case"shade":this.mesh.position.y+=Math.sin(this.floatPhase)*.3+.5,this.mesh.rotation.y+=e*.3,this.mesh.children.forEach(t=>{if(t.userData.isPulsingCore&&t.material&&(t.material.emissiveIntensity=1.5+Math.sin(this.animTimer*4)*.8),t.userData.orbAngle!==void 0&&(t.userData.orbAngle+=e*2,t.position.x=Math.cos(t.userData.orbAngle)*t.userData.orbRadius,t.position.z=Math.sin(t.userData.orbAngle)*t.userData.orbRadius),t.userData.tendrilIndex!==void 0){const n=t.userData.tendrilIndex;t.rotation.z=Math.cos(n)*.4+Math.sin(this.animTimer*2+n)*.15}});break;case"butcher":if(this.state==="chase"){const t=Math.sin(this.animTimer*3)*.04;this.mesh.rotation.z=t,this.mesh.rotation.x=Math.sin(this.animTimer*2.5+.5)*.02}break}if(this.state==="stagger"){const t=1+Math.sin(this.animTimer*20)*.1;this.mesh.scale.setScalar(this.typeDef.scale*t)}else if(this.state==="stare"){const t=1+Math.sin(this.animTimer*40)*.02;this.mesh.scale.setScalar(this.typeDef.scale*t)}else if(this.state==="stunned"){const t=.5+Math.sin(this.animTimer*30)*.3;this.materials.forEach(n=>{n.transparent!==void 0&&(n.opacity=t)}),this.mesh.scale.setScalar(this.typeDef.scale*.9)}}canAttack(){return this.state==="attack"&&this.attackCooldown<=0&&this.alive}performAttack(){return this.attackCooldown=this.typeDef.category==="caster"?2.5:1.5,this.state="chase",this.damage}dispose(){this.scene.remove(this.mesh),this.mesh.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose&&e.material.dispose()})}}const Yt=[{id:1,title:"覚醒",subtitle:"The Awakening",description:"Restless spirits stir in the ancient temple grounds.",waves:[{enemies:[{type:"shadow_crawler",count:3}]},{enemies:[{type:"shadow_crawler",count:4},{type:"hitodama",count:4}]},{enemies:[{type:"kodama_imp",count:6}]},{enemies:[{type:"shadow_crawler",count:3},{type:"kodama_imp",count:4}]}],boss:"boss_shinigami",scaling:1},{id:2,title:"徘徊",subtitle:"The Wandering",description:"Deeper spirits emerge from the mist.",waves:[{enemies:[{type:"wall_spider",count:4},{type:"hitodama",count:3}]},{enemies:[{type:"cursed_monk",count:2},{type:"kodama_imp",count:5}]},{enemies:[{type:"obake_lantern",count:3},{type:"shadow_crawler",count:4}]},{enemies:[{type:"wall_spider",count:3},{type:"onibi_flame",count:2}]},{enemies:[{type:"cursed_monk",count:3},{type:"hitodama",count:5}]}],boss:null,eliteWave:[{type:"kappa",count:2}],scaling:1.15},{id:3,title:"穢れ",subtitle:"The Corruption",description:"Dark energy seeps from the walls. The moss grows thick with malice.",waves:[{enemies:[{type:"armored_samurai",count:2},{type:"onibi_flame",count:3}]},{enemies:[{type:"phase_wraith",count:3},{type:"kodama_imp",count:4}]},{enemies:[{type:"stone_guardian",count:1},{type:"shadow_crawler",count:5}]},{enemies:[{type:"ghost_mage",count:2},{type:"wall_spider",count:4}]},{enemies:[{type:"armored_samurai",count:2},{type:"onibi_flame",count:3},{type:"hitodama",count:3}]}],boss:null,eliteWave:[{type:"gashadokuro",count:1},{type:"cursed_monk",count:2}],scaling:1.3},{id:4,title:"炎獄",subtitle:"The Inferno",description:"Flames consume the inner temple. Fire spirits awaken.",waves:[{enemies:[{type:"onibi_flame",count:4},{type:"cursed_monk",count:2}]},{enemies:[{type:"iron_oni",count:2},{type:"obake_lantern",count:3}]},{enemies:[{type:"armored_samurai",count:3},{type:"ghost_mage",count:2}]},{enemies:[{type:"jorougumo",count:2},{type:"phase_wraith",count:3}]},{enemies:[{type:"iron_oni",count:2},{type:"onibi_flame",count:4},{type:"kodama_imp",count:4}]}],boss:null,eliteWave:[{type:"tengu",count:2},{type:"iron_oni",count:1}],scaling:1.5},{id:5,title:"蜘蛛巣",subtitle:"The Web",description:"Spider demons have claimed these halls. Every step could be a trap.",waves:[{enemies:[{type:"jorougumo",count:3},{type:"wall_spider",count:5}]},{enemies:[{type:"yuki_onna",count:2},{type:"stone_guardian",count:2}]},{enemies:[{type:"doppelganger",count:2},{type:"ghost_mage",count:3}]},{enemies:[{type:"nurikabe",count:1},{type:"jorougumo",count:3},{type:"onibi_flame",count:3}]},{enemies:[{type:"nure_onna",count:1},{type:"phase_wraith",count:4},{type:"wall_spider",count:4}]}],boss:"boss_orochi",scaling:1.7},{id:6,title:"業火",subtitle:"Hellfire",description:"The boundary between the living and the dead begins to blur.",waves:[{enemies:[{type:"tengu",count:2},{type:"iron_oni",count:2},{type:"onibi_flame",count:3}]},{enemies:[{type:"gashadokuro",count:1},{type:"armored_samurai",count:3},{type:"ghost_mage",count:2}]},{enemies:[{type:"yuki_onna",count:3},{type:"doppelganger",count:2}]},{enemies:[{type:"nure_onna",count:2},{type:"jorougumo",count:2},{type:"phase_wraith",count:3}]},{enemies:[{type:"tengu",count:2},{type:"gashadokuro",count:1},{type:"stone_guardian",count:2}]}],boss:null,eliteWave:[{type:"gashadokuro",count:2},{type:"tengu",count:2}],scaling:2},{id:7,title:"黄泉",subtitle:"The Underworld",description:"You descend into Yomi. Reality fractures around you.",waves:[{enemies:[{type:"phase_wraith",count:5},{type:"doppelganger",count:3}]},{enemies:[{type:"gashadokuro",count:2},{type:"yuki_onna",count:3}]},{enemies:[{type:"iron_oni",count:3},{type:"nure_onna",count:2},{type:"ghost_mage",count:3}]},{enemies:[{type:"tengu",count:3},{type:"jorougumo",count:3}]},{enemies:[{type:"stone_guardian",count:3},{type:"gashadokuro",count:1},{type:"onibi_flame",count:5}]},{enemies:[{type:"doppelganger",count:3},{type:"phase_wraith",count:4},{type:"nurikabe",count:1}]}],boss:null,eliteWave:[{type:"nure_onna",count:2},{type:"gashadokuro",count:2}],scaling:2.5},{id:8,title:"深淵",subtitle:"The Abyss",description:"The void calls. Only the strongest survive its pull.",waves:[{enemies:[{type:"gashadokuro",count:2},{type:"tengu",count:3},{type:"ghost_mage",count:3}]},{enemies:[{type:"nure_onna",count:2},{type:"iron_oni",count:3},{type:"yuki_onna",count:2}]},{enemies:[{type:"doppelganger",count:4},{type:"phase_wraith",count:4}]},{enemies:[{type:"stone_guardian",count:2},{type:"gashadokuro",count:2},{type:"jorougumo",count:3}]},{enemies:[{type:"tengu",count:3},{type:"nure_onna",count:2},{type:"iron_oni",count:2},{type:"onibi_flame",count:4}]}],boss:null,eliteWave:[{type:"gashadokuro",count:3},{type:"tengu",count:3}],scaling:3},{id:9,title:"終焉",subtitle:"The End of Days",description:"The final guardians of Yomi stand between you and the Demon King.",waves:[{enemies:[{type:"gashadokuro",count:3},{type:"nure_onna",count:3},{type:"tengu",count:3}]},{enemies:[{type:"iron_oni",count:4},{type:"stone_guardian",count:3},{type:"yuki_onna",count:3}]},{enemies:[{type:"doppelganger",count:4},{type:"ghost_mage",count:4},{type:"jorougumo",count:3}]},{enemies:[{type:"gashadokuro",count:2},{type:"nurikabe",count:2},{type:"tengu",count:3},{type:"phase_wraith",count:5}]},{enemies:[{type:"nure_onna",count:3},{type:"gashadokuro",count:3},{type:"iron_oni",count:3},{type:"doppelganger",count:3}]}],boss:"boss_orochi",scaling:3.5},{id:10,title:"終響",subtitle:"The Final Echo",description:"Izanami, Goddess of Death, awaits in the heart of the Void.",waves:[{enemies:[{type:"gashadokuro",count:3},{type:"tengu",count:3},{type:"nure_onna",count:3},{type:"doppelganger",count:3}]},{enemies:[{type:"iron_oni",count:4},{type:"stone_guardian",count:3},{type:"yuki_onna",count:4},{type:"ghost_mage",count:4}]},{enemies:[{type:"gashadokuro",count:4},{type:"nure_onna",count:3},{type:"tengu",count:4},{type:"jorougumo",count:3}]}],boss:"boss_izanami",scaling:4}];class Gm{constructor(e){this.scene=e,this.currentChapter=0,this.currentWave=0,this.enemies=[],this.state="chapter_intro",this.stateTimer=0,this.spawnQueue=[],this.spawnTimer=0,this.spawnInterval=.4,this.totalKills=0,this.chapterKills=0,this.spawnPoints=[],this.arenaMin=new I(-40,0,-10),this.arenaMax=new I(40,0,80)}setSpawnPoints(e){this.spawnPoints=e}setArenaBounds(e){if(!e||e.length===0)return;let t=1/0,n=1/0,i=-1/0,a=-1/0;for(const r of e)t=Math.min(t,r.x),n=Math.min(n,r.z),i=Math.max(i,r.x+r.w),a=Math.max(a,r.z+r.h);this.arenaMin.set(t,0,n),this.arenaMax.set(i,0,a)}getChapterData(){return Yt[this.currentChapter]||null}getChapterCount(){return Yt.length}getState(){return{state:this.state,chapter:this.currentChapter+1,chapterTitle:Yt[this.currentChapter]?.title||"",chapterSubtitle:Yt[this.currentChapter]?.subtitle||"",wave:this.currentWave+1,totalWaves:this.getTotalWaves(),enemiesRemaining:this.enemies.filter(e=>e.alive).length,totalKills:this.totalKills}}getTotalWaves(){const e=Yt[this.currentChapter];if(!e)return 0;let t=e.waves.length;return e.boss&&t++,e.eliteWave&&t++,t}startChapter(e){this.currentChapter=e,this.currentWave=0,this.chapterKills=0,this.state="chapter_intro",this.stateTimer=0,this.clearEnemies()}getScaling(){return Yt[this.currentChapter]?.scaling||1}update(e,t){switch(this.stateTimer+=e,this.state){case"chapter_intro":this.stateTimer>4&&(this.state="wave_active",this.stateTimer=0,this.beginWave());break;case"wave_active":this.processSpawnQueue(e,t),this.updateEnemies(e,t),this.spawnQueue.length===0&&this.enemies.every(n=>!n.alive)&&(this.state="wave_clear",this.stateTimer=0);break;case"wave_clear":this.stateTimer>2&&this.advanceWave();break;case"shop":break;case"boss_intro":this.stateTimer>3&&(this.state="boss_active",this.stateTimer=0,this.spawnBoss());break;case"boss_active":this.processSpawnQueue(e,t),this.updateEnemies(e,t),this.enemies.every(n=>!n.alive)&&this.spawnQueue.length===0&&(this.state="chapter_complete",this.stateTimer=0);break}}advanceWave(){const e=Yt[this.currentChapter];this.currentWave++,this.clearDeadEnemies();const t=e.waves.length,n=!!e.eliteWave,i=!!e.boss;this.currentWave<t?this.currentWave%2===0?(this.state="shop",this.stateTimer=0):(this.state="wave_active",this.stateTimer=0,this.beginWave()):this.currentWave===t&&n?(this.state="shop",this.stateTimer=0):this.currentWave===t+(n?1:0)&&n?(this.state="wave_active",this.stateTimer=0,this.beginEliteWave()):i?(this.state="boss_intro",this.stateTimer=0):(this.state="chapter_complete",this.stateTimer=0)}closeShop(){if(this.state!=="shop")return;const e=Yt[this.currentChapter],t=e.waves.length;this.currentWave<t?(this.state="wave_active",this.stateTimer=0,this.beginWave()):e.eliteWave&&this.currentWave===t?(this.state="wave_active",this.stateTimer=0,this.beginEliteWave()):e.boss?(this.state="boss_intro",this.stateTimer=0):(this.state="chapter_complete",this.stateTimer=0)}advanceChapter(){if(this.state!=="chapter_complete")return;const e=this.currentChapter+1;e>=Yt.length?this.state="game_complete":this.startChapter(e)}beginWave(){const t=Yt[this.currentChapter].waves[this.currentWave];if(!t)return;this.spawnQueue=[];const n=this.getScaling();for(const i of t.enemies){const a=oa[i.type];if(a)for(let r=0;r<i.count;r++)this.spawnQueue.push({typeDef:a,scaling:n})}for(let i=this.spawnQueue.length-1;i>0;i--){const a=Math.floor(Math.random()*(i+1));[this.spawnQueue[i],this.spawnQueue[a]]=[this.spawnQueue[a],this.spawnQueue[i]]}this.spawnTimer=0}beginEliteWave(){const e=Yt[this.currentChapter];if(!e.eliteWave)return;this.spawnQueue=[];const t=this.getScaling();for(const n of e.eliteWave){const i=oa[n.type];if(i)for(let a=0;a<n.count;a++)this.spawnQueue.push({typeDef:i,scaling:t})}this.spawnTimer=0}spawnBoss(){const e=Yt[this.currentChapter];if(!e.boss)return;const t=oa[e.boss];if(!t)return;const n=this.spawnPoints.length>0?this.spawnPoints[Math.floor(Math.random()*this.spawnPoints.length)].clone():new I(0,0,30),i=this.getScaling(),a=this.createScaledEnemy(t,n,i);a.isBoss=!0,this.enemies.push(a)}createScaledEnemy(e,t,n){const i={...e};i.hp=Math.round(e.hp*n),i.damage=Math.round(e.damage*n),i.xp=Math.round(e.xp*n);const a=new Vm(this.scene,i,t);return a.maxHp=i.hp,a.hp=i.hp,a}processSpawnQueue(e,t){if(this.spawnQueue.length!==0)for(this.spawnTimer+=e;this.spawnTimer>=this.spawnInterval&&this.spawnQueue.length>0;){this.spawnTimer-=this.spawnInterval;const n=this.spawnQueue.shift(),i=this.getSpawnPosition(t),a=this.createScaledEnemy(n.typeDef,i,n.scaling);this.enemies.push(a)}}getSpawnPosition(e){if(this.spawnPoints.length>0){const t=this.spawnPoints.filter(n=>n.distanceTo(e)>10);if(t.length>0){const n=t[Math.floor(Math.random()*t.length)].clone();return n.x+=(Math.random()-.5)*6,n.z+=(Math.random()-.5)*6,n}}for(let t=0;t<10;t++){const n=Math.floor(Math.random()*4);let i,a;const r=this.arenaMax.x-this.arenaMin.x,o=this.arenaMax.z-this.arenaMin.z;switch(n){case 0:i=this.arenaMin.x+Math.random()*4,a=this.arenaMin.z+Math.random()*o;break;case 1:i=this.arenaMax.x-Math.random()*4,a=this.arenaMin.z+Math.random()*o;break;case 2:a=this.arenaMin.z+Math.random()*4,i=this.arenaMin.x+Math.random()*r;break;case 3:a=this.arenaMax.z-Math.random()*4,i=this.arenaMin.x+Math.random()*r;break}const l=new I(i,0,a);if(l.distanceTo(e)>8)return l}return new I(this.arenaMax.x-2,0,this.arenaMin.z+10)}updateEnemies(e,t){for(const n of this.enemies)n.update(e,t)}getAliveEnemies(){return this.enemies.filter(e=>e.alive)}getBoss(){return this.enemies.find(e=>e.isBoss&&e.alive)||null}onEnemyKilled(){this.totalKills++,this.chapterKills++}clearDeadEnemies(){for(let e=this.enemies.length-1;e>=0;e--)this.enemies[e].alive||(this.enemies[e].dispose(),this.enemies.splice(e,1))}clearEnemies(){for(const e of this.enemies)e.dispose();this.enemies=[],this.spawnQueue=[]}}const Bo=[{id:"soul_shard",name:"Soul Shard",rarity:"common",value:10,description:"A fragment of spiritual energy"},{id:"cursed_bone",name:"Cursed Bone",rarity:"common",value:15,description:"Bone infused with malice"},{id:"spirit_silk",name:"Spirit Silk",rarity:"uncommon",value:30,description:"Ethereal thread from beyond"},{id:"oni_horn",name:"Oni Horn",rarity:"uncommon",value:40,description:"Horn of a defeated demon"},{id:"dragon_scale",name:"Dragon Scale",rarity:"rare",value:80,description:"Iridescent scale of power"},{id:"void_crystal",name:"Void Crystal",rarity:"rare",value:100,description:"Condensed nothingness"},{id:"divine_magatama",name:"Divine Magatama",rarity:"legendary",value:250,description:"Sacred jewel of the gods"}],Hm={common:8947848,uncommon:3385907,rare:3368652,legendary:13408512},us=[{id:"health_charm",name:"Health Charm",cost:50,effect:"heal",value:30,description:"Restores 30 HP"},{id:"mana_incense",name:"Mana Incense",cost:40,effect:"mana",value:40,description:"Restores 40 MP"},{id:"barrier_talisman",name:"Barrier Talisman",cost:80,effect:"shield",value:20,description:"Temporary shield"},{id:"speed_sake",name:"Speed Sake",cost:60,effect:"speed",value:5,description:"5s speed boost"}];class Wm{constructor(e){this.scene=e,this.droppedItems=[],this.inventory={fragments:0,artifacts:{},consumables:{}},this.pickupRange=2.5,us.forEach(t=>{this.inventory.consumables[t.id]=0})}spawnLoot(e,t,n){const i=Math.floor(n*(.5+Math.random()*.5));if(this.spawnDrop(e.clone(),"fragments",i),Math.random()<t){const a=this.rollRarity(t),r=Bo.filter(c=>c.rarity===a),o=r[Math.floor(Math.random()*r.length)],l=e.clone();l.x+=(Math.random()-.5)*1,l.z+=(Math.random()-.5)*1,this.spawnDrop(l,"artifact",o)}}rollRarity(e){const t=Math.random();return t<.03*e?"legendary":t<.12*e?"rare":t<.35*e?"uncommon":"common"}spawnDrop(e,t,n){const i=t==="fragments"?6737151:Hm[n.rarity]||16777215,a=t==="fragments"?new ys(.12,0):new ys(.18,1),r=new bs({color:i,transparent:!0,opacity:.9}),o=new j(a,r);o.position.copy(e),o.position.y=.5,this.scene.add(o),this.droppedItems.push({mesh:o,type:t,data:n,age:0,lifetime:30})}update(e,t){for(let n=this.droppedItems.length-1;n>=0;n--){const i=this.droppedItems[n];i.age+=e,i.mesh.rotation.y+=e*2,i.mesh.position.y=.5+Math.sin(i.age*3)*.15;const a=t.distanceTo(i.mesh.position);if(a<this.pickupRange){const r=t.clone().sub(i.mesh.position).normalize();if(i.mesh.position.add(r.multiplyScalar(e*8)),a<.8){this.collectItem(i),this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.droppedItems.splice(n,1);continue}}i.age>i.lifetime-3&&(i.mesh.material.opacity=Math.max(0,(i.lifetime-i.age)/3)),i.age>=i.lifetime&&(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.droppedItems.splice(n,1))}}collectItem(e){if(e.type==="fragments")this.inventory.fragments+=e.data;else if(e.type==="artifact"){const t=e.data.id;this.inventory.artifacts[t]=(this.inventory.artifacts[t]||0)+1}}buyConsumable(e){const t=us.find(n=>n.id===e);return!t||this.inventory.fragments<t.cost?!1:(this.inventory.fragments-=t.cost,this.inventory.consumables[t.id]++,!0)}useConsumable(e){return(this.inventory.consumables[e]||0)<=0?null:(this.inventory.consumables[e]--,us.find(t=>t.id===e))}getConsumables(){return us}getArtifacts(){return Bo}getInventory(){return this.inventory}}const Xm=[{id:"earth_dmg",element:"earth",stat:"damage",cost:100,artifact:"cursed_bone",artCount:2,increment:.15,label:"Earth Damage"},{id:"earth_cd",element:"earth",stat:"cooldownMult",cost:120,artifact:"soul_shard",artCount:3,increment:-.1,label:"Earth Cooldown"},{id:"water_dmg",element:"water",stat:"damage",cost:100,artifact:"spirit_silk",artCount:1,increment:.15,label:"Water Damage"},{id:"water_range",element:"water",stat:"range",cost:80,artifact:"soul_shard",artCount:2,increment:.2,label:"Water Range"},{id:"fire_dmg",element:"fire",stat:"damage",cost:150,artifact:"oni_horn",artCount:1,increment:.2,label:"Fire Damage"},{id:"fire_range",element:"fire",stat:"range",cost:130,artifact:"cursed_bone",artCount:3,increment:.15,label:"Fire Range"},{id:"wind_dmg",element:"wind",stat:"damage",cost:100,artifact:"spirit_silk",artCount:1,increment:.15,label:"Wind Damage"},{id:"wind_cd",element:"wind",stat:"cooldownMult",cost:90,artifact:"soul_shard",artCount:2,increment:-.08,label:"Wind Speed"},{id:"void_dmg",element:"void_",stat:"damage",cost:200,artifact:"void_crystal",artCount:1,increment:.2,label:"Void Damage"},{id:"void_range",element:"void_",stat:"range",cost:180,artifact:"dragon_scale",artCount:1,increment:.2,label:"Void Range"},{id:"unlock_fire",element:"fire",stat:"unlock",cost:300,artifact:"oni_horn",artCount:2,increment:0,label:"Unlock Fire"},{id:"unlock_wind",element:"wind",stat:"unlock",cost:250,artifact:"spirit_silk",artCount:3,increment:0,label:"Unlock Wind"},{id:"unlock_void",element:"void_",stat:"unlock",cost:500,artifact:"void_crystal",artCount:2,increment:0,label:"Unlock Void"}];function qm(){return Xm}function ko(s,e){return!(e.fragments<s.cost||s.artifact&&(e.artifacts[s.artifact]||0)<s.artCount)}function Ym(s,e,t){e.fragments-=s.cost,s.artifact&&(e.artifacts[s.artifact]-=s.artCount),s.stat==="unlock"?t.unlockElement(s.element):t.upgradeStat(s.element,s.stat,s.increment)}const Ii=[{id:"silent_step",name:"Silent Step",branch:"movement",tier:1,cost:50,description:"Reduce noise by 30%",effect:{noiseReduction:.3}},{id:"quick_dash",name:"Quick Dash",branch:"movement",tier:2,cost:120,description:"Shift+direction to dash",effect:{dashUnlock:!0}},{id:"phantom_step",name:"Phantom Step",branch:"movement",tier:3,cost:250,description:"+30% movement speed",effect:{speedBonus:.3}},{id:"rapid_fire",name:"Rapid Fire",branch:"combat",tier:1,cost:60,description:"-15% cooldown on all elements",effect:{cooldownReduction:.15}},{id:"piercing",name:"Piercing Shots",branch:"combat",tier:2,cost:140,description:"Projectiles pierce 1 extra target",effect:{pierce:1}},{id:"elemental_surge",name:"Elemental Surge",branch:"combat",tier:3,cost:300,description:"+25% damage to all elements",effect:{damageBonus:.25}},{id:"auto_heal",name:"Auto-Heal",branch:"survival",tier:1,cost:50,description:"+2 HP/s when out of combat",effect:{healRate:2}},{id:"mana_surge",name:"Mana Surge",branch:"survival",tier:2,cost:120,description:"+50% mana regen rate",effect:{manaRegenBonus:.5}},{id:"iron_will",name:"Iron Will",branch:"survival",tier:3,cost:250,description:"-20% damage taken",effect:{damageReduction:.2}},{id:"critical_strike",name:"Critical Strike",branch:"mastery",tier:1,cost:75,description:"10% chance for 2x damage",effect:{critChance:.1,critMulti:2}},{id:"soul_siphon",name:"Soul Siphon",branch:"mastery",tier:2,cost:150,description:"Kills restore 5 HP",effect:{lifeOnKill:5}},{id:"transcendence",name:"Transcendence",branch:"mastery",tier:3,cost:350,description:"All elements unlocked permanently",effect:{unlockAll:!0}}];class Km{constructor(){this.karma=0,this.totalKarma=0,this.unlocked=new Set}addKarma(e){this.karma+=e,this.totalKarma+=e}canUnlock(e){const t=Ii.find(n=>n.id===e);return!(!t||this.unlocked.has(e)||this.karma<t.cost||t.tier>1&&!Ii.filter(i=>i.branch===t.branch&&i.tier===t.tier-1).some(i=>this.unlocked.has(i.id)))}unlock(e){const t=Ii.find(n=>n.id===e);return!t||!this.canUnlock(e)?!1:(this.karma-=t.cost,this.unlocked.add(e),!0)}has(e){return this.unlocked.has(e)}getEffects(){const e={};for(const t of this.unlocked){const n=Ii.find(i=>i.id===t);if(n)for(const[i,a]of Object.entries(n.effect))typeof a=="boolean"?e[i]=!0:e[i]=(e[i]||0)+a}return e}getSkills(){return Ii}toJSON(){return{karma:this.karma,totalKarma:this.totalKarma,unlocked:[...this.unlocked]}}fromJSON(e){e&&(this.karma=e.karma||0,this.totalKarma=e.totalKarma||0,this.unlocked=new Set(e.unlocked||[]))}}const $m={weapon:{common:["Old Talisman","Worn Ofuda","Cracked Bell","Rusty Gohei"],uncommon:["Spirit Ofuda","Moon Bell","Jade Talisman","Iron Gohei"],rare:["Blessed Ofuda","Thunder Bell","Dragon Talisman","Sacred Gohei"],legendary:["Divine Artifact","Celestial Bell","Kusanagi Fragment","Amaterasu Seal"]},amulet:{common:["Wooden Magatama","Clay Bead","Hemp Cord"],uncommon:["Jade Magatama","Spirit Bead","Silver Cord"],rare:["Obsidian Magatama","Dragon Bead","Gold Cord"],legendary:["Yasakani Magatama","Star Bead","Divine Cord"]},ring:{common:["Stone Ring","Bone Band","Copper Circle"],uncommon:["Iron Ring","Spirit Band","Silver Circle"],rare:["Dragon Ring","Ghost Band","Gold Circle"],legendary:["Ring of Izanagi","Void Band","Celestial Circle"]}},zo=[{id:"fire_dmg",label:"+{v}% Fire Damage",min:3,max:15},{id:"water_dmg",label:"+{v}% Water Damage",min:3,max:15},{id:"earth_dmg",label:"+{v}% Earth Damage",min:3,max:15},{id:"wind_dmg",label:"+{v}% Wind Damage",min:3,max:15},{id:"void_dmg",label:"+{v}% Void Damage",min:3,max:15},{id:"all_dmg",label:"+{v}% All Damage",min:2,max:8},{id:"cooldown",label:"-{v}% Cooldown",min:3,max:12},{id:"max_hp",label:"+{v} Max HP",min:5,max:30},{id:"max_mp",label:"+{v} Max MP",min:5,max:25},{id:"hp_regen",label:"+{v} HP/s Regen",min:1,max:5},{id:"mp_regen",label:"+{v} MP/s Regen",min:1,max:4},{id:"move_speed",label:"+{v}% Move Speed",min:3,max:10},{id:"loot_chance",label:"+{v}% Loot Chance",min:5,max:20},{id:"noise_reduce",label:"-{v}% Noise",min:5,max:20},{id:"crit_chance",label:"+{v}% Crit Chance",min:2,max:8}],jm={common:1,uncommon:2,rare:3,legendary:4},Zm={common:"#888",uncommon:"#3a3",rare:"#36c",legendary:"#c90"};function Jm(s,e,t){const n=$m[s][e],i=n[Math.floor(Math.random()*n.length)],a=jm[e],r=[],o=new Set;for(let l=0;l<a;l++){let c;do c=zo[Math.floor(Math.random()*zo.length)];while(o.has(c.id));o.add(c.id);const h=1+t*.12,u=Math.round((c.min+Math.random()*(c.max-c.min))*h);r.push({id:c.id,label:c.label.replace("{v}",u),value:u})}return{name:i,slot:s,rarity:e,stats:r,chapter:t,id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)}}function Qm(s,e){if(Math.random()>e*.3)return null;const t=["weapon","amulet","ring"][Math.floor(Math.random()*3)],n=Math.random();let i;return n<.02*e?i="legendary":n<.08*e?i="rare":n<.25*e?i="uncommon":i="common",Jm(t,i,s)}function e0(s){const e={};for(const t of["weapon","amulet","ring"]){const n=s[t];if(n)for(const i of n.stats)e[i.id]=(e[i.id]||0)+i.value}return e}function Vo(s){return Zm[s]||"#888"}function t0(){return["weapon","amulet","ring"]}const ds="zankyo_save_v1";class Wn{static save(e){try{const t={version:1,timestamp:Date.now(),chapter:e.chapter,hp:e.hp,maxHp:e.maxHp,mana:e.mana,maxMana:e.maxMana,inventory:e.inventory,equipped:e.equipped,equipmentBag:e.equipmentBag,skills:e.skills,combatElements:e.combatElements,combatStats:e.combatStats,totalKills:e.totalKills,playTime:e.playTime};return localStorage.setItem(ds,JSON.stringify(t)),!0}catch(t){return console.warn("Save failed:",t),!1}}static load(){try{const e=localStorage.getItem(ds);if(!e)return null;const t=JSON.parse(e);return t.version!==1?null:t}catch(e){return console.warn("Load failed:",e),null}}static hasSave(){return localStorage.getItem(ds)!==null}static deleteSave(){localStorage.removeItem(ds)}static getSaveInfo(){const e=Wn.load();return e?{chapter:e.chapter,playTime:e.playTime,totalKills:e.totalKills,date:new Date(e.timestamp).toLocaleDateString()}:null}}const Go={ja:{flashlight:"懐中電灯",heal:"Q — 回復",manaKey:"R — マナ",flashlightOn:"懐中電灯 ON",flashlightOff:"懐中電灯 OFF",saved:"セーブ完了",objective:"現在の目標",clearWave:"ウェーブクリア",defeatBoss:"ボスを倒せ",findKey:"鍵を探せ",gameOver:"死亡",respawnMsg:"最後のセーブポイントから再開...",controls:"WASD — 移動 | Shift — ダッシュ | マウス — 視点",controlsMore:"F — 懐中電灯 | K — スキル | M — マップ | Tab — ショップ",controlsInteract:"1-5 — 属性選択 | クリック — 詠唱 | E — 操作",settingsTitle:"設定 & ヘルプ",howToPlay:"遊び方",language:"言語",close:"閉じる",saveShrine:"E — 神社でセーブ",invincible:"無敵",lightMode:"照明",normal:"ノーマル",uv:"UV",off:"オフ",surviveWave:"ウェーブ {wave}/{total} を生き残れ — 敵を全滅させろ（残り{remaining}体）",defeatBossName:"{name} を倒せ",visitShop:"ショップを訪問 (K) — 次のウェーブに備えよ",findExit:"{wing}棟の出口を探せ",exploreTemple:"寺院を探索せよ。安全を見つけろ。",openDoor:"E — 扉を開ける",closeDoor:"E — 扉を閉める",hide:"E — 隠れる",exitHiding:"E — 隠れ場所から出る",hiding:"隠れ中... Eで出る",clickToBegin:"クリックして開始",entering:"寺院に入る...",respawnAtSave:"最後のセーブからリスポーン",restartBeginning:"最初からやり直す",soulConsumed:"魂が喰われた",chapterComplete:"浄化",nextChapter:"次の章へ",enemiesDefeated:"倒した敵",karma:"カルマ",fragments:"霊魂の欠片",upgrades:"アップグレード",consumables:"消耗品",skills:"スキル（カルマ）",equipment:"装備",continueShop:"クリックして続行 | K — 切替",map:"地図",pressToClose:"{key} または ESC で閉じる",wingNorth:"北",wingEast:"東",wingWest:"西",introLine1:"この呪われた寺で目覚めた...",introLine2:"扉は封印されている。壁が呼吸している。",introLine3:"出口を見つけなければ...",introLine4:"...奴らに見つかる前に。",boss:"ボス",prepareYourself:"覚悟せよ"},en:{flashlight:"FLASHLIGHT",heal:"Q — HEAL",manaKey:"R — MANA",flashlightOn:"FLASHLIGHT ON",flashlightOff:"FLASHLIGHT OFF",saved:"SAVED",objective:"Current Objective",clearWave:"Clear Wave",defeatBoss:"Defeat the Boss",findKey:"Find the Key",gameOver:"YOU DIED",respawnMsg:"Loading last save point...",controls:"WASD — Move | Shift — Sprint | Mouse — Look",controlsMore:"F — Flashlight | K — Skills | M — Map | Tab — Shop",controlsInteract:"1-5 — Element Select | Click — Cast | E — Interact",settingsTitle:"SETTINGS & HELP",howToPlay:"HOW TO PLAY",language:"Language",close:"CLOSE",saveShrine:"PRESS E — SAVE AT SHRINE",invincible:"INVINCIBLE",lightMode:"LIGHT",normal:"NORMAL",uv:"UV",off:"OFF",surviveWave:"Survive Wave {wave}/{total} — Eliminate all enemies ({remaining} remaining)",defeatBossName:"Defeat {name}",visitShop:"Visit the shop (K) — Prepare for the next wave",findExit:"Find the exit in the {wing} Wing",exploreTemple:"Explore the temple. Find safety.",openDoor:"E — OPEN DOOR",closeDoor:"E — CLOSE DOOR",hide:"E — HIDE",exitHiding:"E — EXIT HIDING",hiding:"HIDING... PRESS E TO EXIT",clickToBegin:"CLICK TO BEGIN",entering:"ENTERING THE TEMPLE...",respawnAtSave:"RESPAWN AT LAST SAVE",restartBeginning:"RESTART FROM BEGINNING",soulConsumed:"YOUR SOUL HAS BEEN CONSUMED",chapterComplete:"PURIFIED",nextChapter:"NEXT CHAPTER",enemiesDefeated:"ENEMIES DEFEATED",karma:"KARMA",fragments:"FRAGMENTS",upgrades:"UPGRADES",consumables:"CONSUMABLES",skills:"SKILLS (KARMA)",equipment:"EQUIPMENT",continueShop:"CLICK TO CONTINUE | K — TOGGLE",map:"MAP",pressToClose:"PRESS {key} OR ESC TO CLOSE",wingNorth:"North",wingEast:"East",wingWest:"West",introLine1:"I woke up in this cursed temple...",introLine2:"The doors are sealed. The walls breathe.",introLine3:"I must find the exit...",introLine4:"...before they find me.",boss:"BOSS",prepareYourself:"Prepare yourself"},zh:{flashlight:"手电筒",heal:"Q — 治疗",manaKey:"R — 法力",flashlightOn:"手电筒 开",flashlightOff:"手电筒 关",saved:"已保存",objective:"当前目标",clearWave:"清除波次",defeatBoss:"击败首领",findKey:"寻找钥匙",gameOver:"你死了",respawnMsg:"正在加载上次存档...",controls:"WASD — 移动 | Shift — 冲刺 | 鼠标 — 视角",controlsMore:"F — 手电筒 | K — 技能 | M — 地图 | Tab — 商店",controlsInteract:"1-5 — 元素选择 | 点击 — 施法 | E — 互动",settingsTitle:"设置 & 帮助",howToPlay:"如何游玩",language:"语言",close:"关闭",saveShrine:"E — 在神龛保存",invincible:"无敌",lightMode:"灯光",normal:"普通",uv:"紫外线",off:"关",surviveWave:"生存波次 {wave}/{total} — 消灭所有敌人（剩余{remaining}）",defeatBossName:"击败 {name}",visitShop:"前往商店 (K) — 准备下一波",findExit:"在{wing}翼寻找出口",exploreTemple:"探索寺庙。寻找安全。",openDoor:"E — 开门",closeDoor:"E — 关门",hide:"E — 躲藏",exitHiding:"E — 离开藏身处",hiding:"躲藏中... 按E离开",clickToBegin:"点击开始",entering:"进入寺庙...",respawnAtSave:"从上次存档重生",restartBeginning:"从头开始",soulConsumed:"你的灵魂已被吞噬",chapterComplete:"净化",nextChapter:"下一章",enemiesDefeated:"击败敌人",karma:"因果",fragments:"碎片",upgrades:"升级",consumables:"消耗品",skills:"技能（因果）",equipment:"装备",continueShop:"点击继续 | K — 切换",map:"地图",pressToClose:"按 {key} 或 ESC 关闭",wingNorth:"北",wingEast:"东",wingWest:"西",introLine1:"我在这座被诅咒的寺庙中醒来...",introLine2:"大门被封印。墙壁在呼吸。",introLine3:"我必须找到出口...",introLine4:"...在他们找到我之前。",boss:"首领",prepareYourself:"做好准备"},ko:{flashlight:"손전등",heal:"Q — 회복",manaKey:"R — 마나",flashlightOn:"손전등 켜짐",flashlightOff:"손전등 꺼짐",saved:"저장 완료",objective:"현재 목표",clearWave:"웨이브 클리어",defeatBoss:"보스를 쓰러뜨려라",findKey:"열쇠를 찾아라",gameOver:"사망",respawnMsg:"마지막 세이브 포인트에서 재시작...",controls:"WASD — 이동 | Shift — 달리기 | 마우스 — 시점",controlsMore:"F — 손전등 | K — 스킬 | M — 맵 | Tab — 상점",controlsInteract:"1-5 — 속성 선택 | 클릭 — 시전 | E — 상호작용",settingsTitle:"설정 & 도움말",howToPlay:"게임 방법",language:"언어",close:"닫기",saveShrine:"E — 신사에서 저장",invincible:"무적",lightMode:"조명",normal:"일반",uv:"UV",off:"끄기",surviveWave:"웨이브 {wave}/{total} 생존 — 모든 적 처치 (잔여 {remaining})",defeatBossName:"{name} 처치",visitShop:"상점 방문 (K) — 다음 웨이브 준비",findExit:"{wing} 구역에서 출구를 찾아라",exploreTemple:"사원을 탐험하라. 안전을 찾아라.",openDoor:"E — 문 열기",closeDoor:"E — 문 닫기",hide:"E — 숨기",exitHiding:"E — 숨은 곳에서 나오기",hiding:"숨는 중... E를 눌러 나오기",clickToBegin:"클릭하여 시작",entering:"사원에 진입 중...",respawnAtSave:"마지막 세이브에서 부활",restartBeginning:"처음부터 다시 시작",soulConsumed:"당신의 영혼이 삼켜졌다",chapterComplete:"정화",nextChapter:"다음 챕터",enemiesDefeated:"처치한 적",karma:"카르마",fragments:"파편",upgrades:"업그레이드",consumables:"소모품",skills:"스킬 (카르마)",equipment:"장비",continueShop:"클릭하여 계속 | K — 전환",map:"지도",pressToClose:"{key} 또는 ESC로 닫기",wingNorth:"북쪽",wingEast:"동쪽",wingWest:"서쪽",introLine1:"이 저주받은 사원에서 눈을 떴다...",introLine2:"문은 봉인되어 있다. 벽이 숨을 쉰다.",introLine3:"출구를 찾아야 한다...",introLine4:"...그들이 나를 찾기 전에.",boss:"보스",prepareYourself:"각오하라"},es:{flashlight:"LINTERNA",heal:"Q — CURAR",manaKey:"R — MANA",flashlightOn:"LINTERNA ENCENDIDA",flashlightOff:"LINTERNA APAGADA",saved:"GUARDADO",objective:"Objetivo Actual",clearWave:"Limpiar Oleada",defeatBoss:"Derrotar al Jefe",findKey:"Encontrar la Llave",gameOver:"HAS MUERTO",respawnMsg:"Cargando ultimo punto de guardado...",controls:"WASD — Mover | Shift — Correr | Raton — Mirar",controlsMore:"F — Linterna | K — Habilidades | M — Mapa | Tab — Tienda",controlsInteract:"1-5 — Elemento | Clic — Lanzar | E — Interactuar",settingsTitle:"AJUSTES Y AYUDA",howToPlay:"COMO JUGAR",language:"Idioma",close:"CERRAR",saveShrine:"E — GUARDAR EN SANTUARIO",invincible:"INVENCIBLE",lightMode:"LUZ",normal:"NORMAL",uv:"UV",off:"APAGADO",surviveWave:"Sobrevive Oleada {wave}/{total} — Elimina a todos ({remaining} restantes)",defeatBossName:"Derrota a {name}",visitShop:"Visita la tienda (K) — Preparate para la siguiente oleada",findExit:"Encuentra la salida en el Ala {wing}",exploreTemple:"Explora el templo. Encuentra seguridad.",openDoor:"E — ABRIR PUERTA",closeDoor:"E — CERRAR PUERTA",hide:"E — ESCONDERSE",exitHiding:"E — SALIR DEL ESCONDITE",hiding:"ESCONDIDO... PULSA E PARA SALIR",clickToBegin:"HAZ CLIC PARA COMENZAR",entering:"ENTRANDO AL TEMPLO...",respawnAtSave:"REAPARECER EN ULTIMO GUARDADO",restartBeginning:"REINICIAR DESDE EL INICIO",soulConsumed:"TU ALMA HA SIDO CONSUMIDA",chapterComplete:"PURIFICADO",nextChapter:"SIGUIENTE CAPITULO",enemiesDefeated:"ENEMIGOS DERROTADOS",karma:"KARMA",fragments:"FRAGMENTOS",upgrades:"MEJORAS",consumables:"CONSUMIBLES",skills:"HABILIDADES (KARMA)",equipment:"EQUIPO",continueShop:"CLIC PARA CONTINUAR | K — ALTERNAR",map:"MAPA",pressToClose:"PULSA {key} O ESC PARA CERRAR",wingNorth:"Norte",wingEast:"Este",wingWest:"Oeste",introLine1:"Desperte en este templo maldito...",introLine2:"Las puertas estan selladas. Las paredes respiran.",introLine3:"Debo encontrar la salida...",introLine4:"...antes de que me encuentren.",boss:"JEFE",prepareYourself:"Preparate"},fr:{flashlight:"LAMPE",heal:"Q — SOIN",manaKey:"R — MANA",flashlightOn:"LAMPE ALLUMEE",flashlightOff:"LAMPE ETEINTE",saved:"SAUVEGARDE",objective:"Objectif Actuel",clearWave:"Nettoyer la Vague",defeatBoss:"Vaincre le Boss",findKey:"Trouver la Cle",gameOver:"VOUS ETES MORT",respawnMsg:"Chargement du dernier point de sauvegarde...",controls:"WASD — Deplacer | Shift — Courir | Souris — Regarder",controlsMore:"F — Lampe | K — Competences | M — Carte | Tab — Boutique",controlsInteract:"1-5 — Element | Clic — Lancer | E — Interagir",settingsTitle:"PARAMETRES ET AIDE",howToPlay:"COMMENT JOUER",language:"Langue",close:"FERMER",saveShrine:"E — SAUVEGARDER AU SANCTUAIRE",invincible:"INVINCIBLE",lightMode:"LUMIERE",normal:"NORMAL",uv:"UV",off:"ETEINT",surviveWave:"Survivez Vague {wave}/{total} — Eliminez tous les ennemis ({remaining} restants)",defeatBossName:"Vaincre {name}",visitShop:"Visitez la boutique (K) — Preparez-vous pour la prochaine vague",findExit:"Trouvez la sortie dans l'Aile {wing}",exploreTemple:"Explorez le temple. Trouvez un refuge.",openDoor:"E — OUVRIR LA PORTE",closeDoor:"E — FERMER LA PORTE",hide:"E — SE CACHER",exitHiding:"E — SORTIR DE LA CACHETTE",hiding:"CACHE... APPUYEZ SUR E POUR SORTIR",clickToBegin:"CLIQUEZ POUR COMMENCER",entering:"ENTREE DANS LE TEMPLE...",respawnAtSave:"REAPPARAITRE A LA DERNIERE SAUVEGARDE",restartBeginning:"RECOMMENCER DEPUIS LE DEBUT",soulConsumed:"VOTRE AME A ETE DEVOREE",chapterComplete:"PURIFIE",nextChapter:"CHAPITRE SUIVANT",enemiesDefeated:"ENNEMIS VAINCUS",karma:"KARMA",fragments:"FRAGMENTS",upgrades:"AMELIORATIONS",consumables:"CONSOMMABLES",skills:"COMPETENCES (KARMA)",equipment:"EQUIPEMENT",continueShop:"CLIQUEZ POUR CONTINUER | K — BASCULER",map:"CARTE",pressToClose:"APPUYEZ SUR {key} OU ESC POUR FERMER",wingNorth:"Nord",wingEast:"Est",wingWest:"Ouest",introLine1:"Je me suis reveille dans ce temple maudit...",introLine2:"Les portes sont scellees. Les murs respirent.",introLine3:"Je dois trouver la sortie...",introLine4:"...avant qu'ils ne me trouvent.",boss:"BOSS",prepareYourself:"Preparez-vous"},de:{flashlight:"TASCHENLAMPE",heal:"Q — HEILEN",manaKey:"R — MANA",flashlightOn:"TASCHENLAMPE AN",flashlightOff:"TASCHENLAMPE AUS",saved:"GESPEICHERT",objective:"Aktuelles Ziel",clearWave:"Welle Saubern",defeatBoss:"Boss Besiegen",findKey:"Schlussel Finden",gameOver:"DU BIST GESTORBEN",respawnMsg:"Lade letzten Speicherpunkt...",controls:"WASD — Bewegen | Shift — Rennen | Maus — Umsehen",controlsMore:"F — Lampe | K — Fahigkeiten | M — Karte | Tab — Laden",controlsInteract:"1-5 — Element | Klick — Wirken | E — Interagieren",settingsTitle:"EINSTELLUNGEN & HILFE",howToPlay:"SPIELANLEITUNG",language:"Sprache",close:"SCHLIESSEN",saveShrine:"E — AM SCHREIN SPEICHERN",invincible:"UNVERWUNDBAR",lightMode:"LICHT",normal:"NORMAL",uv:"UV",off:"AUS",surviveWave:"Uberlebe Welle {wave}/{total} — Besiege alle Feinde ({remaining} ubrig)",defeatBossName:"Besiege {name}",visitShop:"Besuche den Laden (K) — Bereite dich auf die nachste Welle vor",findExit:"Finde den Ausgang im {wing}-Flugel",exploreTemple:"Erkunde den Tempel. Finde Sicherheit.",openDoor:"E — TUR OFFNEN",closeDoor:"E — TUR SCHLIESSEN",hide:"E — VERSTECKEN",exitHiding:"E — VERSTECK VERLASSEN",hiding:"VERSTECKT... E DRUCKEN ZUM VERLASSEN",clickToBegin:"KLICKEN ZUM STARTEN",entering:"BETRETE DEN TEMPEL...",respawnAtSave:"AM LETZTEN SPEICHERPUNKT WIEDERBELEBEN",restartBeginning:"VON VORNE BEGINNEN",soulConsumed:"DEINE SEELE WURDE VERSCHLUNGEN",chapterComplete:"GEREINIGT",nextChapter:"NACHSTES KAPITEL",enemiesDefeated:"BESIEGTE FEINDE",karma:"KARMA",fragments:"FRAGMENTE",upgrades:"AUFWERTUNGEN",consumables:"VERBRAUCHSGUTER",skills:"FAHIGKEITEN (KARMA)",equipment:"AUSRUSTUNG",continueShop:"KLICKEN ZUM FORTFAHREN | K — UMSCHALTEN",map:"KARTE",pressToClose:"{key} ODER ESC ZUM SCHLIESSEN",wingNorth:"Nord",wingEast:"Ost",wingWest:"West",introLine1:"Ich erwachte in diesem verfluchten Tempel...",introLine2:"Die Turen sind versiegelt. Die Wande atmen.",introLine3:"Ich muss den Ausgang finden...",introLine4:"...bevor sie mich finden.",boss:"BOSS",prepareYourself:"Mach dich bereit"},it:{flashlight:"TORCIA",heal:"Q — CURA",manaKey:"R — MANA",flashlightOn:"TORCIA ACCESA",flashlightOff:"TORCIA SPENTA",saved:"SALVATO",objective:"Obiettivo Attuale",clearWave:"Eliminare Ondata",defeatBoss:"Sconfiggere il Boss",findKey:"Trovare la Chiave",gameOver:"SEI MORTO",respawnMsg:"Caricamento ultimo salvataggio...",controls:"WASD — Muovi | Shift — Corri | Mouse — Guarda",controlsMore:"F — Torcia | K — Abilita | M — Mappa | Tab — Negozio",controlsInteract:"1-5 — Elemento | Clic — Lancia | E — Interagisci",settingsTitle:"IMPOSTAZIONI E AIUTO",howToPlay:"COME GIOCARE",language:"Lingua",close:"CHIUDI",saveShrine:"E — SALVA AL SANTUARIO",invincible:"INVINCIBILE",lightMode:"LUCE",normal:"NORMALE",uv:"UV",off:"SPENTO",surviveWave:"Sopravvivi Ondata {wave}/{total} — Elimina tutti i nemici ({remaining} rimasti)",defeatBossName:"Sconfiggi {name}",visitShop:"Visita il negozio (K) — Preparati per la prossima ondata",findExit:"Trova l'uscita nell'Ala {wing}",exploreTemple:"Esplora il tempio. Trova sicurezza.",openDoor:"E — APRI PORTA",closeDoor:"E — CHIUDI PORTA",hide:"E — NASCONDITI",exitHiding:"E — ESCI DAL NASCONDIGLIO",hiding:"NASCOSTO... PREMI E PER USCIRE",clickToBegin:"CLICCA PER INIZIARE",entering:"ENTRATA NEL TEMPIO...",respawnAtSave:"RIAPPARIRE ALL'ULTIMO SALVATAGGIO",restartBeginning:"RICOMINCIA DALL'INIZIO",soulConsumed:"LA TUA ANIMA E' STATA DIVORATA",chapterComplete:"PURIFICATO",nextChapter:"PROSSIMO CAPITOLO",enemiesDefeated:"NEMICI SCONFITTI",karma:"KARMA",fragments:"FRAMMENTI",upgrades:"POTENZIAMENTI",consumables:"CONSUMABILI",skills:"ABILITA (KARMA)",equipment:"EQUIPAGGIAMENTO",continueShop:"CLICCA PER CONTINUARE | K — ALTERNA",map:"MAPPA",pressToClose:"PREMI {key} O ESC PER CHIUDERE",wingNorth:"Nord",wingEast:"Est",wingWest:"Ovest",introLine1:"Mi sono svegliato in questo tempio maledetto...",introLine2:"Le porte sono sigillate. Le pareti respirano.",introLine3:"Devo trovare l'uscita...",introLine4:"...prima che mi trovino.",boss:"BOSS",prepareYourself:"Preparati"},pt:{flashlight:"LANTERNA",heal:"Q — CURAR",manaKey:"R — MANA",flashlightOn:"LANTERNA LIGADA",flashlightOff:"LANTERNA DESLIGADA",saved:"SALVO",objective:"Objetivo Atual",clearWave:"Limpar Onda",defeatBoss:"Derrotar o Chefe",findKey:"Encontrar a Chave",gameOver:"VOCE MORREU",respawnMsg:"Carregando ultimo ponto de salvamento...",controls:"WASD — Mover | Shift — Correr | Mouse — Olhar",controlsMore:"F — Lanterna | K — Habilidades | M — Mapa | Tab — Loja",controlsInteract:"1-5 — Elemento | Clique — Lancar | E — Interagir",settingsTitle:"CONFIGURACOES E AJUDA",howToPlay:"COMO JOGAR",language:"Idioma",close:"FECHAR",saveShrine:"E — SALVAR NO SANTUARIO",invincible:"INVENCIVEL",lightMode:"LUZ",normal:"NORMAL",uv:"UV",off:"DESLIGADO",surviveWave:"Sobreviva Onda {wave}/{total} — Elimine todos os inimigos ({remaining} restantes)",defeatBossName:"Derrote {name}",visitShop:"Visite a loja (K) — Prepare-se para a proxima onda",findExit:"Encontre a saida na Ala {wing}",exploreTemple:"Explore o templo. Encontre seguranca.",openDoor:"E — ABRIR PORTA",closeDoor:"E — FECHAR PORTA",hide:"E — ESCONDER",exitHiding:"E — SAIR DO ESCONDERIJO",hiding:"ESCONDIDO... PRESSIONE E PARA SAIR",clickToBegin:"CLIQUE PARA COMECAR",entering:"ENTRANDO NO TEMPLO...",respawnAtSave:"REAPARECER NO ULTIMO SALVAMENTO",restartBeginning:"RECOMERAR DO INICIO",soulConsumed:"SUA ALMA FOI CONSUMIDA",chapterComplete:"PURIFICADO",nextChapter:"PROXIMO CAPITULO",enemiesDefeated:"INIMIGOS DERROTADOS",karma:"KARMA",fragments:"FRAGMENTOS",upgrades:"MELHORIAS",consumables:"CONSUMIVEIS",skills:"HABILIDADES (KARMA)",equipment:"EQUIPAMENTO",continueShop:"CLIQUE PARA CONTINUAR | K — ALTERNAR",map:"MAPA",pressToClose:"PRESSIONE {key} OU ESC PARA FECHAR",wingNorth:"Norte",wingEast:"Leste",wingWest:"Oeste",introLine1:"Acordei neste templo amaldicoado...",introLine2:"As portas estao seladas. As paredes respiram.",introLine3:"Preciso encontrar a saida...",introLine4:"...antes que eles me encontrem.",boss:"CHEFE",prepareYourself:"Prepare-se"},ru:{flashlight:"ФОНАРИК",heal:"Q — ЛЕЧЕНИЕ",manaKey:"R — МАНА",flashlightOn:"ФОНАРИК ВКЛ",flashlightOff:"ФОНАРИК ВЫКЛ",saved:"СОХРАНЕНО",objective:"Текущая Цель",clearWave:"Зачистить Волну",defeatBoss:"Победить Босса",findKey:"Найти Ключ",gameOver:"ВЫ ПОГИБЛИ",respawnMsg:"Загрузка последнего сохранения...",controls:"WASD — Движение | Shift — Бег | Мышь — Обзор",controlsMore:"F — Фонарик | K — Навыки | M — Карта | Tab — Магазин",controlsInteract:"1-5 — Стихия | Клик — Заклинание | E — Взаимодействие",settingsTitle:"НАСТРОЙКИ И ПОМОЩЬ",howToPlay:"КАК ИГРАТЬ",language:"Язык",close:"ЗАКРЫТЬ",saveShrine:"E — СОХРАНИТЬ У СВЯТЫНИ",invincible:"НЕУЯЗВИМОСТЬ",lightMode:"СВЕТ",normal:"ОБЫЧНЫЙ",uv:"УФ",off:"ВЫКЛ",surviveWave:"Выжить Волна {wave}/{total} — Уничтожьте всех врагов (осталось {remaining})",defeatBossName:"Победить {name}",visitShop:"Посетите магазин (K) — Подготовьтесь к следующей волне",findExit:"Найдите выход в {wing} крыле",exploreTemple:"Исследуйте храм. Найдите безопасность.",openDoor:"E — ОТКРЫТЬ ДВЕРЬ",closeDoor:"E — ЗАКРЫТЬ ДВЕРЬ",hide:"E — СПРЯТАТЬСЯ",exitHiding:"E — ВЫЙТИ ИЗ УКРЫТИЯ",hiding:"ПРЯЧЕМСЯ... НАЖМИТЕ E ЧТОБЫ ВЫЙТИ",clickToBegin:"НАЖМИТЕ ДЛЯ НАЧАЛА",entering:"ВХОДИМ В ХРАМ...",respawnAtSave:"ВОЗРОДИТЬСЯ НА ПОСЛЕДНЕМ СОХРАНЕНИИ",restartBeginning:"НАЧАТЬ СНАЧАЛА",soulConsumed:"ВАША ДУША БЫЛА ПОГЛОЩЕНА",chapterComplete:"ОЧИЩЕНО",nextChapter:"СЛЕДУЮЩАЯ ГЛАВА",enemiesDefeated:"ВРАГОВ ПОБЕЖДЕНО",karma:"КАРМА",fragments:"ФРАГМЕНТЫ",upgrades:"УЛУЧШЕНИЯ",consumables:"РАСХОДНИКИ",skills:"НАВЫКИ (КАРМА)",equipment:"СНАРЯЖЕНИЕ",continueShop:"НАЖМИТЕ ДЛЯ ПРОДОЛЖЕНИЯ | K — ПЕРЕКЛЮЧИТЬ",map:"КАРТА",pressToClose:"НАЖМИТЕ {key} ИЛИ ESC ЧТОБЫ ЗАКРЫТЬ",wingNorth:"Северном",wingEast:"Восточном",wingWest:"Западном",introLine1:"Я очнулся в этом проклятом храме...",introLine2:"Двери запечатаны. Стены дышат.",introLine3:"Я должен найти выход...",introLine4:"...пока они не нашли меня.",boss:"БОСС",prepareYourself:"Приготовьтесь"}},n0=[{id:"ja",label:"日本語"},{id:"en",label:"English"},{id:"zh",label:"中文"},{id:"ko",label:"한국어"},{id:"es",label:"Espanol"},{id:"fr",label:"Francais"},{id:"de",label:"Deutsch"},{id:"it",label:"Italiano"},{id:"pt",label:"Portugues"},{id:"ru",label:"Русский"}];function Ho(s){return(e,t)=>{let n=Go[s]?.[e]||Go.en[e]||e;if(t)for(const[i,a]of Object.entries(t))n=n.replace(`{${i}}`,a);return n}}class i0{constructor(){this.renderer=null,this.camera=null,this.input=null,this.player=null,this.scene=null,this.audio=null,this.postProcessing=null,this.combat=null,this.waveManager=null,this.loot=null,this.skillTree=null,this.dungeon=null,this.running=!1,this.clock=new gh,this.hp=100,this.maxHp=100,this.mana=100,this.maxMana=100,this.manaRegen=8,this.fearLevel=0,this.gameOver=!1,this.gameWon=!1,this.shopOpen=!1,this.mapOpen=!1,this.settingsOpen=!1,this.playTime=0,this.equipped={weapon:null,amulet:null,ring:null},this.equipmentBag=[],this.footstepTimer=0,this.heartbeatTimer=0,this.ghostPresenceTimer=0,this.saveIndicatorTimer=0,this.flashlightOn=!0,this.flashlightMode="normal",this.flashlight=null,this.flashlightArm=null,this.ambientLight=null,this.invincibleTimer=0,this.invincibleDuration=1,this.nearShrine=!1,this.lastSaveData=null,this.dungeonData=null,this.minimapCanvas=null,this.minimapCtx=null,this.lang=localStorage.getItem("zankyo-lang")||"ja",this._t=Ho(this.lang),this.volumetricCone=null,this.jumpscareTimer=0,this.swayX=0,this.swayY=0,this.footprints=[],this.footprintTimer=0,this.footprintMaterial=null,this.isHiding=!1,this.hidingHeartbeatTimer=0,this.nearHidingSpot=null,this.nearDoor=null,this.doors=[],this.allMaterials=[]}t(e,t){return this._t(e,t)}setLanguage(e){this.lang=e,this._t=Ho(e),localStorage.setItem("zankyo-lang",e),this.updateSettingsContent()}async init(){this.scene=new vl,this.scene.background=new Ve(131588),this.scene.fog=new vr(131588,.012),this.renderer=new pm,this.camera=new mm,this.input=new gm,this.player=new _m(this.camera,this.input),this.audio=new Am,await this.audio.init(),this.combat=new Fm(this.scene),this.waveManager=new Gm(this.scene),this.loot=new Wm(this.scene),this.skillTree=new Km,this.dungeon=new wm(this.scene),this.ambientLight=new ph(1710638,.1),this.scene.add(this.ambientLight),this.flashlight=new dh(16774624,3,35,Math.PI/7,.3,1.5),this.flashlight.position.set(.3,-.2,0),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(512,512),this.flashlight.target=new bt,this.camera.threeCamera.add(this.flashlight),this.camera.threeCamera.add(this.flashlight.target),this.flashlight.target.position.set(0,0,-1),this.createFlashlightModel(),this.scene.add(this.camera.threeCamera),this.footprintMaterial=new Pe({color:7799039,emissive:7799039,emissiveIntensity:.5,transparent:!0,opacity:0,side:dt,depthWrite:!1}),this.postProcessing=new Rm(this.renderer.threeRenderer,this.scene,this.camera.threeCamera),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCanvas&&(this.minimapCtx=this.minimapCanvas.getContext("2d")),this.buildElementBar(),this.setupKeyBindings(),this.setupUIEvents(),this.renderer.domElement.addEventListener("click",()=>{this.running&&!this.gameOver&&!this.gameWon&&!this.shopOpen&&!this.mapOpen&&!this.settingsOpen&&this.input.requestPointerLock(this.renderer.domElement)}),Wn.hasSave()&&this.showContinuePrompt()}createFlashlightModel(){const e=new pt,t=new Pe({color:13935988,roughness:.7,metalness:.05,emissive:1706496,emissiveIntensity:.05}),n=new j(new Ye(.035,.04,.35,8),t);n.rotation.x=Math.PI/2.3,n.rotation.z=-.25,n.position.set(0,-.12,-.2),e.add(n);const i=new j(new $e(.08,.04,.1),t);i.position.set(0,-.03,-.42),i.rotation.x=-.2,e.add(i);const a=new Pe({color:1710618,metalness:.85,roughness:.15}),r=new j(new Ye(.022,.028,.22,12),a);r.rotation.x=Math.PI/2,r.position.set(0,0,-.52),e.add(r);const o=new j(new Ye(.032,.032,.06,12),a);o.rotation.x=Math.PI/2,o.position.set(0,0,-.65),e.add(o);for(let m=0;m<4;m++){const d=new j(new yi(.025,.003,4,8),a);d.position.set(0,0,-.44-m*.04),d.rotation.x=Math.PI/2,e.add(d)}const l=new Pe({color:16772812,emissive:16764040,emissiveIntensity:2}),c=new j(new Mr(.03,16),l);c.position.set(0,0,-.685),e.add(c),this.flashlightLensMat=l;const h=new Pe({color:13369344,emissive:4456448,emissiveIntensity:.5}),u=new j(new ct(.008,6,6),h);u.position.set(0,0,-.39),e.add(u);for(let m=0;m<4;m++){const d=new j(new Ye(.012,.01,.06,4),t),E=(m-1.5)*.18;d.position.set(-.025+m*.016,-.025,-.48-m*.02),d.rotation.x=-.5+E,d.rotation.z=.3,e.add(d);const S=new j(new Ye(.01,.008,.04,4),t);S.position.set(-.03+m*.016,-.045,-.5-m*.02),S.rotation.x=-.9+E,S.rotation.z=.3,e.add(S)}const f=new j(new Ye(.013,.011,.06,4),t);f.position.set(.04,-.01,-.47),f.rotation.x=-.3,f.rotation.z=-.8,e.add(f),e.position.set(.25,-.22,-.3),this.camera.threeCamera.add(e),this.flashlightArm=e;const p=new bs({color:16777215,transparent:!0,opacity:.015,side:dt,depthWrite:!1,blending:la}),g=new dn(3,15,16,1,!0),v=new j(g,p);v.rotation.x=Math.PI/2,v.position.set(0,0,-7.5),this.camera.threeCamera.add(v),this.volumetricCone=v,this.volumetricConeMat=p}showContinuePrompt(){const e=Wn.getSaveInfo();if(!e)return;const t=document.getElementById("continue-btn");t&&(t.textContent=`CONTINUE (Chapter ${e.chapter})`,t.style.display="block")}loadSave(){const e=Wn.load();if(!e)return!1;if(this.hp=e.hp||100,this.maxHp=e.maxHp||100,this.mana=e.mana||100,this.maxMana=e.maxMana||100,this.playTime=e.playTime||0,e.inventory){const t=this.loot.getInventory();t.fragments=e.inventory.fragments||0,t.artifacts=e.inventory.artifacts||{},t.consumables=e.inventory.consumables||{}}if(e.equipped&&(this.equipped=e.equipped),e.equipmentBag&&(this.equipmentBag=e.equipmentBag),e.skills&&this.skillTree.fromJSON(e.skills),e.combatElements)for(const[t,n]of Object.entries(e.combatElements))this.combat.elements[t]&&(this.combat.elements[t].unlocked=n.unlocked);if(e.combatStats)for(const[t,n]of Object.entries(e.combatStats))this.combat.stats[t]&&Object.assign(this.combat.stats[t],n);return e.totalKills&&(this.waveManager.totalKills=e.totalKills),e.chapter||1}saveGame(){const e=this.loot.getInventory(),t={chapter:this.waveManager.currentChapter+1,hp:this.hp,maxHp:this.maxHp,mana:this.mana,maxMana:this.maxMana,inventory:e,equipped:this.equipped,equipmentBag:this.equipmentBag,skills:this.skillTree.toJSON(),combatElements:this.combat.elements,combatStats:this.combat.stats,totalKills:this.waveManager.totalKills,playTime:this.playTime};Wn.save(t),this.lastSaveData=JSON.parse(JSON.stringify(t)),this.saveIndicatorTimer=2}setupKeyBindings(){window.addEventListener("keydown",e=>{if(!(this.gameOver||this.gameWon)){if(this.mapOpen&&(e.key==="m"||e.key==="M"||e.key==="Escape")){this.closeMap();return}if(this.settingsOpen&&(e.key==="Escape"||e.key==="h"||e.key==="H")){this.closeSettings();return}if(this.shopOpen){(e.key==="Tab"||e.key==="Escape"||e.key==="k"||e.key==="K")&&(e.preventDefault(),this.closeShop());return}(e.key==="f"||e.key==="F")&&this.toggleFlashlight(),(e.key==="m"||e.key==="M")&&this.openMap(),(e.key==="h"||e.key==="H")&&this.openSettings(),(e.key==="k"||e.key==="K")&&this.openShop(),e.key>="1"&&e.key<="5"&&this.combat.selectElement(e.key)&&this.updateElementBar(),(e.key==="q"||e.key==="Q")&&this.useConsumable("health_charm"),(e.key==="r"||e.key==="R")&&this.useConsumable("mana_incense"),e.key==="Tab"&&(e.preventDefault(),this.waveManager.state==="shop"&&this.openShop())}})}setupUIEvents(){document.getElementById("shop-close")?.addEventListener("click",()=>this.closeShop()),document.getElementById("shop-close-x")?.addEventListener("click",()=>this.closeShop()),document.getElementById("next-chapter-btn")?.addEventListener("click",()=>this.advanceChapter()),document.getElementById("map-close-btn")?.addEventListener("click",()=>this.closeMap()),document.getElementById("map-close-x")?.addEventListener("click",()=>this.closeMap()),document.getElementById("settings-close-btn")?.addEventListener("click",()=>this.closeSettings()),document.getElementById("settings-close-x")?.addEventListener("click",()=>this.closeSettings()),document.getElementById("respawn-btn")?.addEventListener("click",()=>this.respawnFromSave())}toggleFlashlight(){this.flashlightMode==="normal"?(this.flashlightMode="uv",this.flashlightOn=!0,this.flashlight.visible=!0,this.flashlight.color.setHex(7799039),this.flashlight.intensity=1.2,this.flashlight.angle=Math.PI/5,this.flashlight.distance=20,this.flashlight.penumbra=.4,this.flashlightLensMat&&(this.flashlightLensMat.color.setHex(11167487),this.flashlightLensMat.emissive.setHex(7799039),this.flashlightLensMat.emissiveIntensity=2),this.volumetricConeMat&&(this.volumetricConeMat.color.setHex(7799039),this.volumetricConeMat.opacity=.025)):(this.flashlightMode="normal",this.flashlightOn=!0,this.flashlight.visible=!0,this.flashlight.color.setHex(16774624),this.flashlight.intensity=3,this.flashlight.angle=Math.PI/7,this.flashlight.distance=35,this.flashlight.penumbra=.3,this.flashlightLensMat&&(this.flashlightLensMat.color.setHex(16772812),this.flashlightLensMat.emissive.setHex(16764040),this.flashlightLensMat.emissiveIntensity=2),this.volumetricConeMat&&(this.volumetricConeMat.color.setHex(16777215),this.volumetricConeMat.opacity=.015)),this.volumetricCone&&(this.volumetricCone.visible=this.flashlightOn)}dropFootprint(e){const t=new $t(.15,.25),n=new j(t,this.footprintMaterial);n.rotation.x=-Math.PI/2;const i=this.camera.threeCamera,a=new I(0,0,-1).applyQuaternion(i.quaternion);if(n.rotation.z=-Math.atan2(a.x,a.z),n.position.set(e.x,.02,e.z),this.scene.add(n),this.footprints.push(n),this.footprints.length>200){const r=this.footprints.shift();this.scene.remove(r),r.geometry.dispose()}}checkDoorProximity(e){this.nearDoor=null;for(const t of this.doors)if(e.distanceTo(t.position)<2.5){this.nearDoor=t;break}}toggleDoor(e){if(e.isOpen=!e.isOpen,this.audio.playDoorCreak(),e.isOpen){e.axis,e.mesh.rotation.y=Math.PI/2;const t=this.dungeonData.colliders.indexOf(e.collider);t!==-1&&this.dungeonData.colliders.splice(t,1),this.player.setColliders(this.dungeonData.colliders)}else e.mesh.rotation.y=0,this.dungeonData.colliders.push(e.collider),this.player.setColliders(this.dungeonData.colliders)}checkHidingSpotProximity(e){if(this.nearHidingSpot=null,!(this.isHiding||!this.dungeonData||!this.dungeonData.hidingSpots)){for(const t of this.dungeonData.hidingSpots)if(e.distanceTo(t.position)<1.8){this.nearHidingSpot=t;break}}}enterHiding(){this.isHiding=!0,this.hidingHeartbeatTimer=0,this.audio.playHidingHeartbeat();const e=document.getElementById("hiding-overlay");e&&(e.style.display="flex"),this.player.moveSpeed=0,this.player.sprintSpeed=0}exitHiding(){this.isHiding=!1;const e=document.getElementById("hiding-overlay");e&&(e.style.display="none"),this.player.moveSpeed=2.5,this.player.sprintSpeed=4,this.applySkillEffects(),this.invincibleTimer=1}openMap(){this.mapOpen=!0,document.exitPointerLock(),document.getElementById("map-overlay").style.display="flex",this.drawFullMap()}closeMap(){this.mapOpen=!1,document.getElementById("map-overlay").style.display="none",this.running&&!this.shopOpen&&!this.settingsOpen&&this.input.requestPointerLock(this.renderer.domElement)}openSettings(){this.settingsOpen=!0,document.exitPointerLock(),document.getElementById("settings-overlay").style.display="flex",this.updateSettingsContent()}closeSettings(){this.settingsOpen=!1,document.getElementById("settings-overlay").style.display="none",this.running&&!this.shopOpen&&!this.mapOpen&&this.input.requestPointerLock(this.renderer.domElement)}updateSettingsContent(){const e=document.getElementById("settings-content");if(!e)return;const t=n0.map(n=>`<option value="${n.id}" ${n.id===this.lang?"selected":""}>${n.label}</option>`).join("");e.innerHTML=`
      <h3>${this.t("howToPlay")}</h3>
      <div class="help-section">
        <p>${this.t("controls")}</p>
        <p>${this.t("controlsMore")}</p>
        <p>${this.t("controlsInteract")}</p>
      </div>
      <h3>${this.t("language")}</h3>
      <select id="lang-select" class="lang-select">${t}</select>
    `,document.getElementById("lang-select")?.addEventListener("change",n=>{this.setLanguage(n.target.value)})}generateDungeon(e){for(const n of this.footprints)this.scene.remove(n),n.geometry.dispose();this.footprints=[],this.dungeonData=this.dungeon.generate(e),this.player.setColliders(this.dungeonData.colliders),this.allMaterials=[...this.dungeonData.materials],this.player.position.copy(this.dungeonData.playerSpawn),this.doors=this.dungeonData.doors||[],this.isHiding=!1;const t=this.dungeonData.biome;this.scene.fog.color.set(t.fogColor),this.scene.fog.density=t.fogDensity,this.ambientLight.color.set(t.ambientColor),this.ambientLight.intensity=t.ambientIntensity,this.waveManager.setSpawnPoints(this.dungeonData.spawnPoints),this.waveManager.setArenaBounds(this.dungeonData.rooms)}start(e){this.running=!0,document.getElementById("hud").classList.add("active"),this.input.requestPointerLock(this.renderer.domElement),this.audio.startAmbientDrone(),this.clock.start();const t=e||1;this.generateDungeon(t),this.waveManager.startChapter(t-1),this.applySkillEffects(),this.applyEquipmentEffects(),this.buildElementBar(),this.saveGame(),this.loop()}loop(){if(!this.running)return;requestAnimationFrame(()=>this.loop());const e=Math.min(this.clock.getDelta(),.1),t=this.clock.getElapsedTime();this.gameOver||this.gameWon||(this.playTime+=e,this.update(e,t),this.render())}update(e,t){const n=this.player.position.clone();if(this.player.update(e),this.camera.update(e,this.input.isMoving,this.fearLevel),this.flashlightArm){const g=this.input.peekMouseMovement?this.input.peekMouseMovement():{x:0,y:0};this.swayX+=(g.x*3e-4-this.swayX)*e*8,this.swayY+=(g.y*2e-4-this.swayY)*e*8,this.swayX*=1-e*5,this.swayY*=1-e*5;const v=this.camera.bobTime||0;this.flashlightArm.position.x=.25+Math.sin(v)*.01+this.swayX,this.flashlightArm.position.y=-.22+Math.cos(v)*.008+this.swayY}this.input.isMoving&&!this.isHiding&&(this.footprintTimer+=e,this.footprintTimer>=1&&(this.footprintTimer=0,this.dropFootprint(n)));const i=this.flashlightMode==="uv";this.footprintMaterial&&(this.footprintMaterial.opacity=i?.6:0,this.footprintMaterial.visible=i);const a=this.camera.threeCamera,r=new I(0,0,-1).applyQuaternion(a.quaternion),o=new I(0,1,0).applyQuaternion(a.quaternion);if(this.audio.updateListener(a.position,r,o),this.mana=Math.min(this.maxMana,this.mana+this.manaRegen*e),this.invincibleTimer>0&&(this.invincibleTimer-=e),this.dungeon&&this.dungeon.updateCandles(e,t),this.checkShrineProximity(n),this.checkDoorProximity(n),this.checkHidingSpotProximity(n),this.input.consumeInteract()&&(this.isHiding?this.exitHiding():this.nearShrine?(this.saveGame(),this.audio.playCollect()):this.nearDoor?this.toggleDoor(this.nearDoor):this.nearHidingSpot&&this.enterHiding()),this.isHiding&&(this.hidingHeartbeatTimer+=e,this.hidingHeartbeatTimer>=3.2&&(this.hidingHeartbeatTimer=0,this.audio.playHidingHeartbeat())),this.input.mouseDown&&this.combat.canCast()){const g=this.combat.getManaCost();if(this.mana>=g){this.mana-=g;const v=new I(0,0,-1).applyQuaternion(a.quaternion);this.combat.cast(n,v)}}const l=this.waveManager.state;this.waveManager.update(e,n);const c=this.waveManager.getAliveEnemies(),h=a.position.clone(),u=r.clone(),f=this.isHiding?new I(9999,0,9999):n;for(const g of c){g.checkFlashlightHit(h,u,this.flashlightOn,this.flashlightMode),g.update(e,f,h,u);const v=g.position.distanceTo(n);g.shouldJumpscare(v)&&this.triggerJumpscare(g)}this.combat.update(e,c),this.processEnemyDeaths(c),this.processEnemyAttacks(c,n),this.loot.update(e,n),this.updateFear(e,c,n);const p=this.skillTree.getEffects();this.fearLevel<.1&&(this.hp=Math.min(this.maxHp,this.hp+(2+(p.healRate||0))*e)),this.handleWaveState(l),this.updateHUD(),this.updateMinimap(),this.input.isMoving&&(this.footstepTimer+=e,this.footstepTimer>=(this.input.sprint?.3:.5)&&(this.footstepTimer=0,this.audio.playFootstep())),this.fearLevel>.4&&(this.heartbeatTimer+=e,this.heartbeatTimer>=Math.max(.4,1.2-this.fearLevel)&&(this.heartbeatTimer=0,this.audio.playHeartbeat(this.fearLevel))),this.updateEnemyAudio(e,c,n),this.postProcessing&&this.postProcessing.setFear(this.fearLevel),this.jumpscareTimer>0&&(this.jumpscareTimer-=e,this.jumpscareTimer<=0&&(document.getElementById("jumpscare-overlay").style.display="none")),this.saveIndicatorTimer>0&&(this.saveIndicatorTimer-=e),this.hp<=0&&this.triggerGameOver()}checkShrineProximity(e){if(this.nearShrine=!1,!(!this.dungeonData||!this.dungeonData.saveShrines)){for(const t of this.dungeonData.saveShrines)if(e.distanceTo(t.position)<3){this.nearShrine=!0;break}}}triggerJumpscare(e){e.triggerJumpscare(),this.audio.playJumpScare(),this.jumpscareTimer=.8;const t=document.getElementById("jumpscare-overlay");t&&(t.style.display="flex"),this.postProcessing&&this.postProcessing.triggerPulseFlash()}processEnemyDeaths(){const e=this.skillTree.getEffects();for(const t of this.waveManager.enemies)if(!t.alive&&!t._deathProcessed){t._deathProcessed=!0,this.waveManager.onEnemyKilled(),this.loot.spawnLoot(t.position,t.lootChance,t.xpValue);const n=Qm(this.waveManager.currentChapter+1,t.lootChance);n&&(this.equipmentBag.push(n),this.addKillFeed(`[${n.rarity}] ${n.name}`)),this.skillTree.addKarma(Math.round(t.xpValue*.5)),e.lifeOnKill&&(this.hp=Math.min(this.maxHp,this.hp+e.lifeOnKill)),this.addKillFeed(t.typeDef.name),setTimeout(()=>t.dispose(),500)}this.waveManager.enemies=this.waveManager.enemies.filter(t=>t.alive||!t._deathProcessed||t.mesh.parent)}processEnemyAttacks(e,t){const i=this.skillTree.getEffects().damageReduction||0;for(const a of e)if(a.canAttack())if(a.position.distanceTo(t)<a.attackRange+.5){const o=a.performAttack()*(1-i);this.takeDamage(o)}else a.state="chase"}updateFear(e,t,n){let i=1/0;for(const r of t){const o=r.position.distanceTo(n);o<i&&(i=o)}i<8?this.fearLevel=Math.min(1,this.fearLevel+(1-i/8)*e*2):this.fearLevel=Math.max(0,this.fearLevel-e*.3);const a=document.getElementById("fear-overlay");if(a){const r=50-this.fearLevel*20;a.style.background=`radial-gradient(ellipse at center, transparent ${r}%, rgba(0,0,0,${.8+this.fearLevel*.15}) 100%)`}}updateEnemyAudio(e,t,n){let i=1/0,a=null;for(const r of t){const o=r.position.distanceTo(n);o<i&&(i=o,a=r)}i<15&&a&&(this.ghostPresenceTimer+=e,this.ghostPresenceTimer>(i<5?1.5:3)&&(this.ghostPresenceTimer=0,this.audio.playGhostPresence3D(a.position,1-i/15),Math.random()>.5&&i<8&&this.audio.playGhostWhisper3D(a.position)))}handleWaveState(e){const t=this.waveManager.state,n=document.getElementById("chapter-overlay"),i=document.getElementById("boss-hp-container"),a=document.getElementById("chapter-complete-overlay");if(t==="chapter_intro"){const r=this.waveManager.getChapterData();r&&(n.querySelector(".chapter-number").textContent=`CHAPTER ${r.id}`,n.querySelector(".chapter-title").textContent=r.title,n.querySelector(".chapter-subtitle").textContent=r.subtitle,n.querySelector(".chapter-desc").textContent=r.description+`
— `+vm(Al(r.id)).name+" —",n.style.display="flex")}else t==="boss_intro"?(n.querySelector(".chapter-number").textContent="BOSS",n.querySelector(".chapter-title").textContent="",n.querySelector(".chapter-subtitle").textContent="Prepare yourself",n.querySelector(".chapter-desc").textContent="",n.style.display="flex"):n.style.display="none";if(t==="shop"&&e!=="shop"&&!this.shopOpen&&this.openShop(),t==="boss_active"){const r=this.waveManager.getBoss();r&&(i.style.display="block",document.getElementById("boss-name").textContent=r.typeDef.name,document.getElementById("boss-hp-fill").style.width=r.hp/r.maxHp*100+"%")}else i.style.display="none";if(t==="chapter_complete"){const r=this.waveManager.getState();document.getElementById("chapter-stats").innerHTML=`ENEMIES DEFEATED: ${r.totalKills}<br>KARMA: ${this.skillTree.karma}<br>FRAGMENTS: ${this.loot.getInventory().fragments}`,a.style.display="flex",document.exitPointerLock(),this.saveGame()}else a.style.display="none";t==="game_complete"&&!this.gameWon&&this.triggerWin()}takeDamage(e){if(this.invincibleTimer>0)return;this.hp=Math.max(0,this.hp-e),this.invincibleTimer=this.invincibleDuration;const t=document.getElementById("damage-flash");t.style.background="radial-gradient(ellipse at center, rgba(120,0,0,0.6) 0%, rgba(180,0,0,0.8) 100%)",t.style.opacity="1",setTimeout(()=>{t.style.opacity="0"},300),this.audio.playPainGasp()}useConsumable(e){const t=this.loot.useConsumable(e);t&&(t.effect==="heal"?this.hp=Math.min(this.maxHp,this.hp+t.value):t.effect==="mana"?this.mana=Math.min(this.maxMana,this.mana+t.value):t.effect==="shield"?this.hp=Math.min(this.maxHp+20,this.hp+t.value):t.effect==="speed"&&(this.player.moveSpeed=5,setTimeout(()=>{this.player.moveSpeed=2.5},t.value*1e3)))}applySkillEffects(){const e=this.skillTree.getEffects();if(e.speedBonus&&(this.player.moveSpeed=2.5*(1+e.speedBonus)),e.manaRegenBonus&&(this.manaRegen=8*(1+e.manaRegenBonus)),e.cooldownReduction)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].cooldownMult=Math.max(.3,this.combat.stats[t].cooldownMult-e.cooldownReduction);if(e.damageBonus)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].damage+=e.damageBonus;if(e.unlockAll)for(const t of Object.keys(this.combat.elements))this.combat.elements[t].unlocked=!0}applyEquipmentEffects(){const e=e0(this.equipped);if(e.max_hp&&(this.maxHp=100+e.max_hp),e.max_mp&&(this.maxMana=100+e.max_mp),e.hp_regen&&(this.manaRegen+=e.hp_regen),e.all_dmg)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].damage+=e.all_dmg/100;for(const t of["fire","water","earth","wind","void"])e[t+"_dmg"]&&this.combat.stats[t]&&(this.combat.stats[t].damage+=e[t+"_dmg"]/100),e[t+"_dmg"]&&this.combat.stats[t+"_"]&&(this.combat.stats[t+"_"].damage+=e[t+"_dmg"]/100)}equipItem(e){const t=this.equipped[e.slot];this.equipped[e.slot]=e;const n=this.equipmentBag.indexOf(e);n!==-1&&this.equipmentBag.splice(n,1),t&&this.equipmentBag.push(t)}updateMinimap(){if(!this.minimapCtx||!this.dungeonData)return;const e=this.minimapCtx,t=this.minimapCanvas,n=t.width,i=t.height;e.clearRect(0,0,n,i),e.fillStyle="rgba(0,0,0,0.7)",e.beginPath(),e.arc(n/2,i/2,n/2,0,Math.PI*2),e.fill();const a=this.player.position,r=this.dungeonData.grid,o=this.dungeonData.gridW,l=this.dungeonData.gridH,c=this.dungeon.cellSize,h=25,u=Math.min(n,i)/(h*2);e.save(),e.beginPath(),e.arc(n/2,i/2,n/2-2,0,Math.PI*2),e.clip();const f=a.x/c,p=a.z/c,g=Math.floor(f-h),v=Math.ceil(f+h),m=Math.floor(p-h),d=Math.ceil(p+h);for(let b=m;b<=d;b++)for(let A=g;A<=v;A++){if(A<0||A>=o||b<0||b>=l)continue;const R=r[b*o+A];if(R===0)continue;const L=(A-f)*u+n/2,x=(b-p)*u+i/2;R===1?e.fillStyle="rgba(40,50,65,0.4)":e.fillStyle="rgba(35,45,55,0.3)",e.fillRect(L,x,u+.5,u+.5)}if(this.dungeonData.saveShrines)for(const b of this.dungeonData.saveShrines){const A=(b.position.x/c-f)*u+n/2,R=(b.position.z/c-p)*u+i/2;e.fillStyle="#ffcc44",e.beginPath(),e.arc(A,R,3,0,Math.PI*2),e.fill()}const E=this.waveManager.getAliveEnemies();for(const b of E){const A=(b.position.x/c-f)*u+n/2,R=(b.position.z/c-p)*u+i/2;e.fillStyle="#ff3333",e.beginPath(),e.arc(A,R,2,0,Math.PI*2),e.fill()}e.fillStyle="#44ff44",e.beginPath(),e.arc(n/2,i/2,3,0,Math.PI*2),e.fill();const S=this.camera.threeCamera,y=new I(0,0,-1).applyQuaternion(S.quaternion);e.strokeStyle="#44ff44",e.lineWidth=2,e.beginPath(),e.moveTo(n/2,i/2),e.lineTo(n/2+y.x*10,i/2+y.z*10),e.stroke(),e.restore(),e.strokeStyle="rgba(150,160,180,0.4)",e.lineWidth=2,e.beginPath(),e.arc(n/2,i/2,n/2-1,0,Math.PI*2),e.stroke()}drawFullMap(){const e=document.getElementById("fullmap-canvas");if(!e||!this.dungeonData)return;const t=e.getContext("2d"),n=e.width,i=e.height;t.clearRect(0,0,n,i),t.fillStyle="#0a0a15",t.fillRect(0,0,n,i);const a=this.dungeonData.rooms;if(a.length===0)return;let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const d of a)r=Math.min(r,d.x),o=Math.max(o,d.x+d.w),l=Math.min(l,d.z),c=Math.max(c,d.z+d.h);const h=o-r,u=c-l,f=Math.min((n-40)/h,(i-40)/u),p=(n-h*f)/2,g=(i-u*f)/2;for(const d of a){const E=(d.x-r)*f+p,S=(d.z-l)*f+g;t.fillStyle="rgba(50,60,80,0.6)",t.fillRect(E,S,d.w*f,d.h*f),t.strokeStyle="rgba(100,120,160,0.8)",t.strokeRect(E,S,d.w*f,d.h*f)}if(this.dungeonData.saveShrines)for(const d of this.dungeonData.saveShrines){const E=(d.position.x-r)*f+p,S=(d.position.z-l)*f+g;t.fillStyle="#ffcc44",t.beginPath(),t.arc(E,S,5,0,Math.PI*2),t.fill(),t.fillStyle="#ffcc44",t.font="10px monospace",t.fillText("⛩",E-5,S-7)}const v=(this.player.position.x-r)*f+p,m=(this.player.position.z-l)*f+g;t.fillStyle="#44ff44",t.beginPath(),t.arc(v,m,6,0,Math.PI*2),t.fill(),t.fillStyle="#44ff44",t.font="12px monospace",t.fillText("YOU",v-12,m-10)}buildElementBar(){const e=document.getElementById("element-bar");e.innerHTML="";const t=[{id:"earth",key:"1",name:"CHI",color:"#d4a017"},{id:"water",key:"2",name:"SUI",color:"#4a90d9"},{id:"fire",key:"3",name:"KA",color:"#e8531e"},{id:"wind",key:"4",name:"FU",color:"#3dcc5c"},{id:"void_",key:"5",name:"KU",color:"#8b00c9"}];for(const n of t){const i=document.createElement("div");i.className="element-slot",i.dataset.element=n.id,i.innerHTML=`<div class="cd-overlay"></div>
        <div class="dot" style="background:${n.color}"></div>
        <div class="key">${n.key}</div><div class="name">${n.name}</div>`,e.appendChild(i)}this.updateElementBar()}updateElementBar(){document.querySelectorAll(".element-slot").forEach(t=>{const n=t.dataset.element,i=this.combat.elements[n];t.classList.toggle("active",n===this.combat.activeElement),t.classList.toggle("locked",!i.unlocked);const a=this.combat.cooldowns[n],r=i.cooldown*this.combat.stats[n].cooldownMult;t.querySelector(".cd-overlay").style.height=a>0?a/r*100+"%":"0%"})}updateHUD(){document.getElementById("hp-fill").style.width=this.hp/this.maxHp*100+"%",document.getElementById("mana-fill").style.width=this.mana/this.maxMana*100+"%",document.getElementById("fragments-display").textContent=`FRAGMENTS: ${this.loot.getInventory().fragments}  |  KARMA: ${this.skillTree.karma}`,this.updateElementBar();const e=this.waveManager.getState();document.getElementById("wave-chapter").textContent=`CHAPTER ${e.chapter} — ${e.chapterTitle}`,document.getElementById("wave-number").textContent=`WAVE ${e.wave} / ${e.totalWaves}`,document.getElementById("enemies-remaining").textContent=e.enemiesRemaining>0?`ENEMIES: ${e.enemiesRemaining}`:"";const t=document.getElementById("quest-text");if(t){const o=this.waveManager.state;if(o==="wave_active")t.textContent=this.t("surviveWave",{wave:e.wave,total:e.totalWaves,remaining:e.enemiesRemaining});else if(o==="boss_active"){const l=this.waveManager.getBoss();t.textContent=this.t("defeatBossName",{name:l?l.typeDef.name:"Boss"})}else if(o==="shop")t.textContent=this.t("visitShop");else if(o==="chapter_intro"){const c={moss:"wingNorth",fire:"wingEast",void:"wingWest"}[this.dungeonData?.biomeId]||"wingNorth";t.textContent=this.t("findExit",{wing:this.t(c)})}else t.textContent=this.t("exploreTemple")}const n=document.getElementById("pulse-indicator"),i=this.flashlightMode==="normal"?this.t("normal"):this.t("uv");n.textContent=`F — ${this.t("lightMode")} [${i}]  |  ${this.t("heal")}  |  ${this.t("manaKey")}`,this.invincibleTimer>0&&(n.textContent+=`  |  ${this.t("invincible")}`);const a=document.getElementById("save-indicator");a&&(a.style.opacity=this.saveIndicatorTimer>0?"1":"0",a.textContent=this.t("saved"));const r=document.getElementById("interaction-prompt");r&&(this.isHiding?(r.style.display="block",r.textContent=this.t("exitHiding")):this.nearShrine?(r.style.display="block",r.textContent=this.t("saveShrine")):this.nearDoor?(r.style.display="block",r.textContent=this.nearDoor.isOpen?this.t("closeDoor"):this.t("openDoor")):this.nearHidingSpot?(r.style.display="block",r.textContent=this.t("hide")):r.style.display="none")}addKillFeed(e){const t=document.getElementById("kill-feed"),n=document.createElement("div");for(n.className="kill-entry",n.textContent=`+ ${e}`,t.prepend(n),setTimeout(()=>{n.style.opacity="0"},2e3),setTimeout(()=>{n.remove()},2500);t.children.length>6;)t.removeChild(t.lastChild)}openShop(){this.shopOpen=!0,document.exitPointerLock(),document.getElementById("shop-overlay").style.display="flex",this.refreshShop()}refreshShop(){const e=this.loot.getInventory();document.getElementById("shop-fragments").textContent=`SPIRIT FRAGMENTS: ${e.fragments}  |  KARMA: ${this.skillTree.karma}`;const t=document.getElementById("shop-upgrades");t.innerHTML="";for(const r of qm()){const o=ko(r,e),l=document.createElement("div");l.className="shop-item"+(o?"":" disabled");const c=r.artifact?` + ${r.artCount}x ${r.artifact.replace("_"," ")}`:"";l.innerHTML=`<div class="item-info"><div class="item-name">${r.label}</div>
        <div class="item-desc">${r.element} — ${r.stat==="unlock"?"Unlock element":r.stat+" +"+Math.abs(r.increment*100).toFixed(0)+"%"}</div></div>
        <div class="item-cost">${r.cost}F${c}</div>`,l.addEventListener("click",()=>{ko(r,e)&&(Ym(r,e,this.combat),this.refreshShop(),this.buildElementBar())}),t.appendChild(l)}const n=document.getElementById("shop-consumables");n.innerHTML="";for(const r of this.loot.getConsumables()){const o=e.fragments>=r.cost,l=document.createElement("div");l.className="shop-item"+(o?"":" disabled"),l.innerHTML=`<div class="item-info"><div class="item-name">${r.name} (${e.consumables[r.id]||0})</div>
        <div class="item-desc">${r.description}</div></div><div class="item-cost">${r.cost}F</div>`,l.addEventListener("click",()=>{this.loot.buyConsumable(r.id)&&this.refreshShop()}),n.appendChild(l)}const i=document.getElementById("shop-skills");if(i){i.innerHTML="";for(const r of this.skillTree.getSkills()){const o=this.skillTree.has(r.id),l=this.skillTree.canUnlock(r.id),c=document.createElement("div");c.className="shop-item"+(o?" disabled":l?"":" disabled"),c.innerHTML=`<div class="item-info"><div class="item-name">${r.name}${o?" [OWNED]":""}</div>
          <div class="item-desc">[${r.branch}] ${r.description}</div></div>
          <div class="item-cost">${r.cost} Karma</div>`,o||c.addEventListener("click",()=>{this.skillTree.unlock(r.id)&&(this.applySkillEffects(),this.refreshShop())}),i.appendChild(c)}}const a=document.getElementById("shop-equipment");if(a){a.innerHTML="";for(const r of t0()){const o=this.equipped[r],l=document.createElement("div");l.className="shop-item",o?l.innerHTML=`<div class="item-info"><div class="item-name" style="color:${Vo(o.rarity)}">[${r.toUpperCase()}] ${o.name}</div>
            <div class="item-desc">${o.stats.map(c=>c.label).join(", ")}</div></div>
            <div class="item-cost">Equipped</div>`:l.innerHTML=`<div class="item-info"><div class="item-name">[${r.toUpperCase()}] Empty</div>
            <div class="item-desc">No equipment</div></div><div class="item-cost">—</div>`,a.appendChild(l)}for(const r of this.equipmentBag){const o=document.createElement("div");o.className="shop-item",o.innerHTML=`<div class="item-info"><div class="item-name" style="color:${Vo(r.rarity)}">${r.name} (${r.slot})</div>
          <div class="item-desc">${r.stats.map(l=>l.label).join(", ")}</div></div>
          <div class="item-cost" style="cursor:pointer;color:#aaa">EQUIP</div>`,o.addEventListener("click",()=>{this.equipItem(r),this.applyEquipmentEffects(),this.refreshShop()}),a.appendChild(o)}}}closeShop(){this.shopOpen=!1,document.getElementById("shop-overlay").style.display="none",this.waveManager.closeShop(),this.input.requestPointerLock(this.renderer.domElement)}advanceChapter(){if(document.getElementById("chapter-complete-overlay").style.display="none",this.waveManager.advanceChapter(),this.waveManager.state!=="game_complete"){const e=this.waveManager.currentChapter+1;this.generateDungeon(e),this.input.requestPointerLock(this.renderer.domElement)}}triggerGameOver(){this.gameOver=!0,this.audio.playDeathCrunch();const e=this.camera.threeCamera,t=e.quaternion.clone();let n=0;const i=setInterval(()=>{if(n+=16,n>500){clearInterval(i),e.quaternion.copy(t);return}const r=.08*(1-n/500);e.quaternion.copy(t),e.rotateX((Math.random()-.5)*r),e.rotateY((Math.random()-.5)*r),e.rotateZ((Math.random()-.5)*r*.5)},16),a=document.getElementById("jumpscare-overlay");if(a){a.style.display="flex";const r=a.querySelector(".scare-text");r&&(r.style.transform="scale(3)",r.style.transition="transform 0.5s ease-out",setTimeout(()=>{r.style.transform="scale(1)"},50))}setTimeout(()=>{a&&(a.style.display="none"),document.getElementById("game-over").style.display="flex",document.getElementById("hud").classList.remove("active"),document.exitPointerLock()},1500)}respawnFromSave(){document.getElementById("game-over").style.display="none",this.gameOver=!1,this.hp=this.maxHp,this.mana=this.maxMana,this.fearLevel=0,this.invincibleTimer=2;const e=this.loadSave();e?(this.generateDungeon(e),this.waveManager.startChapter(e-1)):(this.generateDungeon(1),this.waveManager.startChapter(0)),document.getElementById("hud").classList.add("active"),this.input.requestPointerLock(this.renderer.domElement),this.applySkillEffects(),this.applyEquipmentEffects()}triggerWin(){this.gameWon=!0,document.getElementById("win-screen").style.display="flex",document.getElementById("hud").classList.remove("active"),document.exitPointerLock(),this.waveManager.clearEnemies(),Wn.deleteSave()}render(){this.postProcessing?this.postProcessing.render():this.renderer.render(this.scene,this.camera.threeCamera)}}const Fi=new i0,Yn=document.getElementById("title-screen"),Es=document.getElementById("loading-screen"),Wo=document.getElementById("intro-overlay");Yn.addEventListener("click",async s=>{s.target.id!=="continue-btn"&&(Yn.style.opacity="0",Yn.style.transition="opacity 2s ease",setTimeout(()=>{Yn.style.display="none",Wo.style.display="flex"},2e3),setTimeout(async()=>{Wo.style.display="none",Es.style.display="flex",await Fi.init(),Es.style.display="none",Fi.start()},1e4))});document.addEventListener("continue-game",async()=>{Yn.style.opacity="0",Yn.style.transition="opacity 2s ease",Es.style.display="flex",setTimeout(async()=>{Yn.style.display="none",await Fi.init();const s=Fi.loadSave();Es.style.display="none",Fi.start(s||1)},2e3)});
