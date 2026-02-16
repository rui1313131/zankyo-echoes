(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const nr="182",Cl=0,Pr=1,Rl=2,ds=1,Oo=2,Di=3,vn=0,Ut=1,Vt=2,gn=0,ui=1,Dr=2,Ir=3,Lr=4,Pl=5,Vn=100,Dl=101,Il=102,Ll=103,Ul=104,Nl=200,Fl=201,Ol=202,Bl=203,oa=204,la=205,kl=206,zl=207,Vl=208,Gl=209,Hl=210,Wl=211,Xl=212,ql=213,Yl=214,ca=0,ha=1,ua=2,fi=3,da=4,fa=5,pa=6,ma=7,Bo=0,Kl=1,$l=2,rn=0,ko=1,zo=2,Vo=3,ir=4,Go=5,Ho=6,Wo=7,Xo=300,Yn=301,pi=302,ga=303,_a=304,Es=306,va=1e3,mn=1001,xa=1002,St=1003,jl=1004,Wi=1005,xt=1006,Ps=1007,Wn=1008,Gt=1009,qo=1010,Yo=1011,Fi=1012,sr=1013,ln=1014,sn=1015,xn=1016,ar=1017,rr=1018,Oi=1020,Ko=35902,$o=35899,jo=1021,Zo=1022,Yt=1023,Mn=1026,Xn=1027,Jo=1028,or=1029,mi=1030,lr=1031,cr=1033,fs=33776,ps=33777,ms=33778,gs=33779,Ma=35840,Sa=35841,ya=35842,Ea=35843,ba=36196,Ta=37492,wa=37496,Aa=37488,Ca=37489,Ra=37490,Pa=37491,Da=37808,Ia=37809,La=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,ka=37816,za=37817,Va=37818,Ga=37819,Ha=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Ka=36283,$a=36284,ja=36285,Za=36286,Zl=3200,Qo=0,Jl=1,An="",zt="srgb",gi="srgb-linear",vs="linear",je="srgb",$n=7680,Ur=519,Ql=512,ec=513,tc=514,hr=515,nc=516,ic=517,ur=518,sc=519,Nr=35044,Fr="300 es",an=2e3,xs=2001;function el(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ac(){const s=Ms("canvas");return s.style.display="block",s}const Or={};function Br(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ce(...s){const e="THREE."+s.shift();console.warn(e,...s)}function Xe(...s){const e="THREE."+s.shift();console.error(e,...s)}function Bi(...s){const e=s.join(" ");e in Or||(Or[e]=!0,Ce(...s))}function rc(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}class xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kr=1234567;const Li=Math.PI/180,_i=180/Math.PI;function Mi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[s&255]+Et[s>>8&255]+Et[s>>16&255]+Et[s>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function ke(s,e,t){return Math.max(e,Math.min(t,s))}function dr(s,e){return(s%e+e)%e}function oc(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function lc(s,e,t){return s!==e?(t-s)/(e-s):0}function Ui(s,e,t){return(1-t)*s+t*e}function cc(s,e,t,n){return Ui(s,e,1-Math.exp(-t*n))}function hc(s,e=1){return e-Math.abs(dr(s,e*2)-e)}function uc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function dc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fc(s,e){return s+Math.floor(Math.random()*(e-s+1))}function pc(s,e){return s+Math.random()*(e-s)}function mc(s){return s*(.5-Math.random())}function gc(s){s!==void 0&&(kr=s);let e=kr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _c(s){return s*Li}function vc(s){return s*_i}function xc(s){return(s&s-1)===0&&s!==0}function Mc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yc(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),f=r((e-n)/2),p=a((n-e)/2),_=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*_,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*_,o*c);break;case"ZYZ":s.set(l*_,l*p,o*h,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function At(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ec={DEG2RAD:Li,RAD2DEG:_i,generateUUID:Mi,clamp:ke,euclideanModulo:dr,mapLinear:oc,inverseLerp:lc,lerp:Ui,damp:cc,pingpong:hc,smoothstep:uc,smootherstep:dc,randInt:fc,randFloat:pc,randFloatSpread:mc,seededRandom:gc,degToRad:_c,radToDeg:vc,isPowerOfTwo:xc,ceilPowerOfTwo:Mc,floorPowerOfTwo:Sc,setQuaternionFromProperEuler:yc,normalize:At,denormalize:ci};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],p=a[r+1],_=a[r+2],x=a[r+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==_){let m=l*f+c*p+h*_+u*x;m<0&&(f=-f,p=-p,_=-_,x=-x,m=-m);let d=1-o;if(m<.9995){const y=Math.acos(m),b=Math.sin(y);d=Math.sin(d*y)/b,o=Math.sin(o*y)/b,l=l*d+f*o,c=c*d+p*o,h=h*d+_*o,u=u*d+x*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+_*o,u=u*d+x*o;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],p=a[r+2],_=a[r+3];return e[t]=o*_+h*u+l*p-c*f,e[t+1]=l*_+h*f+c*u-o*p,e[t+2]=c*_+h*p+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),f=l(n/2),p=l(i/2),_=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"YZX":this._x=f*h*u+c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u-f*p*_;break;case"XZY":this._x=f*h*u-c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u+f*p*_;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zr.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ds.copy(this).projectOnVector(e),this.sub(Ds)}reflect(e){return this.sub(Ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ds=new I,zr=new zi;class De{constructor(e,t,n,i,a,r,o,l,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],x=i[0],m=i[3],d=i[6],y=i[1],b=i[4],E=i[7],w=i[2],A=i[5],C=i[8];return a[0]=r*x+o*y+l*w,a[3]=r*m+o*b+l*A,a[6]=r*d+o*E+l*C,a[1]=c*x+h*y+u*w,a[4]=c*m+h*b+u*A,a[7]=c*d+h*E+u*C,a[2]=f*x+p*y+_*w,a[5]=f*m+p*b+_*A,a[8]=f*d+p*E+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,f=o*l-h*a,p=c*a-r*l,_=t*u+n*f+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*r)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Is.makeScale(e,t)),this}rotate(e){return this.premultiply(Is.makeRotation(-e)),this}translate(e,t){return this.premultiply(Is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Is=new De,Vr=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gr=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bc(){const s={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===je&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===je&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?vs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Bi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Bi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gi]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:Vr,fromXYZ:Gr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Vr,fromXYZ:Gr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}const Ge=bc();function _n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function di(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let jn;class Tc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jn===void 0&&(jn=Ms("canvas")),jn.width=e.width,jn.height=e.height;const i=jn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=jn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=_n(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_n(t[n]/255)*255):t[n]=_n(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wc=0;class fr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Ls(i[r].image)):a.push(Ls(i[r]))}else a=Ls(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ls(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let Ac=0;const Us=new I;class Pt extends xi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=mn,i=mn,a=xt,r=Wn,o=Yt,l=Gt,c=Pt.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=Mi(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Xo;Pt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],_=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,E=(p+1)/2,w=(d+1)/2,A=(h+f)/4,C=(u+x)/4,U=(_+m)/4;return b>E&&b>w?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=A/n,a=C/n):E>w?E<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(E),n=A/i,a=U/i):w<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),n=C/a,i=U/a),this.set(n,i,a,t),this}let y=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cc extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Pt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jt extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tl extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rc extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Kt):Kt.fromBufferAttribute(a,r),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xi.copy(n.boundingBox)),Xi.applyMatrix4(e.matrixWorld),this.union(Xi)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ei),qi.subVectors(this.max,Ei),Zn.subVectors(e.a,Ei),Jn.subVectors(e.b,Ei),Qn.subVectors(e.c,Ei),Sn.subVectors(Jn,Zn),yn.subVectors(Qn,Jn),Un.subVectors(Zn,Qn);let t=[0,-Sn.z,Sn.y,0,-yn.z,yn.y,0,-Un.z,Un.y,Sn.z,0,-Sn.x,yn.z,0,-yn.x,Un.z,0,-Un.x,-Sn.y,Sn.x,0,-yn.y,yn.x,0,-Un.y,Un.x,0];return!Ns(t,Zn,Jn,Qn,qi)||(t=[1,0,0,0,1,0,0,0,1],!Ns(t,Zn,Jn,Qn,qi))?!1:(Yi.crossVectors(Sn,yn),t=[Yi.x,Yi.y,Yi.z],Ns(t,Zn,Jn,Qn,qi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hn=[new I,new I,new I,new I,new I,new I,new I,new I],Kt=new I,Xi=new Rn,Zn=new I,Jn=new I,Qn=new I,Sn=new I,yn=new I,Un=new I,Ei=new I,qi=new I,Yi=new I,Nn=new I;function Ns(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Nn.fromArray(s,a);const o=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),l=e.dot(Nn),c=t.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Pc=new Rn,bi=new I,Fs=new I;class pr{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pc.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bi.subVectors(e,this.center);const t=bi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bi.copy(e.center).add(Fs)),this.expandByPoint(bi.copy(e.center).sub(Fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const un=new I,Os=new I,Ki=new I,En=new I,Bs=new I,$i=new I,ks=new I;class Dc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Os.copy(e).add(t).multiplyScalar(.5),Ki.copy(t).sub(e).normalize(),En.copy(this.origin).sub(Os);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Ki),o=En.dot(this.direction),l=-En.dot(Ki),c=En.lengthSq(),h=Math.abs(1-r*r);let u,f,p,_;if(h>0)if(u=r*l-o,f=r*o-l,_=a*h,u>=0)if(f>=-_)if(f<=_){const x=1/h;u*=x,f*=x,p=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Os).addScaledVector(Ki,f),p}intersectSphere(e,t){un.subVectors(e.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,n,i,a){Bs.subVectors(t,e),$i.subVectors(n,e),ks.crossVectors(Bs,$i);let r=this.direction.dot(ks),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;En.subVectors(this.origin,e);const l=o*this.direction.dot($i.crossVectors(En,$i));if(l<0)return null;const c=o*this.direction.dot(Bs.cross(En));if(c<0||l+c>r)return null;const h=-o*En.dot(ks);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,a,r,o,l,c,h,u,f,p,_,x,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,u,f,p,_,x,m)}set(e,t,n,i,a,r,o,l,c,h,u,f,p,_,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ei.setFromMatrixColumn(e,0).length(),a=1/ei.setFromMatrixColumn(e,1).length(),r=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=r*h,p=r*u,_=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+p*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,_=c*h,x=c*u;t[0]=f+x*o,t[4]=_*o-p,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=p*o-_,t[6]=x+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,_=c*h,x=c*u;t[0]=f-x*o,t[4]=-r*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=r*h,t[9]=x-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,p=r*u,_=o*h,x=o*u;t[0]=l*h,t[4]=_*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,p=r*c,_=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=_*u+p,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+_,t[10]=f-x*u}else if(e.order==="XZY"){const f=r*l,p=r*c,_=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=r*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ic,e,Lc)}lookAt(e,t,n){const i=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),bn.crossVectors(n,Bt),bn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),bn.crossVectors(n,Bt)),bn.normalize(),ji.crossVectors(Bt,bn),i[0]=bn.x,i[4]=ji.x,i[8]=Bt.x,i[1]=bn.y,i[5]=ji.y,i[9]=Bt.y,i[2]=bn.z,i[6]=ji.z,i[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],x=n[6],m=n[10],d=n[14],y=n[3],b=n[7],E=n[11],w=n[15],A=i[0],C=i[4],U=i[8],v=i[12],S=i[1],P=i[5],O=i[9],B=i[13],X=i[2],W=i[6],G=i[10],V=i[14],j=i[3],ue=i[7],re=i[11],de=i[15];return a[0]=r*A+o*S+l*X+c*j,a[4]=r*C+o*P+l*W+c*ue,a[8]=r*U+o*O+l*G+c*re,a[12]=r*v+o*B+l*V+c*de,a[1]=h*A+u*S+f*X+p*j,a[5]=h*C+u*P+f*W+p*ue,a[9]=h*U+u*O+f*G+p*re,a[13]=h*v+u*B+f*V+p*de,a[2]=_*A+x*S+m*X+d*j,a[6]=_*C+x*P+m*W+d*ue,a[10]=_*U+x*O+m*G+d*re,a[14]=_*v+x*B+m*V+d*de,a[3]=y*A+b*S+E*X+w*j,a[7]=y*C+b*P+E*W+w*ue,a[11]=y*U+b*O+E*G+w*re,a[15]=y*v+b*B+E*V+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],_=e[3],x=e[7],m=e[11],d=e[15],y=l*p-c*f,b=o*p-c*u,E=o*f-l*u,w=r*p-c*h,A=r*f-l*h,C=r*u-o*h;return t*(x*y-m*b+d*E)-n*(_*y-m*w+d*A)+i*(_*b-x*w+d*C)-a*(_*E-x*A+m*C)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],_=e[12],x=e[13],m=e[14],d=e[15],y=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,b=_*f*c-h*m*c-_*l*p+r*m*p+h*l*d-r*f*d,E=h*x*c-_*u*c+_*o*p-r*x*p-h*o*d+r*u*d,w=_*u*l-h*x*l-_*o*f+r*x*f+h*o*m-r*u*m,A=t*y+n*b+i*E+a*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=y*C,e[1]=(x*f*a-u*m*a-x*i*p+n*m*p+u*i*d-n*f*d)*C,e[2]=(o*m*a-x*l*a+x*i*c-n*m*c-o*i*d+n*l*d)*C,e[3]=(u*l*a-o*f*a-u*i*c+n*f*c+o*i*p-n*l*p)*C,e[4]=b*C,e[5]=(h*m*a-_*f*a+_*i*p-t*m*p-h*i*d+t*f*d)*C,e[6]=(_*l*a-r*m*a-_*i*c+t*m*c+r*i*d-t*l*d)*C,e[7]=(r*f*a-h*l*a+h*i*c-t*f*c-r*i*p+t*l*p)*C,e[8]=E*C,e[9]=(_*u*a-h*x*a-_*n*p+t*x*p+h*n*d-t*u*d)*C,e[10]=(r*x*a-_*o*a+_*n*c-t*x*c-r*n*d+t*o*d)*C,e[11]=(h*o*a-r*u*a-h*n*c+t*u*c+r*n*p-t*o*p)*C,e[12]=w*C,e[13]=(h*x*i-_*u*i+_*n*f-t*x*f-h*n*m+t*u*m)*C,e[14]=(_*o*i-r*x*i-_*n*l+t*x*l+r*n*m-t*o*m)*C,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,f=a*c,p=a*h,_=a*u,x=r*h,m=r*u,d=o*u,y=l*c,b=l*h,E=l*u,w=n.x,A=n.y,C=n.z;return i[0]=(1-(x+d))*w,i[1]=(p+E)*w,i[2]=(_-b)*w,i[3]=0,i[4]=(p-E)*A,i[5]=(1-(f+d))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(_+b)*C,i[9]=(m-y)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;if(e.x=i[12],e.y=i[13],e.z=i[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let a=ei.set(i[0],i[1],i[2]).length();const r=ei.set(i[4],i[5],i[6]).length(),o=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),$t.copy(this);const c=1/a,h=1/r,u=1/o;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=h,$t.elements[5]*=h,$t.elements[6]*=h,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=an,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i);let _,x;if(l)_=a/(r-a),x=r*a/(r-a);else if(o===an)_=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===xs)_=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=an,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i);let _,x;if(l)_=1/(r-a),x=r/(r-a);else if(o===an)_=-2/(r-a),x=-(r+a)/(r-a);else if(o===xs)_=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ei=new I,$t=new ct,Ic=new I(0,0,0),Lc=new I(1,1,1),bn=new I,ji=new I,Bt=new I,Hr=new ct,Wr=new zi;class Qt{constructor(e=0,t=0,n=0,i=Qt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wr.setFromEuler(this),this.setFromQuaternion(Wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qt.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uc=0;const Xr=new I,ti=new zi,dn=new ct,Zi=new I,Ti=new I,Nc=new I,Fc=new zi,qr=new I(1,0,0),Yr=new I(0,1,0),Kr=new I(0,0,1),$r={type:"added"},Oc={type:"removed"},ni={type:"childadded",child:null},zs={type:"childremoved",child:null};class yt extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new I,t=new Qt,n=new zi,i=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new De}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(qr,e)}rotateY(e){return this.rotateOnAxis(Yr,e)}rotateZ(e){return this.rotateOnAxis(Kr,e)}translateOnAxis(e,t){return Xr.copy(e).applyQuaternion(this.quaternion),this.position.add(Xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qr,e)}translateY(e){return this.translateOnAxis(Yr,e)}translateZ(e){return this.translateOnAxis(Kr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zi.copy(e):Zi.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Ti,Zi,this.up):dn.lookAt(Zi,Ti,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),ti.setFromRotationMatrix(dn),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($r),ni.child=e,this.dispatchEvent(ni),ni.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oc),zs.child=e,this.dispatchEvent(zs),zs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($r),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,e,Nc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,Fc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),p=r(e.animations),_=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}yt.DEFAULT_UP=new I(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jt=new I,fn=new I,Vs=new I,pn=new I,ii=new I,si=new I,jr=new I,Gs=new I,Hs=new I,Ws=new I,Xs=new lt,qs=new lt,Ys=new lt;class Zt{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jt.subVectors(e,t),i.cross(jt);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){jt.subVectors(i,t),fn.subVectors(n,t),Vs.subVectors(e,t);const r=jt.dot(jt),o=jt.dot(fn),l=jt.dot(Vs),c=fn.dot(fn),h=fn.dot(Vs),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,_=(r*h-o*l)*f;return a.set(1-p-_,_,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,pn.x),l.addScaledVector(r,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return Xs.setScalar(0),qs.setScalar(0),Ys.setScalar(0),Xs.fromBufferAttribute(e,t),qs.fromBufferAttribute(e,n),Ys.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Xs,a.x),r.addScaledVector(qs,a.y),r.addScaledVector(Ys,a.z),r}static isFrontFacing(e,t,n,i){return jt.subVectors(n,t),fn.subVectors(e,t),jt.cross(fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),jt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;ii.subVectors(i,n),si.subVectors(a,n),Gs.subVectors(e,n);const l=ii.dot(Gs),c=si.dot(Gs);if(l<=0&&c<=0)return t.copy(n);Hs.subVectors(e,i);const h=ii.dot(Hs),u=si.dot(Hs);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(ii,r);Ws.subVectors(e,a);const p=ii.dot(Ws),_=si.dot(Ws);if(_>=0&&p<=_)return t.copy(a);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(si,o);const m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return jr.subVectors(a,i),o=(u-h)/(u-h+(p-_)),t.copy(i).addScaledVector(jr,o);const d=1/(m+x+f);return r=x*d,o=f*d,t.copy(n).addScaledVector(ii,r).addScaledVector(si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Ks(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ge.workingColorSpace){if(e=dr(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Ks(r,a,e+1/3),this.g=Ks(r,a,e),this.b=Ks(r,a,e-1/3)}return Ge.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(a){a!==void 0&&parseFloat(a)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=il[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Ge.workingToColorSpace(bt.copy(this),e),Math.round(ke(bt.r*255,0,255))*65536+Math.round(ke(bt.g*255,0,255))*256+Math.round(ke(bt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(bt.copy(this),t);const n=bt.r,i=bt.g,a=bt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=zt){Ge.workingToColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,i=bt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ji);const n=Ui(Tn.h,Ji.h,t),i=Ui(Tn.s,Ji.s,t),a=Ui(Tn.l,Ji.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new ze;ze.NAMES=il;let Bc=0;class Vi extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=ui,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ur,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ur&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mr extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new I,Qi=new Be;let kc=0;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nr,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qi.fromBufferAttribute(this,t),Qi.applyMatrix3(e),this.setXY(t,Qi.x,Qi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),a=At(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nr&&(e.usage=this.usage),e}}class sl extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class al extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zc=0;const Xt=new ct,$s=new yt,ai=new I,kt=new Rn,wi=new Rn,vt=new I;class Nt extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(el(e)?al:sl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new De().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return $s.lookAt(e),$s.updateMatrix(),this.applyMatrix4($s.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];kt.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];wi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(kt.min,wi.min),kt.expandByPoint(vt),vt.addVectors(kt.max,wi.max),kt.expandByPoint(vt)):(kt.expandByPoint(wi.min),kt.expandByPoint(wi.max))}kt.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)vt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vt.fromBufferAttribute(o,c),l&&(ai.fromBufferAttribute(e,c),vt.add(ai)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new I,l[U]=new I;const c=new I,h=new I,u=new I,f=new Be,p=new Be,_=new Be,x=new I,m=new I;function d(U,v,S){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,S),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,v),_.fromBufferAttribute(a,S),h.sub(c),u.sub(c),p.sub(f),_.sub(f);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),o[U].add(x),o[v].add(x),o[S].add(x),l[U].add(m),l[v].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,v=y.length;U<v;++U){const S=y[U],P=S.start,O=S.count;for(let B=P,X=P+O;B<X;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new I,E=new I,w=new I,A=new I;function C(U){w.fromBufferAttribute(i,U),A.copy(w);const v=o[U];b.copy(v),b.sub(w.multiplyScalar(w.dot(v))).normalize(),E.crossVectors(A,v);const P=E.dot(l[U])<0?-1:1;r.setXYZW(U,b.x,b.y,b.z,P)}for(let U=0,v=y.length;U<v;++U){const S=y[U],P=S.start,O=S.count;for(let B=P,X=P+O;B<X;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new I,a=new I,r=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[_++]=c[p++]}return new on(f,h,u)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zr=new ct,Fn=new Dc,es=new pr,Jr=new I,ts=new I,ns=new I,is=new I,js=new I,ss=new I,Qr=new I,as=new I;class he extends yt{constructor(e=new Nt,t=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){ss.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(js.fromBufferAttribute(u,e),r?ss.addScaledVector(js,h):ss.addScaledVector(js.sub(t),h))}t.add(ss)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(a),Fn.copy(e.ray).recast(e.near),!(es.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(es,Jr)===null||Fn.origin.distanceToSquared(Jr)>(e.far-e.near)**2))&&(Zr.copy(a).invert(),Fn.copy(e.ray).applyMatrix4(Zr),!(n.boundingBox!==null&&Fn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fn)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const m=f[_],d=r[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=y,w=b;E<w;E+=3){const A=o.getX(E),C=o.getX(E+1),U=o.getX(E+2);i=rs(this,d,e,n,c,h,u,A,C,U),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){const y=o.getX(m),b=o.getX(m+1),E=o.getX(m+2);i=rs(this,r,e,n,c,h,u,y,b,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const m=f[_],d=r[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=y,w=b;E<w;E+=3){const A=E,C=E+1,U=E+2;i=rs(this,d,e,n,c,h,u,A,C,U),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){const y=m,b=m+1,E=m+2;i=rs(this,r,e,n,c,h,u,y,b,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Vc(s,e,t,n,i,a,r,o){let l;if(e.side===Ut?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===vn,o),l===null)return null;as.copy(o),as.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(as);return c<t.near||c>t.far?null:{distance:c,point:as.clone(),object:s}}function rs(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,ts),s.getVertexPosition(l,ns),s.getVertexPosition(c,is);const h=Vc(s,e,t,n,ts,ns,is,Qr);if(h){const u=new I;Zt.getBarycoord(Qr,ts,ns,is,u),i&&(h.uv=Zt.getInterpolatedAttribute(i,o,l,c,u,new Be)),a&&(h.uv1=Zt.getInterpolatedAttribute(a,o,l,c,u,new Be)),r&&(h.normal=Zt.getInterpolatedAttribute(r,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Zt.getNormal(ts,ns,is,f.normal),h.face=f,h.barycoord=u}return h}class ht extends Nt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,r,a,0),_("z","y","x",1,-1,n,t,-e,r,a,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,a,4),_("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function _(x,m,d,y,b,E,w,A,C,U,v){const S=E/C,P=w/U,O=E/2,B=w/2,X=A/2,W=C+1,G=U+1;let V=0,j=0;const ue=new I;for(let re=0;re<G;re++){const de=re*P-B;for(let Fe=0;Fe<W;Fe++){const Le=Fe*S-O;ue[x]=Le*y,ue[m]=de*b,ue[d]=X,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[d]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Fe/C),u.push(1-re/U),V+=1}}for(let re=0;re<U;re++)for(let de=0;de<C;de++){const Fe=f+de+W*re,Le=f+de+W*(re+1),at=f+(de+1)+W*(re+1),it=f+(de+1)+W*re;l.push(Fe,Le,it),l.push(Le,at,it),j+=6}o.addGroup(p,j,v),p+=j,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ct(s){const e={};for(let t=0;t<s.length;t++){const n=vi(s[t]);for(const i in n)e[i]=n[i]}return e}function Gc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}const Hc={clone:vi,merge:Ct};var Wc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tt extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wc,this.fragmentShader=Xc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Gc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let ol=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const wn=new I,eo=new Be,to=new Be;class Lt extends ol{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Li*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _i*2*Math.atan(Math.tan(Li*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,eo,to),t.subVectors(to,eo)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Li*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ri=-90,oi=1;class qc extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Lt(ri,oi,e,t);i.layers=this.layers,this.add(i);const a=new Lt(ri,oi,e,t);a.layers=this.layers,this.add(a);const r=new Lt(ri,oi,e,t);r.layers=this.layers,this.add(r);const o=new Lt(ri,oi,e,t);o.layers=this.layers,this.add(o);const l=new Lt(ri,oi,e,t);l.layers=this.layers,this.add(l);const c=new Lt(ri,oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===an)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ll extends Pt{constructor(e=[],t=Yn,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cl extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ll(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ht(5,5,5),a=new Tt({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:gn});a.uniforms.tEquirect.value=t;const r=new he(i,a),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=xt),new qc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class Rt extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yc={type:"move"};class Zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yc)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class gr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new gr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hl extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kc extends Pt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=St,h=St,u,f){super(null,r,o,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Js=new I,$c=new I,jc=new De;class zn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Js.subVectors(n,t).cross($c.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Js),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jc.getNormalMatrix(e),i=this.coplanarPoint(Js).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const On=new pr,Zc=new Be(.5,.5),os=new I;class _r{constructor(e=new zn,t=new zn,n=new zn,i=new zn,a=new zn,r=new zn){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],p=a[7],_=a[8],x=a[9],m=a[10],d=a[11],y=a[12],b=a[13],E=a[14],w=a[15];if(i[0].setComponents(c-r,p-h,d-_,w-y).normalize(),i[1].setComponents(c+r,p+h,d+_,w+y).normalize(),i[2].setComponents(c+o,p+u,d+x,w+b).normalize(),i[3].setComponents(c-o,p-u,d-x,w-b).normalize(),n)i[4].setComponents(l,f,m,E).normalize(),i[5].setComponents(c-l,p-f,d-m,w-E).normalize();else if(i[4].setComponents(c-l,p-f,d-m,w-E).normalize(),t===an)i[5].setComponents(c+l,p+f,d+m,w+E).normalize();else if(t===xs)i[5].setComponents(l,f,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(e){On.center.set(0,0,0);const t=Zc.distanceTo(e.center);return On.radius=.7071067811865476+t,On.applyMatrix4(e.matrixWorld),this.intersectsSphere(On)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(os.x=i.normal.x>0?e.max.x:e.min.x,os.y=i.normal.y>0?e.max.y:e.min.y,os.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ki extends Pt{constructor(e,t,n=ln,i,a,r,o=St,l=St,c,h=Mn,u=1){if(h!==Mn&&h!==Xn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jc extends ki{constructor(e,t=ln,n=Yn,i,a,r=St,o=St,l,c=Mn){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ul extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vr extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new I,h=new Be;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pt extends Nt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],p=[];let _=0;const x=[],m=n/2;let d=0;y(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function y(){const E=new I,w=new I;let A=0;const C=(t-e)/n;for(let U=0;U<=a;U++){const v=[],S=U/a,P=S*(t-e)+e;for(let O=0;O<=i;O++){const B=O/i,X=B*l+o,W=Math.sin(X),G=Math.cos(X);w.x=P*W,w.y=-S*n+m,w.z=P*G,u.push(w.x,w.y,w.z),E.set(W,C,G).normalize(),f.push(E.x,E.y,E.z),p.push(B,1-S),v.push(_++)}x.push(v)}for(let U=0;U<i;U++)for(let v=0;v<a;v++){const S=x[v][U],P=x[v+1][U],O=x[v+1][U+1],B=x[v][U+1];(e>0||v!==0)&&(h.push(S,P,B),A+=3),(t>0||v!==a-1)&&(h.push(P,O,B),A+=3)}c.addGroup(d,A,0),d+=A}function b(E){const w=_,A=new Be,C=new I;let U=0;const v=E===!0?e:t,S=E===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),_++;const P=_;for(let O=0;O<=i;O++){const X=O/i*l+o,W=Math.cos(X),G=Math.sin(X);C.x=v*G,C.y=m*S,C.z=v*W,u.push(C.x,C.y,C.z),f.push(0,S,0),A.x=W*.5+.5,A.y=G*.5*S+.5,p.push(A.x,A.y),_++}for(let O=0;O<i;O++){const B=w+O,X=P+O;E===!0?h.push(X,X+1,B):h.push(X+1,X,B),U+=3}c.addGroup(d,U,E===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends pt{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xr extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(a.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new I,E=new I,w=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],E),p(t[A+2],w),l(b,E,w,y)}function l(y,b,E,w){const A=w+1,C=[];for(let U=0;U<=A;U++){C[U]=[];const v=y.clone().lerp(E,U/A),S=b.clone().lerp(E,U/A),P=A-U;for(let O=0;O<=P;O++)O===0&&U===A?C[U][O]=v:C[U][O]=v.clone().lerp(S,O/P)}for(let U=0;U<A;U++)for(let v=0;v<2*(A-U)-1;v++){const S=Math.floor(v/2);v%2===0?(f(C[U][S+1]),f(C[U+1][S]),f(C[U][S])):(f(C[U][S+1]),f(C[U+1][S+1]),f(C[U+1][S]))}}function c(y){const b=new I;for(let E=0;E<a.length;E+=3)b.x=a[E+0],b.y=a[E+1],b.z=a[E+2],b.normalize().multiplyScalar(y),a[E+0]=b.x,a[E+1]=b.y,a[E+2]=b.z}function h(){const y=new I;for(let b=0;b<a.length;b+=3){y.x=a[b+0],y.y=a[b+1],y.z=a[b+2];const E=m(y)/2/Math.PI+.5,w=d(y)/Math.PI+.5;r.push(E,1-w)}_(),u()}function u(){for(let y=0;y<r.length;y+=6){const b=r[y+0],E=r[y+2],w=r[y+4],A=Math.max(b,E,w),C=Math.min(b,E,w);A>.9&&C<.1&&(b<.2&&(r[y+0]+=1),E<.2&&(r[y+2]+=1),w<.2&&(r[y+4]+=1))}}function f(y){a.push(y.x,y.y,y.z)}function p(y,b){const E=y*3;b.x=e[E+0],b.y=e[E+1],b.z=e[E+2]}function _(){const y=new I,b=new I,E=new I,w=new I,A=new Be,C=new Be,U=new Be;for(let v=0,S=0;v<a.length;v+=9,S+=6){y.set(a[v+0],a[v+1],a[v+2]),b.set(a[v+3],a[v+4],a[v+5]),E.set(a[v+6],a[v+7],a[v+8]),A.set(r[S+0],r[S+1]),C.set(r[S+2],r[S+3]),U.set(r[S+4],r[S+5]),w.copy(y).add(b).add(E).divideScalar(3);const P=m(w);x(A,S+0,y,P),x(C,S+2,b,P),x(U,S+4,E,P)}}function x(y,b,E,w){w<0&&y.x===1&&(r[b]=y.x-1),E.x===0&&E.z===0&&(r[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.vertices,e.indices,e.radius,e.detail)}}class Ss extends xr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Dn extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,p=[],_=[],x=[],m=[];for(let d=0;d<h;d++){const y=d*f-r;for(let b=0;b<c;b++){const E=b*u-a;_.push(E,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const b=y+c*d,E=y+c*(d+1),w=y+1+c*(d+1),A=y+1+c*d;p.push(b,E,A),p.push(E,w,A)}this.setIndex(p),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mt extends Nt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new I,f=new I,p=[],_=[],x=[],m=[];for(let d=0;d<=n;d++){const y=[],b=d/n;let E=0;d===0&&r===0?E=.5/t:d===n&&l===Math.PI&&(E=-.5/t);for(let w=0;w<=t;w++){const A=w/t;u.x=-e*Math.cos(i+A*a)*Math.sin(r+b*o),u.y=e*Math.cos(r+b*o),u.z=e*Math.sin(i+A*a)*Math.sin(r+b*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+E,1-b),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){const b=h[d][y+1],E=h[d][y],w=h[d+1][y],A=h[d+1][y+1];(d!==0||r>0)&&p.push(b,E,A),(d!==n-1||l<Math.PI)&&p.push(E,w,A)}this.setIndex(p),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bs extends Nt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let _=0;_<=i;_++){const x=_/i*a,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){const x=(i+1)*p+_-1,m=(i+1)*(p-1)+_-1,d=(i+1)*(p-1)+_,y=(i+1)*p+_;r.push(x,m,y),r.push(m,d,y)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qc extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ht extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eh extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class th extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mr extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Qs=new ct,no=new I,io=new I;class dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;no.setFromMatrixPosition(e.matrixWorld),t.position.copy(no),io.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(io),t.updateMatrixWorld(),Qs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qs,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nh extends dl{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_i*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ih extends Mr{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class sh extends dl{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0}}class fl extends Mr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sr extends ol{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ah extends Mr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class rh extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class oh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function so(s,e,t,n){const i=lh(n);switch(t){case jo:return s*e;case Jo:return s*e/i.components*i.byteLength;case or:return s*e/i.components*i.byteLength;case mi:return s*e*2/i.components*i.byteLength;case lr:return s*e*2/i.components*i.byteLength;case Zo:return s*e*3/i.components*i.byteLength;case Yt:return s*e*4/i.components*i.byteLength;case cr:return s*e*4/i.components*i.byteLength;case fs:case ps:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ms:case gs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:case Ea:return Math.max(s,16)*Math.max(e,8)/4;case Ma:case ya:return Math.max(s,8)*Math.max(e,8)/2;case ba:case Ta:case Aa:case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ra:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ka:case $a:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ja:case Za:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lh(s){switch(s){case Gt:case qo:return{byteLength:1,components:1};case Fi:case Yo:case xn:return{byteLength:2,components:1};case ar:case rr:return{byteLength:2,components:4};case ln:case sr:case sn:return{byteLength:4,components:1};case Ko:case $o:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nr}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nr);function pl(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function ch(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){const _=u[f],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){const x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vh=`#ifdef USE_BATCHING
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
#endif`,xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eh=`#ifdef USE_IRIDESCENCE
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
#endif`,bh=`#ifdef USE_BUMPMAP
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lh=`#define PI 3.141592653589793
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
} // validated`,Uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$h=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,Jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tu=`uniform bool receiveShadow;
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
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ou=`PhysicalMaterial material;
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
#endif`,lu=`uniform sampler2D dfgLUT;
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
}`,cu=`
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,du=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xu=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iu=`#ifdef USE_NORMALMAP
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
#endif`,Lu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ku=`float getShadowMask() {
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
}`,$u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,Qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,id=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`#include <common>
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
}`,gd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Md=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`uniform float scale;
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
}`,yd=`uniform vec3 diffuse;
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
}`,Ed=`#include <common>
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
}`,bd=`uniform vec3 diffuse;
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
}`,Td=`#define LAMBERT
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
}`,wd=`#define LAMBERT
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
}`,Ad=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Rd=`#define NORMAL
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
}`,Pd=`#define NORMAL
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
}`,Dd=`#define PHONG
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
}`,Id=`#define PHONG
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
}`,Ld=`#define STANDARD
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
}`,Ud=`#define STANDARD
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
}`,Nd=`#define TOON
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
}`,Fd=`#define TOON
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
}`,Od=`uniform float size;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,kd=`#include <common>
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
}`,zd=`uniform vec3 color;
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
}`,Vd=`uniform float rotation;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:hh,alphahash_pars_fragment:uh,alphamap_fragment:dh,alphamap_pars_fragment:fh,alphatest_fragment:ph,alphatest_pars_fragment:mh,aomap_fragment:gh,aomap_pars_fragment:_h,batching_pars_vertex:vh,batching_vertex:xh,begin_vertex:Mh,beginnormal_vertex:Sh,bsdfs:yh,iridescence_fragment:Eh,bumpmap_pars_fragment:bh,clipping_planes_fragment:Th,clipping_planes_pars_fragment:wh,clipping_planes_pars_vertex:Ah,clipping_planes_vertex:Ch,color_fragment:Rh,color_pars_fragment:Ph,color_pars_vertex:Dh,color_vertex:Ih,common:Lh,cube_uv_reflection_fragment:Uh,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Oh,emissivemap_fragment:Bh,emissivemap_pars_fragment:kh,colorspace_fragment:zh,colorspace_pars_fragment:Vh,envmap_fragment:Gh,envmap_common_pars_fragment:Hh,envmap_pars_fragment:Wh,envmap_pars_vertex:Xh,envmap_physical_pars_fragment:nu,envmap_vertex:qh,fog_vertex:Yh,fog_pars_vertex:Kh,fog_fragment:$h,fog_pars_fragment:jh,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:Jh,lights_lambert_fragment:Qh,lights_lambert_pars_fragment:eu,lights_pars_begin:tu,lights_toon_fragment:iu,lights_toon_pars_fragment:su,lights_phong_fragment:au,lights_phong_pars_fragment:ru,lights_physical_fragment:ou,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:hu,lights_fragment_end:uu,logdepthbuf_fragment:du,logdepthbuf_pars_fragment:fu,logdepthbuf_pars_vertex:pu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:_u,map_particle_fragment:vu,map_particle_pars_fragment:xu,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:Su,morphinstance_vertex:yu,morphcolor_vertex:Eu,morphnormal_vertex:bu,morphtarget_pars_vertex:Tu,morphtarget_vertex:wu,normal_fragment_begin:Au,normal_fragment_maps:Cu,normal_pars_fragment:Ru,normal_pars_vertex:Pu,normal_vertex:Du,normalmap_pars_fragment:Iu,clearcoat_normal_fragment_begin:Lu,clearcoat_normal_fragment_maps:Uu,clearcoat_pars_fragment:Nu,iridescence_pars_fragment:Fu,opaque_fragment:Ou,packing:Bu,premultiplied_alpha_fragment:ku,project_vertex:zu,dithering_fragment:Vu,dithering_pars_fragment:Gu,roughnessmap_fragment:Hu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:Xu,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:Ku,skinbase_vertex:$u,skinning_pars_vertex:ju,skinning_vertex:Zu,skinnormal_vertex:Ju,specularmap_fragment:Qu,specularmap_pars_fragment:ed,tonemapping_fragment:td,tonemapping_pars_fragment:nd,transmission_fragment:id,transmission_pars_fragment:sd,uv_pars_fragment:ad,uv_pars_vertex:rd,uv_vertex:od,worldpos_vertex:ld,background_vert:cd,background_frag:hd,backgroundCube_vert:ud,backgroundCube_frag:dd,cube_vert:fd,cube_frag:pd,depth_vert:md,depth_frag:gd,distance_vert:_d,distance_frag:vd,equirect_vert:xd,equirect_frag:Md,linedashed_vert:Sd,linedashed_frag:yd,meshbasic_vert:Ed,meshbasic_frag:bd,meshlambert_vert:Td,meshlambert_frag:wd,meshmatcap_vert:Ad,meshmatcap_frag:Cd,meshnormal_vert:Rd,meshnormal_frag:Pd,meshphong_vert:Dd,meshphong_frag:Id,meshphysical_vert:Ld,meshphysical_frag:Ud,meshtoon_vert:Nd,meshtoon_frag:Fd,points_vert:Od,points_frag:Bd,shadow_vert:kd,shadow_frag:zd,sprite_vert:Vd,sprite_frag:Gd},oe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},nn={basic:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Ct([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Ct([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Ct([oe.points,oe.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Ct([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Ct([oe.common,oe.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Ct([oe.sprite,oe.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Ct([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Ct([oe.lights,oe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};nn.physical={uniforms:Ct([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const ls={r:0,b:0,g:0},Bn=new Qt,Hd=new ct;function Wd(s,e,t,n,i,a,r){const o=new ze(0);let l=a===!0?0:1,c,h,u=null,f=0,p=null;function _(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?t:e).get(E)),E}function x(b){let E=!1;const w=_(b);w===null?d(o,l):w&&w.isColor&&(d(w,1),E=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,E){const w=_(E);w&&(w.isCubeTexture||w.mapping===Es)?(h===void 0&&(h=new he(new ht(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:vi(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bn.copy(E.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hd.makeRotationFromEuler(Bn)),h.material.toneMapped=Ge.getTransfer(w.colorSpace)!==je,(u!==w||f!==w.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new he(new Dn(2,2),new Tt({name:"BackgroundMaterial",uniforms:vi(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(w.colorSpace)!==je,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,E){b.getRGB(ls,rl(s)),n.buffers.color.setClear(ls.r,ls.g,ls.b,E,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),l=E,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:x,addToRenderList:m,dispose:y}}function Xd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(S,P,O,B,X){let W=!1;const G=u(B,O,P);a!==G&&(a=G,c(a.object)),W=p(S,B,O,X),W&&_(S,B,O,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,E(S,P,O,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,O){const B=O.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let G=W[B];return G===void 0&&(G=f(l()),W[B]=G),G}function f(S){const P=[],O=[],B=[];for(let X=0;X<t;X++)P[X]=0,O[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,P,O,B){const X=a.attributes,W=P.attributes;let G=0;const V=O.getAttributes();for(const j in V)if(V[j].location>=0){const re=X[j];let de=W[j];if(de===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;G++}return a.attributesNum!==G||a.index!==B}function _(S,P,O,B){const X={},W=P.attributes;let G=0;const V=O.getAttributes();for(const j in V)if(V[j].location>=0){let re=W[j];re===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));const de={};de.attribute=re,re&&re.data&&(de.data=re.data),X[j]=de,G++}a.attributes=X,a.attributesNum=G,a.index=B}function x(){const S=a.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function m(S){d(S,0)}function d(S,P){const O=a.newAttributes,B=a.enabledAttributes,X=a.attributeDivisors;O[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),X[S]!==P&&(s.vertexAttribDivisor(S,P),X[S]=P)}function y(){const S=a.newAttributes,P=a.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==S[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function b(S,P,O,B,X,W,G){G===!0?s.vertexAttribIPointer(S,P,O,X,W):s.vertexAttribPointer(S,P,O,B,X,W)}function E(S,P,O,B){x();const X=B.attributes,W=O.getAttributes(),G=P.defaultAttributeValues;for(const V in W){const j=W[V];if(j.location>=0){let ue=X[V];if(ue===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){const re=ue.normalized,de=ue.itemSize,Fe=e.get(ue);if(Fe===void 0)continue;const Le=Fe.buffer,at=Fe.type,it=Fe.bytesPerElement,Y=at===s.INT||at===s.UNSIGNED_INT||ue.gpuType===sr;if(ue.isInterleavedBufferAttribute){const Z=ue.data,me=Z.stride,Pe=ue.offset;if(Z.isInstancedInterleavedBuffer){for(let ve=0;ve<j.locationSize;ve++)d(j.location+ve,Z.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<j.locationSize;ve++)m(j.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let ve=0;ve<j.locationSize;ve++)b(j.location+ve,de/j.locationSize,at,re,me*it,(Pe+de/j.locationSize*ve)*it,Y)}else{if(ue.isInstancedBufferAttribute){for(let Z=0;Z<j.locationSize;Z++)d(j.location+Z,ue.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Z=0;Z<j.locationSize;Z++)m(j.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Z=0;Z<j.locationSize;Z++)b(j.location+Z,de/j.locationSize,at,re,de*it,de/j.locationSize*Z*it,Y)}}else if(G!==void 0){const re=G[V];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(j.location,re);break;case 3:s.vertexAttrib3fv(j.location,re);break;case 4:s.vertexAttrib4fv(j.location,re);break;default:s.vertexAttrib1fv(j.location,re)}}}}y()}function w(){U();for(const S in n){const P=n[S];for(const O in P){const B=P[O];for(const X in B)h(B[X].object),delete B[X];delete P[O]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const O in P){const B=P[O];for(const X in B)h(B[X].object),delete B[X];delete P[O]}delete n[S.id]}function C(S){for(const P in n){const O=n[P];if(O[S.id]===void 0)continue;const B=O[S.id];for(const X in B)h(B[X].object),delete B[X];delete O[S.id]}}function U(){v(),r=!0,a!==i&&(a=i,c(a.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function qd(s,e,t){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)r(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yd(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Yt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const U=C===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==sn&&!U)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:E,maxSamples:w,samples:A}}function Kd(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new zn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||_===null||_.length===0||a&&!m)a?h(null):c();else{const y=a?0:n,b=y*4;let E=d.clippingState||null;l.value=E,E=h(_,f,b,p);for(let w=0;w!==b;++w)E[w]=t[w];d.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,_){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const d=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,E=p;b!==x;++b,E+=4)r.copy(u[b]).applyMatrix4(y,o),r.normal.toArray(m,E),m[E+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $d(s){let e=new WeakMap;function t(r,o){return o===ga?r.mapping=Yn:o===_a&&(r.mapping=pi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ga||o===_a)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new cl(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Cn=4,ao=[.125,.215,.35,.446,.526,.582],Gn=20,jd=256,Ai=new Sr,ro=new ze;let ea=null,ta=0,na=0,ia=!1;const Zd=new I;class oo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=Zd}=a;ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ho(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=co(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ea,ta,na),this._renderer.xr.enabled=ia,e.scissorTest=!1,li(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yn||e.mapping===pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:xn,format:Yt,colorSpace:gi,depthBuffer:!1},i=lo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lo(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jd(a)),this._blurMaterial=ef(a,e,t),this._ggxMaterial=Qd(a,e,t)}return i}_compileMaterial(e){const t=new he(new Nt,e);this._renderer.compile(t,Ai)}_sceneToCubeUV(e,t,n,i,a){const l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ro),u.toneMapping=rn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new he(new ht,new mr({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let d=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,d=!0):(m.color.copy(ro),d=!0);for(let b=0;b<6;b++){const E=b%3;E===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):E===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const w=this._cubeSize;li(i,E*w,b>2?w:0,w,w),u.setRenderTarget(i),d&&u.render(x,l),u.render(e,l)}u.toneMapping=p,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Yn||e.mapping===pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ho()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=co());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;li(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Ai)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,p=u*f,{_lodMax:_}=this,x=this._sizeLods[n],m=3*x*(n>_-Cn?n-_+Cn:0),d=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,li(a,m,d,3*x,2*x),i.setRenderTarget(a),i.render(o,Ai),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=_-n,li(e,m,d,3*x,2*x),i.setRenderTarget(e),i.render(o,Ai)}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Xe("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Gn-1),x=a/_,m=isFinite(a)?1+Math.floor(h*x):Gn;m>Gn&&Ce(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gn}`);const d=[];let y=0;for(let C=0;C<Gn;++C){const U=C/x,v=Math.exp(-U*U/2);d.push(v),C===0?y+=v:C<m&&(y+=2*v)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-n;const E=this._sizeLods[i],w=3*E*(i>b-Cn?i-b+Cn:0),A=4*(this._cubeSize-E);li(t,w,A,3*E,2*E),l.setRenderTarget(t),l.render(u,Ai)}}function Jd(s){const e=[],t=[],n=[];let i=s;const a=s-Cn+1+ao.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Cn?l=ao[r-s+Cn-1]:r===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,x=3,m=2,d=1,y=new Float32Array(x*_*p),b=new Float32Array(m*_*p),E=new Float32Array(d*_*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,U=A>2?0:-1,v=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(v,x*_*A),b.set(f,m*_*A);const S=[A,A,A,A,A,A];E.set(S,d*_*A)}const w=new Nt;w.setAttribute("position",new on(y,x)),w.setAttribute("uv",new on(b,m)),w.setAttribute("faceIndex",new on(E,d)),n.push(new he(w,null)),i>Cn&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function lo(s,e,t){const n=new Jt(s,e,t);return n.texture.mapping=Es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function li(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Qd(s,e,t){return new Tt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jd,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ts(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function ef(s,e,t){const n=new Float32Array(Gn),i=new I(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ts(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function co(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ts(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function ho(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ts(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Ts(){return`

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
	`}function tf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ga||l===_a,h=l===Yn||l===pi;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new oo(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new oo(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function nf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Bi("WebGLRenderer: "+n+" extension not supported."),i}}}function sf(s,e,t,n){const i={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete i[f.id];const p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,_=u.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let b=0,E=y.length;b<E;b+=3){const w=y[b+0],A=y[b+1],C=y[b+2];f.push(w,A,A,C,C,w)}}else if(_!==void 0){const y=_.array;x=_.version;for(let b=0,E=y.length/3-1;b<E;b+=3){const w=b+0,A=b+1,C=b+2;f.push(w,A,A,C,C,w)}}else return;const m=new(el(f)?al:sl)(f,1);m.version=x;const d=a.get(u);d&&e.remove(d),a.set(u,m)}function h(u){const f=a.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function af(s,e,t){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){s.drawElements(n,p,a,f*r),t.update(p,n,1)}function c(f,p,_){_!==0&&(s.drawElementsInstanced(n,p,a,f*r,_),t.update(p,n,_))}function h(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];t.update(m,n,1)}function u(f,p,_,x){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/r,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,x,0,_);let d=0;for(let y=0;y<_;y++)d+=p[y]*x[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function of(s,e,t){const n=new WeakMap,i=new lt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let E=0;_===!0&&(E=1),x===!0&&(E=2),m===!0&&(E=3);let w=o.attributes.position.count*E,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*A*4*u),U=new tl(C,w,A,u);U.type=sn,U.needsUpdate=!0;const v=E*4;for(let P=0;P<u;P++){const O=d[P],B=y[P],X=b[P],W=w*A*4*P;for(let G=0;G<O.count;G++){const V=G*v;_===!0&&(i.fromBufferAttribute(O,G),C[W+V+0]=i.x,C[W+V+1]=i.y,C[W+V+2]=i.z,C[W+V+3]=0),x===!0&&(i.fromBufferAttribute(B,G),C[W+V+4]=i.x,C[W+V+5]=i.y,C[W+V+6]=i.z,C[W+V+7]=0),m===!0&&(i.fromBufferAttribute(X,G),C[W+V+8]=i.x,C[W+V+9]=i.y,C[W+V+10]=i.z,C[W+V+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:U,size:new Be(w,A)},n.set(o,f),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function lf(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const cf={[ko]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[Vo]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function hf(s,e,t,n,i){const a=new Jt(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),r=new Jt(e,t,{type:xn,depthBuffer:!1,stencilBuffer:!1}),o=new Nt;o.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new st([0,2,0,0,2,0],2));const l=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new he(o,l),h=new Sr(-1,1,1,-1,0,1);let u=null,f=null,p=!1,_,x=null,m=[],d=!1;this.setSize=function(y,b){a.setSize(y,b),r.setSize(y,b);for(let E=0;E<m.length;E++){const w=m[E];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){m=y,d=m.length>0&&m[0].isRenderPass===!0;const b=a.width,E=a.height;for(let w=0;w<m.length;w++){const A=m[w];A.setSize&&A.setSize(b,E)}},this.begin=function(y,b){if(p||y.toneMapping===rn&&m.length===0)return!1;if(x=b,b!==null){const E=b.width,w=b.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return d===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=rn,!0},this.hasRenderPass=function(){return d},this.end=function(y,b){y.toneMapping=_,p=!0;let E=a,w=r;for(let A=0;A<m.length;A++){const C=m[A];if(C.enabled!==!1&&(C.render(y,w,E,b),C.needsSwap!==!1)){const U=E;E=w,w=U}}if(u!==y.outputColorSpace||f!==y.toneMapping){u=y.outputColorSpace,f=y.toneMapping,l.defines={},Ge.getTransfer(u)===je&&(l.defines.SRGB_TRANSFER="");const A=cf[f];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(x),y.render(c,h),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const ml=new Pt,Ja=new ki(1,1),gl=new tl,_l=new Rc,vl=new ll,uo=[],fo=[],po=new Float32Array(16),mo=new Float32Array(9),go=new Float32Array(4);function Si(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=uo[i];if(a===void 0&&(a=new Float32Array(i),uo[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function mt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ws(s,e){let t=fo[e];t===void 0&&(t=new Int32Array(e),fo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function uf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function df(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2fv(this.addr,e),gt(t,e)}}function ff(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;s.uniform3fv(this.addr,e),gt(t,e)}}function pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4fv(this.addr,e),gt(t,e)}}function mf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;go.set(n),s.uniformMatrix2fv(this.addr,!1,go),gt(t,n)}}function gf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;mo.set(n),s.uniformMatrix3fv(this.addr,!1,mo),gt(t,n)}}function _f(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;po.set(n),s.uniformMatrix4fv(this.addr,!1,po),gt(t,n)}}function vf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function xf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2iv(this.addr,e),gt(t,e)}}function Mf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3iv(this.addr,e),gt(t,e)}}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4iv(this.addr,e),gt(t,e)}}function yf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2uiv(this.addr,e),gt(t,e)}}function bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3uiv(this.addr,e),gt(t,e)}}function Tf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4uiv(this.addr,e),gt(t,e)}}function wf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Ja.compareFunction=t.isReversedDepthBuffer()?ur:hr,a=Ja):a=ml,t.setTexture2D(e||a,i)}function Af(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_l,i)}function Cf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vl,i)}function Rf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gl,i)}function Pf(s){switch(s){case 5126:return uf;case 35664:return df;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return gf;case 35676:return _f;case 5124:case 35670:return vf;case 35667:case 35671:return xf;case 35668:case 35672:return Mf;case 35669:case 35673:return Sf;case 5125:return yf;case 36294:return Ef;case 36295:return bf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Rf}}function Df(s,e){s.uniform1fv(this.addr,e)}function If(s,e){const t=Si(e,this.size,2);s.uniform2fv(this.addr,t)}function Lf(s,e){const t=Si(e,this.size,3);s.uniform3fv(this.addr,t)}function Uf(s,e){const t=Si(e,this.size,4);s.uniform4fv(this.addr,t)}function Nf(s,e){const t=Si(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ff(s,e){const t=Si(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Of(s,e){const t=Si(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bf(s,e){s.uniform1iv(this.addr,e)}function kf(s,e){s.uniform2iv(this.addr,e)}function zf(s,e){s.uniform3iv(this.addr,e)}function Vf(s,e){s.uniform4iv(this.addr,e)}function Gf(s,e){s.uniform1uiv(this.addr,e)}function Hf(s,e){s.uniform2uiv(this.addr,e)}function Wf(s,e){s.uniform3uiv(this.addr,e)}function Xf(s,e){s.uniform4uiv(this.addr,e)}function qf(s,e,t){const n=this.cache,i=e.length,a=ws(t,i);mt(n,a)||(s.uniform1iv(this.addr,a),gt(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Ja:r=ml;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function Yf(s,e,t){const n=this.cache,i=e.length,a=ws(t,i);mt(n,a)||(s.uniform1iv(this.addr,a),gt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||_l,a[r])}function Kf(s,e,t){const n=this.cache,i=e.length,a=ws(t,i);mt(n,a)||(s.uniform1iv(this.addr,a),gt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||vl,a[r])}function $f(s,e,t){const n=this.cache,i=e.length,a=ws(t,i);mt(n,a)||(s.uniform1iv(this.addr,a),gt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||gl,a[r])}function jf(s){switch(s){case 5126:return Df;case 35664:return If;case 35665:return Lf;case 35666:return Uf;case 35674:return Nf;case 35675:return Ff;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return kf;case 35668:case 35672:return zf;case 35669:case 35673:return Vf;case 5125:return Gf;case 36294:return Hf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return Yf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return $f}}class Zf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pf(t.type)}}class Jf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jf(t.type)}}class Qf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function _o(s,e){s.seq.push(e),s.map[e.id]=e}function ep(s,e,t){const n=s.name,i=n.length;for(sa.lastIndex=0;;){const a=sa.exec(n),r=sa.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){_o(t,c===void 0?new Zf(o,s,e):new Jf(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Qf(o),_o(t,u)),t=u}}}class _s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);ep(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function vo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const tp=37297;let np=0;function ip(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const xo=new De;function sp(s){Ge._getMatrix(xo,Ge.workingColorSpace,s);const e=`mat3( ${xo.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(s)){case vs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Mo(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+ip(s.getShaderSource(e),o)}else return a}function ap(s,e){const t=sp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const rp={[ko]:"Linear",[zo]:"Reinhard",[Vo]:"Cineon",[ir]:"ACESFilmic",[Ho]:"AgX",[Wo]:"Neutral",[Go]:"Custom"};function op(s,e){const t=rp[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cs=new I;function lp(){Ge.getLuminanceCoefficients(cs);const s=cs.x.toFixed(4),e=cs.y.toFixed(4),t=cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ii).join(`
`)}function hp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function up(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Ii(s){return s!==""}function So(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(s){return s.replace(dp,pp)}const fp=new Map;function pp(s,e){let t=Ie[e];if(t===void 0){const n=fp.get(e);if(n!==void 0)t=Ie[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eo(s){return s.replace(mp,gp)}function gp(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function bo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const _p={[ds]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function vp(s){return _p[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xp={[Yn]:"ENVMAP_TYPE_CUBE",[pi]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE_UV"};function Mp(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":xp[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Sp={[pi]:"ENVMAP_MODE_REFRACTION"};function yp(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sp[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ep={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[Kl]:"ENVMAP_BLENDING_MIX",[$l]:"ENVMAP_BLENDING_ADD"};function bp(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ep[s.combine]||"ENVMAP_BLENDING_NONE"}function Tp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wp(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=vp(t),c=Mp(t),h=yp(t),u=bp(t),f=Tp(t),p=cp(t),_=hp(a),x=i.createProgram();let m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ii).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ii).join(`
`),d.length>0&&(d+=`
`)):(m=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),d=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==rn?op("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,ap("linearToOutputTexel",t.outputColorSpace),lp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),r=Qa(r),r=So(r,t),r=yo(r,t),o=Qa(o),o=So(o,t),o=yo(o,t),r=Eo(r),o=Eo(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=y+m+r,E=y+d+o,w=vo(i,i.VERTEX_SHADER,b),A=vo(i,i.FRAGMENT_SHADER,E);i.attachShader(x,w),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(P){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(w)||"",X=i.getShaderInfoLog(A)||"",W=O.trim(),G=B.trim(),V=X.trim();let j=!0,ue=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,A);else{const re=Mo(i,w,"vertex"),de=Mo(i,A,"fragment");Xe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+re+`
`+de)}else W!==""?Ce("WebGLProgram: Program Info Log:",W):(G===""||V==="")&&(ue=!1);ue&&(P.diagnostics={runnable:j,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:V,prefix:d}})}i.deleteShader(w),i.deleteShader(A),U=new _s(i,x),v=up(i,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,tp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=np++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}let Ap=0;class Cp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rp(e),t.set(e,n)),n}}class Rp{constructor(e){this.id=Ap++,this.code=e,this.usedTimes=0}}function Pp(s,e,t,n,i,a,r){const o=new nl,l=new Cp,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,O,B){const X=O.fog,W=B.geometry,G=v.isMeshStandardMaterial?O.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),j=V&&V.mapping===Es?V.image.height:null,ue=_[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=re!==void 0?re.length:0;let Fe=0;W.morphAttributes.position!==void 0&&(Fe=1),W.morphAttributes.normal!==void 0&&(Fe=2),W.morphAttributes.color!==void 0&&(Fe=3);let Le,at,it,Y;if(ue){const Ke=nn[ue];Le=Ke.vertexShader,at=Ke.fragmentShader}else Le=v.vertexShader,at=v.fragmentShader,l.update(v),it=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);const Z=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,ve=B.isBatchedMesh===!0,He=!!v.map,_t=!!v.matcap,Ve=!!V,Ye=!!v.aoMap,Je=!!v.lightMap,Ue=!!v.bumpMap,ut=!!v.normalMap,R=!!v.displacementMap,dt=!!v.emissiveMap,qe=!!v.metalnessMap,et=!!v.roughnessMap,Me=v.anisotropy>0,T=v.clearcoat>0,g=v.dispersion>0,L=v.iridescence>0,q=v.sheen>0,$=v.transmission>0,H=Me&&!!v.anisotropyMap,ye=T&&!!v.clearcoatMap,ne=T&&!!v.clearcoatNormalMap,xe=T&&!!v.clearcoatRoughnessMap,Ae=L&&!!v.iridescenceMap,Q=L&&!!v.iridescenceThicknessMap,se=q&&!!v.sheenColorMap,_e=q&&!!v.sheenRoughnessMap,Se=!!v.specularMap,ie=!!v.specularColorMap,Ne=!!v.specularIntensityMap,D=$&&!!v.transmissionMap,ce=$&&!!v.thicknessMap,ee=!!v.gradientMap,fe=!!v.alphaMap,J=v.alphaTest>0,K=!!v.alphaHash,te=!!v.extensions;let Re=rn;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=s.toneMapping);const tt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:at,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ve,batchingColor:ve&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:gi,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:_t,envMap:Ve,envMapMode:Ve&&V.mapping,envMapCubeUVHeight:j,aoMap:Ye,lightMap:Je,bumpMap:Ue,normalMap:ut,displacementMap:R,emissiveMap:dt,normalMapObjectSpace:ut&&v.normalMapType===Jl,normalMapTangentSpace:ut&&v.normalMapType===Qo,metalnessMap:qe,roughnessMap:et,anisotropy:Me,anisotropyMap:H,clearcoat:T,clearcoatMap:ye,clearcoatNormalMap:ne,clearcoatRoughnessMap:xe,dispersion:g,iridescence:L,iridescenceMap:Ae,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:se,sheenRoughnessMap:_e,specularMap:Se,specularColorMap:ie,specularIntensityMap:Ne,transmission:$,transmissionMap:D,thicknessMap:ce,gradientMap:ee,opaque:v.transparent===!1&&v.blending===ui&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:J,alphaHash:K,combine:v.combine,mapUv:He&&x(v.map.channel),aoMapUv:Ye&&x(v.aoMap.channel),lightMapUv:Je&&x(v.lightMap.channel),bumpMapUv:Ue&&x(v.bumpMap.channel),normalMapUv:ut&&x(v.normalMap.channel),displacementMapUv:R&&x(v.displacementMap.channel),emissiveMapUv:dt&&x(v.emissiveMap.channel),metalnessMapUv:qe&&x(v.metalnessMap.channel),roughnessMapUv:et&&x(v.roughnessMap.channel),anisotropyMapUv:H&&x(v.anisotropyMap.channel),clearcoatMapUv:ye&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(v.sheenRoughnessMap.channel),specularMapUv:Se&&x(v.specularMap.channel),specularColorMapUv:ie&&x(v.specularColorMap.channel),specularIntensityMapUv:Ne&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:ce&&x(v.thicknessMap.channel),alphaMapUv:fe&&x(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ut||Me),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(He||fe),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===je,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===Ut,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function d(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(y(S,v),b(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function E(v){const S=_[v.type];let P;if(S){const O=nn[S];P=Hc.clone(O.uniforms)}else P=v.uniforms;return P}function w(v,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new wp(s,S,v,a),h.push(P),u.set(S,P)),P}function A(v){if(--v.usedTimes===0){const S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}function C(v){l.remove(v)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:E,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:U}}function Dp(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function Ip(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function To(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wo(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u,f,p,_,x,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,f,p,_,x,m){const d=r(u,f,p,_,x,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(u,f,p,_,x,m){const d=r(u,f,p,_,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Ip),n.length>1&&n.sort(f||To),i.length>1&&i.sort(f||To)}function h(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function Lp(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new wo,s.set(n,[r])):i>=a.length?(r=new wo,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function Up(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ze};break;case"SpotLight":t={position:new I,direction:new I,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Np(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Fp=0;function Op(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Bp(s){const e=new Up,t=Np(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new ct,r=new ct;function o(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,_=0,x=0,m=0,d=0,y=0,b=0,E=0,w=0,A=0,C=0;c.sort(Op);for(let v=0,S=c.length;v<S;v++){const P=c[v],O=P.color,B=P.intensity,X=P.distance;let W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===mi?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);C++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(B),G.distance=X,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;const V=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,V.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=V.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=W,E++}x++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(O).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=P.shadow.matrix,b++}n.point[_]=G,_++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==p||U.pointLength!==_||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==y||U.numPointShadows!==b||U.numSpotShadows!==E||U.numSpotMaps!==w||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=E+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,U.directionalLength=p,U.pointLength=_,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=y,U.numPointShadows=b,U.numSpotShadows=E,U.numSpotMaps=w,U.numLightProbes=C,n.version=Fp++)}function l(c,h){let u=0,f=0,p=0,_=0,x=0;const m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const b=c[d];if(b.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(b.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ao(s){const e=new Bp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function kp(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new Ao(s),e.set(i,[o])):a>=r.length?(o=new Ao(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vp=`uniform sampler2D shadow_pass;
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
}`,Gp=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Hp=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Co=new ct,Ci=new I,aa=new I;function Wp(s,e,t){let n=new _r;const i=new Be,a=new Be,r=new lt,o=new eh,l=new th,c={},h=t.maxTextureSize,u={[vn]:Ut,[Ut]:vn,[Vt]:Vt},f=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:zp,fragmentShader:Vp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Nt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new he(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let d=this.type;this.render=function(A,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;A.type===Oo&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),A.type=ds);const v=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(gn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=d!==this.type;B&&C.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(W=>W.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,W=A.length;X<W;X++){const G=A[X],V=G.shadow;if(V===void 0){Ce("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const j=V.getFrameExtents();if(i.multiply(j),a.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/j.x),i.x=a.x*j.x,V.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/j.y),i.y=a.y*j.y,V.mapSize.y=a.y)),V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Di){if(G.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Jt(i.x,i.y,{format:mi,type:xn,minFilter:xt,magFilter:xt,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new ki(i.x,i.y,sn),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St}else{G.isPointLight?(V.map=new cl(i.x),V.map.depthTexture=new Jc(i.x,ln)):(V.map=new Jt(i.x,i.y),V.map.depthTexture=new ki(i.x,i.y,ln)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Mn;const re=s.state.buffers.depth.getReversed();this.type===ds?(V.map.depthTexture.compareFunction=re?ur:hr,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St)}V.camera.updateProjectionMatrix()}const ue=V.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<ue;re++){if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,re),s.clear();else{re===0&&(s.setRenderTarget(V.map),s.clear());const de=V.getViewport(re);r.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),O.viewport(r)}if(G.isPointLight){const de=V.camera,Fe=V.matrix,Le=G.distance||de.far;Le!==de.far&&(de.far=Le,de.updateProjectionMatrix()),Ci.setFromMatrixPosition(G.matrixWorld),de.position.copy(Ci),aa.copy(de.position),aa.add(Gp[re]),de.up.copy(Hp[re]),de.lookAt(aa),de.updateMatrixWorld(),Fe.makeTranslation(-Ci.x,-Ci.y,-Ci.z),Co.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Co,de.coordinateSystem,de.reversedDepth)}else V.updateMatrices(G);n=V.getFrustum(),E(C,U,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&y(V,U),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(v,S,P)};function y(A,C){const U=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Jt(i.x,i.y,{format:mi,type:xn})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,U,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,U,p,x,null)}function b(A,C,U,v){let S=null;const P=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=U.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=S.uuid,B=C.uuid;let X=c[O];X===void 0&&(X={},c[O]=X);let W=X[B];W===void 0&&(W=S.clone(),X[B]=W,C.addEventListener("dispose",w)),S=W}if(S.visible=C.visible,S.wireframe=C.wireframe,v===Di?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=s.properties.get(S);O.light=U}return S}function E(A,C,U,v,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const B=e.update(A),X=A.material;if(Array.isArray(X)){const W=B.groups;for(let G=0,V=W.length;G<V;G++){const j=W[G],ue=X[j.materialIndex];if(ue&&ue.visible){const re=b(A,ue,v,S);A.onBeforeShadow(s,A,C,U,B,re,j),s.renderBufferDirect(U,null,B,re,A,j),A.onAfterShadow(s,A,C,U,B,re,j)}}}else if(X.visible){const W=b(A,X,v,S);A.onBeforeShadow(s,A,C,U,B,W,null),s.renderBufferDirect(U,null,B,W,A,null),A.onAfterShadow(s,A,C,U,B,W,null)}}const O=A.children;for(let B=0,X=O.length;B<X;B++)E(O[B],C,U,v,S)}function w(A){A.target.removeEventListener("dispose",w);for(const U in c){const v=c[U],S=A.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}const Xp={[ca]:ha,[ua]:pa,[da]:ma,[fi]:fa,[ha]:ca,[pa]:ua,[ma]:da,[fa]:fi};function qp(s,e){function t(){let D=!1;const ce=new lt;let ee=null;const fe=new lt(0,0,0,0);return{setMask:function(J){ee!==J&&!D&&(s.colorMask(J,J,J,J),ee=J)},setLocked:function(J){D=J},setClear:function(J,K,te,Re,tt){tt===!0&&(J*=Re,K*=Re,te*=Re),ce.set(J,K,te,Re),fe.equals(ce)===!1&&(s.clearColor(J,K,te,Re),fe.copy(ce))},reset:function(){D=!1,ee=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,ce=!1,ee=null,fe=null,J=null;return{setReversed:function(K){if(ce!==K){const te=e.get("EXT_clip_control");K?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ce=K;const Re=J;J=null,this.setClear(Re)}},getReversed:function(){return ce},setTest:function(K){K?Z(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(K){ee!==K&&!D&&(s.depthMask(K),ee=K)},setFunc:function(K){if(ce&&(K=Xp[K]),fe!==K){switch(K){case ca:s.depthFunc(s.NEVER);break;case ha:s.depthFunc(s.ALWAYS);break;case ua:s.depthFunc(s.LESS);break;case fi:s.depthFunc(s.LEQUAL);break;case da:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case pa:s.depthFunc(s.GREATER);break;case ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=K}},setLocked:function(K){D=K},setClear:function(K){J!==K&&(ce&&(K=1-K),s.clearDepth(K),J=K)},reset:function(){D=!1,ee=null,fe=null,J=null,ce=!1}}}function i(){let D=!1,ce=null,ee=null,fe=null,J=null,K=null,te=null,Re=null,tt=null;return{setTest:function(Ke){D||(Ke?Z(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(Ke){ce!==Ke&&!D&&(s.stencilMask(Ke),ce=Ke)},setFunc:function(Ke,en,cn){(ee!==Ke||fe!==en||J!==cn)&&(s.stencilFunc(Ke,en,cn),ee=Ke,fe=en,J=cn)},setOp:function(Ke,en,cn){(K!==Ke||te!==en||Re!==cn)&&(s.stencilOp(Ke,en,cn),K=Ke,te=en,Re=cn)},setLocked:function(Ke){D=Ke},setClear:function(Ke){tt!==Ke&&(s.clearStencil(Ke),tt=Ke)},reset:function(){D=!1,ce=null,ee=null,fe=null,J=null,K=null,te=null,Re=null,tt=null}}}const a=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],_=null,x=!1,m=null,d=null,y=null,b=null,E=null,w=null,A=null,C=new ze(0,0,0),U=0,v=!1,S=null,P=null,O=null,B=null,X=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,V=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=V>=2);let ue=null,re={};const de=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),Le=new lt().fromArray(de),at=new lt().fromArray(Fe);function it(D,ce,ee,fe){const J=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<ee;te++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(ce+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return K}const Y={};Y[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),r.setFunc(fi),Ue(!1),ut(Pr),Z(s.CULL_FACE),Ye(gn);function Z(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Pe(D,ce){return u[D]!==ce?(s.bindFramebuffer(D,ce),u[D]=ce,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function ve(D,ce){let ee=p,fe=!1;if(D){ee=f.get(ce),ee===void 0&&(ee=[],f.set(ce,ee));const J=D.textures;if(ee.length!==J.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let K=0,te=J.length;K<te;K++)ee[K]=s.COLOR_ATTACHMENT0+K;ee.length=J.length,fe=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,fe=!0);fe&&s.drawBuffers(ee)}function He(D){return _!==D?(s.useProgram(D),_=D,!0):!1}const _t={[Vn]:s.FUNC_ADD,[Dl]:s.FUNC_SUBTRACT,[Il]:s.FUNC_REVERSE_SUBTRACT};_t[Ll]=s.MIN,_t[Ul]=s.MAX;const Ve={[Nl]:s.ZERO,[Fl]:s.ONE,[Ol]:s.SRC_COLOR,[oa]:s.SRC_ALPHA,[Hl]:s.SRC_ALPHA_SATURATE,[Vl]:s.DST_COLOR,[kl]:s.DST_ALPHA,[Bl]:s.ONE_MINUS_SRC_COLOR,[la]:s.ONE_MINUS_SRC_ALPHA,[Gl]:s.ONE_MINUS_DST_COLOR,[zl]:s.ONE_MINUS_DST_ALPHA,[Wl]:s.CONSTANT_COLOR,[Xl]:s.ONE_MINUS_CONSTANT_COLOR,[ql]:s.CONSTANT_ALPHA,[Yl]:s.ONE_MINUS_CONSTANT_ALPHA};function Ye(D,ce,ee,fe,J,K,te,Re,tt,Ke){if(D===gn){x===!0&&(me(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),D!==Pl){if(D!==m||Ke!==v){if((d!==Vn||E!==Vn)&&(s.blendEquation(s.FUNC_ADD),d=Vn,E=Vn),Ke)switch(D){case ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFunc(s.ONE,s.ONE);break;case Ir:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lr:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ir:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lr:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}y=null,b=null,w=null,A=null,C.set(0,0,0),U=0,m=D,v=Ke}return}J=J||ce,K=K||ee,te=te||fe,(ce!==d||J!==E)&&(s.blendEquationSeparate(_t[ce],_t[J]),d=ce,E=J),(ee!==y||fe!==b||K!==w||te!==A)&&(s.blendFuncSeparate(Ve[ee],Ve[fe],Ve[K],Ve[te]),y=ee,b=fe,w=K,A=te),(Re.equals(C)===!1||tt!==U)&&(s.blendColor(Re.r,Re.g,Re.b,tt),C.copy(Re),U=tt),m=D,v=!1}function Je(D,ce){D.side===Vt?me(s.CULL_FACE):Z(s.CULL_FACE);let ee=D.side===Ut;ce&&(ee=!ee),Ue(ee),D.blending===ui&&D.transparent===!1?Ye(gn):Ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function ut(D){D!==Cl?(Z(s.CULL_FACE),D!==P&&(D===Pr?s.cullFace(s.BACK):D===Rl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),P=D}function R(D){D!==O&&(G&&s.lineWidth(D),O=D)}function dt(D,ce,ee){D?(Z(s.POLYGON_OFFSET_FILL),(B!==ce||X!==ee)&&(s.polygonOffset(ce,ee),B=ce,X=ee)):me(s.POLYGON_OFFSET_FILL)}function qe(D){D?Z(s.SCISSOR_TEST):me(s.SCISSOR_TEST)}function et(D){D===void 0&&(D=s.TEXTURE0+W-1),ue!==D&&(s.activeTexture(D),ue=D)}function Me(D,ce,ee){ee===void 0&&(ue===null?ee=s.TEXTURE0+W-1:ee=ue);let fe=re[ee];fe===void 0&&(fe={type:void 0,texture:void 0},re[ee]=fe),(fe.type!==D||fe.texture!==ce)&&(ue!==ee&&(s.activeTexture(ee),ue=ee),s.bindTexture(D,ce||Y[D]),fe.type=D,fe.texture=ce)}function T(){const D=re[ue];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function g(){try{s.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function $(){try{s.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function H(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ye(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ne(){try{s.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function xe(){try{s.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ae(){try{s.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Q(){try{s.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function se(D){Le.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Le.copy(D))}function _e(D){at.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function Se(D,ce){let ee=c.get(ce);ee===void 0&&(ee=new WeakMap,c.set(ce,ee));let fe=ee.get(D);fe===void 0&&(fe=s.getUniformBlockIndex(ce,D.name),ee.set(D,fe))}function ie(D,ce){const fe=c.get(ce).get(D);l.get(ce)!==fe&&(s.uniformBlockBinding(ce,fe,D.__bindingPointIndex),l.set(ce,fe))}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,re={},u={},f=new WeakMap,p=[],_=null,x=!1,m=null,d=null,y=null,b=null,E=null,w=null,A=null,C=new ze(0,0,0),U=0,v=!1,S=null,P=null,O=null,B=null,X=null,Le.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Z,disable:me,bindFramebuffer:Pe,drawBuffers:ve,useProgram:He,setBlending:Ye,setMaterial:Je,setFlipSided:Ue,setCullFace:ut,setLineWidth:R,setPolygonOffset:dt,setScissorTest:qe,activeTexture:et,bindTexture:Me,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:L,texImage2D:Ae,texImage3D:Q,updateUBOMapping:Se,uniformBlockBinding:ie,texStorage2D:ne,texStorage3D:xe,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:H,compressedTexSubImage3D:ye,scissor:se,viewport:_e,reset:Ne}}function Yp(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,g){return p?new OffscreenCanvas(T,g):Ms("canvas")}function x(T,g,L){let q=1;const $=Me(T);if(($.width>L||$.height>L)&&(q=L/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const H=Math.floor(q*$.width),ye=Math.floor(q*$.height);u===void 0&&(u=_(H,ye));const ne=g?_(H,ye):u;return ne.width=H,ne.height=ye,ne.getContext("2d").drawImage(T,0,0,H,ye),Ce("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+ye+")."),ne}else return"data"in T&&Ce("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,g,L,q,$=!1){if(T!==null){if(s[T]!==void 0)return s[T];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let H=g;if(g===s.RED&&(L===s.FLOAT&&(H=s.R32F),L===s.HALF_FLOAT&&(H=s.R16F),L===s.UNSIGNED_BYTE&&(H=s.R8)),g===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(H=s.R8UI),L===s.UNSIGNED_SHORT&&(H=s.R16UI),L===s.UNSIGNED_INT&&(H=s.R32UI),L===s.BYTE&&(H=s.R8I),L===s.SHORT&&(H=s.R16I),L===s.INT&&(H=s.R32I)),g===s.RG&&(L===s.FLOAT&&(H=s.RG32F),L===s.HALF_FLOAT&&(H=s.RG16F),L===s.UNSIGNED_BYTE&&(H=s.RG8)),g===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(H=s.RG8UI),L===s.UNSIGNED_SHORT&&(H=s.RG16UI),L===s.UNSIGNED_INT&&(H=s.RG32UI),L===s.BYTE&&(H=s.RG8I),L===s.SHORT&&(H=s.RG16I),L===s.INT&&(H=s.RG32I)),g===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(H=s.RGB8UI),L===s.UNSIGNED_SHORT&&(H=s.RGB16UI),L===s.UNSIGNED_INT&&(H=s.RGB32UI),L===s.BYTE&&(H=s.RGB8I),L===s.SHORT&&(H=s.RGB16I),L===s.INT&&(H=s.RGB32I)),g===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),L===s.UNSIGNED_INT&&(H=s.RGBA32UI),L===s.BYTE&&(H=s.RGBA8I),L===s.SHORT&&(H=s.RGBA16I),L===s.INT&&(H=s.RGBA32I)),g===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),g===s.RGBA){const ye=$?vs:Ge.getTransfer(q);L===s.FLOAT&&(H=s.RGBA32F),L===s.HALF_FLOAT&&(H=s.RGBA16F),L===s.UNSIGNED_BYTE&&(H=ye===je?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function E(T,g){let L;return T?g===null||g===ln||g===Oi?L=s.DEPTH24_STENCIL8:g===sn?L=s.DEPTH32F_STENCIL8:g===Fi&&(L=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ln||g===Oi?L=s.DEPTH_COMPONENT24:g===sn?L=s.DEPTH_COMPONENT32F:g===Fi&&(L=s.DEPTH_COMPONENT16),L}function w(T,g){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==St&&T.minFilter!==xt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function A(T){const g=T.target;g.removeEventListener("dispose",A),U(g),g.isVideoTexture&&h.delete(g)}function C(T){const g=T.target;g.removeEventListener("dispose",C),S(g)}function U(T){const g=n.get(T);if(g.__webglInit===void 0)return;const L=T.source,q=f.get(L);if(q){const $=q[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(T),Object.keys(q).length===0&&f.delete(L)}n.remove(T)}function v(T){const g=n.get(T);s.deleteTexture(g.__webglTexture);const L=T.source,q=f.get(L);delete q[g.__cacheKey],r.memory.textures--}function S(T){const g=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(g.__webglFramebuffer[q]))for(let $=0;$<g.__webglFramebuffer[q].length;$++)s.deleteFramebuffer(g.__webglFramebuffer[q][$]);else s.deleteFramebuffer(g.__webglFramebuffer[q]);g.__webglDepthbuffer&&s.deleteRenderbuffer(g.__webglDepthbuffer[q])}else{if(Array.isArray(g.__webglFramebuffer))for(let q=0;q<g.__webglFramebuffer.length;q++)s.deleteFramebuffer(g.__webglFramebuffer[q]);else s.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&s.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&s.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let q=0;q<g.__webglColorRenderbuffer.length;q++)g.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(g.__webglColorRenderbuffer[q]);g.__webglDepthRenderbuffer&&s.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const L=T.textures;for(let q=0,$=L.length;q<$;q++){const H=n.get(L[q]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(L[q])}n.remove(T)}let P=0;function O(){P=0}function B(){const T=P;return T>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T}function X(T){const g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function W(T,g){const L=n.get(T);if(T.isVideoTexture&&qe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){const q=T.image;if(q===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(L,T,g);return}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+g)}function G(T,g){const L=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){Y(L,T,g);return}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+g)}function V(T,g){const L=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){Y(L,T,g);return}t.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+g)}function j(T,g){const L=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&L.__version!==T.version){Z(L,T,g);return}t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+g)}const ue={[va]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},re={[St]:s.NEAREST,[jl]:s.NEAREST_MIPMAP_NEAREST,[Wi]:s.NEAREST_MIPMAP_LINEAR,[xt]:s.LINEAR,[Ps]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},de={[Ql]:s.NEVER,[sc]:s.ALWAYS,[ec]:s.LESS,[hr]:s.LEQUAL,[tc]:s.EQUAL,[ur]:s.GEQUAL,[nc]:s.GREATER,[ic]:s.NOTEQUAL};function Fe(T,g){if(g.type===sn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===xt||g.magFilter===Ps||g.magFilter===Wi||g.magFilter===Wn||g.minFilter===xt||g.minFilter===Ps||g.minFilter===Wi||g.minFilter===Wn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ue[g.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ue[g.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ue[g.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,re[g.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,re[g.minFilter]),g.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,de[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===St||g.minFilter!==Wi&&g.minFilter!==Wn||g.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Le(T,g){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",A));const q=g.source;let $=f.get(q);$===void 0&&($={},f.set(q,$));const H=X(g);if(H!==T.__cacheKey){$[H]===void 0&&($[H]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,L=!0),$[H].usedTimes++;const ye=$[T.__cacheKey];ye!==void 0&&($[T.__cacheKey].usedTimes--,ye.usedTimes===0&&v(g)),T.__cacheKey=H,T.__webglTexture=$[H].texture}return L}function at(T,g,L){return Math.floor(Math.floor(T/L)/g)}function it(T,g,L,q){const H=T.updateRanges;if(H.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,g.width,g.height,L,q,g.data);else{H.sort((Q,se)=>Q.start-se.start);let ye=0;for(let Q=1;Q<H.length;Q++){const se=H[ye],_e=H[Q],Se=se.start+se.count,ie=at(_e.start,g.width,4),Ne=at(se.start,g.width,4);_e.start<=Se+1&&ie===Ne&&at(_e.start+_e.count-1,g.width,4)===ie?se.count=Math.max(se.count,_e.start+_e.count-se.start):(++ye,H[ye]=_e)}H.length=ye+1;const ne=s.getParameter(s.UNPACK_ROW_LENGTH),xe=s.getParameter(s.UNPACK_SKIP_PIXELS),Ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,g.width);for(let Q=0,se=H.length;Q<se;Q++){const _e=H[Q],Se=Math.floor(_e.start/4),ie=Math.ceil(_e.count/4),Ne=Se%g.width,D=Math.floor(Se/g.width),ce=ie,ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Ne,D,ce,ee,L,q,g.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function Y(T,g,L){let q=s.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),g.isData3DTexture&&(q=s.TEXTURE_3D);const $=Le(T,g),H=g.source;t.bindTexture(q,T.__webglTexture,s.TEXTURE0+L);const ye=n.get(H);if(H.version!==ye.__version||$===!0){t.activeTexture(s.TEXTURE0+L);const ne=Ge.getPrimaries(Ge.workingColorSpace),xe=g.colorSpace===An?null:Ge.getPrimaries(g.colorSpace),Ae=g.colorSpace===An||ne===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Q=x(g.image,!1,i.maxTextureSize);Q=et(g,Q);const se=a.convert(g.format,g.colorSpace),_e=a.convert(g.type);let Se=b(g.internalFormat,se,_e,g.colorSpace,g.isVideoTexture);Fe(q,g);let ie;const Ne=g.mipmaps,D=g.isVideoTexture!==!0,ce=ye.__version===void 0||$===!0,ee=H.dataReady,fe=w(g,Q);if(g.isDepthTexture)Se=E(g.format===Xn,g.type),ce&&(D?t.texStorage2D(s.TEXTURE_2D,1,Se,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,Se,Q.width,Q.height,0,se,_e,null));else if(g.isDataTexture)if(Ne.length>0){D&&ce&&t.texStorage2D(s.TEXTURE_2D,fe,Se,Ne[0].width,Ne[0].height);for(let J=0,K=Ne.length;J<K;J++)ie=Ne[J],D?ee&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ie.width,ie.height,se,_e,ie.data):t.texImage2D(s.TEXTURE_2D,J,Se,ie.width,ie.height,0,se,_e,ie.data);g.generateMipmaps=!1}else D?(ce&&t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height),ee&&it(g,Q,se,_e)):t.texImage2D(s.TEXTURE_2D,0,Se,Q.width,Q.height,0,se,_e,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){D&&ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,Ne[0].width,Ne[0].height,Q.depth);for(let J=0,K=Ne.length;J<K;J++)if(ie=Ne[J],g.format!==Yt)if(se!==null)if(D){if(ee)if(g.layerUpdates.size>0){const te=so(ie.width,ie.height,g.format,g.type);for(const Re of g.layerUpdates){const tt=ie.data.subarray(Re*te/ie.data.BYTES_PER_ELEMENT,(Re+1)*te/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Re,ie.width,ie.height,1,se,tt)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ie.width,ie.height,Q.depth,se,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Se,ie.width,ie.height,Q.depth,0,ie.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ie.width,ie.height,Q.depth,se,_e,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,Se,ie.width,ie.height,Q.depth,0,se,_e,ie.data)}else{D&&ce&&t.texStorage2D(s.TEXTURE_2D,fe,Se,Ne[0].width,Ne[0].height);for(let J=0,K=Ne.length;J<K;J++)ie=Ne[J],g.format!==Yt?se!==null?D?ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ie.width,ie.height,se,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,J,Se,ie.width,ie.height,0,ie.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ee&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ie.width,ie.height,se,_e,ie.data):t.texImage2D(s.TEXTURE_2D,J,Se,ie.width,ie.height,0,se,_e,ie.data)}else if(g.isDataArrayTexture)if(D){if(ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,Q.width,Q.height,Q.depth),ee)if(g.layerUpdates.size>0){const J=so(Q.width,Q.height,g.format,g.type);for(const K of g.layerUpdates){const te=Q.data.subarray(K*J/Q.data.BYTES_PER_ELEMENT,(K+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,se,_e,te)}g.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,se,_e,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,Q.width,Q.height,Q.depth,0,se,_e,Q.data);else if(g.isData3DTexture)D?(ce&&t.texStorage3D(s.TEXTURE_3D,fe,Se,Q.width,Q.height,Q.depth),ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,se,_e,Q.data)):t.texImage3D(s.TEXTURE_3D,0,Se,Q.width,Q.height,Q.depth,0,se,_e,Q.data);else if(g.isFramebufferTexture){if(ce)if(D)t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height);else{let J=Q.width,K=Q.height;for(let te=0;te<fe;te++)t.texImage2D(s.TEXTURE_2D,te,Se,J,K,0,se,_e,null),J>>=1,K>>=1}}else if(Ne.length>0){if(D&&ce){const J=Me(Ne[0]);t.texStorage2D(s.TEXTURE_2D,fe,Se,J.width,J.height)}for(let J=0,K=Ne.length;J<K;J++)ie=Ne[J],D?ee&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,se,_e,ie):t.texImage2D(s.TEXTURE_2D,J,Se,se,_e,ie);g.generateMipmaps=!1}else if(D){if(ce){const J=Me(Q);t.texStorage2D(s.TEXTURE_2D,fe,Se,J.width,J.height)}ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,_e,Q)}else t.texImage2D(s.TEXTURE_2D,0,Se,se,_e,Q);m(g)&&d(q),ye.__version=H.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function Z(T,g,L){if(g.image.length!==6)return;const q=Le(T,g),$=g.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+L);const H=n.get($);if($.version!==H.__version||q===!0){t.activeTexture(s.TEXTURE0+L);const ye=Ge.getPrimaries(Ge.workingColorSpace),ne=g.colorSpace===An?null:Ge.getPrimaries(g.colorSpace),xe=g.colorSpace===An||ye===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ae=g.isCompressedTexture||g.image[0].isCompressedTexture,Q=g.image[0]&&g.image[0].isDataTexture,se=[];for(let K=0;K<6;K++)!Ae&&!Q?se[K]=x(g.image[K],!0,i.maxCubemapSize):se[K]=Q?g.image[K].image:g.image[K],se[K]=et(g,se[K]);const _e=se[0],Se=a.convert(g.format,g.colorSpace),ie=a.convert(g.type),Ne=b(g.internalFormat,Se,ie,g.colorSpace),D=g.isVideoTexture!==!0,ce=H.__version===void 0||q===!0,ee=$.dataReady;let fe=w(g,_e);Fe(s.TEXTURE_CUBE_MAP,g);let J;if(Ae){D&&ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ne,_e.width,_e.height);for(let K=0;K<6;K++){J=se[K].mipmaps;for(let te=0;te<J.length;te++){const Re=J[te];g.format!==Yt?Se!==null?D?ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te,0,0,Re.width,Re.height,Se,Re.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te,Ne,Re.width,Re.height,0,Re.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te,0,0,Re.width,Re.height,Se,ie,Re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te,Ne,Re.width,Re.height,0,Se,ie,Re.data)}}}else{if(J=g.mipmaps,D&&ce){J.length>0&&fe++;const K=Me(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ne,K.width,K.height)}for(let K=0;K<6;K++)if(Q){D?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,se[K].width,se[K].height,Se,ie,se[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ne,se[K].width,se[K].height,0,Se,ie,se[K].data);for(let te=0;te<J.length;te++){const tt=J[te].image[K].image;D?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te+1,0,0,tt.width,tt.height,Se,ie,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te+1,Ne,tt.width,tt.height,0,Se,ie,tt.data)}}else{D?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,ie,se[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ne,Se,ie,se[K]);for(let te=0;te<J.length;te++){const Re=J[te];D?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te+1,0,0,Se,ie,Re.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,te+1,Ne,Se,ie,Re.image[K])}}}m(g)&&d(s.TEXTURE_CUBE_MAP),H.__version=$.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function me(T,g,L,q,$,H){const ye=a.convert(L.format,L.colorSpace),ne=a.convert(L.type),xe=b(L.internalFormat,ye,ne,L.colorSpace),Ae=n.get(g),Q=n.get(L);if(Q.__renderTarget=g,!Ae.__hasExternalTextures){const se=Math.max(1,g.width>>H),_e=Math.max(1,g.height>>H);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,H,xe,se,_e,g.depth,0,ye,ne,null):t.texImage2D($,H,xe,se,_e,0,ye,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),dt(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,$,Q.__webglTexture,0,R(g)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,$,Q.__webglTexture,H),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(T,g,L){if(s.bindRenderbuffer(s.RENDERBUFFER,T),g.depthBuffer){const q=g.depthTexture,$=q&&q.isDepthTexture?q.type:null,H=E(g.stencilBuffer,$),ye=g.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(g)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,R(g),H,g.width,g.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,R(g),H,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,H,g.width,g.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,T)}else{const q=g.textures;for(let $=0;$<q.length;$++){const H=q[$],ye=a.convert(H.format,H.colorSpace),ne=a.convert(H.type),xe=b(H.internalFormat,ye,ne,H.colorSpace);dt(g)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,R(g),xe,g.width,g.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,R(g),xe,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,xe,g.width,g.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(T,g,L){const q=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),q){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",A)),$.__webglTexture===void 0){$.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,g.depthTexture);const Ae=a.convert(g.depthTexture.format),Q=a.convert(g.depthTexture.type);let se;g.depthTexture.format===Mn?se=s.DEPTH_COMPONENT24:g.depthTexture.format===Xn&&(se=s.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,g.width,g.height,0,Ae,Q,null)}}else W(g.depthTexture,0);const H=$.__webglTexture,ye=R(g),ne=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+L:s.TEXTURE_2D,xe=g.depthTexture.format===Xn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(g.depthTexture.format===Mn)dt(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ne,H,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ne,H,0);else if(g.depthTexture.format===Xn)dt(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ne,H,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ne,H,0);else throw new Error("Unknown depthTexture format")}function He(T){const g=n.get(T),L=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),q){const $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=q}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)ve(g.__webglFramebuffer[q],T,q);else{const q=T.texture.mipmaps;q&&q.length>0?ve(g.__webglFramebuffer[0],T,0):ve(g.__webglFramebuffer,T,0)}else if(L){g.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer[q]),g.__webglDepthbuffer[q]===void 0)g.__webglDepthbuffer[q]=s.createRenderbuffer(),Pe(g.__webglDepthbuffer[q],T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=g.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=s.createRenderbuffer(),Pe(g.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=g.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(T,g,L){const q=n.get(T);g!==void 0&&me(q.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&He(T)}function Ve(T){const g=T.texture,L=n.get(T),q=n.get(g);T.addEventListener("dispose",C);const $=T.textures,H=T.isWebGLCubeRenderTarget===!0,ye=$.length>1;if(ye||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=g.version,r.memory.textures++),H){L.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer[ne]=[];for(let xe=0;xe<g.mipmaps.length;xe++)L.__webglFramebuffer[ne][xe]=s.createFramebuffer()}else L.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer=[];for(let ne=0;ne<g.mipmaps.length;ne++)L.__webglFramebuffer[ne]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ne=0,xe=$.length;ne<xe;ne++){const Ae=n.get($[ne]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),r.memory.textures++)}if(T.samples>0&&dt(T)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){const xe=$[ne];L.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[ne]);const Ae=a.convert(xe.format,xe.colorSpace),Q=a.convert(xe.type),se=b(xe.internalFormat,Ae,Q,xe.colorSpace,T.isXRRenderTarget===!0),_e=R(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,se,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,L.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,g);for(let ne=0;ne<6;ne++)if(g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)me(L.__webglFramebuffer[ne][xe],T,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe);else me(L.__webglFramebuffer[ne],T,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(g)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ne=0,xe=$.length;ne<xe;ne++){const Ae=$[ne],Q=n.get(Ae);let se=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,Q.__webglTexture),Fe(se,Ae),me(L.__webglFramebuffer,T,Ae,s.COLOR_ATTACHMENT0+ne,se,0),m(Ae)&&d(se)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,q.__webglTexture),Fe(ne,g),g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)me(L.__webglFramebuffer[xe],T,g,s.COLOR_ATTACHMENT0,ne,xe);else me(L.__webglFramebuffer,T,g,s.COLOR_ATTACHMENT0,ne,0);m(g)&&d(ne),t.unbindTexture()}T.depthBuffer&&He(T)}function Ye(T){const g=T.textures;for(let L=0,q=g.length;L<q;L++){const $=g[L];if(m($)){const H=y(T),ye=n.get($).__webglTexture;t.bindTexture(H,ye),d(H),t.unbindTexture()}}}const Je=[],Ue=[];function ut(T){if(T.samples>0){if(dt(T)===!1){const g=T.textures,L=T.width,q=T.height;let $=s.COLOR_BUFFER_BIT;const H=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(T),ne=g.length>1;if(ne)for(let Ae=0;Ae<g.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const xe=T.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<g.length;Ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);const Q=n.get(g[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,L,q,0,0,L,q,$,s.NEAREST),l===!0&&(Je.length=0,Ue.length=0,Je.push(s.COLOR_ATTACHMENT0+Ae),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Je.push(H),Ue.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let Ae=0;Ae<g.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);const Q=n.get(g[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const g=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[g])}}}function R(T){return Math.min(i.maxSamples,T.samples)}function dt(T){const g=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function qe(T){const g=r.render.frame;h.get(T)!==g&&(h.set(T,g),T.update())}function et(T,g){const L=T.colorSpace,q=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==gi&&L!==An&&(Ge.getTransfer(L)===je?(q!==Yt||$!==Gt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",L)),g}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=j,this.rebindTextures=_t,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=me,this.useMultisampledRTT=dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Kp(s,e){function t(n,i=An){let a;const r=Ge.getTransfer(i);if(n===Gt)return s.UNSIGNED_BYTE;if(n===ar)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$o)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qo)return s.BYTE;if(n===Yo)return s.SHORT;if(n===Fi)return s.UNSIGNED_SHORT;if(n===sr)return s.INT;if(n===ln)return s.UNSIGNED_INT;if(n===sn)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===jo)return s.ALPHA;if(n===Zo)return s.RGB;if(n===Yt)return s.RGBA;if(n===Mn)return s.DEPTH_COMPONENT;if(n===Xn)return s.DEPTH_STENCIL;if(n===Jo)return s.RED;if(n===or)return s.RED_INTEGER;if(n===mi)return s.RG;if(n===lr)return s.RG_INTEGER;if(n===cr)return s.RGBA_INTEGER;if(n===fs||n===ps||n===ms||n===gs)if(r===je)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===fs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===fs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ya||n===Ea)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ma)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ta||n===wa||n===Aa||n===Ca||n===Ra||n===Pa)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ba||n===Ta)return r===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===wa)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Aa)return a.COMPRESSED_R11_EAC;if(n===Ca)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return a.COMPRESSED_RG11_EAC;if(n===Pa)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Ia||n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Da)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Xa)return r===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===$a||n===ja||n===Za)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ka)return a.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const $p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jp=`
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

}`;class Zp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ul(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Tt({vertexShader:$p,fragmentShader:jp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jp extends xi{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new Zp,d={},y=t.getContextAttributes();let b=null,E=null;const w=[],A=[],C=new Be;let U=null;const v=new Lt;v.viewport=new lt;const S=new Lt;S.viewport=new lt;const P=[v,S],O=new rh;let B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zs,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zs,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zs,w[Y]=Z),Z.getHandSpace()};function W(Y){const Z=A.indexOf(Y.inputSource);if(Z===-1)return;const me=w[Z];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||r),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<w.length;Y++){const Z=A[Y];Z!==null&&(A[Y]=null,w[Y].disconnect(Z))}B=null,X=null,m.reset();for(const Y in d)delete d[Y];e.setRenderTarget(b),p=null,f=null,u=null,i=null,E=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Pe=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Xn:Mn,Pe=y.stencil?Oi:ln);const He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Jt(f.textureWidth,f.textureHeight,{format:Yt,type:Gt,depthTexture:new ki(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Jt(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let Z=0;Z<Y.removed.length;Z++){const me=Y.removed[Z],Pe=A.indexOf(me);Pe>=0&&(A[Pe]=null,w[Pe].disconnect(me))}for(let Z=0;Z<Y.added.length;Z++){const me=Y.added[Z];let Pe=A.indexOf(me);if(Pe===-1){for(let He=0;He<w.length;He++)if(He>=A.length){A.push(me),Pe=He;break}else if(A[He]===null){A[He]=me,Pe=He;break}if(Pe===-1)break}const ve=w[Pe];ve&&ve.connect(me)}}const j=new I,ue=new I;function re(Y,Z,me){j.setFromMatrixPosition(Z.matrixWorld),ue.setFromMatrixPosition(me.matrixWorld);const Pe=j.distanceTo(ue),ve=Z.projectionMatrix.elements,He=me.projectionMatrix.elements,_t=ve[14]/(ve[10]-1),Ve=ve[14]/(ve[10]+1),Ye=(ve[9]+1)/ve[5],Je=(ve[9]-1)/ve[5],Ue=(ve[8]-1)/ve[0],ut=(He[8]+1)/He[0],R=_t*Ue,dt=_t*ut,qe=Pe/(-Ue+ut),et=qe*-Ue;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(et),Y.translateZ(qe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Me=_t+qe,T=Ve+qe,g=R-et,L=dt+(Pe-et),q=Ye*Ve/T*Me,$=Je*Ve/T*Me;Y.projectionMatrix.makePerspective(g,L,q,$,Me,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(me=m.depthFar)),O.near=S.near=v.near=Z,O.far=S.far=v.far=me,(B!==O.near||X!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,X=O.far),O.layers.mask=Y.layers.mask|6,v.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const Pe=Y.parent,ve=O.cameras;de(O,Pe);for(let He=0;He<ve.length;He++)de(ve[He],Pe);ve.length===2?re(O,v,S):O.projectionMatrix.copy(v.projectionMatrix),Fe(Y,O,Pe)};function Fe(Y,Z,me){me===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_i*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let Le=null;function at(Y,Z){if(h=Z.getViewerPose(c||r),_=Z,h!==null){const me=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Pe=!1;me.length!==O.cameras.length&&(O.cameras.length=0,Pe=!0);for(let Ve=0;Ve<me.length;Ve++){const Ye=me[Ve];let Je=null;if(p!==null)Je=p.getViewport(Ye);else{const ut=u.getViewSubImage(f,Ye);Je=ut.viewport,Ve===0&&(e.setRenderTargetTextures(E,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(E))}let Ue=P[Ve];Ue===void 0&&(Ue=new Lt,Ue.layers.enable(Ve),Ue.viewport=new lt,P[Ve]=Ue),Ue.matrix.fromArray(Ye.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ye.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Je.x,Je.y,Je.width,Je.height),Ve===0&&(O.matrix.copy(Ue.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pe===!0&&O.cameras.push(Ue)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Ve=u.getDepthInformation(me[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,i.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<me.length;Ve++){const Ye=me[Ve].camera;if(Ye){let Je=d[Ye];Je||(Je=new ul,d[Ye]=Je);const Ue=u.getCameraImage(Ye);Je.sourceTexture=Ue}}}}for(let me=0;me<w.length;me++){const Pe=A[me],ve=w[me];Pe!==null&&ve!==void 0&&ve.update(Pe,Z,c||r)}Le&&Le(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),_=null}const it=new pl;it.setAnimationLoop(at),this.setAnimationLoop=function(Y){Le=Y},this.dispose=function(){}}}const kn=new Qt,Qp=new ct;function em(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,rl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,y,b,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(m,d):d.isMeshToonMaterial?(a(m,d),u(m,d)):d.isMeshPhongMaterial?(a(m,d),h(m,d)):d.isMeshStandardMaterial?(a(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,E)):d.isMeshMatcapMaterial?(a(m,d),_(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),x(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ut&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ut&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=e.get(d),b=y.envMap,E=y.envMapRotation;b&&(m.envMap.value=b,kn.copy(E),kn.x*=-1,kn.y*=-1,kn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(kn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ut&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tm(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const E=b.program;n.uniformBlockBinding(y,E)}function c(y,b){let E=i[y.id];E===void 0&&(_(y),E=h(y),i[y.id]=E,y.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(y,w);const A=e.render.frame;a[y.id]!==A&&(f(y),a[y.id]=A)}function h(y){const b=u();y.__bindingPointIndex=b;const E=s.createBuffer(),w=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,E),E}function u(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=i[y.id],E=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,C=E.length;A<C;A++){const U=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,S=U.length;v<S;v++){const P=U[v];if(p(P,A,v,w)===!0){const O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let W=0;W<B.length;W++){const G=B[W],V=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,O+X,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,X),X+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,b,E,w){const A=y.value,C=b+"_"+E;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const U=w[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return w[C]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function _(y){const b=y.uniforms;let E=0;const w=16;for(let C=0,U=b.length;C<U;C++){const v=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,P=v.length;S<P;S++){const O=v[S],B=Array.isArray(O.value)?O.value:[O.value];for(let X=0,W=B.length;X<W;X++){const G=B[X],V=x(G),j=E%w,ue=j%V.boundary,re=j+ue;E+=ue,re!==0&&w-re<V.storage&&(E+=w-re),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=E,E+=V.storage}}}const A=E%w;return A>0&&(E+=w-A),y.__size=E,y.__cache={},this}function x(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ce("WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const E=r.indexOf(b.__bindingPointIndex);r.splice(E,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function d(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},a={}}return{bind:l,update:c,dispose:d}}const nm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let tn=null;function im(){return tn===null&&(tn=new Kc(nm,16,16,mi,xn),tn.name="DFG_LUT",tn.minFilter=xt,tn.magFilter=xt,tn.wrapS=mn,tn.wrapT=mn,tn.generateMipmaps=!1,tn.needsUpdate=!0),tn}class sm{constructor(e={}){const{canvas:t=ac(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Gt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;const x=p,m=new Set([cr,lr,or]),d=new Set([Gt,ln,Fi,Oi,ar,rr]),y=new Uint32Array(4),b=new Int32Array(4);let E=null,w=null;const A=[],C=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=zt;let P=0,O=0,B=null,X=-1,W=null;const G=new lt,V=new lt;let j=null;const ue=new ze(0);let re=0,de=t.width,Fe=t.height,Le=1,at=null,it=null;const Y=new lt(0,0,de,Fe),Z=new lt(0,0,de,Fe);let me=!1;const Pe=new _r;let ve=!1,He=!1;const _t=new ct,Ve=new I,Ye=new lt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function ut(){return B===null?Le:1}let R=n;function dt(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nr}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),R===null){const N="webgl2";if(R=dt(N,M),R===null)throw dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Xe("WebGLRenderer: "+M.message),M}let qe,et,Me,T,g,L,q,$,H,ye,ne,xe,Ae,Q,se,_e,Se,ie,Ne,D,ce,ee,fe,J;function K(){qe=new nf(R),qe.init(),ee=new Kp(R,qe),et=new Yd(R,qe,e,ee),Me=new qp(R,qe),et.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),T=new rf(R),g=new Dp,L=new Yp(R,qe,Me,g,et,ee,T),q=new $d(v),$=new tf(v),H=new ch(R),fe=new Xd(R,H),ye=new sf(R,H,T,fe),ne=new lf(R,ye,H,T),Ne=new of(R,et,L),_e=new Kd(g),xe=new Pp(v,q,$,qe,et,fe,_e),Ae=new em(v,g),Q=new Lp,se=new kp(qe),ie=new Wd(v,q,$,Me,ne,_,l),Se=new Wp(v,ne,et),J=new tm(R,T,et,Me),D=new qd(R,qe,T),ce=new af(R,qe,T),T.programs=xe.programs,v.capabilities=et,v.extensions=qe,v.properties=g,v.renderLists=Q,v.shadowMap=Se,v.state=Me,v.info=T}K(),x!==Gt&&(U=new hf(x,t.width,t.height,i,a));const te=new Jp(v,R);this.xr=te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const M=qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(M){M!==void 0&&(Le=M,this.setSize(de,Fe,!1))},this.getSize=function(M){return M.set(de,Fe)},this.setSize=function(M,N,z=!0){if(te.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}de=M,Fe=N,t.width=Math.floor(M*Le),t.height=Math.floor(N*Le),z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(de*Le,Fe*Le).floor()},this.setDrawingBufferSize=function(M,N,z){de=M,Fe=N,Le=z,t.width=Math.floor(M*z),t.height=Math.floor(N*z),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(x===Gt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(G)},this.getViewport=function(M){return M.copy(Y)},this.setViewport=function(M,N,z,k){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,N,z,k),Me.viewport(G.copy(Y).multiplyScalar(Le).round())},this.getScissor=function(M){return M.copy(Z)},this.setScissor=function(M,N,z,k){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,N,z,k),Me.scissor(V.copy(Z).multiplyScalar(Le).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){Me.setScissorTest(me=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){it=M},this.getClearColor=function(M){return M.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,z=!0){let k=0;if(M){let F=!1;if(B!==null){const ae=B.texture.format;F=m.has(ae)}if(F){const ae=B.texture.type,pe=d.has(ae),le=ie.getClearColor(),ge=ie.getClearAlpha(),Ee=le.r,we=le.g,be=le.b;pe?(y[0]=Ee,y[1]=we,y[2]=be,y[3]=ge,R.clearBufferuiv(R.COLOR,0,y)):(b[0]=Ee,b[1]=we,b[2]=be,b[3]=ge,R.clearBufferiv(R.COLOR,0,b))}else k|=R.COLOR_BUFFER_BIT}N&&(k|=R.DEPTH_BUFFER_BIT),z&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),ie.dispose(),Q.dispose(),se.dispose(),g.dispose(),q.dispose(),$.dispose(),ne.dispose(),fe.dispose(),J.dispose(),xe.dispose(),te.dispose(),te.removeEventListener("sessionstart",Er),te.removeEventListener("sessionend",br),In.stop()};function Re(M){M.preventDefault(),Br("WebGLRenderer: Context Lost."),S=!0}function tt(){Br("WebGLRenderer: Context Restored."),S=!1;const M=T.autoReset,N=Se.enabled,z=Se.autoUpdate,k=Se.needsUpdate,F=Se.type;K(),T.autoReset=M,Se.enabled=N,Se.autoUpdate=z,Se.needsUpdate=k,Se.type=F}function Ke(M){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function en(M){const N=M.target;N.removeEventListener("dispose",en),cn(N)}function cn(M){Ml(M),g.remove(M)}function Ml(M){const N=g.get(M).programs;N!==void 0&&(N.forEach(function(z){xe.releaseProgram(z)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,z,k,F,ae){N===null&&(N=Je);const pe=F.isMesh&&F.matrixWorld.determinant()<0,le=yl(M,N,z,k,F);Me.setMaterial(k,pe);let ge=z.index,Ee=1;if(k.wireframe===!0){if(ge=ye.getWireframeAttribute(z),ge===void 0)return;Ee=2}const we=z.drawRange,be=z.attributes.position;let Oe=we.start*Ee,Ze=(we.start+we.count)*Ee;ae!==null&&(Oe=Math.max(Oe,ae.start*Ee),Ze=Math.min(Ze,(ae.start+ae.count)*Ee)),ge!==null?(Oe=Math.max(Oe,0),Ze=Math.min(Ze,ge.count)):be!=null&&(Oe=Math.max(Oe,0),Ze=Math.min(Ze,be.count));const rt=Ze-Oe;if(rt<0||rt===1/0)return;fe.setup(F,k,le,z,ge);let ot,Qe=D;if(ge!==null&&(ot=H.get(ge),Qe=ce,Qe.setIndex(ot)),F.isMesh)k.wireframe===!0?(Me.setLineWidth(k.wireframeLinewidth*ut()),Qe.setMode(R.LINES)):Qe.setMode(R.TRIANGLES);else if(F.isLine){let Te=k.linewidth;Te===void 0&&(Te=1),Me.setLineWidth(Te*ut()),F.isLineSegments?Qe.setMode(R.LINES):F.isLineLoop?Qe.setMode(R.LINE_LOOP):Qe.setMode(R.LINE_STRIP)}else F.isPoints?Qe.setMode(R.POINTS):F.isSprite&&Qe.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Bi("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Te=F._multiDrawStarts,$e=F._multiDrawCounts,We=F._multiDrawCount,Ft=ge?H.get(ge).bytesPerElement:1,Kn=g.get(k).currentProgram.getUniforms();for(let Ot=0;Ot<We;Ot++)Kn.setValue(R,"_gl_DrawID",Ot),Qe.render(Te[Ot]/Ft,$e[Ot])}else if(F.isInstancedMesh)Qe.renderInstances(Oe,rt,F.count);else if(z.isInstancedBufferGeometry){const Te=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,$e=Math.min(z.instanceCount,Te);Qe.renderInstances(Oe,rt,$e)}else Qe.render(Oe,rt)};function yr(M,N,z){M.transparent===!0&&M.side===Vt&&M.forceSinglePass===!1?(M.side=Ut,M.needsUpdate=!0,Hi(M,N,z),M.side=vn,M.needsUpdate=!0,Hi(M,N,z),M.side=Vt):Hi(M,N,z)}this.compile=function(M,N,z=null){z===null&&(z=M),w=se.get(z),w.init(N),C.push(w),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(w.pushLight(F),F.castShadow&&w.pushShadow(F))}),M!==z&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(w.pushLight(F),F.castShadow&&w.pushShadow(F))}),w.setupLights();const k=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ae=F.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){const le=ae[pe];yr(le,z,F),k.add(le)}else yr(ae,z,F),k.add(ae)}),w=C.pop(),k},this.compileAsync=function(M,N,z=null){const k=this.compile(M,N,z);return new Promise(F=>{function ae(){if(k.forEach(function(pe){g.get(pe).currentProgram.isReady()&&k.delete(pe)}),k.size===0){F(M);return}setTimeout(ae,10)}qe.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let As=null;function Sl(M){As&&As(M)}function Er(){In.stop()}function br(){In.start()}const In=new pl;In.setAnimationLoop(Sl),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(M){As=M,te.setAnimationLoop(M),M===null?In.stop():In.start()},te.addEventListener("sessionstart",Er),te.addEventListener("sessionend",br),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;const z=te.enabled===!0&&te.isPresenting===!0,k=U!==null&&(B===null||z)&&U.begin(v,B);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,B),w=se.get(M,C.length),w.init(N),C.push(w),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Pe.setFromProjectionMatrix(_t,an,N.reversedDepth),He=this.localClippingEnabled,ve=_e.init(this.clippingPlanes,He),E=Q.get(M,A.length),E.init(),A.push(E),te.enabled===!0&&te.isPresenting===!0){const pe=v.xr.getDepthSensingMesh();pe!==null&&Cs(pe,N,-1/0,v.sortObjects)}Cs(M,N,0,v.sortObjects),E.finish(),v.sortObjects===!0&&E.sort(at,it),Ue=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ue&&ie.addToRenderList(E,M),this.info.render.frame++,ve===!0&&_e.beginShadows();const F=w.state.shadowsArray;if(Se.render(F,M,N),ve===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&U.hasRenderPass())===!1){const pe=E.opaque,le=E.transmissive;if(w.setupLights(),N.isArrayCamera){const ge=N.cameras;if(le.length>0)for(let Ee=0,we=ge.length;Ee<we;Ee++){const be=ge[Ee];wr(pe,le,M,be)}Ue&&ie.render(M);for(let Ee=0,we=ge.length;Ee<we;Ee++){const be=ge[Ee];Tr(E,M,be,be.viewport)}}else le.length>0&&wr(pe,le,M,N),Ue&&ie.render(M),Tr(E,M,N)}B!==null&&O===0&&(L.updateMultisampleRenderTarget(B),L.updateRenderTargetMipmap(B)),k&&U.end(v),M.isScene===!0&&M.onAfterRender(v,M,N),fe.resetDefaultState(),X=-1,W=null,C.pop(),C.length>0?(w=C[C.length-1],ve===!0&&_e.setGlobalState(v.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?E=A[A.length-1]:E=null};function Cs(M,N,z,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Pe.intersectsSprite(M)){k&&Ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_t);const pe=ne.update(M),le=M.material;le.visible&&E.push(M,pe,le,z,Ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Pe.intersectsObject(M))){const pe=ne.update(M),le=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ye.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ye.copy(pe.boundingSphere.center)),Ye.applyMatrix4(M.matrixWorld).applyMatrix4(_t)),Array.isArray(le)){const ge=pe.groups;for(let Ee=0,we=ge.length;Ee<we;Ee++){const be=ge[Ee],Oe=le[be.materialIndex];Oe&&Oe.visible&&E.push(M,pe,Oe,z,Ye.z,be)}}else le.visible&&E.push(M,pe,le,z,Ye.z,null)}}const ae=M.children;for(let pe=0,le=ae.length;pe<le;pe++)Cs(ae[pe],N,z,k)}function Tr(M,N,z,k){const{opaque:F,transmissive:ae,transparent:pe}=M;w.setupLightsView(z),ve===!0&&_e.setGlobalState(v.clippingPlanes,z),k&&Me.viewport(G.copy(k)),F.length>0&&Gi(F,N,z),ae.length>0&&Gi(ae,N,z),pe.length>0&&Gi(pe,N,z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function wr(M,N,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){const Oe=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new Jt(1,1,{generateMipmaps:!0,type:Oe?xn:Gt,minFilter:Wn,samples:et.samples,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}const ae=w.state.transmissionRenderTarget[k.id],pe=k.viewport||G;ae.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);const le=v.getRenderTarget(),ge=v.getActiveCubeFace(),Ee=v.getActiveMipmapLevel();v.setRenderTarget(ae),v.getClearColor(ue),re=v.getClearAlpha(),re<1&&v.setClearColor(16777215,.5),v.clear(),Ue&&ie.render(z);const we=v.toneMapping;v.toneMapping=rn;const be=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ve===!0&&_e.setGlobalState(v.clippingPlanes,k),Gi(M,z,k),L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ze=0,rt=N.length;Ze<rt;Ze++){const ot=N[Ze],{object:Qe,geometry:Te,material:$e,group:We}=ot;if($e.side===Vt&&Qe.layers.test(k.layers)){const Ft=$e.side;$e.side=Ut,$e.needsUpdate=!0,Ar(Qe,z,k,Te,$e,We),$e.side=Ft,$e.needsUpdate=!0,Oe=!0}}Oe===!0&&(L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae))}v.setRenderTarget(le,ge,Ee),v.setClearColor(ue,re),be!==void 0&&(k.viewport=be),v.toneMapping=we}function Gi(M,N,z){const k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ae=M.length;F<ae;F++){const pe=M[F],{object:le,geometry:ge,group:Ee}=pe;let we=pe.material;we.allowOverride===!0&&k!==null&&(we=k),le.layers.test(z.layers)&&Ar(le,N,z,ge,we,Ee)}}function Ar(M,N,z,k,F,ae){M.onBeforeRender(v,N,z,k,F,ae),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(v,N,z,k,M,ae),F.transparent===!0&&F.side===Vt&&F.forceSinglePass===!1?(F.side=Ut,F.needsUpdate=!0,v.renderBufferDirect(z,N,k,F,M,ae),F.side=vn,F.needsUpdate=!0,v.renderBufferDirect(z,N,k,F,M,ae),F.side=Vt):v.renderBufferDirect(z,N,k,F,M,ae),M.onAfterRender(v,N,z,k,F,ae)}function Hi(M,N,z){N.isScene!==!0&&(N=Je);const k=g.get(M),F=w.state.lights,ae=w.state.shadowsArray,pe=F.state.version,le=xe.getParameters(M,F.state,ae,N,z),ge=xe.getProgramCacheKey(le);let Ee=k.programs;k.environment=M.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(M.isMeshStandardMaterial?$:q).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ee===void 0&&(M.addEventListener("dispose",en),Ee=new Map,k.programs=Ee);let we=Ee.get(ge);if(we!==void 0){if(k.currentProgram===we&&k.lightsStateVersion===pe)return Rr(M,le),we}else le.uniforms=xe.getUniforms(M),M.onBeforeCompile(le,v),we=xe.acquireProgram(le,ge),Ee.set(ge,we),k.uniforms=le.uniforms;const be=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=_e.uniform),Rr(M,le),k.needsLights=bl(M),k.lightsStateVersion=pe,k.needsLights&&(be.ambientLightColor.value=F.state.ambient,be.lightProbe.value=F.state.probe,be.directionalLights.value=F.state.directional,be.directionalLightShadows.value=F.state.directionalShadow,be.spotLights.value=F.state.spot,be.spotLightShadows.value=F.state.spotShadow,be.rectAreaLights.value=F.state.rectArea,be.ltc_1.value=F.state.rectAreaLTC1,be.ltc_2.value=F.state.rectAreaLTC2,be.pointLights.value=F.state.point,be.pointLightShadows.value=F.state.pointShadow,be.hemisphereLights.value=F.state.hemi,be.directionalShadowMap.value=F.state.directionalShadowMap,be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,be.spotShadowMap.value=F.state.spotShadowMap,be.spotLightMatrix.value=F.state.spotLightMatrix,be.spotLightMap.value=F.state.spotLightMap,be.pointShadowMap.value=F.state.pointShadowMap,be.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=we,k.uniformsList=null,we}function Cr(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=_s.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Rr(M,N){const z=g.get(M);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function yl(M,N,z,k,F){N.isScene!==!0&&(N=Je),L.resetTextureUnits();const ae=N.fog,pe=k.isMeshStandardMaterial?N.environment:null,le=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:gi,ge=(k.isMeshStandardMaterial?$:q).get(k.envMap||pe),Ee=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,we=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),be=!!z.morphAttributes.position,Oe=!!z.morphAttributes.normal,Ze=!!z.morphAttributes.color;let rt=rn;k.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(rt=v.toneMapping);const ot=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qe=ot!==void 0?ot.length:0,Te=g.get(k),$e=w.state.lights;if(ve===!0&&(He===!0||M!==W)){const wt=M===W&&k.id===X;_e.setState(k,M,wt)}let We=!1;k.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==$e.state.version||Te.outputColorSpace!==le||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==ge||k.fog===!0&&Te.fog!==ae||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==_e.numPlanes||Te.numIntersection!==_e.numIntersection)||Te.vertexAlphas!==Ee||Te.vertexTangents!==we||Te.morphTargets!==be||Te.morphNormals!==Oe||Te.morphColors!==Ze||Te.toneMapping!==rt||Te.morphTargetsCount!==Qe)&&(We=!0):(We=!0,Te.__version=k.version);let Ft=Te.currentProgram;We===!0&&(Ft=Hi(k,N,F));let Kn=!1,Ot=!1,yi=!1;const nt=Ft.getUniforms(),Dt=Te.uniforms;if(Me.useProgram(Ft.program)&&(Kn=!0,Ot=!0,yi=!0),k.id!==X&&(X=k.id,Ot=!0),Kn||W!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),nt.setValue(R,"projectionMatrix",M.projectionMatrix),nt.setValue(R,"viewMatrix",M.matrixWorldInverse);const It=nt.map.cameraPosition;It!==void 0&&It.setValue(R,Ve.setFromMatrixPosition(M.matrixWorld)),et.logarithmicDepthBuffer&&nt.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&nt.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,Ot=!0,yi=!0)}if(Te.needsLights&&($e.state.directionalShadowMap.length>0&&nt.setValue(R,"directionalShadowMap",$e.state.directionalShadowMap,L),$e.state.spotShadowMap.length>0&&nt.setValue(R,"spotShadowMap",$e.state.spotShadowMap,L),$e.state.pointShadowMap.length>0&&nt.setValue(R,"pointShadowMap",$e.state.pointShadowMap,L)),F.isSkinnedMesh){nt.setOptional(R,F,"bindMatrix"),nt.setOptional(R,F,"bindMatrixInverse");const wt=F.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),nt.setValue(R,"boneTexture",wt.boneTexture,L))}F.isBatchedMesh&&(nt.setOptional(R,F,"batchingTexture"),nt.setValue(R,"batchingTexture",F._matricesTexture,L),nt.setOptional(R,F,"batchingIdTexture"),nt.setValue(R,"batchingIdTexture",F._indirectTexture,L),nt.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&nt.setValue(R,"batchingColorTexture",F._colorsTexture,L));const Wt=z.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&Ne.update(F,z,Ft),(Ot||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,nt.setValue(R,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Dt.envMap.value=ge,Dt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Dt.envMapIntensity.value=N.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=im()),Ot&&(nt.setValue(R,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&El(Dt,yi),ae&&k.fog===!0&&Ae.refreshFogUniforms(Dt,ae),Ae.refreshMaterialUniforms(Dt,k,Le,Fe,w.state.transmissionRenderTarget[M.id]),_s.upload(R,Cr(Te),Dt,L)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(_s.upload(R,Cr(Te),Dt,L),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&nt.setValue(R,"center",F.center),nt.setValue(R,"modelViewMatrix",F.modelViewMatrix),nt.setValue(R,"normalMatrix",F.normalMatrix),nt.setValue(R,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const wt=k.uniformsGroups;for(let It=0,Rs=wt.length;It<Rs;It++){const Ln=wt[It];J.update(Ln,Ft),J.bind(Ln,Ft)}}return Ft}function El(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function bl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,N,z){const k=g.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),g.get(M.texture).__webglTexture=N,g.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const z=g.get(M);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Tl=R.createFramebuffer();this.setRenderTarget=function(M,N=0,z=0){B=M,P=N,O=z;let k=null,F=!1,ae=!1;if(M){const le=g.get(M);if(le.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(R.FRAMEBUFFER,le.__webglFramebuffer),G.copy(M.viewport),V.copy(M.scissor),j=M.scissorTest,Me.viewport(G),Me.scissor(V),Me.setScissorTest(j),X=-1;return}else if(le.__webglFramebuffer===void 0)L.setupRenderTarget(M);else if(le.__hasExternalTextures)L.rebindTextures(M,g.get(M.texture).__webglTexture,g.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const we=M.depthTexture;if(le.__boundDepthTexture!==we){if(we!==null&&g.has(we)&&(M.width!==we.image.width||M.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(M)}}const ge=M.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ae=!0);const Ee=g.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?k=Ee[N][z]:k=Ee[N],F=!0):M.samples>0&&L.useMultisampledRTT(M)===!1?k=g.get(M).__webglMultisampledFramebuffer:Array.isArray(Ee)?k=Ee[z]:k=Ee,G.copy(M.viewport),V.copy(M.scissor),j=M.scissorTest}else G.copy(Y).multiplyScalar(Le).floor(),V.copy(Z).multiplyScalar(Le).floor(),j=me;if(z!==0&&(k=Tl),Me.bindFramebuffer(R.FRAMEBUFFER,k)&&Me.drawBuffers(M,k),Me.viewport(G),Me.scissor(V),Me.setScissorTest(j),F){const le=g.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,z)}else if(ae){const le=N;for(let ge=0;ge<M.textures.length;ge++){const Ee=g.get(M.textures[ge]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ge,Ee.__webglTexture,z,le)}}else if(M!==null&&z!==0){const le=g.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,le.__webglTexture,z)}X=-1},this.readRenderTargetPixels=function(M,N,z,k,F,ae,pe,le=0){if(!(M&&M.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=g.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){Me.bindFramebuffer(R.FRAMEBUFFER,ge);try{const Ee=M.textures[le],we=Ee.format,be=Ee.type;if(!et.textureFormatReadable(we)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(be)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&z>=0&&z<=M.height-F&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+le),R.readPixels(N,z,k,F,ee.convert(we),ee.convert(be),ae))}finally{const Ee=B!==null?g.get(B).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(M,N,z,k,F,ae,pe,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=g.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if(N>=0&&N<=M.width-k&&z>=0&&z<=M.height-F){Me.bindFramebuffer(R.FRAMEBUFFER,ge);const Ee=M.textures[le],we=Ee.format,be=Ee.type;if(!et.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Oe),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+le),R.readPixels(N,z,k,F,ee.convert(we),ee.convert(be),0);const Ze=B!==null?g.get(B).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Ze);const rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await rc(R,rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Oe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Oe),R.deleteSync(rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,z=0){const k=Math.pow(2,-z),F=Math.floor(M.image.width*k),ae=Math.floor(M.image.height*k),pe=N!==null?N.x:0,le=N!==null?N.y:0;L.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,z,0,0,pe,le,F,ae),Me.unbindTexture()};const wl=R.createFramebuffer(),Al=R.createFramebuffer();this.copyTextureToTexture=function(M,N,z=null,k=null,F=0,ae=null){ae===null&&(F!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0):ae=0);let pe,le,ge,Ee,we,be,Oe,Ze,rt;const ot=M.isCompressedTexture?M.mipmaps[ae]:M.image;if(z!==null)pe=z.max.x-z.min.x,le=z.max.y-z.min.y,ge=z.isBox3?z.max.z-z.min.z:1,Ee=z.min.x,we=z.min.y,be=z.isBox3?z.min.z:0;else{const Wt=Math.pow(2,-F);pe=Math.floor(ot.width*Wt),le=Math.floor(ot.height*Wt),M.isDataArrayTexture?ge=ot.depth:M.isData3DTexture?ge=Math.floor(ot.depth*Wt):ge=1,Ee=0,we=0,be=0}k!==null?(Oe=k.x,Ze=k.y,rt=k.z):(Oe=0,Ze=0,rt=0);const Qe=ee.convert(N.format),Te=ee.convert(N.type);let $e;N.isData3DTexture?(L.setTexture3D(N,0),$e=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(L.setTexture2DArray(N,0),$e=R.TEXTURE_2D_ARRAY):(L.setTexture2D(N,0),$e=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const We=R.getParameter(R.UNPACK_ROW_LENGTH),Ft=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Kn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ot=R.getParameter(R.UNPACK_SKIP_ROWS),yi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ot.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ot.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ee),R.pixelStorei(R.UNPACK_SKIP_ROWS,we),R.pixelStorei(R.UNPACK_SKIP_IMAGES,be);const nt=M.isDataArrayTexture||M.isData3DTexture,Dt=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const Wt=g.get(M),wt=g.get(N),It=g.get(Wt.__renderTarget),Rs=g.get(wt.__renderTarget);Me.bindFramebuffer(R.READ_FRAMEBUFFER,It.__webglFramebuffer),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Ln=0;Ln<ge;Ln++)nt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,g.get(M).__webglTexture,F,be+Ln),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,g.get(N).__webglTexture,ae,rt+Ln)),R.blitFramebuffer(Ee,we,pe,le,Oe,Ze,pe,le,R.DEPTH_BUFFER_BIT,R.NEAREST);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||g.has(M)){const Wt=g.get(M),wt=g.get(N);Me.bindFramebuffer(R.READ_FRAMEBUFFER,wl),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Al);for(let It=0;It<ge;It++)nt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.__webglTexture,F,be+It):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Wt.__webglTexture,F),Dt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.__webglTexture,ae,rt+It):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,wt.__webglTexture,ae),F!==0?R.blitFramebuffer(Ee,we,pe,le,Oe,Ze,pe,le,R.COLOR_BUFFER_BIT,R.NEAREST):Dt?R.copyTexSubImage3D($e,ae,Oe,Ze,rt+It,Ee,we,pe,le):R.copyTexSubImage2D($e,ae,Oe,Ze,Ee,we,pe,le);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Dt?M.isDataTexture||M.isData3DTexture?R.texSubImage3D($e,ae,Oe,Ze,rt,pe,le,ge,Qe,Te,ot.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D($e,ae,Oe,Ze,rt,pe,le,ge,Qe,ot.data):R.texSubImage3D($e,ae,Oe,Ze,rt,pe,le,ge,Qe,Te,ot):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,Oe,Ze,pe,le,Qe,Te,ot.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,Oe,Ze,ot.width,ot.height,Qe,ot.data):R.texSubImage2D(R.TEXTURE_2D,ae,Oe,Ze,pe,le,Qe,Te,ot);R.pixelStorei(R.UNPACK_ROW_LENGTH,We),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ft),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Kn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ot),R.pixelStorei(R.UNPACK_SKIP_IMAGES,yi),ae===0&&N.generateMipmaps&&R.generateMipmap($e),Me.unbindTexture()},this.initRenderTarget=function(M){g.get(M).__webglFramebuffer===void 0&&L.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?L.setTextureCube(M,0):M.isData3DTexture?L.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?L.setTexture2DArray(M,0):L.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){P=0,O=0,B=null,Me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}}class am{constructor(){this.renderer=new sm({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oo,this.renderer.toneMapping=ir,this.renderer.toneMappingExposure=1.2,this.renderer.outputColorSpace=zt,document.body.insertBefore(this.renderer.domElement,document.body.firstChild),window.addEventListener("resize",()=>this.onResize())}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight)}render(e,t){this.renderer.render(e,t)}get domElement(){return this.renderer.domElement}get threeRenderer(){return this.renderer}}class rm{constructor(){this.camera=new Lt(70,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,1.6,0),this.bobTime=0,this.bobIntensity=0,this.baseFov=70,this.fearIntensity=0,window.addEventListener("resize",()=>this.onResize())}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}update(e,t,n){t?this.bobIntensity=Math.min(this.bobIntensity+e*3,1):this.bobIntensity=Math.max(this.bobIntensity-e*3,0),this.bobTime+=e*6*this.bobIntensity;const i=Math.sin(this.bobTime)*.03*this.bobIntensity;Math.cos(this.bobTime*.5)*.015*this.bobIntensity,this.camera.position.y=1.6+i,this.fearIntensity=Ec.lerp(this.fearIntensity,n,e*2),this.camera.fov=this.baseFov+this.fearIntensity*5+Math.sin(Date.now()*.003)*this.fearIntensity*2,this.camera.updateProjectionMatrix()}get threeCamera(){return this.camera}}class om{constructor(){this.keys={},this.mouseMovement={x:0,y:0},this.isLocked=!1,this.pulsePressed=!1,this.interactPressed=!1,this.mouseDown=!1,window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&(e.preventDefault(),this.pulsePressed=!0),e.code==="KeyE"&&(this.interactPressed=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("mousedown",e=>{this.isLocked&&e.button===0&&(this.mouseDown=!0)}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseDown=!1)}),window.addEventListener("mousemove",e=>{this.isLocked&&(this.mouseMovement.x+=e.movementX,this.mouseMovement.y+=e.movementY)}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement!==null})}requestPointerLock(e){e.requestPointerLock()}consumeMouseMovement(){const e={x:this.mouseMovement.x,y:this.mouseMovement.y};return this.mouseMovement.x=0,this.mouseMovement.y=0,e}consumePulse(){return this.pulsePressed?(this.pulsePressed=!1,!0):!1}consumeInteract(){return this.interactPressed?(this.interactPressed=!1,!0):!1}get forward(){return this.keys.KeyW||this.keys.ArrowUp}get backward(){return this.keys.KeyS||this.keys.ArrowDown}get left(){return this.keys.KeyA||this.keys.ArrowLeft}get right(){return this.keys.KeyD||this.keys.ArrowRight}get sprint(){return this.keys.ShiftLeft||this.keys.ShiftRight}get isMoving(){return this.forward||this.backward||this.left||this.right}}class lm{constructor(e,t){this.camera=e.threeCamera,this.input=t,this.position=new I(0,1.6,0),this.velocity=new I,this.euler=new Qt(0,0,0,"YXZ"),this.moveSpeed=2.5,this.sprintSpeed=4,this.mouseSensitivity=.002,this.friction=8,this.radius=.3,this.colliders=[]}setColliders(e){this.colliders=e}update(e){const t=this.input.consumeMouseMovement();this.euler.setFromQuaternion(this.camera.quaternion),this.euler.y-=t.x*this.mouseSensitivity,this.euler.x-=t.y*this.mouseSensitivity,this.euler.x=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,this.euler.x)),this.camera.quaternion.setFromEuler(this.euler);const n=this.input.sprint?this.sprintSpeed:this.moveSpeed,i=new I,a=new I(0,0,-1).applyQuaternion(this.camera.quaternion);a.y=0,a.normalize();const r=new I(1,0,0).applyQuaternion(this.camera.quaternion);r.y=0,r.normalize(),this.input.forward&&i.add(a),this.input.backward&&i.sub(a),this.input.right&&i.add(r),this.input.left&&i.sub(r),i.length()>0&&(i.normalize(),this.velocity.x+=i.x*n*e*10,this.velocity.z+=i.z*n*e*10),this.velocity.x-=this.velocity.x*this.friction*e,this.velocity.z-=this.velocity.z*this.friction*e;const o=this.position.clone();if(o.x+=this.velocity.x*e,o.z+=this.velocity.z*e,!this.checkCollision(o))this.position.copy(o);else{const l=this.position.clone();l.x+=this.velocity.x*e,this.checkCollision(l)||(this.position.x=l.x);const c=this.position.clone();c.z+=this.velocity.z*e,this.checkCollision(c)||(this.position.z=c.z)}this.camera.position.x=this.position.x,this.camera.position.z=this.position.z}checkCollision(e){for(const t of this.colliders){const n=new I(Math.max(t.min.x,Math.min(e.x,t.max.x)),e.y,Math.max(t.min.z,Math.min(e.z,t.max.z)));if(e.distanceTo(n)<this.radius)return!0}return!1}}function Ri(s,e={}){const t=new ze(s||3355456);return new Ht({color:t,roughness:e.roughness||.9,metalness:e.metalness||.05,emissive:t.clone().multiplyScalar(.02),emissiveIntensity:.3,side:e.side||vn})}function Ro(s){const e=new ze(s);return new Ht({color:e,roughness:.6,metalness:.2,emissive:e.clone().multiplyScalar(.08),emissiveIntensity:1})}const er={moss:{name:"Mossy Stone",wallColor:4876874,floorColor:3824186,ceilingColor:2771498,propColor:5929562,accentColor:6982218,fogColor:660746,fogDensity:.012,ambientColor:660746,ambientIntensity:.65,candleColor:16755268,candleIntensity:1.5},fire:{name:"Burning Temple",wallColor:6959136,floorColor:4859157,ceilingColor:3807754,propColor:9061680,accentColor:11162912,fogColor:1377536,fogDensity:.01,ambientColor:1378821,ambientIntensity:.7,candleColor:16733440,candleIntensity:2},void:{name:"The Void",wallColor:2759242,floorColor:1706554,ceilingColor:1051178,propColor:3811930,accentColor:5913226,fogColor:327696,fogDensity:.008,ambientColor:656661,ambientIntensity:.6,candleColor:8930559,candleIntensity:1.8}};function xl(s){return s<=3?"moss":s<=6?"fire":"void"}function cm(s){return er[s]||er.moss}class hi{constructor(e,t,n,i){this.x=e,this.z=t,this.w=n,this.h=i,this.left=null,this.right=null,this.room=null}split(e,t,n){if(e>=t||this.w<n*2||this.h<n*2){this.createRoom(n);return}if(this.w>this.h?!1:this.h>this.w?!0:Math.random()>.5){const a=this.z+n+Math.floor(Math.random()*(this.h-n*2));this.left=new hi(this.x,this.z,this.w,a-this.z),this.right=new hi(this.x,a,this.w,this.z+this.h-a)}else{const a=this.x+n+Math.floor(Math.random()*(this.w-n*2));this.left=new hi(this.x,this.z,a-this.x,this.h),this.right=new hi(a,this.z,this.x+this.w-a,this.h)}this.left.split(e+1,t,n),this.right.split(e+1,t,n)}createRoom(e){const t=Math.max(1,Math.floor((this.w-e)*.3)),n=Math.max(1,Math.floor((this.h-e)*.3)),i=e+Math.floor(Math.random()*t),a=e+Math.floor(Math.random()*n),r=this.x+Math.floor(Math.random()*Math.max(1,this.w-i)),o=this.z+Math.floor(Math.random()*Math.max(1,this.h-a));this.room={x:r,z:o,w:i,h:a}}getLeaves(){if(!this.left&&!this.right)return[this];let e=[];return this.left&&(e=e.concat(this.left.getLeaves())),this.right&&(e=e.concat(this.right.getLeaves())),e}getRoom(){if(this.room)return this.room;if(this.left){const e=this.left.getRoom();if(e)return e}if(this.right){const e=this.right.getRoom();if(e)return e}return null}}function tr(s,e,t){if(!s.left||!s.right)return;tr(s.left,e,t),tr(s.right,e,t);const n=s.left.getRoom(),i=s.right.getRoom();if(!n||!i)return;const a=Math.floor(n.x+n.w/2),r=Math.floor(n.z+n.h/2),o=Math.floor(i.x+i.w/2),l=Math.floor(i.z+i.h/2),c=2;Math.random()>.5?(Po(e,t,a,o,r,c),Do(e,t,o,r,l,c)):(Do(e,t,a,r,l,c),Po(e,t,a,o,l,c))}function Po(s,e,t,n,i,a){const r=Math.min(t,n),o=Math.max(t,n);for(let l=r;l<=o;l++)for(let c=0;c<a;c++){const h=(i+c)*e+l;h>=0&&h<s.length&&(s[h]=2)}}function Do(s,e,t,n,i,a){const r=Math.min(n,i),o=Math.max(n,i);for(let l=r;l<=o;l++)for(let c=0;c<a;c++){const h=l*e+(t+c);h>=0&&h<s.length&&(s[h]=2)}}function hm(s,e,t,n,i){const a=new Rt,r=new pt(.15,.15,3,6);a.add(new he(r,i)),a.children[0].position.set(-1,1.5,0);const o=new he(r,i);o.position.set(1,1.5,0),a.add(o);const l=new he(new ht(2.6,.15,.2),i);l.position.set(0,3,0),a.add(l);const c=new he(new ht(2.8,.12,.15),i);return c.position.set(0,2.7,0),a.add(c),a.position.set(e,0,t),s.add(a),a}function um(s,e,t,n){const i=new Rt,a=new he(new pt(.2,.25,.8,6),n);a.position.y=.4,i.add(a);const r=new he(new Mt(.18,6,6),n);r.position.y=.95,i.add(r);const o=new he(new Pn(.22,.15,6),n);return o.position.y=1.15,i.add(o),i.position.set(e,0,t),s.add(i),i}function dm(s,e,t,n){const i=new Rt,a=new he(new ht(1.2,.3,.8),n);a.position.y=.15,i.add(a);const r=new he(new ht(.8,.5,.6),n);r.position.y=.55,r.rotation.z=.1,i.add(r);const o=new he(new ht(1,.1,.9),n);return o.position.y=.85,o.rotation.z=-.05,i.add(o),i.position.set(e,0,t),s.add(i),i}function fm(s,e,t,n){const i=new Rt;for(let a=0;a<4+Math.floor(Math.random()*4);a++){const r=.1+Math.random()*.2,o=new he(new ht(r,r*.6,r*.8),n);o.position.set((Math.random()-.5)*1.2,r*.3,(Math.random()-.5)*1.2),o.rotation.set(Math.random(),Math.random(),Math.random()),i.add(o)}return i.position.set(e,0,t),s.add(i),i}function pm(s,e,t,n){const i=new Rt,a=new he(new ht(.4,.3,.6),n);a.position.set(0,.15,0),a.rotation.z=.3,i.add(a);const r=new he(new Mt(.12,5,5),n);r.position.set(.25,.2,0),i.add(r);for(let o=0;o<3;o++){const l=new he(new pt(.02,.02,.4,4),n);l.position.set((Math.random()-.5)*.6,.05,(Math.random()-.5)*.4),l.rotation.z=Math.random()*Math.PI,i.add(l)}return i.position.set(e,0,t),s.add(i),i}function mm(s,e,t,n,i){const a=new Rt,r=new he(new pt(.15,.2,.3,6),n);r.position.y=.15,a.add(r);const o=new he(new pt(.06,.06,1,6),n);o.position.y=.8,a.add(o);const l=new he(new ht(.3,.35,.3),i);l.position.y=1.45,a.add(l);const c=new he(new Pn(.25,.2,4),n);return c.position.y=1.72,c.rotation.y=Math.PI/4,a.add(c),a.position.set(e,0,t),s.add(a),a}function Io(s,e,t){const n=new Rt;n.userData.isSaveShrine=!0;const i=new Ht({color:14535816,roughness:.4,metalness:.3,emissive:16763972,emissiveIntensity:.8}),a=new he(new pt(.6,.7,.3,8),i);a.position.y=.15,n.add(a);const r=new he(new pt(.2,.3,1.2,6),i);r.position.y=.9,n.add(r);const o=new he(new Mt(.22,8,8),i);o.position.y=1.6,n.add(o);const l=new Ht({color:16768358,emissive:16755200,emissiveIntensity:2,transparent:!0,opacity:.6}),c=new he(new bs(.35,.03,8,24),l);c.position.y=1.7,n.add(c);const h=new fl(16763972,3,12,1.5);return h.position.y=1.5,n.add(h),n.position.set(e,0,t),s.add(n),n}class gm{constructor(e){this.scene=e,this.meshes=[],this.colliders=[],this.materials=[],this.rooms=[],this.spawnPoints=[],this.playerSpawn=new I(0,1.6,0),this.cellSize=2,this.candleLights=[],this.saveShrines=[]}clear(){for(const e of this.meshes)this.scene.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose&&t.material.dispose()});for(const e of this.candleLights)this.scene.remove(e);this.meshes=[],this.colliders=[],this.materials=[],this.rooms=[],this.spawnPoints=[],this.candleLights=[],this.saveShrines=[]}generate(e,t){this.clear();const n=xl(e),i=er[n];let a,r,o;e<=3?(a=40,r=40,o=4):e<=6?(a=50,r=50,o=5):e<=9?(a=60,r=60,o=5):(a=35,r=35,o=3);const l=5,c=new Array(a*r).fill(0),h=new hi(0,0,a,r);h.split(0,o,l);const u=h.getLeaves();for(const d of u){if(!d.room)continue;const y=d.room;for(let b=y.z;b<y.z+y.h&&b<r;b++)for(let E=y.x;E<y.x+y.w&&E<a;E++)c[b*a+E]=1;this.rooms.push({x:y.x*this.cellSize,z:y.z*this.cellSize,w:y.w*this.cellSize,h:y.h*this.cellSize,cx:(y.x+y.w/2)*this.cellSize,cz:(y.z+y.h/2)*this.cellSize})}tr(h,c,a);const f=Ri(i.wallColor),p=Ri(i.floorColor,{roughness:.95}),_=Ri(i.ceilingColor),x=Ri(i.propColor),m=Ri(i.accentColor,{metalness:.15});this.materials.push(f,p,_,x,m),this.buildFloorAndCeiling(c,a,r,p,_),this.buildWalls(c,a,r,f),this.placeProps(i,x,m),this.placeCandles(i),this.placeSaveShrines(),this.rooms.length>0&&this.playerSpawn.set(this.rooms[0].cx,1.6,this.rooms[0].cz);for(let d=2;d<this.rooms.length;d++)this.spawnPoints.push(new I(this.rooms[d].cx,0,this.rooms[d].cz));return{colliders:this.colliders,materials:this.materials,rooms:this.rooms,spawnPoints:this.spawnPoints,playerSpawn:this.playerSpawn,biome:i,biomeId:n,saveShrines:this.saveShrines,grid:c,gridW:a,gridH:r}}buildFloorAndCeiling(e,t,n,i,a){const r=this.cellSize,o=3.5;for(let l=0;l<n;l++){let c=-1;for(let h=0;h<=t;h++){const u=h<t&&e[l*t+h]>0;if(u&&c===-1)c=h;else if(!u&&c!==-1){const f=h-c,p=new ht(f*r,.2,r),_=new he(p,i);_.position.set((c+f/2)*r,-.1,(l+.5)*r),_.receiveShadow=!0,this.scene.add(_),this.meshes.push(_);const x=new ht(f*r,.15,r),m=new he(x,a);m.position.set((c+f/2)*r,o,(l+.5)*r),this.scene.add(m),this.meshes.push(m),c=-1}}}}buildWalls(e,t,n,i){const a=this.cellSize,r=3.5,o=.25;for(let l=0;l<n;l++){let c=-1;for(let h=0;h<=t;h++){const u=h<t&&l<n?e[l*t+h]>0:!1,f=l>0?e[(l-1)*t+h]>0:!1,p=h<t&&(u&&!f||!u&&f);if(p&&c===-1)c=h;else if(!p&&c!==-1){const _=h-c,x=new he(new ht(_*a,r,o),i);x.position.set((c+_/2)*a,r/2,l*a),x.castShadow=!0,x.receiveShadow=!0,this.scene.add(x),this.meshes.push(x),x.updateMatrixWorld(),this.colliders.push(new Rn().setFromObject(x)),c=-1}}}for(let l=0;l<t;l++){let c=-1;for(let h=0;h<=n;h++){const u=h<n&&l<t?e[h*t+l]>0:!1,f=l>0?e[h*t+(l-1)]>0:!1,p=h<n&&(u&&!f||!u&&f);if(p&&c===-1)c=h;else if(!p&&c!==-1){const _=h-c,x=new he(new ht(o,r,_*a),i);x.position.set(l*a,r/2,(c+_/2)*a),x.castShadow=!0,x.receiveShadow=!0,this.scene.add(x),this.meshes.push(x),x.updateMatrixWorld(),this.colliders.push(new Rn().setFromObject(x)),c=-1}}}}placeProps(e,t,n){const i=[(a,r,o)=>hm(a,r,o,t,n),(a,r,o)=>um(a,r,o,t),(a,r,o)=>dm(a,r,o,t),(a,r,o)=>fm(a,r,o,t),(a,r,o)=>pm(a,r,o,t),(a,r,o)=>mm(a,r,o,t,n)];for(let a=0;a<this.rooms.length;a++){const r=this.rooms[a],o=r.w*r.h,l=Math.min(8,Math.max(3,Math.floor(o/20)));for(let c=0;c<l;c++){const h=r.x+2+Math.random()*(r.w-4),u=r.z+2+Math.random()*(r.h-4),f=i[Math.floor(Math.random()*i.length)],p=f(this.scene,h,u);this.meshes.push(p),p.children.length>2&&this.colliders.push(new Rn().setFromCenterAndSize(new I(h,1,u),new I(1.2,3,1.2)))}}}placeCandles(e){const t=e.candleColor||16755268,n=e.candleIntensity||1.5;for(let i=0;i<this.rooms.length;i++){const a=this.rooms[i],r=a.w*a.h,o=Math.min(4,Math.max(1,Math.floor(r/30)));for(let l=0;l<o;l++){const c=a.x+1.5+Math.random()*(a.w-3),h=a.z+1.5+Math.random()*(a.h-3),u=new Rt,f=new Ht({color:14538944,roughness:.8,metalness:0}),p=new he(new pt(.03,.04,.25,6),f);p.position.y=.125,u.add(p);const _=new Ht({color:t,emissive:t,emissiveIntensity:3,transparent:!0,opacity:.9}),x=new he(new Mt(.04,4,4),_);x.scale.set(.7,1.5,.7),x.position.y=.3,u.add(x),u.position.set(c,0,h),this.scene.add(u),this.meshes.push(u);const m=new fl(t,n,8,2);m.position.set(c,1.2,h),m.userData.baseIntensity=n,m.userData.flickerPhase=Math.random()*Math.PI*2,this.scene.add(m),this.candleLights.push(m)}}}placeSaveShrines(){if(this.rooms.length===0)return;const e=this.rooms[0],t=Io(this.scene,e.cx+2,e.cz);this.meshes.push(t),this.saveShrines.push({position:new I(e.cx+2,0,e.cz),mesh:t});for(let n=3;n<this.rooms.length;n+=3){const i=this.rooms[n],a=Io(this.scene,i.cx,i.cz);this.meshes.push(a),this.saveShrines.push({position:new I(i.cx,0,i.cz),mesh:a})}}updateCandles(e,t){for(const n of this.candleLights){const i=n.userData.flickerPhase,a=1+Math.sin(t*8+i)*.15+Math.sin(t*13+i*2.7)*.1+Math.sin(t*23+i*.3)*.05;n.intensity=n.userData.baseIntensity*Math.max(.5,a)}}}class _m{constructor(){this.ctx=null,this.masterGain=null,this.initialized=!1,this.listener=null}async init(){this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.7,this.masterGain.connect(this.ctx.destination),this.listener=this.ctx.listener,this.listener.positionX&&(this.listener.positionX.value=0,this.listener.positionY.value=1.6,this.listener.positionZ.value=0,this.listener.forwardX.value=0,this.listener.forwardY.value=0,this.listener.forwardZ.value=-1,this.listener.upX.value=0,this.listener.upY.value=1,this.listener.upZ.value=0),this.initialized=!0}updateListener(e,t,n){!this.initialized||!this.listener||(this.listener.positionX?(this.listener.positionX.value=e.x,this.listener.positionY.value=e.y,this.listener.positionZ.value=e.z,this.listener.forwardX.value=t.x,this.listener.forwardY.value=t.y,this.listener.forwardZ.value=t.z,this.listener.upX.value=n.x,this.listener.upY.value=n.y,this.listener.upZ.value=n.z):(this.listener.setPosition(e.x,e.y,e.z),this.listener.setOrientation(t.x,t.y,t.z,n.x,n.y,n.z)))}createSpatialPanner(e,t,n){const i=this.ctx.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=1,i.maxDistance=30,i.rolloffFactor=1.5,i.coneInnerAngle=360,i.coneOuterAngle=360,i.coneOuterGain=.4,i.positionX?(i.positionX.value=e,i.positionY.value=t,i.positionZ.value=n):i.setPosition(e,t,n),i}playPulse(){if(!this.initialized)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(80,e),t.frequency.exponentialRampToValueAtTime(30,e+.3),n.gain.setValueAtTime(.5,e),n.gain.exponentialRampToValueAtTime(.001,e+.4),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="square",i.frequency.setValueAtTime(2e3,e),i.frequency.exponentialRampToValueAtTime(400,e+.08),a.gain.setValueAtTime(.15,e),a.gain.exponentialRampToValueAtTime(.001,e+.1),i.connect(a),a.connect(this.masterGain),i.start(e),i.stop(e+.1);for(let c=0;c<4;c++){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine";const f=.12+c*.1;h.frequency.setValueAtTime(60-c*8,e+f),h.frequency.exponentialRampToValueAtTime(20,e+f+.3),u.gain.setValueAtTime(.12/(c+1),e+f),u.gain.exponentialRampToValueAtTime(.001,e+f+.4),h.connect(u),u.connect(this.masterGain),h.start(e+f),h.stop(e+f+.4)}const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(440,e),r.frequency.exponentialRampToValueAtTime(220,e+.6),o.gain.setValueAtTime(.04,e),o.gain.exponentialRampToValueAtTime(.001,e+.8);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(350,e),l.Q.setValueAtTime(8,e),r.connect(l),l.connect(o),o.connect(this.masterGain),r.start(e),r.stop(e+.8)}startAmbientDrone(){if(!this.initialized)return;const e=this.ctx.currentTime;this.drone=this.ctx.createOscillator(),this.droneGain=this.ctx.createGain(),this.drone.type="sawtooth",this.drone.frequency.setValueAtTime(35,e),this.droneGain.gain.setValueAtTime(.03,e);const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(100,e),t.Q.setValueAtTime(2,e),this.drone.connect(t),t.connect(this.droneGain),this.droneGain.connect(this.masterGain),this.drone.start(e),this.drone2=this.ctx.createOscillator(),this.drone2Gain=this.ctx.createGain(),this.drone2.type="sine",this.drone2.frequency.setValueAtTime(36.5,e),this.drone2Gain.gain.setValueAtTime(.02,e);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(80,e),this.drone2.connect(n),n.connect(this.drone2Gain),this.drone2Gain.connect(this.masterGain),this.drone2.start(e),this.drone3=this.ctx.createOscillator(),this.drone3Gain=this.ctx.createGain(),this.drone3.type="sine",this.drone3.frequency.setValueAtTime(22,e),this.drone3Gain.gain.setValueAtTime(.015,e),this.drone3.connect(this.drone3Gain),this.drone3Gain.connect(this.masterGain),this.drone3.start(e),this.startWhispers()}startWhispers(){this.whisperInterval=setInterval(()=>{Math.random()>.3||this.playWhisper()},4e3+Math.random()*6e3)}playWhisper(){if(!this.initialized)return;const e=this.ctx.currentTime,t=1+Math.random()*2,n=this.ctx.sampleRate*t,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let h=0;h<n;h++)a[h]=(Math.random()*2-1)*.5;const r=this.ctx.createBufferSource();r.buffer=i;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(800+Math.random()*2e3,e),o.Q.setValueAtTime(5+Math.random()*10,e);const l=this.ctx.createGain();l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.04,e+.3),l.gain.linearRampToValueAtTime(.02,e+t*.7),l.gain.linearRampToValueAtTime(0,e+t);const c=this.ctx.createStereoPanner();c.pan.setValueAtTime(Math.random()*2-1,e),r.connect(o),o.connect(l),l.connect(c),c.connect(this.masterGain),r.start(e),r.stop(e+t)}playGhostPresence3D(e,t){if(!this.initialized)return;const n=this.ctx.currentTime,i=this.createSpatialPanner(e.x,e.y,e.z),a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine";const o=180+Math.random()*100;a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o+(Math.random()-.5)*60,n+2),r.gain.setValueAtTime(.08*t,n),r.gain.exponentialRampToValueAtTime(.001,n+2),a.connect(r),r.connect(i),i.connect(this.masterGain),a.start(n),a.stop(n+2);const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(o+3,n),c.gain.setValueAtTime(.06*t,n),c.gain.exponentialRampToValueAtTime(.001,n+2),l.connect(c),c.connect(i),l.start(n),l.stop(n+2);const h=1.5,u=this.ctx.sampleRate*h,f=this.ctx.createBuffer(1,u,this.ctx.sampleRate),p=f.getChannelData(0);for(let d=0;d<u;d++)p[d]=(Math.random()*2-1)*.3;const _=this.ctx.createBufferSource();_.buffer=f;const x=this.ctx.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(600,n),x.Q.setValueAtTime(3,n);const m=this.ctx.createGain();m.gain.setValueAtTime(0,n),m.gain.linearRampToValueAtTime(.05*t,n+.2),m.gain.linearRampToValueAtTime(0,n+h),_.connect(x),x.connect(m),m.connect(i),_.start(n),_.stop(n+h)}playGhostWhisper3D(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=.8+Math.random()*1,i=this.createSpatialPanner(e.x,e.y,e.z),a=this.ctx.sampleRate*n,r=this.ctx.createBuffer(1,a,this.ctx.sampleRate),o=r.getChannelData(0);for(let u=0;u<a;u++)o[u]=(Math.random()*2-1)*.4;const l=this.ctx.createBufferSource();l.buffer=r;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1200+Math.random()*1500,t),c.Q.setValueAtTime(8+Math.random()*8,t);const h=this.ctx.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(.06,t+.1),h.gain.linearRampToValueAtTime(0,t+n),l.connect(c),c.connect(h),h.connect(i),i.connect(this.masterGain),l.start(t),l.stop(t+n)}playGhostStep3D(e){if(!this.initialized)return;const t=this.ctx.currentTime,n=this.createSpatialPanner(e.x,e.y,e.z),i=this.ctx.sampleRate*.12,a=this.ctx.createBuffer(1,i,this.ctx.sampleRate),r=a.getChannelData(0);for(let h=0;h<i;h++){const u=h/this.ctx.sampleRate;r[h]=(Math.random()*2-1)*Math.exp(-u*40)}const o=this.ctx.createBufferSource();o.buffer=a;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(200,t);const c=this.ctx.createGain();c.gain.setValueAtTime(.06,t),c.gain.exponentialRampToValueAtTime(.001,t+.15),o.connect(l),l.connect(c),c.connect(n),n.connect(this.masterGain),o.start(t),o.stop(t+.15)}playJumpScare(){if(!this.initialized)return;const e=this.ctx.currentTime;for(let o=0;o<5;o++){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=o<2?"sawtooth":"square",l.frequency.setValueAtTime(200+o*150+Math.random()*100,e),l.frequency.linearRampToValueAtTime(100+Math.random()*50,e+.8),c.gain.setValueAtTime(.15,e),c.gain.exponentialRampToValueAtTime(.001,e+.6+o*.1),l.connect(c),c.connect(this.masterGain),l.start(e),l.stop(e+.8+o*.1)}const t=this.ctx.sampleRate*.3,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createGain();r.gain.setValueAtTime(.3,e),r.gain.exponentialRampToValueAtTime(.001,e+.3),a.connect(r),r.connect(this.masterGain),a.start(e),a.stop(e+.3)}playCollect(){if(!this.initialized)return;const e=this.ctx.currentTime;[523,659,784].forEach((n,i)=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,e+i*.1),r.gain.setValueAtTime(.1,e+i*.1),r.gain.exponentialRampToValueAtTime(.001,e+i*.1+.5),a.connect(r),r.connect(this.masterGain),a.start(e+i*.1),a.stop(e+i*.1+.5)})}playFootstep(){if(!this.initialized)return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.1,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<t;l++){const c=l/this.ctx.sampleRate;i[l]=(Math.random()*2-1)*Math.exp(-c*30)}const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(300+Math.random()*200,e);const o=this.ctx.createGain();o.gain.setValueAtTime(.08,e),o.gain.exponentialRampToValueAtTime(.001,e+.15),a.connect(r),r.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.15)}playHeartbeat(e){if(!this.initialized)return;const t=this.ctx.currentTime;for(let n=0;n<2;n++){const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine";const r=n*.15;i.frequency.setValueAtTime(n===0?50:40,t+r),a.gain.setValueAtTime(.15*e,t+r),a.gain.exponentialRampToValueAtTime(.001,t+r+.15),i.connect(a),a.connect(this.masterGain),i.start(t+r),i.stop(t+r+.2)}}playPainGasp(){if(!this.initialized)return;const e=this.ctx.currentTime,t=.35,n=this.ctx.sampleRate*t,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let u=0;u<n;u++){const f=u/this.ctx.sampleRate;a[u]=(Math.random()*2-1)*Math.exp(-f*6)*.8}const r=this.ctx.createBufferSource();r.buffer=i;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(900,e),o.Q.setValueAtTime(2,e);const l=this.ctx.createGain();l.gain.setValueAtTime(.2,e),l.gain.exponentialRampToValueAtTime(.001,e+t),r.connect(o),o.connect(l),l.connect(this.masterGain),r.start(e),r.stop(e+t);const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(120,e),c.frequency.exponentialRampToValueAtTime(60,e+.25),h.gain.setValueAtTime(.12,e),h.gain.exponentialRampToValueAtTime(.001,e+.3),c.connect(h),h.connect(this.masterGain),c.start(e),c.stop(e+.3)}dispose(){this.whisperInterval&&clearInterval(this.whisperInterval),this.drone&&this.drone.stop(),this.drone2&&this.drone2.stop(),this.drone3&&this.drone3.stop(),this.ctx&&this.ctx.close()}}class vm{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.fear=0,this.pulseFlash=0,this.renderTarget=new Jt(window.innerWidth,window.innerHeight,{minFilter:xt,magFilter:xt,format:Yt}),this.postScene=new hl,this.postCamera=new Sr(-1,1,1,-1,0,1),this.postMaterial=new Tt({uniforms:{tDiffuse:{value:null},time:{value:0},fear:{value:0},pulseFlash:{value:0},resolution:{value:new Be(window.innerWidth,window.innerHeight)}},vertexShader:`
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
      `});const i=new he(new Dn(2,2),this.postMaterial);this.postScene.add(i),window.addEventListener("resize",()=>{this.renderTarget.setSize(window.innerWidth,window.innerHeight),this.postMaterial.uniforms.resolution.value.set(window.innerWidth,window.innerHeight)})}setFear(e){this.fear=e}triggerPulseFlash(){this.pulseFlash=1}render(){this.pulseFlash=Math.max(0,this.pulseFlash-.03),this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.postMaterial.uniforms.tDiffuse.value=this.renderTarget.texture,this.postMaterial.uniforms.time.value=performance.now()*.001,this.postMaterial.uniforms.fear.value=this.fear,this.postMaterial.uniforms.pulseFlash.value=this.pulseFlash,this.renderer.render(this.postScene,this.postCamera)}}function xm(s,e){const t=new Rt,n=new Tt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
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
      }`,transparent:!0,side:Vt,depthWrite:!1});for(let i=0;i<6;i++){const a=i/6*Math.PI*2,r=new ht(.8,1.2,.08),o=new he(r,n);o.position.set(Math.cos(a)*1.2,0,Math.sin(a)*1.2),o.lookAt(0,0,0),t.add(o)}return t.position.copy(e),t.userData={mat:n,lifetime:3,age:0,type:"earth_shield"},s.add(t),t}function Mm(s,e,t){const n=new Tt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),i=new Pn(.08,.5,4);i.rotateX(Math.PI/2);const a=new he(i,n);a.position.copy(e);const r=e.clone().add(t);return a.lookAt(r),a.userData={mat:n,velocity:t.clone().normalize().multiplyScalar(25),lifetime:2,age:0,type:"water_shard",damage:8,hit:!1},s.add(a),a}function Sm(s,e){const t=new Tt({uniforms:{time:{value:0},radius:{value:0},maxRadius:{value:5}},vertexShader:`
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
      }`,transparent:!0,side:Vt,depthWrite:!1}),n=new Dn(12,12,40,40);n.rotateX(-Math.PI/2);const i=new he(n,t);return i.position.copy(e),i.position.y=.05,i.userData={mat:t,lifetime:1.5,age:0,type:"fire_blast",damage:25,maxRadius:5},s.add(i),i}function ym(s,e,t){const n=new Tt({uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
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
      }`,transparent:!0,side:Vt,depthWrite:!1}),i=new Dn(.6,.12,8,2),a=new he(i,n);a.position.copy(e);const r=e.clone().add(t);return a.lookAt(r),a.userData={mat:n,velocity:t.clone().normalize().multiplyScalar(35),lifetime:1,age:0,type:"wind_blade",damage:5,hit:!1},s.add(a),a}function Em(s,e){const t=new Tt({uniforms:{time:{value:0},power:{value:0}},vertexShader:`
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
      }`,transparent:!0,side:Vt,depthWrite:!1}),n=new Dn(10,10,30,30);n.rotateX(-Math.PI/2);const i=new he(n,t);return i.position.copy(e),i.position.y=.1,i.userData={mat:t,lifetime:4,age:0,type:"void_well",damage:3,pullRadius:6,pullForce:5},s.add(i),i}function bm(s,e){const t=s.userData;if(t.age+=e,t.mat.uniforms.time.value+=e,t.type==="earth_shield")t.mat.uniforms.opacity.value=Math.max(0,1-t.age/t.lifetime),s.rotation.y+=e*.5;else if(t.type==="water_shard"||t.type==="wind_blade")s.position.add(t.velocity.clone().multiplyScalar(e)),t.mat.uniforms.opacity.value=Math.max(0,1-t.age/t.lifetime);else if(t.type==="fire_blast"){const n=t.age/t.lifetime*t.maxRadius;t.mat.uniforms.radius.value=n}else if(t.type==="void_well"){const n=Math.min(1,t.age*2),i=Math.max(0,1-(t.age-t.lifetime+1));t.mat.uniforms.power.value=n*i}return t.age<t.lifetime}const Tm={earth:{name:"Earth (Chi)",key:"1",color:"#d4a017",cooldown:4,manaCost:25,unlocked:!0},water:{name:"Water (Sui)",key:"2",color:"#4a90d9",cooldown:.4,manaCost:5,unlocked:!0},fire:{name:"Fire (Ka)",key:"3",color:"#e8531e",cooldown:3,manaCost:30,unlocked:!1},wind:{name:"Wind (Fu)",key:"4",color:"#3dcc5c",cooldown:.15,manaCost:3,unlocked:!1},void_:{name:"Void (Ku)",key:"5",color:"#8b00c9",cooldown:8,manaCost:50,unlocked:!1}};class wm{constructor(e){this.scene=e,this.elements=JSON.parse(JSON.stringify(Tm)),this.activeElement="earth",this.cooldowns={earth:0,water:0,fire:0,wind:0,void_:0},this.activeAbilities=[],this.stats={earth:{damage:1,range:1,cooldownMult:1},water:{damage:1,range:1,cooldownMult:1},fire:{damage:1,range:1,cooldownMult:1},wind:{damage:1,range:1,cooldownMult:1},void_:{damage:1,range:1,cooldownMult:1}}}selectElement(e){for(const[t,n]of Object.entries(this.elements))if(n.key===e&&n.unlocked)return this.activeElement=t,t;return null}unlockElement(e){this.elements[e]&&(this.elements[e].unlocked=!0)}upgradeStat(e,t,n){this.stats[e]&&(this.stats[e][t]+=n)}canCast(){return this.cooldowns[this.activeElement]<=0}getManaCost(){return this.elements[this.activeElement].manaCost}cast(e,t){const n=this.activeElement;if(this.cooldowns[n]>0)return null;const i=this.elements[n].cooldown*this.stats[n].cooldownMult;this.cooldowns[n]=i;const a=e.clone();a.y=1.2;const r=t.clone();r.y=0,r.normalize();const o=a.clone().add(r.clone().multiplyScalar(4));let l;switch(n){case"earth":l=xm(this.scene,e);break;case"water":for(let c=-1;c<=1;c++){const h=r.clone();h.applyAxisAngle(new I(0,1,0),c*.15);const u=Mm(this.scene,a.clone(),h);u.userData.damage*=this.stats.water.damage,this.activeAbilities.push(u)}return{type:"water",count:3};case"fire":l=Sm(this.scene,o),l.userData.damage*=this.stats.fire.damage,l.userData.maxRadius*=this.stats.fire.range;break;case"wind":l=ym(this.scene,a.clone(),r),l.userData.damage*=this.stats.wind.damage;break;case"void_":l=Em(this.scene,o),l.userData.damage*=this.stats.void_.damage,l.userData.pullRadius*=this.stats.void_.range;break}return l&&(l.userData.damage=(l.userData.damage||0)*this.stats[n].damage,this.activeAbilities.push(l)),{type:n}}update(e,t){for(const n in this.cooldowns)this.cooldowns[n]=Math.max(0,this.cooldowns[n]-e);for(let n=this.activeAbilities.length-1;n>=0;n--){const i=this.activeAbilities[n],a=bm(i,e);i.userData.damage&&this.checkHits(i,t),i.userData.type==="void_well"&&i.userData.mat.uniforms.power.value>.1&&this.applyVoidPull(i,t,e),a||(this.scene.remove(i),i.traverse(r=>{r.geometry&&r.geometry.dispose()}),this.activeAbilities.splice(n,1))}}checkHits(e,t){const n=e.userData;if(n.type==="water_shard"||n.type==="wind_blade"){if(n.hit)return;for(const i of t){if(!i.alive)continue;if(e.position.distanceTo(i.position)<1){i.takeDamage(n.damage),n.hit=!0,n.age=n.lifetime;return}}}else if(n.type==="fire_blast"){const i=n.mat.uniforms.radius.value;for(const a of t){if(!a.alive)continue;e.position.distanceTo(a.position)<i&&!a._fireHit&&(a.takeDamage(n.damage),a._fireHit=!0,setTimeout(()=>{a._fireHit=!1},500))}}else if(n.type==="earth_shield")for(const i of t){if(!i.alive)continue;if(e.position.distanceTo(i.position)<2){i.takeDamage(n.damage||5);const r=i.position.clone().sub(e.position).normalize().multiplyScalar(3);i.position.add(r)}}else n.type}applyVoidPull(e,t,n){const i=e.userData,a=i.mat.uniforms.power.value;for(const r of t){if(!r.alive)continue;const o=e.position.clone().sub(r.position);o.y=0;const l=o.length();if(l<i.pullRadius&&l>.3){const c=(1-l/i.pullRadius)*i.pullForce*a;o.normalize().multiplyScalar(c*n),r.position.add(o),r.takeDamage(i.damage*n)}}}getActiveElementInfo(){const e=this.elements[this.activeElement];return{id:this.activeElement,name:e.name,color:e.color,cooldown:this.cooldowns[this.activeElement],maxCooldown:e.cooldown*this.stats[this.activeElement].cooldownMult,ready:this.cooldowns[this.activeElement]<=0}}getUnlockedElements(){return Object.entries(this.elements).filter(([e,t])=>t.unlocked).map(([e,t])=>({id:e,...t,cooldown:this.cooldowns[e]}))}}const ra={shadow_crawler:{name:"Shadow Crawler",category:"stalker",hp:30,damage:8,speed:4.5,color:3355460,scale:.7,xp:10,lootChance:.3,behavior:"rush",description:"Scuttles along the ground"},wall_spider:{name:"Wall Spider",category:"stalker",hp:20,damage:12,speed:5.5,color:4469589,scale:.6,xp:15,lootChance:.35,behavior:"flank",description:"Crawls walls and leaps"},phase_wraith:{name:"Phase Wraith",category:"stalker",hp:25,damage:10,speed:6,color:5592439,scale:.8,xp:20,lootChance:.4,behavior:"teleport",description:"Blinks in and out of existence"},kodama_imp:{name:"Kodama Imp",category:"stalker",hp:15,damage:6,speed:5,color:4482628,scale:.5,xp:8,lootChance:.25,behavior:"swarm",description:"Tiny forest spirits that attack in groups"},armored_samurai:{name:"Armored Samurai",category:"tank",hp:150,damage:25,speed:1.5,color:8912896,scale:1.4,xp:40,lootChance:.6,behavior:"advance",description:"Heavy spirit warrior with armor"},stone_guardian:{name:"Stone Guardian",category:"tank",hp:200,damage:20,speed:1,color:6710869,scale:1.6,xp:50,lootChance:.7,behavior:"guard",description:"Living stone that guards an area"},iron_oni:{name:"Iron Oni",category:"tank",hp:180,damage:30,speed:1.8,color:10044450,scale:1.5,xp:45,lootChance:.65,behavior:"charge",description:"Massive demon with iron clubs"},cursed_monk:{name:"Cursed Monk",category:"tank",hp:120,damage:15,speed:2,color:5588019,scale:1.2,xp:35,lootChance:.55,behavior:"advance",description:"Corrupted temple monk"},onibi_flame:{name:"Onibi",category:"caster",hp:40,damage:15,speed:2.5,color:4491519,scale:.5,xp:25,lootChance:.5,behavior:"kite",description:"Floating spirit fire that shoots"},yuki_onna:{name:"Yuki-Onna",category:"caster",hp:60,damage:18,speed:2,color:11193582,scale:1.1,xp:30,lootChance:.55,behavior:"kite",description:"Ice woman that freezes the air"},jorougumo:{name:"Jorogumo",category:"caster",hp:50,damage:12,speed:3,color:6693478,scale:.9,xp:28,lootChance:.5,behavior:"trap",description:"Spider demon that sets web traps"},ghost_mage:{name:"Ghost Mage",category:"caster",hp:45,damage:20,speed:2.2,color:6710954,scale:1,xp:32,lootChance:.5,behavior:"kite",description:"Spectral sorcerer"},gashadokuro:{name:"Gashadokuro",category:"elite",hp:300,damage:35,speed:2.5,color:15658700,scale:2,xp:80,lootChance:.8,behavior:"advance",description:"Giant skeleton spirit"},tengu:{name:"Tengu",category:"elite",hp:200,damage:28,speed:4,color:13378082,scale:1.3,xp:70,lootChance:.75,behavior:"divebomb",description:"Winged mountain demon"},nure_onna:{name:"Nure-Onna",category:"elite",hp:250,damage:22,speed:3,color:2254404,scale:1.4,xp:75,lootChance:.8,behavior:"constrict",description:"Snake-woman water demon"},kappa:{name:"Kappa",category:"elite",hp:160,damage:18,speed:3.5,color:3377203,scale:1,xp:55,lootChance:.65,behavior:"rush",description:"River demon with shell armor"},hitodama:{name:"Hitodama",category:"special",hp:10,damage:5,speed:3,color:8965375,scale:.3,xp:5,lootChance:.9,behavior:"drift",description:"Soul flame — easy kill, high loot"},nurikabe:{name:"Nurikabe",category:"special",hp:400,damage:5,speed:.5,color:8947831,scale:2,xp:30,lootChance:.5,behavior:"block",description:"Living wall that blocks paths"},doppelganger:{name:"Doppelganger",category:"special",hp:80,damage:20,speed:3.5,color:14540253,scale:1,xp:60,lootChance:.7,behavior:"mimic",description:"Copies your movement"},obake_lantern:{name:"Chouchin-Obake",category:"special",hp:35,damage:10,speed:2.5,color:16755251,scale:.7,xp:18,lootChance:.45,behavior:"patrol",description:"Haunted lantern that lures"},boss_shinigami:{name:"Shinigami",category:"boss",hp:800,damage:40,speed:3,color:1114146,scale:2.5,xp:300,lootChance:1,behavior:"boss_phase",description:"Death god — Chapter 1 Boss",phases:3},boss_orochi:{name:"Yamata no Orochi",category:"boss",hp:1500,damage:50,speed:2,color:13090,scale:3,xp:500,lootChance:1,behavior:"boss_phase",description:"8-headed serpent — Chapter 3 Boss",phases:4},boss_izanami:{name:"Izanami",category:"boss",hp:2500,damage:60,speed:3.5,color:2228275,scale:2.5,xp:1e3,lootChance:1,behavior:"boss_phase",description:"Goddess of Death — Final Boss",phases:5}};function Am(s){const e=new Rt,t=Ro(s.color),n=[t];switch(s.category){case"stalker":{const i=new he(new Mt(.3,6,4),t);i.scale.set(1,.5,1.3),i.position.y=.3,e.add(i);for(let r=0;r<4;r++){const o=r/4*Math.PI*2,l=new he(new pt(.02,.02,.5,4),t);l.position.set(Math.cos(o)*.3,.15,Math.sin(o)*.3),l.rotation.z=Math.cos(o)*.5,e.add(l)}const a=new Ht({color:16711680,emissive:16711680,emissiveIntensity:3});n.push(a);for(const r of[-1,1]){const o=new he(new Mt(.04,4,4),a);o.position.set(r*.08,.35,-.25),e.add(o)}break}case"tank":{const i=new he(new ht(.8,1.2,.6),t);i.position.y=1.4,e.add(i);const a=new he(new ht(.4,.4,.4),t);a.position.y=2.2,e.add(a);for(const o of[-1,1]){const l=new he(new ht(.4,.3,.5),t);l.position.set(o*.6,1.8,0),e.add(l)}for(const o of[-1,1]){const l=new he(new pt(.15,.12,1,6),t);l.position.set(o*.25,.5,0),e.add(l)}const r=new Ht({color:16724736,emissive:16724736,emissiveIntensity:2});n.push(r);for(const o of[-1,1]){const l=new he(new Mt(.05,4,4),r);l.position.set(o*.1,2.25,-.2),e.add(l)}break}case"caster":{const i=new he(new Mt(.35,8,8),t);i.position.y=1.5,e.add(i);const a=new he(new Pn(.4,1.5,6),t);a.position.y=.6,e.add(a);const r=Ro(s.color+2236962);r.emissiveIntensity=2,n.push(r);for(let o=0;o<3;o++){const l=new he(new Mt(.08,4,4),r);l.position.y=1.5,l.userData.orbAngle=o/3*Math.PI*2,l.userData.orbRadius=.6,e.add(l)}break}case"elite":{const i=new he(new pt(.3,.5,2,8),t);i.position.y=1.2,e.add(i);const a=new he(new Mt(.3,6,6),t);a.position.y=2.4,e.add(a);for(const o of[-1,1]){const l=new he(new Pn(.06,.4,4),t);l.position.set(o*.2,2.7,0),l.rotation.z=o*.3,e.add(l)}for(const o of[-1,1]){const l=new he(new pt(.08,.06,1.2,4),t);l.position.set(o*.55,1.5,0),l.rotation.z=o*.2,e.add(l)}const r=new Ht({color:16776960,emissive:16776960,emissiveIntensity:3});n.push(r);for(const o of[-1,1]){const l=new he(new Mt(.06,4,4),r);l.position.set(o*.12,2.5,-.2),e.add(l)}break}case"special":{const i=new he(new Mt(.3,8,8),t);i.position.y=1,e.add(i);const a=new he(new bs(.4,.05,6,12),t);a.position.y=1,e.add(a);break}case"boss":{const i=new he(new Mt(.6,10,10),t);i.position.y=2,e.add(i);const a=new he(new pt(.5,.7,2.5,8),t);a.position.y=1,e.add(a);for(let o=0;o<5;o++){const l=o/5*Math.PI*2,c=new he(new Pn(.08,.8,4),t);c.position.set(Math.cos(l)*.4,2.8,Math.sin(l)*.4),c.rotation.z=Math.cos(l)*.3,e.add(c)}for(const o of[-1,1]){const l=new he(new pt(.12,.08,1.8,6),t);l.position.set(o*.9,1.8,0),l.rotation.z=o*.4,e.add(l)}const r=new Ht({color:16711935,emissive:16711935,emissiveIntensity:4});n.push(r);for(const o of[-1,1]){const l=new he(new Mt(.1,6,6),r);l.position.set(o*.2,2.15,-.4),e.add(l)}break}}return e.scale.setScalar(s.scale),{group:e,materials:n}}class Cm{constructor(e,t,n){if(this.scene=e,this.typeDef=t,this.position=n.clone(),this.hp=t.hp,this.maxHp=t.hp,this.damage=t.damage,this.speed=t.speed,this.alive=!0,this.state="idle",this.attackCooldown=0,this.attackRange=t.category==="caster"?8:1.8,this.aggroRange=t.category==="caster"?15:12,this.staggerTimer=0,this.animTimer=0,this.floatPhase=Math.random()*Math.PI*2,this.bossPhase=0,this.bossPhaseThresholds=[],t.phases)for(let r=1;r<=t.phases;r++)this.bossPhaseThresholds.push(1-r/t.phases);const{group:i,materials:a}=Am(t);this.mesh=i,this.materials=a,this.mesh.position.copy(this.position),this.scene.add(this.mesh),this.projectileTimer=2+Math.random()*2,this.lootChance=t.lootChance,this.xpValue=t.xp,this.isBeingWatched=!1,this.rushMultiplier=1,this.jumpscareTriggered=!1,this.jumpscareChance=t.category==="stalker"?.08:.03}takeDamage(e){if(this.alive){if(this.hp-=e,this.staggerTimer=.15,this.state="stagger",this.materials.forEach(t=>{t.emissive&&(t._origEmissiveIntensity=t.emissiveIntensity,t.emissiveIntensity=5,t.emissive.setHex(16777215))}),this.typeDef.category==="boss"){const t=this.hp/this.maxHp;for(;this.bossPhase<this.bossPhaseThresholds.length&&t<=this.bossPhaseThresholds[this.bossPhase];)this.bossPhase++,this.speed*=1.2,this.damage*=1.15}this.hp<=0&&(this.hp=0,this.alive=!1,this.state="dead")}}checkIfWatched(e,t){const n=new I().subVectors(this.position,e);n.y=0;const i=n.length();if(i<.5||i>this.aggroRange){this.isBeingWatched=!1;return}n.normalize();const a=t.clone();a.y=0,a.normalize();const r=n.dot(a);this.isBeingWatched=r>.7}update(e,t,n,i){if(!this.alive)return;if(this.attackCooldown=Math.max(0,this.attackCooldown-e),this.animTimer+=e,this.floatPhase+=e*2,n&&i&&this.checkIfWatched(n,i),this.state==="stagger"){this.staggerTimer-=e,this.staggerTimer<=0&&(this.state="chase"),this.materials.forEach(r=>{r.emissive&&r._origEmissiveIntensity!==void 0&&(r.emissiveIntensity=Math.max(r._origEmissiveIntensity,r.emissiveIntensity-e*8),r.emissiveIntensity<=r._origEmissiveIntensity+.1&&r.emissive.setHex(this.typeDef.color))}),this.updateMeshPosition();return}const a=this.position.distanceTo(t);a<this.aggroRange&&(this.state="chase"),(this.state==="chase"||this.state==="stare")&&(this.typeDef.behavior==="rush"||this.typeDef.behavior==="flank"||this.typeDef.behavior==="teleport"||this.typeDef.behavior==="swarm"?this.isBeingWatched?(this.state="stare",this.rushMultiplier=1):(this.state="chase",this.rushMultiplier=Math.min(2.5,this.rushMultiplier+e*2),this.executeBehavior(e,t,a)):this.executeBehavior(e,t,a)),a<this.attackRange&&this.attackCooldown<=0&&(this.state="attack"),this.updateMeshPosition()}shouldJumpscare(e){return this.jumpscareTriggered||e>3||e<.5||!this.isBeingWatched?!1:Math.random()<this.jumpscareChance*.016}triggerJumpscare(){this.jumpscareTriggered=!0,setTimeout(()=>{this.alive=!1,this.state="dead"},500)}executeBehavior(e,t,n){const i=new I().subVectors(t,this.position);i.y=0,i.normalize();const a=this.typeDef.behavior,r=this.rushMultiplier;switch(a){case"rush":case"advance":case"swarm":this.moveToward(t,this.speed*r,e);break;case"flank":{const l=new I(-i.z,0,i.x),c=t.clone().add(l.multiplyScalar(3));n>3?this.moveToward(c,this.speed*r,e):this.moveToward(t,this.speed*r,e);break}case"teleport":if(Math.random()<e*.5&&n>3){const l=Math.min(n-2,5);this.position.add(i.clone().multiplyScalar(l))}else this.moveToward(t,this.speed*.5*r,e);break;case"kite":n<4?this.moveToward(t,-this.speed,e):n>this.attackRange*.8&&this.moveToward(t,this.speed*.5,e);const o=new I(-i.z,0,i.x);o.multiplyScalar(Math.sin(this.animTimer*2)*this.speed*.3*e),this.position.add(o);break;case"charge":n>5?this.moveToward(t,this.speed*.5,e):this.moveToward(t,this.speed*2.5,e);break;case"guard":n<6&&this.moveToward(t,this.speed,e);break;case"trap":{const l=new I(-i.z,0,i.x);l.multiplyScalar(this.speed*e),this.position.add(l),n>6&&this.moveToward(t,this.speed*.5,e);break}case"divebomb":this.position.y<3&&n>4?(this.position.y+=e*2,this.moveToward(t,this.speed*.3,e)):n<5&&(this.position.y=Math.max(.5,this.position.y-e*8),this.moveToward(t,this.speed*2,e));break;case"constrict":this.moveToward(t,this.speed,e);break;case"drift":this.position.x+=Math.sin(this.animTimer)*e*.5,this.position.z+=Math.cos(this.animTimer*.7)*e*.5,this.position.y=1.5+Math.sin(this.floatPhase)*.3;break;case"block":n<3&&this.moveToward(t,this.speed,e);break;case"mimic":this.moveToward(t,this.speed,e);break;case"patrol":n<5?this.moveToward(t,this.speed*1.5,e):(this.position.x+=Math.sin(this.animTimer*.5)*e*2,this.position.z+=Math.cos(this.animTimer*.3)*e*2);break;case"boss_phase":{const l=this.speed*(1+this.bossPhase*.3);this.moveToward(t,l,e);break}default:this.moveToward(t,this.speed,e)}}moveToward(e,t,n){const i=new I().subVectors(e,this.position);i.y=0,i.length()>.2&&(i.normalize(),this.position.x+=i.x*t*n,this.position.z+=i.z*t*n)}updateMeshPosition(){if(this.mesh.position.copy(this.position),(this.typeDef.category==="caster"||this.typeDef.category==="special")&&(this.mesh.position.y=Math.sin(this.floatPhase)*.2),this.typeDef.category==="caster"&&this.mesh.children.forEach(e=>{e.userData.orbAngle!==void 0&&(e.userData.orbAngle+=.03,e.position.x=Math.cos(e.userData.orbAngle)*e.userData.orbRadius,e.position.z=Math.sin(e.userData.orbAngle)*e.userData.orbRadius)}),this.state==="stagger"){const e=1+Math.sin(this.animTimer*20)*.1;this.mesh.scale.setScalar(this.typeDef.scale*e)}else if(this.state==="stare"){const e=1+Math.sin(this.animTimer*40)*.02;this.mesh.scale.setScalar(this.typeDef.scale*e)}else this.mesh.scale.setScalar(this.typeDef.scale)}canAttack(){return this.state==="attack"&&this.attackCooldown<=0&&this.alive}performAttack(){return this.attackCooldown=this.typeDef.category==="caster"?2.5:1.5,this.state="chase",this.damage}dispose(){this.scene.remove(this.mesh),this.mesh.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose&&e.material.dispose()})}}const qt=[{id:1,title:"覚醒",subtitle:"The Awakening",description:"Restless spirits stir in the ancient temple grounds.",waves:[{enemies:[{type:"shadow_crawler",count:3}]},{enemies:[{type:"shadow_crawler",count:4},{type:"hitodama",count:4}]},{enemies:[{type:"kodama_imp",count:6}]},{enemies:[{type:"shadow_crawler",count:3},{type:"kodama_imp",count:4}]}],boss:"boss_shinigami",scaling:1},{id:2,title:"徘徊",subtitle:"The Wandering",description:"Deeper spirits emerge from the mist.",waves:[{enemies:[{type:"wall_spider",count:4},{type:"hitodama",count:3}]},{enemies:[{type:"cursed_monk",count:2},{type:"kodama_imp",count:5}]},{enemies:[{type:"obake_lantern",count:3},{type:"shadow_crawler",count:4}]},{enemies:[{type:"wall_spider",count:3},{type:"onibi_flame",count:2}]},{enemies:[{type:"cursed_monk",count:3},{type:"hitodama",count:5}]}],boss:null,eliteWave:[{type:"kappa",count:2}],scaling:1.15},{id:3,title:"穢れ",subtitle:"The Corruption",description:"Dark energy seeps from the walls. The moss grows thick with malice.",waves:[{enemies:[{type:"armored_samurai",count:2},{type:"onibi_flame",count:3}]},{enemies:[{type:"phase_wraith",count:3},{type:"kodama_imp",count:4}]},{enemies:[{type:"stone_guardian",count:1},{type:"shadow_crawler",count:5}]},{enemies:[{type:"ghost_mage",count:2},{type:"wall_spider",count:4}]},{enemies:[{type:"armored_samurai",count:2},{type:"onibi_flame",count:3},{type:"hitodama",count:3}]}],boss:null,eliteWave:[{type:"gashadokuro",count:1},{type:"cursed_monk",count:2}],scaling:1.3},{id:4,title:"炎獄",subtitle:"The Inferno",description:"Flames consume the inner temple. Fire spirits awaken.",waves:[{enemies:[{type:"onibi_flame",count:4},{type:"cursed_monk",count:2}]},{enemies:[{type:"iron_oni",count:2},{type:"obake_lantern",count:3}]},{enemies:[{type:"armored_samurai",count:3},{type:"ghost_mage",count:2}]},{enemies:[{type:"jorougumo",count:2},{type:"phase_wraith",count:3}]},{enemies:[{type:"iron_oni",count:2},{type:"onibi_flame",count:4},{type:"kodama_imp",count:4}]}],boss:null,eliteWave:[{type:"tengu",count:2},{type:"iron_oni",count:1}],scaling:1.5},{id:5,title:"蜘蛛巣",subtitle:"The Web",description:"Spider demons have claimed these halls. Every step could be a trap.",waves:[{enemies:[{type:"jorougumo",count:3},{type:"wall_spider",count:5}]},{enemies:[{type:"yuki_onna",count:2},{type:"stone_guardian",count:2}]},{enemies:[{type:"doppelganger",count:2},{type:"ghost_mage",count:3}]},{enemies:[{type:"nurikabe",count:1},{type:"jorougumo",count:3},{type:"onibi_flame",count:3}]},{enemies:[{type:"nure_onna",count:1},{type:"phase_wraith",count:4},{type:"wall_spider",count:4}]}],boss:"boss_orochi",scaling:1.7},{id:6,title:"業火",subtitle:"Hellfire",description:"The boundary between the living and the dead begins to blur.",waves:[{enemies:[{type:"tengu",count:2},{type:"iron_oni",count:2},{type:"onibi_flame",count:3}]},{enemies:[{type:"gashadokuro",count:1},{type:"armored_samurai",count:3},{type:"ghost_mage",count:2}]},{enemies:[{type:"yuki_onna",count:3},{type:"doppelganger",count:2}]},{enemies:[{type:"nure_onna",count:2},{type:"jorougumo",count:2},{type:"phase_wraith",count:3}]},{enemies:[{type:"tengu",count:2},{type:"gashadokuro",count:1},{type:"stone_guardian",count:2}]}],boss:null,eliteWave:[{type:"gashadokuro",count:2},{type:"tengu",count:2}],scaling:2},{id:7,title:"黄泉",subtitle:"The Underworld",description:"You descend into Yomi. Reality fractures around you.",waves:[{enemies:[{type:"phase_wraith",count:5},{type:"doppelganger",count:3}]},{enemies:[{type:"gashadokuro",count:2},{type:"yuki_onna",count:3}]},{enemies:[{type:"iron_oni",count:3},{type:"nure_onna",count:2},{type:"ghost_mage",count:3}]},{enemies:[{type:"tengu",count:3},{type:"jorougumo",count:3}]},{enemies:[{type:"stone_guardian",count:3},{type:"gashadokuro",count:1},{type:"onibi_flame",count:5}]},{enemies:[{type:"doppelganger",count:3},{type:"phase_wraith",count:4},{type:"nurikabe",count:1}]}],boss:null,eliteWave:[{type:"nure_onna",count:2},{type:"gashadokuro",count:2}],scaling:2.5},{id:8,title:"深淵",subtitle:"The Abyss",description:"The void calls. Only the strongest survive its pull.",waves:[{enemies:[{type:"gashadokuro",count:2},{type:"tengu",count:3},{type:"ghost_mage",count:3}]},{enemies:[{type:"nure_onna",count:2},{type:"iron_oni",count:3},{type:"yuki_onna",count:2}]},{enemies:[{type:"doppelganger",count:4},{type:"phase_wraith",count:4}]},{enemies:[{type:"stone_guardian",count:2},{type:"gashadokuro",count:2},{type:"jorougumo",count:3}]},{enemies:[{type:"tengu",count:3},{type:"nure_onna",count:2},{type:"iron_oni",count:2},{type:"onibi_flame",count:4}]}],boss:null,eliteWave:[{type:"gashadokuro",count:3},{type:"tengu",count:3}],scaling:3},{id:9,title:"終焉",subtitle:"The End of Days",description:"The final guardians of Yomi stand between you and the Demon King.",waves:[{enemies:[{type:"gashadokuro",count:3},{type:"nure_onna",count:3},{type:"tengu",count:3}]},{enemies:[{type:"iron_oni",count:4},{type:"stone_guardian",count:3},{type:"yuki_onna",count:3}]},{enemies:[{type:"doppelganger",count:4},{type:"ghost_mage",count:4},{type:"jorougumo",count:3}]},{enemies:[{type:"gashadokuro",count:2},{type:"nurikabe",count:2},{type:"tengu",count:3},{type:"phase_wraith",count:5}]},{enemies:[{type:"nure_onna",count:3},{type:"gashadokuro",count:3},{type:"iron_oni",count:3},{type:"doppelganger",count:3}]}],boss:"boss_orochi",scaling:3.5},{id:10,title:"終響",subtitle:"The Final Echo",description:"Izanami, Goddess of Death, awaits in the heart of the Void.",waves:[{enemies:[{type:"gashadokuro",count:3},{type:"tengu",count:3},{type:"nure_onna",count:3},{type:"doppelganger",count:3}]},{enemies:[{type:"iron_oni",count:4},{type:"stone_guardian",count:3},{type:"yuki_onna",count:4},{type:"ghost_mage",count:4}]},{enemies:[{type:"gashadokuro",count:4},{type:"nure_onna",count:3},{type:"tengu",count:4},{type:"jorougumo",count:3}]}],boss:"boss_izanami",scaling:4}];class Rm{constructor(e){this.scene=e,this.currentChapter=0,this.currentWave=0,this.enemies=[],this.state="chapter_intro",this.stateTimer=0,this.spawnQueue=[],this.spawnTimer=0,this.spawnInterval=.4,this.totalKills=0,this.chapterKills=0,this.spawnPoints=[],this.arenaMin=new I(-40,0,-10),this.arenaMax=new I(40,0,80)}setSpawnPoints(e){this.spawnPoints=e}setArenaBounds(e){if(!e||e.length===0)return;let t=1/0,n=1/0,i=-1/0,a=-1/0;for(const r of e)t=Math.min(t,r.x),n=Math.min(n,r.z),i=Math.max(i,r.x+r.w),a=Math.max(a,r.z+r.h);this.arenaMin.set(t,0,n),this.arenaMax.set(i,0,a)}getChapterData(){return qt[this.currentChapter]||null}getChapterCount(){return qt.length}getState(){return{state:this.state,chapter:this.currentChapter+1,chapterTitle:qt[this.currentChapter]?.title||"",chapterSubtitle:qt[this.currentChapter]?.subtitle||"",wave:this.currentWave+1,totalWaves:this.getTotalWaves(),enemiesRemaining:this.enemies.filter(e=>e.alive).length,totalKills:this.totalKills}}getTotalWaves(){const e=qt[this.currentChapter];if(!e)return 0;let t=e.waves.length;return e.boss&&t++,e.eliteWave&&t++,t}startChapter(e){this.currentChapter=e,this.currentWave=0,this.chapterKills=0,this.state="chapter_intro",this.stateTimer=0,this.clearEnemies()}getScaling(){return qt[this.currentChapter]?.scaling||1}update(e,t){switch(this.stateTimer+=e,this.state){case"chapter_intro":this.stateTimer>4&&(this.state="wave_active",this.stateTimer=0,this.beginWave());break;case"wave_active":this.processSpawnQueue(e,t),this.updateEnemies(e,t),this.spawnQueue.length===0&&this.enemies.every(n=>!n.alive)&&(this.state="wave_clear",this.stateTimer=0);break;case"wave_clear":this.stateTimer>2&&this.advanceWave();break;case"shop":break;case"boss_intro":this.stateTimer>3&&(this.state="boss_active",this.stateTimer=0,this.spawnBoss());break;case"boss_active":this.processSpawnQueue(e,t),this.updateEnemies(e,t),this.enemies.every(n=>!n.alive)&&this.spawnQueue.length===0&&(this.state="chapter_complete",this.stateTimer=0);break}}advanceWave(){const e=qt[this.currentChapter];this.currentWave++,this.clearDeadEnemies();const t=e.waves.length,n=!!e.eliteWave,i=!!e.boss;this.currentWave<t?this.currentWave%2===0?(this.state="shop",this.stateTimer=0):(this.state="wave_active",this.stateTimer=0,this.beginWave()):this.currentWave===t&&n?(this.state="shop",this.stateTimer=0):this.currentWave===t+(n?1:0)&&n?(this.state="wave_active",this.stateTimer=0,this.beginEliteWave()):i?(this.state="boss_intro",this.stateTimer=0):(this.state="chapter_complete",this.stateTimer=0)}closeShop(){if(this.state!=="shop")return;const e=qt[this.currentChapter],t=e.waves.length;this.currentWave<t?(this.state="wave_active",this.stateTimer=0,this.beginWave()):e.eliteWave&&this.currentWave===t?(this.state="wave_active",this.stateTimer=0,this.beginEliteWave()):e.boss?(this.state="boss_intro",this.stateTimer=0):(this.state="chapter_complete",this.stateTimer=0)}advanceChapter(){if(this.state!=="chapter_complete")return;const e=this.currentChapter+1;e>=qt.length?this.state="game_complete":this.startChapter(e)}beginWave(){const t=qt[this.currentChapter].waves[this.currentWave];if(!t)return;this.spawnQueue=[];const n=this.getScaling();for(const i of t.enemies){const a=ra[i.type];if(a)for(let r=0;r<i.count;r++)this.spawnQueue.push({typeDef:a,scaling:n})}for(let i=this.spawnQueue.length-1;i>0;i--){const a=Math.floor(Math.random()*(i+1));[this.spawnQueue[i],this.spawnQueue[a]]=[this.spawnQueue[a],this.spawnQueue[i]]}this.spawnTimer=0}beginEliteWave(){const e=qt[this.currentChapter];if(!e.eliteWave)return;this.spawnQueue=[];const t=this.getScaling();for(const n of e.eliteWave){const i=ra[n.type];if(i)for(let a=0;a<n.count;a++)this.spawnQueue.push({typeDef:i,scaling:t})}this.spawnTimer=0}spawnBoss(){const e=qt[this.currentChapter];if(!e.boss)return;const t=ra[e.boss];if(!t)return;const n=this.spawnPoints.length>0?this.spawnPoints[Math.floor(Math.random()*this.spawnPoints.length)].clone():new I(0,0,30),i=this.getScaling(),a=this.createScaledEnemy(t,n,i);a.isBoss=!0,this.enemies.push(a)}createScaledEnemy(e,t,n){const i={...e};i.hp=Math.round(e.hp*n),i.damage=Math.round(e.damage*n),i.xp=Math.round(e.xp*n);const a=new Cm(this.scene,i,t);return a.maxHp=i.hp,a.hp=i.hp,a}processSpawnQueue(e,t){if(this.spawnQueue.length!==0)for(this.spawnTimer+=e;this.spawnTimer>=this.spawnInterval&&this.spawnQueue.length>0;){this.spawnTimer-=this.spawnInterval;const n=this.spawnQueue.shift(),i=this.getSpawnPosition(t),a=this.createScaledEnemy(n.typeDef,i,n.scaling);this.enemies.push(a)}}getSpawnPosition(e){if(this.spawnPoints.length>0){const t=this.spawnPoints.filter(n=>n.distanceTo(e)>10);if(t.length>0){const n=t[Math.floor(Math.random()*t.length)].clone();return n.x+=(Math.random()-.5)*6,n.z+=(Math.random()-.5)*6,n}}for(let t=0;t<10;t++){const n=Math.floor(Math.random()*4);let i,a;const r=this.arenaMax.x-this.arenaMin.x,o=this.arenaMax.z-this.arenaMin.z;switch(n){case 0:i=this.arenaMin.x+Math.random()*4,a=this.arenaMin.z+Math.random()*o;break;case 1:i=this.arenaMax.x-Math.random()*4,a=this.arenaMin.z+Math.random()*o;break;case 2:a=this.arenaMin.z+Math.random()*4,i=this.arenaMin.x+Math.random()*r;break;case 3:a=this.arenaMax.z-Math.random()*4,i=this.arenaMin.x+Math.random()*r;break}const l=new I(i,0,a);if(l.distanceTo(e)>8)return l}return new I(this.arenaMax.x-2,0,this.arenaMin.z+10)}updateEnemies(e,t){for(const n of this.enemies)n.update(e,t)}getAliveEnemies(){return this.enemies.filter(e=>e.alive)}getBoss(){return this.enemies.find(e=>e.isBoss&&e.alive)||null}onEnemyKilled(){this.totalKills++,this.chapterKills++}clearDeadEnemies(){for(let e=this.enemies.length-1;e>=0;e--)this.enemies[e].alive||(this.enemies[e].dispose(),this.enemies.splice(e,1))}clearEnemies(){for(const e of this.enemies)e.dispose();this.enemies=[],this.spawnQueue=[]}}const Lo=[{id:"soul_shard",name:"Soul Shard",rarity:"common",value:10,description:"A fragment of spiritual energy"},{id:"cursed_bone",name:"Cursed Bone",rarity:"common",value:15,description:"Bone infused with malice"},{id:"spirit_silk",name:"Spirit Silk",rarity:"uncommon",value:30,description:"Ethereal thread from beyond"},{id:"oni_horn",name:"Oni Horn",rarity:"uncommon",value:40,description:"Horn of a defeated demon"},{id:"dragon_scale",name:"Dragon Scale",rarity:"rare",value:80,description:"Iridescent scale of power"},{id:"void_crystal",name:"Void Crystal",rarity:"rare",value:100,description:"Condensed nothingness"},{id:"divine_magatama",name:"Divine Magatama",rarity:"legendary",value:250,description:"Sacred jewel of the gods"}],Pm={common:8947848,uncommon:3385907,rare:3368652,legendary:13408512},hs=[{id:"health_charm",name:"Health Charm",cost:50,effect:"heal",value:30,description:"Restores 30 HP"},{id:"mana_incense",name:"Mana Incense",cost:40,effect:"mana",value:40,description:"Restores 40 MP"},{id:"barrier_talisman",name:"Barrier Talisman",cost:80,effect:"shield",value:20,description:"Temporary shield"},{id:"speed_sake",name:"Speed Sake",cost:60,effect:"speed",value:5,description:"5s speed boost"}];class Dm{constructor(e){this.scene=e,this.droppedItems=[],this.inventory={fragments:0,artifacts:{},consumables:{}},this.pickupRange=2.5,hs.forEach(t=>{this.inventory.consumables[t.id]=0})}spawnLoot(e,t,n){const i=Math.floor(n*(.5+Math.random()*.5));if(this.spawnDrop(e.clone(),"fragments",i),Math.random()<t){const a=this.rollRarity(t),r=Lo.filter(c=>c.rarity===a),o=r[Math.floor(Math.random()*r.length)],l=e.clone();l.x+=(Math.random()-.5)*1,l.z+=(Math.random()-.5)*1,this.spawnDrop(l,"artifact",o)}}rollRarity(e){const t=Math.random();return t<.03*e?"legendary":t<.12*e?"rare":t<.35*e?"uncommon":"common"}spawnDrop(e,t,n){const i=t==="fragments"?6737151:Pm[n.rarity]||16777215,a=t==="fragments"?new Ss(.12,0):new Ss(.18,1),r=new mr({color:i,transparent:!0,opacity:.9}),o=new he(a,r);o.position.copy(e),o.position.y=.5,this.scene.add(o),this.droppedItems.push({mesh:o,type:t,data:n,age:0,lifetime:30})}update(e,t){for(let n=this.droppedItems.length-1;n>=0;n--){const i=this.droppedItems[n];i.age+=e,i.mesh.rotation.y+=e*2,i.mesh.position.y=.5+Math.sin(i.age*3)*.15;const a=t.distanceTo(i.mesh.position);if(a<this.pickupRange){const r=t.clone().sub(i.mesh.position).normalize();if(i.mesh.position.add(r.multiplyScalar(e*8)),a<.8){this.collectItem(i),this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.droppedItems.splice(n,1);continue}}i.age>i.lifetime-3&&(i.mesh.material.opacity=Math.max(0,(i.lifetime-i.age)/3)),i.age>=i.lifetime&&(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.droppedItems.splice(n,1))}}collectItem(e){if(e.type==="fragments")this.inventory.fragments+=e.data;else if(e.type==="artifact"){const t=e.data.id;this.inventory.artifacts[t]=(this.inventory.artifacts[t]||0)+1}}buyConsumable(e){const t=hs.find(n=>n.id===e);return!t||this.inventory.fragments<t.cost?!1:(this.inventory.fragments-=t.cost,this.inventory.consumables[t.id]++,!0)}useConsumable(e){return(this.inventory.consumables[e]||0)<=0?null:(this.inventory.consumables[e]--,hs.find(t=>t.id===e))}getConsumables(){return hs}getArtifacts(){return Lo}getInventory(){return this.inventory}}const Im=[{id:"earth_dmg",element:"earth",stat:"damage",cost:100,artifact:"cursed_bone",artCount:2,increment:.15,label:"Earth Damage"},{id:"earth_cd",element:"earth",stat:"cooldownMult",cost:120,artifact:"soul_shard",artCount:3,increment:-.1,label:"Earth Cooldown"},{id:"water_dmg",element:"water",stat:"damage",cost:100,artifact:"spirit_silk",artCount:1,increment:.15,label:"Water Damage"},{id:"water_range",element:"water",stat:"range",cost:80,artifact:"soul_shard",artCount:2,increment:.2,label:"Water Range"},{id:"fire_dmg",element:"fire",stat:"damage",cost:150,artifact:"oni_horn",artCount:1,increment:.2,label:"Fire Damage"},{id:"fire_range",element:"fire",stat:"range",cost:130,artifact:"cursed_bone",artCount:3,increment:.15,label:"Fire Range"},{id:"wind_dmg",element:"wind",stat:"damage",cost:100,artifact:"spirit_silk",artCount:1,increment:.15,label:"Wind Damage"},{id:"wind_cd",element:"wind",stat:"cooldownMult",cost:90,artifact:"soul_shard",artCount:2,increment:-.08,label:"Wind Speed"},{id:"void_dmg",element:"void_",stat:"damage",cost:200,artifact:"void_crystal",artCount:1,increment:.2,label:"Void Damage"},{id:"void_range",element:"void_",stat:"range",cost:180,artifact:"dragon_scale",artCount:1,increment:.2,label:"Void Range"},{id:"unlock_fire",element:"fire",stat:"unlock",cost:300,artifact:"oni_horn",artCount:2,increment:0,label:"Unlock Fire"},{id:"unlock_wind",element:"wind",stat:"unlock",cost:250,artifact:"spirit_silk",artCount:3,increment:0,label:"Unlock Wind"},{id:"unlock_void",element:"void_",stat:"unlock",cost:500,artifact:"void_crystal",artCount:2,increment:0,label:"Unlock Void"}];function Lm(){return Im}function Uo(s,e){return!(e.fragments<s.cost||s.artifact&&(e.artifacts[s.artifact]||0)<s.artCount)}function Um(s,e,t){e.fragments-=s.cost,s.artifact&&(e.artifacts[s.artifact]-=s.artCount),s.stat==="unlock"?t.unlockElement(s.element):t.upgradeStat(s.element,s.stat,s.increment)}const Pi=[{id:"silent_step",name:"Silent Step",branch:"movement",tier:1,cost:50,description:"Reduce noise by 30%",effect:{noiseReduction:.3}},{id:"quick_dash",name:"Quick Dash",branch:"movement",tier:2,cost:120,description:"Shift+direction to dash",effect:{dashUnlock:!0}},{id:"phantom_step",name:"Phantom Step",branch:"movement",tier:3,cost:250,description:"+30% movement speed",effect:{speedBonus:.3}},{id:"rapid_fire",name:"Rapid Fire",branch:"combat",tier:1,cost:60,description:"-15% cooldown on all elements",effect:{cooldownReduction:.15}},{id:"piercing",name:"Piercing Shots",branch:"combat",tier:2,cost:140,description:"Projectiles pierce 1 extra target",effect:{pierce:1}},{id:"elemental_surge",name:"Elemental Surge",branch:"combat",tier:3,cost:300,description:"+25% damage to all elements",effect:{damageBonus:.25}},{id:"auto_heal",name:"Auto-Heal",branch:"survival",tier:1,cost:50,description:"+2 HP/s when out of combat",effect:{healRate:2}},{id:"mana_surge",name:"Mana Surge",branch:"survival",tier:2,cost:120,description:"+50% mana regen rate",effect:{manaRegenBonus:.5}},{id:"iron_will",name:"Iron Will",branch:"survival",tier:3,cost:250,description:"-20% damage taken",effect:{damageReduction:.2}},{id:"critical_strike",name:"Critical Strike",branch:"mastery",tier:1,cost:75,description:"10% chance for 2x damage",effect:{critChance:.1,critMulti:2}},{id:"soul_siphon",name:"Soul Siphon",branch:"mastery",tier:2,cost:150,description:"Kills restore 5 HP",effect:{lifeOnKill:5}},{id:"transcendence",name:"Transcendence",branch:"mastery",tier:3,cost:350,description:"All elements unlocked permanently",effect:{unlockAll:!0}}];class Nm{constructor(){this.karma=0,this.totalKarma=0,this.unlocked=new Set}addKarma(e){this.karma+=e,this.totalKarma+=e}canUnlock(e){const t=Pi.find(n=>n.id===e);return!(!t||this.unlocked.has(e)||this.karma<t.cost||t.tier>1&&!Pi.filter(i=>i.branch===t.branch&&i.tier===t.tier-1).some(i=>this.unlocked.has(i.id)))}unlock(e){const t=Pi.find(n=>n.id===e);return!t||!this.canUnlock(e)?!1:(this.karma-=t.cost,this.unlocked.add(e),!0)}has(e){return this.unlocked.has(e)}getEffects(){const e={};for(const t of this.unlocked){const n=Pi.find(i=>i.id===t);if(n)for(const[i,a]of Object.entries(n.effect))typeof a=="boolean"?e[i]=!0:e[i]=(e[i]||0)+a}return e}getSkills(){return Pi}toJSON(){return{karma:this.karma,totalKarma:this.totalKarma,unlocked:[...this.unlocked]}}fromJSON(e){e&&(this.karma=e.karma||0,this.totalKarma=e.totalKarma||0,this.unlocked=new Set(e.unlocked||[]))}}const Fm={weapon:{common:["Old Talisman","Worn Ofuda","Cracked Bell","Rusty Gohei"],uncommon:["Spirit Ofuda","Moon Bell","Jade Talisman","Iron Gohei"],rare:["Blessed Ofuda","Thunder Bell","Dragon Talisman","Sacred Gohei"],legendary:["Divine Artifact","Celestial Bell","Kusanagi Fragment","Amaterasu Seal"]},amulet:{common:["Wooden Magatama","Clay Bead","Hemp Cord"],uncommon:["Jade Magatama","Spirit Bead","Silver Cord"],rare:["Obsidian Magatama","Dragon Bead","Gold Cord"],legendary:["Yasakani Magatama","Star Bead","Divine Cord"]},ring:{common:["Stone Ring","Bone Band","Copper Circle"],uncommon:["Iron Ring","Spirit Band","Silver Circle"],rare:["Dragon Ring","Ghost Band","Gold Circle"],legendary:["Ring of Izanagi","Void Band","Celestial Circle"]}},No=[{id:"fire_dmg",label:"+{v}% Fire Damage",min:3,max:15},{id:"water_dmg",label:"+{v}% Water Damage",min:3,max:15},{id:"earth_dmg",label:"+{v}% Earth Damage",min:3,max:15},{id:"wind_dmg",label:"+{v}% Wind Damage",min:3,max:15},{id:"void_dmg",label:"+{v}% Void Damage",min:3,max:15},{id:"all_dmg",label:"+{v}% All Damage",min:2,max:8},{id:"cooldown",label:"-{v}% Cooldown",min:3,max:12},{id:"max_hp",label:"+{v} Max HP",min:5,max:30},{id:"max_mp",label:"+{v} Max MP",min:5,max:25},{id:"hp_regen",label:"+{v} HP/s Regen",min:1,max:5},{id:"mp_regen",label:"+{v} MP/s Regen",min:1,max:4},{id:"move_speed",label:"+{v}% Move Speed",min:3,max:10},{id:"loot_chance",label:"+{v}% Loot Chance",min:5,max:20},{id:"noise_reduce",label:"-{v}% Noise",min:5,max:20},{id:"crit_chance",label:"+{v}% Crit Chance",min:2,max:8}],Om={common:1,uncommon:2,rare:3,legendary:4},Bm={common:"#888",uncommon:"#3a3",rare:"#36c",legendary:"#c90"};function km(s,e,t){const n=Fm[s][e],i=n[Math.floor(Math.random()*n.length)],a=Om[e],r=[],o=new Set;for(let l=0;l<a;l++){let c;do c=No[Math.floor(Math.random()*No.length)];while(o.has(c.id));o.add(c.id);const h=1+t*.12,u=Math.round((c.min+Math.random()*(c.max-c.min))*h);r.push({id:c.id,label:c.label.replace("{v}",u),value:u})}return{name:i,slot:s,rarity:e,stats:r,chapter:t,id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)}}function zm(s,e){if(Math.random()>e*.3)return null;const t=["weapon","amulet","ring"][Math.floor(Math.random()*3)],n=Math.random();let i;return n<.02*e?i="legendary":n<.08*e?i="rare":n<.25*e?i="uncommon":i="common",km(t,i,s)}function Vm(s){const e={};for(const t of["weapon","amulet","ring"]){const n=s[t];if(n)for(const i of n.stats)e[i.id]=(e[i.id]||0)+i.value}return e}function Fo(s){return Bm[s]||"#888"}function Gm(){return["weapon","amulet","ring"]}const us="zankyo_save_v1";class Hn{static save(e){try{const t={version:1,timestamp:Date.now(),chapter:e.chapter,hp:e.hp,maxHp:e.maxHp,mana:e.mana,maxMana:e.maxMana,inventory:e.inventory,equipped:e.equipped,equipmentBag:e.equipmentBag,skills:e.skills,combatElements:e.combatElements,combatStats:e.combatStats,totalKills:e.totalKills,playTime:e.playTime};return localStorage.setItem(us,JSON.stringify(t)),!0}catch(t){return console.warn("Save failed:",t),!1}}static load(){try{const e=localStorage.getItem(us);if(!e)return null;const t=JSON.parse(e);return t.version!==1?null:t}catch(e){return console.warn("Load failed:",e),null}}static hasSave(){return localStorage.getItem(us)!==null}static deleteSave(){localStorage.removeItem(us)}static getSaveInfo(){const e=Hn.load();return e?{chapter:e.chapter,playTime:e.playTime,totalKills:e.totalKills,date:new Date(e.timestamp).toLocaleDateString()}:null}}const Hm={en:{pulse:"F — FLASHLIGHT",heal:"Q — HEAL",manaKey:"R — MANA",flashlightOn:"FLASHLIGHT ON",flashlightOff:"FLASHLIGHT OFF",saved:"SAVED",objective:"Current Objective",clearWave:"Clear Wave",defeatBoss:"Defeat the Boss",findKey:"Find the Key",gameOver:"YOU DIED",respawnMsg:"Loading last save point...",controls:"WASD — Move | Shift — Sprint | Mouse — Look",controlsMore:"F — Flashlight | K — Skills | M — Map | Tab — Shop",settingsTitle:"SETTINGS & HELP",howToPlay:"HOW TO PLAY",language:"Language",close:"CLOSE",saveShrine:"PRESS E — SAVE AT SHRINE",invincible:"INVINCIBLE"},jp:{pulse:"F — 懐中電灯",heal:"Q — 回復",manaKey:"R — マナ",flashlightOn:"懐中電灯 ON",flashlightOff:"懐中電灯 OFF",saved:"セーブ完了",objective:"現在の目標",clearWave:"ウェーブクリア",defeatBoss:"ボスを倒せ",findKey:"鍵を探せ",gameOver:"死亡",respawnMsg:"最後のセーブポイントから再開...",controls:"WASD — 移動 | Shift — ダッシュ | マウス — 視点",controlsMore:"F — 懐中電灯 | K — スキル | M — マップ | Tab — ショップ",settingsTitle:"設定 & ヘルプ",howToPlay:"遊び方",language:"言語",close:"閉じる",saveShrine:"E — 神社でセーブ",invincible:"無敵"}};class Wm{constructor(){this.renderer=null,this.camera=null,this.input=null,this.player=null,this.scene=null,this.audio=null,this.postProcessing=null,this.combat=null,this.waveManager=null,this.loot=null,this.skillTree=null,this.dungeon=null,this.running=!1,this.clock=new oh,this.hp=100,this.maxHp=100,this.mana=100,this.maxMana=100,this.manaRegen=8,this.fearLevel=0,this.gameOver=!1,this.gameWon=!1,this.shopOpen=!1,this.mapOpen=!1,this.settingsOpen=!1,this.playTime=0,this.equipped={weapon:null,amulet:null,ring:null},this.equipmentBag=[],this.footstepTimer=0,this.heartbeatTimer=0,this.ghostPresenceTimer=0,this.saveIndicatorTimer=0,this.flashlightOn=!0,this.flashlight=null,this.flashlightArm=null,this.ambientLight=null,this.invincibleTimer=0,this.invincibleDuration=1,this.nearShrine=!1,this.lastSaveData=null,this.dungeonData=null,this.minimapCanvas=null,this.minimapCtx=null,this.lang="en",this.jumpscareTimer=0,this.allMaterials=[]}t(e){return Hm[this.lang][e]||e}async init(){this.scene=new hl,this.scene.background=new ze(131588),this.scene.fog=new gr(131588,.012),this.renderer=new am,this.camera=new rm,this.input=new om,this.player=new lm(this.camera,this.input),this.audio=new _m,await this.audio.init(),this.combat=new wm(this.scene),this.waveManager=new Rm(this.scene),this.loot=new Dm(this.scene),this.skillTree=new Nm,this.dungeon=new gm(this.scene),this.ambientLight=new ah(1710638,.4),this.scene.add(this.ambientLight),this.flashlight=new ih(16772829,6,30,Math.PI/5,.5,1.5),this.flashlight.position.set(.3,-.2,0),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(512,512),this.flashlight.target=new yt,this.camera.threeCamera.add(this.flashlight),this.camera.threeCamera.add(this.flashlight.target),this.flashlight.target.position.set(0,0,-1),this.createFlashlightModel(),this.scene.add(this.camera.threeCamera),this.postProcessing=new vm(this.renderer.threeRenderer,this.scene,this.camera.threeCamera),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCanvas&&(this.minimapCtx=this.minimapCanvas.getContext("2d")),this.buildElementBar(),this.setupKeyBindings(),this.setupUIEvents(),this.renderer.domElement.addEventListener("click",()=>{this.running&&!this.gameOver&&!this.gameWon&&!this.shopOpen&&!this.mapOpen&&!this.settingsOpen&&this.input.requestPointerLock(this.renderer.domElement)}),Hn.hasSave()&&this.showContinuePrompt()}createFlashlightModel(){const e=new Rt,t=new Ht({color:13935988,roughness:.8}),n=new he(new pt(.04,.05,.5,8),t);n.rotation.x=Math.PI/2.5,n.rotation.z=-.3,n.position.set(0,-.12,-.25),e.add(n);const i=new he(new Mt(.05,6,6),t);i.position.set(0,-.04,-.45),e.add(i);const a=new Ht({color:2236962,roughness:.3,metalness:.7}),r=new he(new pt(.025,.03,.25,8),a);r.rotation.x=Math.PI/2,r.position.set(0,0,-.55),e.add(r);const o=new Ht({color:16772812,emissive:16764040,emissiveIntensity:2}),l=new he(new vr(.028,8),o);l.position.set(0,0,-.68),e.add(l),this.flashlightLensMat=o,e.position.set(.25,-.22,-.3),this.camera.threeCamera.add(e),this.flashlightArm=e}showContinuePrompt(){const e=Hn.getSaveInfo();if(!e)return;const t=document.getElementById("continue-btn");t&&(t.textContent=`CONTINUE (Chapter ${e.chapter})`,t.style.display="block")}loadSave(){const e=Hn.load();if(!e)return!1;if(this.hp=e.hp||100,this.maxHp=e.maxHp||100,this.mana=e.mana||100,this.maxMana=e.maxMana||100,this.playTime=e.playTime||0,e.inventory){const t=this.loot.getInventory();t.fragments=e.inventory.fragments||0,t.artifacts=e.inventory.artifacts||{},t.consumables=e.inventory.consumables||{}}if(e.equipped&&(this.equipped=e.equipped),e.equipmentBag&&(this.equipmentBag=e.equipmentBag),e.skills&&this.skillTree.fromJSON(e.skills),e.combatElements)for(const[t,n]of Object.entries(e.combatElements))this.combat.elements[t]&&(this.combat.elements[t].unlocked=n.unlocked);if(e.combatStats)for(const[t,n]of Object.entries(e.combatStats))this.combat.stats[t]&&Object.assign(this.combat.stats[t],n);return e.totalKills&&(this.waveManager.totalKills=e.totalKills),e.chapter||1}saveGame(){const e=this.loot.getInventory(),t={chapter:this.waveManager.currentChapter+1,hp:this.hp,maxHp:this.maxHp,mana:this.mana,maxMana:this.maxMana,inventory:e,equipped:this.equipped,equipmentBag:this.equipmentBag,skills:this.skillTree.toJSON(),combatElements:this.combat.elements,combatStats:this.combat.stats,totalKills:this.waveManager.totalKills,playTime:this.playTime};Hn.save(t),this.lastSaveData=JSON.parse(JSON.stringify(t)),this.saveIndicatorTimer=2}setupKeyBindings(){window.addEventListener("keydown",e=>{if(!(this.gameOver||this.gameWon)){if(this.mapOpen&&(e.key==="m"||e.key==="M"||e.key==="Escape")){this.closeMap();return}if(this.settingsOpen&&(e.key==="Escape"||e.key==="h"||e.key==="H")){this.closeSettings();return}if(this.shopOpen){(e.key==="Tab"||e.key==="Escape"||e.key==="k"||e.key==="K")&&(e.preventDefault(),this.closeShop());return}(e.key==="f"||e.key==="F")&&this.toggleFlashlight(),(e.key==="m"||e.key==="M")&&this.openMap(),(e.key==="h"||e.key==="H")&&this.openSettings(),(e.key==="k"||e.key==="K")&&this.openShop(),e.key>="1"&&e.key<="5"&&this.combat.selectElement(e.key)&&this.updateElementBar(),(e.key==="q"||e.key==="Q")&&this.useConsumable("health_charm"),(e.key==="r"||e.key==="R")&&this.useConsumable("mana_incense"),e.key==="Tab"&&(e.preventDefault(),this.waveManager.state==="shop"&&this.openShop())}})}setupUIEvents(){document.getElementById("shop-close")?.addEventListener("click",()=>this.closeShop()),document.getElementById("next-chapter-btn")?.addEventListener("click",()=>this.advanceChapter()),document.getElementById("map-close-btn")?.addEventListener("click",()=>this.closeMap()),document.getElementById("settings-close-btn")?.addEventListener("click",()=>this.closeSettings()),document.getElementById("lang-toggle")?.addEventListener("click",()=>{this.lang=this.lang==="en"?"jp":"en",document.getElementById("lang-toggle").textContent=this.lang==="en"?"日本語":"English",this.updateSettingsContent()}),document.getElementById("respawn-btn")?.addEventListener("click",()=>this.respawnFromSave())}toggleFlashlight(){this.flashlightOn=!this.flashlightOn,this.flashlight.visible=this.flashlightOn,this.flashlightLensMat&&(this.flashlightLensMat.emissiveIntensity=this.flashlightOn?2:0)}openMap(){this.mapOpen=!0,document.exitPointerLock(),document.getElementById("map-overlay").style.display="flex",this.drawFullMap()}closeMap(){this.mapOpen=!1,document.getElementById("map-overlay").style.display="none",this.running&&!this.shopOpen&&!this.settingsOpen&&this.input.requestPointerLock(this.renderer.domElement)}openSettings(){this.settingsOpen=!0,document.exitPointerLock(),document.getElementById("settings-overlay").style.display="flex",this.updateSettingsContent()}closeSettings(){this.settingsOpen=!1,document.getElementById("settings-overlay").style.display="none",this.running&&!this.shopOpen&&!this.mapOpen&&this.input.requestPointerLock(this.renderer.domElement)}updateSettingsContent(){const e=document.getElementById("settings-content");e&&(e.innerHTML=`
      <h3>${this.t("howToPlay")}</h3>
      <div class="help-section">
        <p>${this.t("controls")}</p>
        <p>${this.t("controlsMore")}</p>
        <p>1-5 — Element Select | Click — Cast | E — Interact</p>
      </div>
      <h3>${this.t("language")}</h3>
      <button id="lang-toggle" class="lang-btn">${this.lang==="en"?"日本語":"English"}</button>
    `,document.getElementById("lang-toggle")?.addEventListener("click",()=>{this.lang=this.lang==="en"?"jp":"en",this.updateSettingsContent()}))}generateDungeon(e){this.dungeonData=this.dungeon.generate(e),this.player.setColliders(this.dungeonData.colliders),this.allMaterials=[...this.dungeonData.materials],this.player.position.copy(this.dungeonData.playerSpawn);const t=this.dungeonData.biome;this.scene.fog.color.set(t.fogColor),this.scene.fog.density=t.fogDensity,this.ambientLight.color.set(t.ambientColor),this.ambientLight.intensity=t.ambientIntensity,this.waveManager.setSpawnPoints(this.dungeonData.spawnPoints),this.waveManager.setArenaBounds(this.dungeonData.rooms)}start(e){this.running=!0,document.getElementById("hud").classList.add("active"),this.input.requestPointerLock(this.renderer.domElement),this.audio.startAmbientDrone(),this.clock.start();const t=e||1;this.generateDungeon(t),this.waveManager.startChapter(t-1),this.applySkillEffects(),this.applyEquipmentEffects(),this.buildElementBar(),this.saveGame(),this.loop()}loop(){if(!this.running)return;requestAnimationFrame(()=>this.loop());const e=Math.min(this.clock.getDelta(),.1),t=this.clock.getElapsedTime();this.gameOver||this.gameWon||(this.playTime+=e,this.update(e,t),this.render())}update(e,t){const n=this.player.position.clone();this.player.update(e),this.camera.update(e,this.input.isMoving,this.fearLevel);const i=this.camera.threeCamera,a=new I(0,0,-1).applyQuaternion(i.quaternion),r=new I(0,1,0).applyQuaternion(i.quaternion);if(this.audio.updateListener(i.position,a,r),this.mana=Math.min(this.maxMana,this.mana+this.manaRegen*e),this.invincibleTimer>0&&(this.invincibleTimer-=e),this.dungeon&&this.dungeon.updateCandles(e,t),this.checkShrineProximity(n),this.nearShrine&&this.input.consumeInteract()&&(this.saveGame(),this.audio.playCollect()),this.input.mouseDown&&this.combat.canCast()){const f=this.combat.getManaCost();if(this.mana>=f){this.mana-=f;const p=new I(0,0,-1).applyQuaternion(i.quaternion);this.combat.cast(n,p)}}const o=this.waveManager.state;this.waveManager.update(e,n);const l=this.waveManager.getAliveEnemies(),c=i.position.clone(),h=a.clone();for(const f of l){f.update(e,n,c,h);const p=f.position.distanceTo(n);f.shouldJumpscare(p)&&this.triggerJumpscare(f)}this.combat.update(e,l),this.processEnemyDeaths(l),this.processEnemyAttacks(l,n),this.loot.update(e,n),this.updateFear(e,l,n);const u=this.skillTree.getEffects();this.fearLevel<.1&&(this.hp=Math.min(this.maxHp,this.hp+(2+(u.healRate||0))*e)),this.handleWaveState(o),this.updateHUD(),this.updateMinimap(),this.input.isMoving&&(this.footstepTimer+=e,this.footstepTimer>=(this.input.sprint?.3:.5)&&(this.footstepTimer=0,this.audio.playFootstep())),this.fearLevel>.4&&(this.heartbeatTimer+=e,this.heartbeatTimer>=Math.max(.4,1.2-this.fearLevel)&&(this.heartbeatTimer=0,this.audio.playHeartbeat(this.fearLevel))),this.updateEnemyAudio(e,l,n),this.postProcessing&&this.postProcessing.setFear(this.fearLevel),this.jumpscareTimer>0&&(this.jumpscareTimer-=e,this.jumpscareTimer<=0&&(document.getElementById("jumpscare-overlay").style.display="none")),this.saveIndicatorTimer>0&&(this.saveIndicatorTimer-=e),this.hp<=0&&this.triggerGameOver()}checkShrineProximity(e){if(this.nearShrine=!1,!this.dungeonData||!this.dungeonData.saveShrines)return;for(const n of this.dungeonData.saveShrines)if(e.distanceTo(n.position)<3){this.nearShrine=!0;break}const t=document.getElementById("shrine-prompt");t&&(t.style.display=this.nearShrine?"block":"none",t.textContent=this.t("saveShrine"))}triggerJumpscare(e){e.triggerJumpscare(),this.audio.playJumpScare(),this.jumpscareTimer=.8;const t=document.getElementById("jumpscare-overlay");t&&(t.style.display="flex"),this.postProcessing&&this.postProcessing.triggerPulseFlash()}processEnemyDeaths(){const e=this.skillTree.getEffects();for(const t of this.waveManager.enemies)if(!t.alive&&!t._deathProcessed){t._deathProcessed=!0,this.waveManager.onEnemyKilled(),this.loot.spawnLoot(t.position,t.lootChance,t.xpValue);const n=zm(this.waveManager.currentChapter+1,t.lootChance);n&&(this.equipmentBag.push(n),this.addKillFeed(`[${n.rarity}] ${n.name}`)),this.skillTree.addKarma(Math.round(t.xpValue*.5)),e.lifeOnKill&&(this.hp=Math.min(this.maxHp,this.hp+e.lifeOnKill)),this.addKillFeed(t.typeDef.name),setTimeout(()=>t.dispose(),500)}this.waveManager.enemies=this.waveManager.enemies.filter(t=>t.alive||!t._deathProcessed||t.mesh.parent)}processEnemyAttacks(e,t){const i=this.skillTree.getEffects().damageReduction||0;for(const a of e)if(a.canAttack())if(a.position.distanceTo(t)<a.attackRange+.5){const o=a.performAttack()*(1-i);this.takeDamage(o)}else a.state="chase"}updateFear(e,t,n){let i=1/0;for(const r of t){const o=r.position.distanceTo(n);o<i&&(i=o)}i<8?this.fearLevel=Math.min(1,this.fearLevel+(1-i/8)*e*2):this.fearLevel=Math.max(0,this.fearLevel-e*.3);const a=document.getElementById("fear-overlay");if(a){const r=50-this.fearLevel*20;a.style.background=`radial-gradient(ellipse at center, transparent ${r}%, rgba(0,0,0,${.8+this.fearLevel*.15}) 100%)`}}updateEnemyAudio(e,t,n){let i=1/0,a=null;for(const r of t){const o=r.position.distanceTo(n);o<i&&(i=o,a=r)}i<15&&a&&(this.ghostPresenceTimer+=e,this.ghostPresenceTimer>(i<5?1.5:3)&&(this.ghostPresenceTimer=0,this.audio.playGhostPresence3D(a.position,1-i/15),Math.random()>.5&&i<8&&this.audio.playGhostWhisper3D(a.position)))}handleWaveState(e){const t=this.waveManager.state,n=document.getElementById("chapter-overlay"),i=document.getElementById("boss-hp-container"),a=document.getElementById("chapter-complete-overlay");if(t==="chapter_intro"){const r=this.waveManager.getChapterData();r&&(n.querySelector(".chapter-number").textContent=`CHAPTER ${r.id}`,n.querySelector(".chapter-title").textContent=r.title,n.querySelector(".chapter-subtitle").textContent=r.subtitle,n.querySelector(".chapter-desc").textContent=r.description+`
— `+cm(xl(r.id)).name+" —",n.style.display="flex")}else t==="boss_intro"?(n.querySelector(".chapter-number").textContent="BOSS",n.querySelector(".chapter-title").textContent="",n.querySelector(".chapter-subtitle").textContent="Prepare yourself",n.querySelector(".chapter-desc").textContent="",n.style.display="flex"):n.style.display="none";if(t==="shop"&&e!=="shop"&&!this.shopOpen&&this.openShop(),t==="boss_active"){const r=this.waveManager.getBoss();r&&(i.style.display="block",document.getElementById("boss-name").textContent=r.typeDef.name,document.getElementById("boss-hp-fill").style.width=r.hp/r.maxHp*100+"%")}else i.style.display="none";if(t==="chapter_complete"){const r=this.waveManager.getState();document.getElementById("chapter-stats").innerHTML=`ENEMIES DEFEATED: ${r.totalKills}<br>KARMA: ${this.skillTree.karma}<br>FRAGMENTS: ${this.loot.getInventory().fragments}`,a.style.display="flex",document.exitPointerLock(),this.saveGame()}else a.style.display="none";t==="game_complete"&&!this.gameWon&&this.triggerWin()}takeDamage(e){if(this.invincibleTimer>0)return;this.hp=Math.max(0,this.hp-e),this.invincibleTimer=this.invincibleDuration;const t=document.getElementById("damage-flash");t.style.background="radial-gradient(ellipse at center, rgba(120,0,0,0.6) 0%, rgba(180,0,0,0.8) 100%)",t.style.opacity="1",setTimeout(()=>{t.style.opacity="0"},300),this.audio.playPainGasp()}useConsumable(e){const t=this.loot.useConsumable(e);t&&(t.effect==="heal"?this.hp=Math.min(this.maxHp,this.hp+t.value):t.effect==="mana"?this.mana=Math.min(this.maxMana,this.mana+t.value):t.effect==="shield"?this.hp=Math.min(this.maxHp+20,this.hp+t.value):t.effect==="speed"&&(this.player.moveSpeed=5,setTimeout(()=>{this.player.moveSpeed=2.5},t.value*1e3)))}applySkillEffects(){const e=this.skillTree.getEffects();if(e.speedBonus&&(this.player.moveSpeed=2.5*(1+e.speedBonus)),e.manaRegenBonus&&(this.manaRegen=8*(1+e.manaRegenBonus)),e.cooldownReduction)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].cooldownMult=Math.max(.3,this.combat.stats[t].cooldownMult-e.cooldownReduction);if(e.damageBonus)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].damage+=e.damageBonus;if(e.unlockAll)for(const t of Object.keys(this.combat.elements))this.combat.elements[t].unlocked=!0}applyEquipmentEffects(){const e=Vm(this.equipped);if(e.max_hp&&(this.maxHp=100+e.max_hp),e.max_mp&&(this.maxMana=100+e.max_mp),e.hp_regen&&(this.manaRegen+=e.hp_regen),e.all_dmg)for(const t of Object.keys(this.combat.stats))this.combat.stats[t].damage+=e.all_dmg/100;for(const t of["fire","water","earth","wind","void"])e[t+"_dmg"]&&this.combat.stats[t]&&(this.combat.stats[t].damage+=e[t+"_dmg"]/100),e[t+"_dmg"]&&this.combat.stats[t+"_"]&&(this.combat.stats[t+"_"].damage+=e[t+"_dmg"]/100)}equipItem(e){const t=this.equipped[e.slot];this.equipped[e.slot]=e;const n=this.equipmentBag.indexOf(e);n!==-1&&this.equipmentBag.splice(n,1),t&&this.equipmentBag.push(t)}updateMinimap(){if(!this.minimapCtx||!this.dungeonData)return;const e=this.minimapCtx,t=this.minimapCanvas,n=t.width,i=t.height;e.clearRect(0,0,n,i),e.fillStyle="rgba(0,0,0,0.7)",e.beginPath(),e.arc(n/2,i/2,n/2,0,Math.PI*2),e.fill();const a=this.dungeonData.rooms,r=this.player.position,o=1.5;e.save(),e.beginPath(),e.arc(n/2,i/2,n/2-2,0,Math.PI*2),e.clip();for(const u of a){const f=(u.cx-r.x)*o+n/2,p=(u.cz-r.z)*o+i/2,_=u.w*o,x=u.h*o;e.fillStyle="rgba(60,70,90,0.5)",e.fillRect(f-_/2,p-x/2,_,x),e.strokeStyle="rgba(100,120,150,0.6)",e.strokeRect(f-_/2,p-x/2,_,x)}if(this.dungeonData.saveShrines)for(const u of this.dungeonData.saveShrines){const f=(u.position.x-r.x)*o+n/2,p=(u.position.z-r.z)*o+i/2;e.fillStyle="#ffcc44",e.beginPath(),e.arc(f,p,3,0,Math.PI*2),e.fill()}const l=this.waveManager.getAliveEnemies();for(const u of l){const f=(u.position.x-r.x)*o+n/2,p=(u.position.z-r.z)*o+i/2;e.fillStyle="#ff3333",e.beginPath(),e.arc(f,p,2,0,Math.PI*2),e.fill()}e.fillStyle="#44ff44",e.beginPath(),e.arc(n/2,i/2,3,0,Math.PI*2),e.fill();const c=this.camera.threeCamera,h=new I(0,0,-1).applyQuaternion(c.quaternion);e.strokeStyle="#44ff44",e.lineWidth=2,e.beginPath(),e.moveTo(n/2,i/2),e.lineTo(n/2+h.x*10,i/2+h.z*10),e.stroke(),e.restore(),e.strokeStyle="rgba(150,160,180,0.4)",e.lineWidth=2,e.beginPath(),e.arc(n/2,i/2,n/2-1,0,Math.PI*2),e.stroke()}drawFullMap(){const e=document.getElementById("fullmap-canvas");if(!e||!this.dungeonData)return;const t=e.getContext("2d"),n=e.width,i=e.height;t.clearRect(0,0,n,i),t.fillStyle="#0a0a15",t.fillRect(0,0,n,i);const a=this.dungeonData.rooms;if(a.length===0)return;let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const d of a)r=Math.min(r,d.x),o=Math.max(o,d.x+d.w),l=Math.min(l,d.z),c=Math.max(c,d.z+d.h);const h=o-r,u=c-l,f=Math.min((n-40)/h,(i-40)/u),p=(n-h*f)/2,_=(i-u*f)/2;for(const d of a){const y=(d.x-r)*f+p,b=(d.z-l)*f+_;t.fillStyle="rgba(50,60,80,0.6)",t.fillRect(y,b,d.w*f,d.h*f),t.strokeStyle="rgba(100,120,160,0.8)",t.strokeRect(y,b,d.w*f,d.h*f)}if(this.dungeonData.saveShrines)for(const d of this.dungeonData.saveShrines){const y=(d.position.x-r)*f+p,b=(d.position.z-l)*f+_;t.fillStyle="#ffcc44",t.beginPath(),t.arc(y,b,5,0,Math.PI*2),t.fill(),t.fillStyle="#ffcc44",t.font="10px monospace",t.fillText("⛩",y-5,b-7)}const x=(this.player.position.x-r)*f+p,m=(this.player.position.z-l)*f+_;t.fillStyle="#44ff44",t.beginPath(),t.arc(x,m,6,0,Math.PI*2),t.fill(),t.fillStyle="#44ff44",t.font="12px monospace",t.fillText("YOU",x-12,m-10)}buildElementBar(){const e=document.getElementById("element-bar");e.innerHTML="";const t=[{id:"earth",key:"1",name:"CHI",color:"#d4a017"},{id:"water",key:"2",name:"SUI",color:"#4a90d9"},{id:"fire",key:"3",name:"KA",color:"#e8531e"},{id:"wind",key:"4",name:"FU",color:"#3dcc5c"},{id:"void_",key:"5",name:"KU",color:"#8b00c9"}];for(const n of t){const i=document.createElement("div");i.className="element-slot",i.dataset.element=n.id,i.innerHTML=`<div class="cd-overlay"></div>
        <div class="dot" style="background:${n.color}"></div>
        <div class="key">${n.key}</div><div class="name">${n.name}</div>`,e.appendChild(i)}this.updateElementBar()}updateElementBar(){document.querySelectorAll(".element-slot").forEach(t=>{const n=t.dataset.element,i=this.combat.elements[n];t.classList.toggle("active",n===this.combat.activeElement),t.classList.toggle("locked",!i.unlocked);const a=this.combat.cooldowns[n],r=i.cooldown*this.combat.stats[n].cooldownMult;t.querySelector(".cd-overlay").style.height=a>0?a/r*100+"%":"0%"})}updateHUD(){document.getElementById("hp-fill").style.width=this.hp/this.maxHp*100+"%",document.getElementById("mana-fill").style.width=this.mana/this.maxMana*100+"%",document.getElementById("fragments-display").textContent=`FRAGMENTS: ${this.loot.getInventory().fragments}  |  KARMA: ${this.skillTree.karma}`,this.updateElementBar();const e=this.waveManager.getState();document.getElementById("wave-chapter").textContent=`CHAPTER ${e.chapter} — ${e.chapterTitle}`,document.getElementById("wave-number").textContent=`WAVE ${e.wave} / ${e.totalWaves}`,document.getElementById("enemies-remaining").textContent=e.enemiesRemaining>0?`ENEMIES: ${e.enemiesRemaining}`:"";const t=document.getElementById("quest-text");if(t){const a=this.waveManager.state;if(a==="wave_active")t.textContent=`${this.t("clearWave")} ${e.wave}/${e.totalWaves}: ${e.enemiesRemaining} remaining`;else if(a==="boss_active"){const r=this.waveManager.getBoss();t.textContent=`${this.t("defeatBoss")}: ${r?r.typeDef.name:"???"}`}else a==="shop"?t.textContent="Visit the shop (K) — prepare for the next wave":a==="chapter_intro"?t.textContent="Prepare...":t.textContent=""}const n=document.getElementById("pulse-indicator");n.textContent=`${this.t("pulse")}  |  ${this.t("heal")}  |  ${this.t("manaKey")}`,this.invincibleTimer>0&&(n.textContent+=`  |  ${this.t("invincible")}`);const i=document.getElementById("save-indicator");i&&(i.style.opacity=this.saveIndicatorTimer>0?"1":"0",i.textContent=this.t("saved"))}addKillFeed(e){const t=document.getElementById("kill-feed"),n=document.createElement("div");for(n.className="kill-entry",n.textContent=`+ ${e}`,t.prepend(n),setTimeout(()=>{n.style.opacity="0"},2e3),setTimeout(()=>{n.remove()},2500);t.children.length>6;)t.removeChild(t.lastChild)}openShop(){this.shopOpen=!0,document.exitPointerLock(),document.getElementById("shop-overlay").style.display="flex",this.refreshShop()}refreshShop(){const e=this.loot.getInventory();document.getElementById("shop-fragments").textContent=`SPIRIT FRAGMENTS: ${e.fragments}  |  KARMA: ${this.skillTree.karma}`;const t=document.getElementById("shop-upgrades");t.innerHTML="";for(const r of Lm()){const o=Uo(r,e),l=document.createElement("div");l.className="shop-item"+(o?"":" disabled");const c=r.artifact?` + ${r.artCount}x ${r.artifact.replace("_"," ")}`:"";l.innerHTML=`<div class="item-info"><div class="item-name">${r.label}</div>
        <div class="item-desc">${r.element} — ${r.stat==="unlock"?"Unlock element":r.stat+" +"+Math.abs(r.increment*100).toFixed(0)+"%"}</div></div>
        <div class="item-cost">${r.cost}F${c}</div>`,l.addEventListener("click",()=>{Uo(r,e)&&(Um(r,e,this.combat),this.refreshShop(),this.buildElementBar())}),t.appendChild(l)}const n=document.getElementById("shop-consumables");n.innerHTML="";for(const r of this.loot.getConsumables()){const o=e.fragments>=r.cost,l=document.createElement("div");l.className="shop-item"+(o?"":" disabled"),l.innerHTML=`<div class="item-info"><div class="item-name">${r.name} (${e.consumables[r.id]||0})</div>
        <div class="item-desc">${r.description}</div></div><div class="item-cost">${r.cost}F</div>`,l.addEventListener("click",()=>{this.loot.buyConsumable(r.id)&&this.refreshShop()}),n.appendChild(l)}const i=document.getElementById("shop-skills");if(i){i.innerHTML="";for(const r of this.skillTree.getSkills()){const o=this.skillTree.has(r.id),l=this.skillTree.canUnlock(r.id),c=document.createElement("div");c.className="shop-item"+(o?" disabled":l?"":" disabled"),c.innerHTML=`<div class="item-info"><div class="item-name">${r.name}${o?" [OWNED]":""}</div>
          <div class="item-desc">[${r.branch}] ${r.description}</div></div>
          <div class="item-cost">${r.cost} Karma</div>`,o||c.addEventListener("click",()=>{this.skillTree.unlock(r.id)&&(this.applySkillEffects(),this.refreshShop())}),i.appendChild(c)}}const a=document.getElementById("shop-equipment");if(a){a.innerHTML="";for(const r of Gm()){const o=this.equipped[r],l=document.createElement("div");l.className="shop-item",o?l.innerHTML=`<div class="item-info"><div class="item-name" style="color:${Fo(o.rarity)}">[${r.toUpperCase()}] ${o.name}</div>
            <div class="item-desc">${o.stats.map(c=>c.label).join(", ")}</div></div>
            <div class="item-cost">Equipped</div>`:l.innerHTML=`<div class="item-info"><div class="item-name">[${r.toUpperCase()}] Empty</div>
            <div class="item-desc">No equipment</div></div><div class="item-cost">—</div>`,a.appendChild(l)}for(const r of this.equipmentBag){const o=document.createElement("div");o.className="shop-item",o.innerHTML=`<div class="item-info"><div class="item-name" style="color:${Fo(r.rarity)}">${r.name} (${r.slot})</div>
          <div class="item-desc">${r.stats.map(l=>l.label).join(", ")}</div></div>
          <div class="item-cost" style="cursor:pointer;color:#aaa">EQUIP</div>`,o.addEventListener("click",()=>{this.equipItem(r),this.applyEquipmentEffects(),this.refreshShop()}),a.appendChild(o)}}}closeShop(){this.shopOpen=!1,document.getElementById("shop-overlay").style.display="none",this.waveManager.closeShop(),this.input.requestPointerLock(this.renderer.domElement)}advanceChapter(){if(document.getElementById("chapter-complete-overlay").style.display="none",this.waveManager.advanceChapter(),this.waveManager.state!=="game_complete"){const e=this.waveManager.currentChapter+1;this.generateDungeon(e),this.input.requestPointerLock(this.renderer.domElement)}}triggerGameOver(){this.gameOver=!0,this.audio.playJumpScare(),document.getElementById("game-over").style.display="flex",document.getElementById("hud").classList.remove("active"),document.exitPointerLock()}respawnFromSave(){document.getElementById("game-over").style.display="none",this.gameOver=!1,this.hp=this.maxHp,this.mana=this.maxMana,this.fearLevel=0,this.invincibleTimer=2;const e=this.loadSave();e?(this.generateDungeon(e),this.waveManager.startChapter(e-1)):(this.generateDungeon(1),this.waveManager.startChapter(0)),document.getElementById("hud").classList.add("active"),this.input.requestPointerLock(this.renderer.domElement),this.applySkillEffects(),this.applyEquipmentEffects()}triggerWin(){this.gameWon=!0,document.getElementById("win-screen").style.display="flex",document.getElementById("hud").classList.remove("active"),document.exitPointerLock(),this.waveManager.clearEnemies(),Hn.deleteSave()}render(){this.postProcessing?this.postProcessing.render():this.renderer.render(this.scene,this.camera.threeCamera)}}const Ni=new Wm,qn=document.getElementById("title-screen"),ys=document.getElementById("loading-screen");qn.addEventListener("click",async s=>{s.target.id!=="continue-btn"&&(qn.style.opacity="0",qn.style.transition="opacity 2s ease",ys.style.display="flex",setTimeout(async()=>{qn.style.display="none",await Ni.init(),ys.style.display="none",Ni.start()},2e3))});document.addEventListener("continue-game",async()=>{qn.style.opacity="0",qn.style.transition="opacity 2s ease",ys.style.display="flex",setTimeout(async()=>{qn.style.display="none",await Ni.init();const s=Ni.loadSave();ys.style.display="none",Ni.start(s||1)},2e3)});
