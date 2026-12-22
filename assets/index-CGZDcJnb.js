function tE(s,e){for(var i=0;i<e.length;i++){const r=e[i];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in s)){const u=Object.getOwnPropertyDescriptor(r,l);u&&Object.defineProperty(s,l,u.get?u:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();const o0="183",eE=0,Fx=1,nE=2,bf=1,iE=2,$l=3,Gr=0,li=1,ya=2,Ta=0,Io=1,Uf=2,Bx=3,Hx=4,aE=5,ys=100,rE=101,sE=102,oE=103,lE=104,cE=200,uE=201,fE=202,dE=203,dm=204,hm=205,hE=206,pE=207,mE=208,gE=209,vE=210,_E=211,xE=212,SE=213,yE=214,pm=0,mm=1,gm=2,Ho=3,vm=4,_m=5,xm=6,Sm=7,ry=0,ME=1,bE=2,Aa=0,l0=1,c0=2,u0=3,f0=4,d0=5,h0=6,Bf=7,sy=300,As=301,Go=302,_p=303,xp=304,Hf=306,ym=1e3,Qa=1001,Mm=1002,Fn=1003,EE=1004,Xu=1005,qn=1006,Sp=1007,bs=1008,Fi=1009,oy=1010,ly=1011,lc=1012,p0=1013,Ca=1014,Ma=1015,bi=1016,m0=1017,g0=1018,cc=1020,cy=35902,uy=35899,fy=1021,dy=1022,ta=1023,$a=1026,Es=1027,hy=1028,v0=1029,Vo=1030,_0=1031,x0=1033,Ef=33776,Tf=33777,Af=33778,Cf=33779,bm=35840,Em=35841,Tm=35842,Am=35843,Cm=36196,wm=37492,Rm=37496,Dm=37488,Nm=37489,Um=37490,Lm=37491,Om=37808,Pm=37809,zm=37810,Im=37811,Fm=37812,Bm=37813,Hm=37814,Gm=37815,Vm=37816,km=37817,Xm=37818,qm=37819,Ym=37820,Wm=37821,jm=36492,Zm=36494,Km=36495,Qm=36283,Jm=36284,$m=36285,t0=36286,TE=3200,AE=0,CE=1,Fr="",Pi="srgb",ko="srgb-linear",Lf="linear",Xe="srgb",_o=7680,Gx=519,wE=512,RE=513,DE=514,S0=515,NE=516,UE=517,y0=518,LE=519,Vx=35044,kx="300 es",ba=2e3,Of=2001;function OE(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function PE(){const s=Pf("canvas");return s.style.display="block",s}const Xx={};function qx(...s){const e="THREE."+s.shift();console.log(e,...s)}function py(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ue(...s){s=py(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Be(...s){s=py(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function zf(...s){const e=s.join(" ");e in Xx||(Xx[e]=!0,ue(...s))}function zE(s,e,i){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}const IE={[pm]:mm,[gm]:xm,[vm]:Sm,[Ho]:_m,[mm]:pm,[xm]:gm,[Sm]:vm,[_m]:Ho};class Wo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yx=1234567;const ac=Math.PI/180,uc=180/Math.PI;function jo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function be(s,e,i){return Math.max(e,Math.min(i,s))}function M0(s,e){return(s%e+e)%e}function FE(s,e,i,r,l){return r+(s-e)*(l-r)/(i-e)}function BE(s,e,i){return s!==e?(i-s)/(e-s):0}function rc(s,e,i){return(1-i)*s+i*e}function HE(s,e,i,r){return rc(s,e,1-Math.exp(-i*r))}function GE(s,e=1){return e-Math.abs(M0(s,e*2)-e)}function VE(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*(3-2*s))}function kE(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*s*(s*(s*6-15)+10))}function XE(s,e){return s+Math.floor(Math.random()*(e-s+1))}function qE(s,e){return s+Math.random()*(e-s)}function YE(s){return s*(.5-Math.random())}function WE(s){s!==void 0&&(Yx=s);let e=Yx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jE(s){return s*ac}function ZE(s){return s*uc}function KE(s){return(s&s-1)===0&&s!==0}function QE(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function JE(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $E(s,e,i,r,l){const u=Math.cos,d=Math.sin,h=u(i/2),m=d(i/2),p=u((e+r)/2),_=d((e+r)/2),g=u((e-r)/2),v=d((e-r)/2),y=u((r-e)/2),b=d((r-e)/2);switch(l){case"XYX":s.set(h*_,m*g,m*v,h*p);break;case"YZY":s.set(m*v,h*_,m*g,h*p);break;case"ZXZ":s.set(m*g,m*v,h*_,h*p);break;case"XZX":s.set(h*_,m*b,m*y,h*p);break;case"YXY":s.set(m*y,h*_,m*b,h*p);break;case"ZYZ":s.set(m*b,m*y,h*_,h*p);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Oo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oi={DEG2RAD:ac,RAD2DEG:uc,generateUUID:jo,clamp:be,euclideanModulo:M0,mapLinear:FE,inverseLerp:BE,lerp:rc,damp:HE,pingpong:GE,smoothstep:VE,smootherstep:kE,randInt:XE,randFloat:qE,randFloatSpread:YE,seededRandom:WE,degToRad:jE,radToDeg:ZE,isPowerOfTwo:KE,ceilPowerOfTwo:QE,floorPowerOfTwo:JE,setQuaternionFromProperEuler:$E,normalize:Qn,denormalize:Oo};class xe{constructor(e=0,i=0){xe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(be(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zo{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,d,h){let m=r[l+0],p=r[l+1],_=r[l+2],g=r[l+3],v=u[d+0],y=u[d+1],b=u[d+2],A=u[d+3];if(g!==A||m!==v||p!==y||_!==b){let S=m*v+p*y+_*b+g*A;S<0&&(v=-v,y=-y,b=-b,A=-A,S=-S);let M=1-h;if(S<.9995){const w=Math.acos(S),U=Math.sin(w);M=Math.sin(M*w)/U,h=Math.sin(h*w)/U,m=m*M+v*h,p=p*M+y*h,_=_*M+b*h,g=g*M+A*h}else{m=m*M+v*h,p=p*M+y*h,_=_*M+b*h,g=g*M+A*h;const w=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=w,p*=w,_*=w,g*=w}}e[i]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,u,d){const h=r[l],m=r[l+1],p=r[l+2],_=r[l+3],g=u[d],v=u[d+1],y=u[d+2],b=u[d+3];return e[i]=h*b+_*g+m*y-p*v,e[i+1]=m*b+_*v+p*g-h*y,e[i+2]=p*b+_*y+h*v-m*g,e[i+3]=_*b-h*g-m*v-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(r/2),_=h(l/2),g=h(u/2),v=m(r/2),y=m(l/2),b=m(u/2);switch(d){case"XYZ":this._x=v*_*g+p*y*b,this._y=p*y*g-v*_*b,this._z=p*_*b+v*y*g,this._w=p*_*g-v*y*b;break;case"YXZ":this._x=v*_*g+p*y*b,this._y=p*y*g-v*_*b,this._z=p*_*b-v*y*g,this._w=p*_*g+v*y*b;break;case"ZXY":this._x=v*_*g-p*y*b,this._y=p*y*g+v*_*b,this._z=p*_*b+v*y*g,this._w=p*_*g-v*y*b;break;case"ZYX":this._x=v*_*g-p*y*b,this._y=p*y*g+v*_*b,this._z=p*_*b-v*y*g,this._w=p*_*g+v*y*b;break;case"YZX":this._x=v*_*g+p*y*b,this._y=p*y*g+v*_*b,this._z=p*_*b-v*y*g,this._w=p*_*g-v*y*b;break;case"XZY":this._x=v*_*g-p*y*b,this._y=p*y*g-v*_*b,this._z=p*_*b+v*y*g,this._w=p*_*g+v*y*b;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],_=i[6],g=i[10],v=r+h+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(_-m)*y,this._y=(u-p)*y,this._z=(d-l)*y}else if(r>h&&r>g){const y=2*Math.sqrt(1+r-h-g);this._w=(_-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(u+p)/y}else if(h>g){const y=2*Math.sqrt(1+h-r-g);this._w=(u-p)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+_)/y}else{const y=2*Math.sqrt(1+g-r-h);this._w=(d-l)/y,this._x=(u+p)/y,this._y=(m+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(be(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+d*h+l*p-u*m,this._y=l*_+d*m+u*h-r*p,this._z=u*_+d*p+r*m-l*h,this._w=d*_-r*h-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,l=-l,u=-u,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),_=Math.sin(p);m=Math.sin(m*p)/_,i=Math.sin(i*p)/_,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,i=0,r=0){Z.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Wx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Wx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*r),_=2*(h*i-u*l),g=2*(u*r-d*i);return this.x=i+m*p+d*g-h*_,this.y=r+m*_+h*p-u*g,this.z=l+m*g+u*_-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-r*m,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return yp.copy(this).projectOnVector(e),this.sub(yp)}reflect(e){return this.sub(yp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(be(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yp=new Z,Wx=new Zo;class ge{constructor(e,i,r,l,u,d,h,m,p){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,p)}set(e,i,r,l,u,d,h,m,p){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=m,_[6]=r,_[7]=d,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],_=r[4],g=r[7],v=r[2],y=r[5],b=r[8],A=l[0],S=l[3],M=l[6],w=l[1],U=l[4],N=l[7],B=l[2],I=l[5],z=l[8];return u[0]=d*A+h*w+m*B,u[3]=d*S+h*U+m*I,u[6]=d*M+h*N+m*z,u[1]=p*A+_*w+g*B,u[4]=p*S+_*U+g*I,u[7]=p*M+_*N+g*z,u[2]=v*A+y*w+b*B,u[5]=v*S+y*U+b*I,u[8]=v*M+y*N+b*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],_=e[8];return i*d*_-i*h*p-r*u*_+r*h*m+l*u*p-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],_=e[8],g=_*d-h*p,v=h*m-_*u,y=p*u-d*m,b=i*g+r*v+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=g*A,e[1]=(l*p-_*r)*A,e[2]=(h*r-l*d)*A,e[3]=v*A,e[4]=(_*i-l*m)*A,e[5]=(l*u-h*i)*A,e[6]=y*A,e[7]=(r*m-p*i)*A,e[8]=(d*i-r*u)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(r*m,r*p,-r*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Mp.makeScale(e,i)),this}rotate(e){return this.premultiply(Mp.makeRotation(-e)),this}translate(e,i){return this.premultiply(Mp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mp=new ge,jx=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zx=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tT(){const s={enabled:!0,workingColorSpace:ko,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Xe&&(l.r=Ja(l.r),l.g=Ja(l.g),l.b=Ja(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Xe&&(l.r=Fo(l.r),l.g=Fo(l.g),l.b=Fo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Fr?Lf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return zf("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return zf("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[ko]:{primaries:e,whitePoint:r,transfer:Lf,toXYZ:jx,fromXYZ:Zx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:r,transfer:Xe,toXYZ:jx,fromXYZ:Zx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),s}const ze=tT();function Ja(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xo;class eT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{xo===void 0&&(xo=Pf("canvas")),xo.width=e.width,xo.height=e.height;const l=xo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=xo}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Pf("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ja(u[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ja(i[r]/255)*255):i[r]=Ja(i[r]);return{data:i,width:e.width,height:e.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nT=0;class b0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(bp(l[d].image)):u.push(bp(l[d]))}else u=bp(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function bp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?eT.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}let iT=0;const Ep=new Z;class $n extends Wo{constructor(e=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=Qa,l=Qa,u=qn,d=bs,h=ta,m=Fi,p=$n.DEFAULT_ANISOTROPY,_=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=jo(),this.name="",this.source=new b0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ep).x}get height(){return this.source.getSize(Ep).y}get depth(){return this.source.getSize(Ep).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){ue(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ym:e.x=e.x-Math.floor(e.x);break;case Qa:e.x=e.x<0?0:1;break;case Mm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ym:e.y=e.y-Math.floor(e.y);break;case Qa:e.y=e.y<0?0:1;break;case Mm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=sy;$n.DEFAULT_ANISOTROPY=1;class hn{constructor(e=0,i=0,r=0,l=1){hn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const m=e.elements,p=m[0],_=m[4],g=m[8],v=m[1],y=m[5],b=m[9],A=m[2],S=m[6],M=m[10];if(Math.abs(_-v)<.01&&Math.abs(g-A)<.01&&Math.abs(b-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+A)<.1&&Math.abs(b+S)<.1&&Math.abs(p+y+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,N=(y+1)/2,B=(M+1)/2,I=(_+v)/4,z=(g+A)/4,E=(b+S)/4;return U>N&&U>B?U<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(U),l=I/r,u=z/r):N>B?N<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(N),r=I/l,u=E/l):B<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(B),r=z/u,l=E/u),this.set(r,l,u,i),this}let w=Math.sqrt((S-b)*(S-b)+(g-A)*(g-A)+(v-_)*(v-_));return Math.abs(w)<.001&&(w=1),this.x=(S-b)/w,this.y=(g-A)/w,this.z=(v-_)/w,this.w=Math.acos((p+y+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this.w=be(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this.w=be(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class aT extends Wo{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new hn(0,0,e,i),this.scissorTest=!1,this.viewport=new hn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},u=new $n(l),d=r.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new b0(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends aT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class my extends $n{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rT extends $n{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e,i,r,l,u,d,h,m,p,_,g,v,y,b,A,S){fn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,p,_,g,v,y,b,A,S)}set(e,i,r,l,u,d,h,m,p,_,g,v,y,b,A,S){const M=this.elements;return M[0]=e,M[4]=i,M[8]=r,M[12]=l,M[1]=u,M[5]=d,M[9]=h,M[13]=m,M[2]=p,M[6]=_,M[10]=g,M[14]=v,M[3]=y,M[7]=b,M[11]=A,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,r=e.elements,l=1/So.setFromMatrixColumn(e,0).length(),u=1/So.setFromMatrixColumn(e,1).length(),d=1/So.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const v=d*_,y=d*g,b=h*_,A=h*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=y+b*p,i[5]=v-A*p,i[9]=-h*m,i[2]=A-v*p,i[6]=b+y*p,i[10]=d*m}else if(e.order==="YXZ"){const v=m*_,y=m*g,b=p*_,A=p*g;i[0]=v+A*h,i[4]=b*h-y,i[8]=d*p,i[1]=d*g,i[5]=d*_,i[9]=-h,i[2]=y*h-b,i[6]=A+v*h,i[10]=d*m}else if(e.order==="ZXY"){const v=m*_,y=m*g,b=p*_,A=p*g;i[0]=v-A*h,i[4]=-d*g,i[8]=b+y*h,i[1]=y+b*h,i[5]=d*_,i[9]=A-v*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const v=d*_,y=d*g,b=h*_,A=h*g;i[0]=m*_,i[4]=b*p-y,i[8]=v*p+A,i[1]=m*g,i[5]=A*p+v,i[9]=y*p-b,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const v=d*m,y=d*p,b=h*m,A=h*p;i[0]=m*_,i[4]=A-v*g,i[8]=b*g+y,i[1]=g,i[5]=d*_,i[9]=-h*_,i[2]=-p*_,i[6]=y*g+b,i[10]=v-A*g}else if(e.order==="XZY"){const v=d*m,y=d*p,b=h*m,A=h*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=v*g+A,i[5]=d*_,i[9]=y*g-b,i[2]=b*g-y,i[6]=h*_,i[10]=A*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sT,e,oT)}lookAt(e,i,r){const l=this.elements;return Si.subVectors(e,i),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Nr.crossVectors(r,Si),Nr.lengthSq()===0&&(Math.abs(r.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Nr.crossVectors(r,Si)),Nr.normalize(),qu.crossVectors(Si,Nr),l[0]=Nr.x,l[4]=qu.x,l[8]=Si.x,l[1]=Nr.y,l[5]=qu.y,l[9]=Si.y,l[2]=Nr.z,l[6]=qu.z,l[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],_=r[1],g=r[5],v=r[9],y=r[13],b=r[2],A=r[6],S=r[10],M=r[14],w=r[3],U=r[7],N=r[11],B=r[15],I=l[0],z=l[4],E=l[8],D=l[12],ft=l[1],G=l[5],et=l[9],rt=l[13],lt=l[2],X=l[6],L=l[10],O=l[14],tt=l[3],it=l[7],K=l[11],At=l[15];return u[0]=d*I+h*ft+m*lt+p*tt,u[4]=d*z+h*G+m*X+p*it,u[8]=d*E+h*et+m*L+p*K,u[12]=d*D+h*rt+m*O+p*At,u[1]=_*I+g*ft+v*lt+y*tt,u[5]=_*z+g*G+v*X+y*it,u[9]=_*E+g*et+v*L+y*K,u[13]=_*D+g*rt+v*O+y*At,u[2]=b*I+A*ft+S*lt+M*tt,u[6]=b*z+A*G+S*X+M*it,u[10]=b*E+A*et+S*L+M*K,u[14]=b*D+A*rt+S*O+M*At,u[3]=w*I+U*ft+N*lt+B*tt,u[7]=w*z+U*G+N*X+B*it,u[11]=w*E+U*et+N*L+B*K,u[15]=w*D+U*rt+N*O+B*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],p=e[13],_=e[2],g=e[6],v=e[10],y=e[14],b=e[3],A=e[7],S=e[11],M=e[15],w=m*y-p*v,U=h*y-p*g,N=h*v-m*g,B=d*y-p*_,I=d*v-m*_,z=d*g-h*_;return i*(A*w-S*U+M*N)-r*(b*w-S*B+M*I)+l*(b*U-A*B+M*z)-u*(b*N-A*I+S*z)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],_=e[8],g=e[9],v=e[10],y=e[11],b=e[12],A=e[13],S=e[14],M=e[15],w=i*h-r*d,U=i*m-l*d,N=i*p-u*d,B=r*m-l*h,I=r*p-u*h,z=l*p-u*m,E=_*A-g*b,D=_*S-v*b,ft=_*M-y*b,G=g*S-v*A,et=g*M-y*A,rt=v*M-y*S,lt=w*rt-U*et+N*G+B*ft-I*D+z*E;if(lt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/lt;return e[0]=(h*rt-m*et+p*G)*X,e[1]=(l*et-r*rt-u*G)*X,e[2]=(A*z-S*I+M*B)*X,e[3]=(v*I-g*z-y*B)*X,e[4]=(m*ft-d*rt-p*D)*X,e[5]=(i*rt-l*ft+u*D)*X,e[6]=(S*N-b*z-M*U)*X,e[7]=(_*z-v*N+y*U)*X,e[8]=(d*et-h*ft+p*E)*X,e[9]=(r*ft-i*et-u*E)*X,e[10]=(b*I-A*N+M*w)*X,e[11]=(g*N-_*I-y*w)*X,e[12]=(h*D-d*G-m*E)*X,e[13]=(i*G-r*D+l*E)*X,e[14]=(A*U-b*B-S*w)*X,e[15]=(_*B-g*U+v*w)*X,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,d=e.x,h=e.y,m=e.z,p=u*d,_=u*h;return this.set(p*d+r,p*h-l*m,p*m+l*h,0,p*h+l*m,_*h+r,_*m-l*d,0,p*m-l*h,_*m+l*d,u*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,_=d+d,g=h+h,v=u*p,y=u*_,b=u*g,A=d*_,S=d*g,M=h*g,w=m*p,U=m*_,N=m*g,B=r.x,I=r.y,z=r.z;return l[0]=(1-(A+M))*B,l[1]=(y+N)*B,l[2]=(b-U)*B,l[3]=0,l[4]=(y-N)*I,l[5]=(1-(v+M))*I,l[6]=(S+w)*I,l[7]=0,l[8]=(b+U)*z,l[9]=(S-w)*z,l[10]=(1-(v+A))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinant();if(u===0)return r.set(1,1,1),i.identity(),this;let d=So.set(l[0],l[1],l[2]).length();const h=So.set(l[4],l[5],l[6]).length(),m=So.set(l[8],l[9],l[10]).length();u<0&&(d=-d),ji.copy(this);const p=1/d,_=1/h,g=1/m;return ji.elements[0]*=p,ji.elements[1]*=p,ji.elements[2]*=p,ji.elements[4]*=_,ji.elements[5]*=_,ji.elements[6]*=_,ji.elements[8]*=g,ji.elements[9]*=g,ji.elements[10]*=g,i.setFromRotationMatrix(ji),r.x=d,r.y=h,r.z=m,this}makePerspective(e,i,r,l,u,d,h=ba,m=!1){const p=this.elements,_=2*u/(i-e),g=2*u/(r-l),v=(i+e)/(i-e),y=(r+l)/(r-l);let b,A;if(m)b=u/(d-u),A=d*u/(d-u);else if(h===ba)b=-(d+u)/(d-u),A=-2*d*u/(d-u);else if(h===Of)b=-d/(d-u),A=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,u,d,h=ba,m=!1){const p=this.elements,_=2/(i-e),g=2/(r-l),v=-(i+e)/(i-e),y=-(r+l)/(r-l);let b,A;if(m)b=1/(d-u),A=d/(d-u);else if(h===ba)b=-2/(d-u),A=-(d+u)/(d-u);else if(h===Of)b=-1/(d-u),A=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=b,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const So=new Z,ji=new fn,sT=new Z(0,0,0),oT=new Z(1,1,1),Nr=new Z,qu=new Z,Si=new Z,Kx=new fn,Qx=new Zo;class tr{constructor(e=0,i=0,r=0,l=tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],_=l[9],g=l[2],v=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-be(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(be(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,y),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Kx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kx,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Qx.setFromEuler(this),this.setFromQuaternion(Qx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tr.DEFAULT_ORDER="XYZ";class gy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lT=0;const Jx=new Z,yo=new Zo,ka=new fn,Yu=new Z,Xl=new Z,cT=new Z,uT=new Zo,$x=new Z(1,0,0),tS=new Z(0,1,0),eS=new Z(0,0,1),nS={type:"added"},fT={type:"removed"},Mo={type:"childadded",child:null},Tp={type:"childremoved",child:null};class ui extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ui.DEFAULT_UP.clone();const e=new Z,i=new tr,r=new Zo,l=new Z(1,1,1);function u(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new fn},normalMatrix:{value:new ge}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=ui.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return yo.setFromAxisAngle(e,i),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,i){return yo.setFromAxisAngle(e,i),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis($x,e)}rotateY(e){return this.rotateOnAxis(tS,e)}rotateZ(e){return this.rotateOnAxis(eS,e)}translateOnAxis(e,i){return Jx.copy(e).applyQuaternion(this.quaternion),this.position.add(Jx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis($x,e)}translateY(e){return this.translateOnAxis(tS,e)}translateZ(e){return this.translateOnAxis(eS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ka.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Yu.copy(e):Yu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ka.lookAt(Xl,Yu,this.up):ka.lookAt(Yu,Xl,this.up),this.quaternion.setFromRotationMatrix(ka),l&&(ka.extractRotation(l.matrixWorld),yo.setFromRotationMatrix(ka),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nS),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(fT),Tp.child=e,this.dispatchEvent(Tp),Tp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ka.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ka.multiply(e.parent.matrixWorld)),e.applyMatrix4(ka),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nS),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,e,cT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*r-u[8]*l,u[13]+=r-u[1]*i-u[5]*r-u[9]*l,u[14]+=l-u[2]*i-u[6]*r-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];u(e.shapes,g)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),_=d(e.images),g=d(e.shapes),v=d(e.skeletons),y=d(e.animations),b=d(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),y.length>0&&(r.animations=y),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(h){const m=[];for(const p in h){const _=h[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}ui.DEFAULT_UP=new Z(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tc extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dT={type:"move"};class Ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,r),M=this._getHandJoint(p,A);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],v=_.position.distanceTo(g.position),y=.02,b=.005;p.inputState.pinching&&v>y+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=y-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(dT)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new tc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const vy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Wu={h:0,s:0,l:0};function Cp(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Ie{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=M0(e,1),i=be(i,0,1),r=be(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,d=2*r-u;this.r=Cp(d,u,e+1/3),this.g=Cp(d,u,e),this.b=Cp(d,u,e-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(e,i=Pi){function r(u){u!==void 0&&parseFloat(u)<1&&ue("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:ue("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Pi){const r=vy[e.toLowerCase()];return r!==void 0?this.setHex(r,i):ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return ze.workingToColorSpace(kn.copy(this),e),Math.round(be(kn.r*255,0,255))*65536+Math.round(be(kn.g*255,0,255))*256+Math.round(be(kn.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(kn.copy(this),i);const r=kn.r,l=kn.g,u=kn.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let m,p;const _=(h+d)/2;if(h===d)m=0,p=0;else{const g=d-h;switch(p=_<=.5?g/(d+h):g/(2-d-h),d){case r:m=(l-u)/g+(l<u?6:0);break;case l:m=(u-r)/g+2;break;case u:m=(r-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Pi){ze.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,l=kn.b;return e!==Pi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+i,Ur.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Ur),e.getHSL(Wu);const r=rc(Ur.h,Wu.h,i),l=rc(Ur.s,Wu.s,i),u=rc(Ur.l,Wu.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ie;Ie.NAMES=vy;class hT extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Zi=new Z,Xa=new Z,wp=new Z,qa=new Z,bo=new Z,Eo=new Z,iS=new Z,Rp=new Z,Dp=new Z,Np=new Z,Up=new hn,Lp=new hn,Op=new hn;class Ji{constructor(e=new Z,i=new Z,r=new Z){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Zi.subVectors(e,i),l.cross(Zi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){Zi.subVectors(l,i),Xa.subVectors(r,i),wp.subVectors(e,i);const d=Zi.dot(Zi),h=Zi.dot(Xa),m=Zi.dot(wp),p=Xa.dot(Xa),_=Xa.dot(wp),g=d*p-h*h;if(g===0)return u.set(0,0,0),null;const v=1/g,y=(p*m-h*_)*v,b=(d*_-h*m)*v;return u.set(1-y-b,b,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,qa)===null?!1:qa.x>=0&&qa.y>=0&&qa.x+qa.y<=1}static getInterpolation(e,i,r,l,u,d,h,m){return this.getBarycoord(e,i,r,l,qa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,qa.x),m.addScaledVector(d,qa.y),m.addScaledVector(h,qa.z),m)}static getInterpolatedAttribute(e,i,r,l,u,d){return Up.setScalar(0),Lp.setScalar(0),Op.setScalar(0),Up.fromBufferAttribute(e,i),Lp.fromBufferAttribute(e,r),Op.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Up,u.x),d.addScaledVector(Lp,u.y),d.addScaledVector(Op,u.z),d}static isFrontFacing(e,i,r,l){return Zi.subVectors(r,i),Xa.subVectors(e,i),Zi.cross(Xa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Xa.subVectors(this.a,this.b),Zi.cross(Xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,u){return Ji.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return Ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let d,h;bo.subVectors(l,r),Eo.subVectors(u,r),Rp.subVectors(e,r);const m=bo.dot(Rp),p=Eo.dot(Rp);if(m<=0&&p<=0)return i.copy(r);Dp.subVectors(e,l);const _=bo.dot(Dp),g=Eo.dot(Dp);if(_>=0&&g<=_)return i.copy(l);const v=m*g-_*p;if(v<=0&&m>=0&&_<=0)return d=m/(m-_),i.copy(r).addScaledVector(bo,d);Np.subVectors(e,u);const y=bo.dot(Np),b=Eo.dot(Np);if(b>=0&&y<=b)return i.copy(u);const A=y*p-m*b;if(A<=0&&p>=0&&b<=0)return h=p/(p-b),i.copy(r).addScaledVector(Eo,h);const S=_*b-y*g;if(S<=0&&g-_>=0&&y-b>=0)return iS.subVectors(u,l),h=(g-_)/(g-_+(y-b)),i.copy(l).addScaledVector(iS,h);const M=1/(S+A+v);return d=A*M,h=v*M,i.copy(r).addScaledVector(bo,d).addScaledVector(Eo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _c{constructor(e=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ki.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ki.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ki.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ki):Ki.fromBufferAttribute(u,d),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ju.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ju.copy(r.boundingBox)),ju.applyMatrix4(e.matrixWorld),this.union(ju)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ql),Zu.subVectors(this.max,ql),To.subVectors(e.a,ql),Ao.subVectors(e.b,ql),Co.subVectors(e.c,ql),Lr.subVectors(Ao,To),Or.subVectors(Co,Ao),hs.subVectors(To,Co);let i=[0,-Lr.z,Lr.y,0,-Or.z,Or.y,0,-hs.z,hs.y,Lr.z,0,-Lr.x,Or.z,0,-Or.x,hs.z,0,-hs.x,-Lr.y,Lr.x,0,-Or.y,Or.x,0,-hs.y,hs.x,0];return!Pp(i,To,Ao,Co,Zu)||(i=[1,0,0,0,1,0,0,0,1],!Pp(i,To,Ao,Co,Zu))?!1:(Ku.crossVectors(Lr,Or),i=[Ku.x,Ku.y,Ku.z],Pp(i,To,Ao,Co,Zu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ya=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ki=new Z,ju=new _c,To=new Z,Ao=new Z,Co=new Z,Lr=new Z,Or=new Z,hs=new Z,ql=new Z,Zu=new Z,Ku=new Z,ps=new Z;function Pp(s,e,i,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){ps.fromArray(s,u);const h=l.x*Math.abs(ps.x)+l.y*Math.abs(ps.y)+l.z*Math.abs(ps.z),m=e.dot(ps),p=i.dot(ps),_=r.dot(ps);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>h)return!1}return!0}const xn=new Z,Qu=new xe;let pT=0;class ea{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Vx,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Qu.fromBufferAttribute(this,i),Qu.applyMatrix3(e),this.setXY(i,Qu.x,Qu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Oo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Oo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Oo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Oo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Oo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array),u=Qn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vx&&(e.usage=this.usage),e}}class _y extends ea{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class xy extends ea{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class $e extends ea{constructor(e,i,r){super(new Float32Array(e),i,r)}}const mT=new _c,Yl=new Z,zp=new Z;class Gf{constructor(e=new Z,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):mT.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yl.subVectors(e,this.center);const i=Yl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Yl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yl.copy(e.center).add(zp)),this.expandByPoint(Yl.copy(e.center).sub(zp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gT=0;const Oi=new fn,Ip=new ui,wo=new Z,yi=new _c,Wl=new _c,Nn=new Z;class Yn extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(OE(e)?xy:_y)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ge().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,i,r){return Oi.makeTranslation(e,i,r),this.applyMatrix4(Oi),this}scale(e,i,r){return Oi.makeScale(e,i,r),this.applyMatrix4(Oi),this}lookAt(e){return Ip.lookAt(e),Ip.updateMatrix(),this.applyMatrix4(Ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new $e(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _c);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];yi.setFromBufferAttribute(u),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const r=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Wl.setFromBufferAttribute(h),this.morphTargetsRelative?(Nn.addVectors(yi.min,Wl.min),yi.expandByPoint(Nn),Nn.addVectors(yi.max,Wl.max),yi.expandByPoint(Nn)):(yi.expandByPoint(Wl.min),yi.expandByPoint(Wl.max))}yi.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)Nn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(Nn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)Nn.fromBufferAttribute(h,p),m&&(wo.fromBufferAttribute(e,p),Nn.add(wo)),l=Math.max(l,r.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let E=0;E<r.count;E++)h[E]=new Z,m[E]=new Z;const p=new Z,_=new Z,g=new Z,v=new xe,y=new xe,b=new xe,A=new Z,S=new Z;function M(E,D,ft){p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),g.fromBufferAttribute(r,ft),v.fromBufferAttribute(u,E),y.fromBufferAttribute(u,D),b.fromBufferAttribute(u,ft),_.sub(p),g.sub(p),y.sub(v),b.sub(v);const G=1/(y.x*b.y-b.x*y.y);isFinite(G)&&(A.copy(_).multiplyScalar(b.y).addScaledVector(g,-y.y).multiplyScalar(G),S.copy(g).multiplyScalar(y.x).addScaledVector(_,-b.x).multiplyScalar(G),h[E].add(A),h[D].add(A),h[ft].add(A),m[E].add(S),m[D].add(S),m[ft].add(S))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,D=w.length;E<D;++E){const ft=w[E],G=ft.start,et=ft.count;for(let rt=G,lt=G+et;rt<lt;rt+=3)M(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const U=new Z,N=new Z,B=new Z,I=new Z;function z(E){B.fromBufferAttribute(l,E),I.copy(B);const D=h[E];U.copy(D),U.sub(B.multiplyScalar(B.dot(D))).normalize(),N.crossVectors(I,D);const G=N.dot(m[E])<0?-1:1;d.setXYZW(E,U.x,U.y,U.z,G)}for(let E=0,D=w.length;E<D;++E){const ft=w[E],G=ft.start,et=ft.count;for(let rt=G,lt=G+et;rt<lt;rt+=3)z(e.getX(rt+0)),z(e.getX(rt+1)),z(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,y=r.count;v<y;v++)r.setXYZ(v,0,0,0);const l=new Z,u=new Z,d=new Z,h=new Z,m=new Z,p=new Z,_=new Z,g=new Z;if(e)for(let v=0,y=e.count;v<y;v+=3){const b=e.getX(v+0),A=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),_.subVectors(d,u),g.subVectors(l,u),_.cross(g),h.fromBufferAttribute(r,b),m.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),h.add(_),m.add(_),p.add(_),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(A,m.x,m.y,m.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let v=0,y=i.count;v<y;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),_.subVectors(d,u),g.subVectors(l,u),_.cross(g),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(h,m){const p=h.array,_=h.itemSize,g=h.normalized,v=new p.constructor(m.length*_);let y=0,b=0;for(let A=0,S=m.length;A<S;A++){h.isInterleavedBufferAttribute?y=m[A]*h.data.stride+h.offset:y=m[A]*_;for(let M=0;M<_;M++)v[b++]=p[y++]}return new ea(v,_,g)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Yn,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,r);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let _=0,g=p.length;_<g;_++){const v=p[_],y=e(v,r);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,v=p.length;g<v;g++){const y=p[g];_.push(y.toJSON(e.data))}_.length>0&&(l[m]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const u=e.morphAttributes;for(const p in u){const _=[],g=u[p];for(let v=0,y=g.length;v<y;v++)_.push(g[v].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,_=d.length;p<_;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let vT=0;class xc extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=Io,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dm,this.blendDst=hm,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){ue(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Io&&(r.blending=this.blending),this.side!==Gr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dm&&(r.blendSrc=this.blendSrc),this.blendDst!==hm&&(r.blendDst=this.blendDst),this.blendEquation!==ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ho&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gx&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_o&&(r.stencilFail=this.stencilFail),this.stencilZFail!==_o&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==_o&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Wa=new Z,Fp=new Z,Ju=new Z,Pr=new Z,Bp=new Z,$u=new Z,Hp=new Z;class Sy{constructor(e=new Z,i=new Z(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Wa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Wa.copy(this.origin).addScaledVector(this.direction,i),Wa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Fp.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),Pr.copy(this.origin).sub(Fp);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Ju),h=Pr.dot(this.direction),m=-Pr.dot(Ju),p=Pr.lengthSq(),_=Math.abs(1-d*d);let g,v,y,b;if(_>0)if(g=d*m-h,v=d*h-m,b=u*_,g>=0)if(v>=-b)if(v<=b){const A=1/_;g*=A,v*=A,y=g*(g+d*v+2*h)+v*(d*g+v+2*m)+p}else v=u,g=Math.max(0,-(d*v+h)),y=-g*g+v*(v+2*m)+p;else v=-u,g=Math.max(0,-(d*v+h)),y=-g*g+v*(v+2*m)+p;else v<=-b?(g=Math.max(0,-(-d*u+h)),v=g>0?-u:Math.min(Math.max(-u,-m),u),y=-g*g+v*(v+2*m)+p):v<=b?(g=0,v=Math.min(Math.max(-u,-m),u),y=v*(v+2*m)+p):(g=Math.max(0,-(d*u+h)),v=g>0?u:Math.min(Math.max(-u,-m),u),y=-g*g+v*(v+2*m)+p);else v=d>0?-u:u,g=Math.max(0,-(d*v+h)),y=-g*g+v*(v+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Fp).addScaledVector(Ju,v),y}intersectSphere(e,i){Wa.subVectors(e.center,this.origin);const r=Wa.dot(this.direction),l=Wa.dot(Wa)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,d,h,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,l=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,l=(e.min.x-v.x)*p),_>=0?(u=(e.min.y-v.y)*_,d=(e.max.y-v.y)*_):(u=(e.max.y-v.y)*_,d=(e.min.y-v.y)*_),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-v.z)*g,m=(e.max.z-v.z)*g):(h=(e.max.z-v.z)*g,m=(e.min.z-v.z)*g),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Wa)!==null}intersectTriangle(e,i,r,l,u){Bp.subVectors(i,e),$u.subVectors(r,e),Hp.crossVectors(Bp,$u);let d=this.direction.dot(Hp),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Pr.subVectors(this.origin,e);const m=h*this.direction.dot($u.crossVectors(Pr,$u));if(m<0)return null;const p=h*this.direction.dot(Bp.cross(Pr));if(p<0||m+p>d)return null;const _=-h*Pr.dot(Hp);return _<0?null:this.at(_/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class E0 extends xc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=ry,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const aS=new fn,ms=new Sy,tf=new Gf,rS=new Z,ef=new Z,nf=new Z,af=new Z,Gp=new Z,rf=new Z,sS=new Z,sf=new Z;class fi extends ui{constructor(e=new Yn,i=new E0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){rf.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const _=h[m],g=u[m];_!==0&&(Gp.fromBufferAttribute(g,e),d?rf.addScaledVector(Gp,_):rf.addScaledVector(Gp.sub(i),_))}i.add(rf)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),tf.copy(r.boundingSphere),tf.applyMatrix4(u),ms.copy(e.ray).recast(e.near),!(tf.containsPoint(ms.origin)===!1&&(ms.intersectSphere(tf,rS)===null||ms.origin.distanceToSquared(rS)>(e.far-e.near)**2))&&(aS.copy(u).invert(),ms.copy(e.ray).applyMatrix4(aS),!(r.boundingBox!==null&&ms.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ms)))}_computeIntersections(e,i,r){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,y=u.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,A=v.length;b<A;b++){const S=v[b],M=d[S.materialIndex],w=Math.max(S.start,y.start),U=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let N=w,B=U;N<B;N+=3){const I=h.getX(N),z=h.getX(N+1),E=h.getX(N+2);l=of(this,M,e,r,p,_,g,I,z,E),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),A=Math.min(h.count,y.start+y.count);for(let S=b,M=A;S<M;S+=3){const w=h.getX(S),U=h.getX(S+1),N=h.getX(S+2);l=of(this,d,e,r,p,_,g,w,U,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let b=0,A=v.length;b<A;b++){const S=v[b],M=d[S.materialIndex],w=Math.max(S.start,y.start),U=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let N=w,B=U;N<B;N+=3){const I=N,z=N+1,E=N+2;l=of(this,M,e,r,p,_,g,I,z,E),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),A=Math.min(m.count,y.start+y.count);for(let S=b,M=A;S<M;S+=3){const w=S,U=S+1,N=S+2;l=of(this,d,e,r,p,_,g,w,U,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function _T(s,e,i,r,l,u,d,h){let m;if(e.side===li?m=r.intersectTriangle(d,u,l,!0,h):m=r.intersectTriangle(l,u,d,e.side===Gr,h),m===null)return null;sf.copy(h),sf.applyMatrix4(s.matrixWorld);const p=i.ray.origin.distanceTo(sf);return p<i.near||p>i.far?null:{distance:p,point:sf.clone(),object:s}}function of(s,e,i,r,l,u,d,h,m,p){s.getVertexPosition(h,ef),s.getVertexPosition(m,nf),s.getVertexPosition(p,af);const _=_T(s,e,i,r,ef,nf,af,sS);if(_){const g=new Z;Ji.getBarycoord(sS,ef,nf,af,g),l&&(_.uv=Ji.getInterpolatedAttribute(l,h,m,p,g,new xe)),u&&(_.uv1=Ji.getInterpolatedAttribute(u,h,m,p,g,new xe)),d&&(_.normal=Ji.getInterpolatedAttribute(d,h,m,p,g,new Z),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new Z,materialIndex:0};Ji.getNormal(ef,nf,af,v.normal),_.face=v,_.barycoord=g}return _}class xT extends $n{constructor(e=null,i=1,r=1,l,u,d,h,m,p=Fn,_=Fn,g,v){super(null,d,h,m,p,_,l,u,g,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ST extends ea{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vp=new Z,yT=new Z,MT=new ge;class Ss{constructor(e=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Vp.subVectors(r,i).cross(yT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Vp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||MT.getNormalMatrix(e),l=this.coplanarPoint(Vp).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Gf,bT=new xe(.5,.5),lf=new Z;class yy{constructor(e=new Ss,i=new Ss,r=new Ss,l=new Ss,u=new Ss,d=new Ss){this.planes=[e,i,r,l,u,d]}set(e,i,r,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ba,r=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],m=u[2],p=u[3],_=u[4],g=u[5],v=u[6],y=u[7],b=u[8],A=u[9],S=u[10],M=u[11],w=u[12],U=u[13],N=u[14],B=u[15];if(l[0].setComponents(p-d,y-_,M-b,B-w).normalize(),l[1].setComponents(p+d,y+_,M+b,B+w).normalize(),l[2].setComponents(p+h,y+g,M+A,B+U).normalize(),l[3].setComponents(p-h,y-g,M-A,B-U).normalize(),r)l[4].setComponents(m,v,S,N).normalize(),l[5].setComponents(p-m,y-v,M-S,B-N).normalize();else if(l[4].setComponents(p-m,y-v,M-S,B-N).normalize(),i===ba)l[5].setComponents(p+m,y+v,M+S,B+N).normalize();else if(i===Of)l[5].setComponents(m,v,S,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const i=bT.distanceTo(e.center);return gs.radius=.7071067811865476+i,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(lf.x=l.normal.x>0?e.max.x:e.min.x,lf.y=l.normal.y>0?e.max.y:e.min.y,lf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(lf)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ET extends xc{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const oS=new fn,e0=new Sy,cf=new Gf,uf=new Z;class My extends ui{constructor(e=new Yn,i=new ET){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),cf.copy(r.boundingSphere),cf.applyMatrix4(l),cf.radius+=u,e.ray.intersectsSphere(cf)===!1)return;oS.copy(l).invert(),e0.copy(e.ray).applyMatrix4(oS);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=r.index,g=r.attributes.position;if(p!==null){const v=Math.max(0,d.start),y=Math.min(p.count,d.start+d.count);for(let b=v,A=y;b<A;b++){const S=p.getX(b);uf.fromBufferAttribute(g,S),lS(uf,S,m,l,e,i,this)}}else{const v=Math.max(0,d.start),y=Math.min(g.count,d.start+d.count);for(let b=v,A=y;b<A;b++)uf.fromBufferAttribute(g,b),lS(uf,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function lS(s,e,i,r,l,u,d){const h=e0.distanceSqToPoint(s);if(h<i){const m=new Z;e0.closestPointToPoint(s,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;u.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class by extends $n{constructor(e=[],i=As,r,l,u,d,h,m,p,_){super(e,i,r,l,u,d,h,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fc extends $n{constructor(e,i,r=Ca,l,u,d,h=Fn,m=Fn,p,_=$a,g=1){if(_!==$a&&_!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:g};super(v,l,u,d,h,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new b0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class TT extends fc{constructor(e,i=Ca,r=As,l,u,d=Fn,h=Fn,m,p=$a){const _={width:e,height:e,depth:1},g=[_,_,_,_,_,_];super(e,e,i,r,l,u,d,h,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ey extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sc extends Yn{constructor(e=1,i=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],_=[],g=[];let v=0,y=0;b("z","y","x",-1,-1,r,i,e,d,u,0),b("z","y","x",1,-1,r,i,-e,d,u,1),b("x","z","y",1,1,e,r,i,l,d,2),b("x","z","y",1,-1,e,r,-i,l,d,3),b("x","y","z",1,-1,e,i,r,l,u,4),b("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(m),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2));function b(A,S,M,w,U,N,B,I,z,E,D){const ft=N/z,G=B/E,et=N/2,rt=B/2,lt=I/2,X=z+1,L=E+1;let O=0,tt=0;const it=new Z;for(let K=0;K<L;K++){const At=K*G-rt;for(let Mt=0;Mt<X;Mt++){const Bt=Mt*ft-et;it[A]=Bt*w,it[S]=At*U,it[M]=lt,p.push(it.x,it.y,it.z),it[A]=0,it[S]=0,it[M]=I>0?1:-1,_.push(it.x,it.y,it.z),g.push(Mt/z),g.push(1-K/E),O+=1}}for(let K=0;K<E;K++)for(let At=0;At<z;At++){const Mt=v+At+X*K,Bt=v+At+X*(K+1),H=v+(At+1)+X*(K+1),ut=v+(At+1)+X*K;m.push(Mt,Bt,ut),m.push(Bt,H,ut),tt+=6}h.addGroup(y,tt,D),y+=tt,v+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class AT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),u=0;i.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),u+=r.distanceTo(l),i.push(u),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const u=r.length;let d;i?d=i:d=e*r[u-1];let h=0,m=u-1,p;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),p=r[l]-d,p<0)h=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,r[l]===d)return l/(u-1);const _=r[l],v=r[l+1]-_,y=(d-_)/v;return(l+y)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const d=this.getPoint(l),h=this.getPoint(u),m=i||(d.isVector2?new xe:new Z);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new Z,l=[],u=[],d=[],h=new Z,m=new fn;for(let y=0;y<=e;y++){const b=y/e;l[y]=this.getTangentAt(b,new Z)}u[0]=new Z,d[0]=new Z;let p=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),v=Math.abs(l[0].z);_<=p&&(p=_,r.set(1,0,0)),g<=p&&(p=g,r.set(0,1,0)),v<=p&&r.set(0,0,1),h.crossVectors(l[0],r).normalize(),u[0].crossVectors(l[0],h),d[0].crossVectors(l[0],u[0]);for(let y=1;y<=e;y++){if(u[y]=u[y-1].clone(),d[y]=d[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const b=Math.acos(be(l[y-1].dot(l[y]),-1,1));u[y].applyMatrix4(m.makeRotationAxis(h,b))}d[y].crossVectors(l[y],u[y])}if(i===!0){let y=Math.acos(be(u[0].dot(u[e]),-1,1));y/=e,l[0].dot(h.crossVectors(u[0],u[e]))>0&&(y=-y);for(let b=1;b<=e;b++)u[b].applyMatrix4(m.makeRotationAxis(l[b],y*b)),d[b].crossVectors(l[b],u[b])}return{tangents:l,normals:u,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function T0(){let s=0,e=0,i=0,r=0;function l(u,d,h,m){s=u,e=h,i=-3*u+3*d-2*h-m,r=2*u-2*d+h+m}return{initCatmullRom:function(u,d,h,m,p){l(d,h,p*(h-u),p*(m-d))},initNonuniformCatmullRom:function(u,d,h,m,p,_,g){let v=(d-u)/p-(h-u)/(p+_)+(h-d)/_,y=(h-d)/_-(m-d)/(_+g)+(m-h)/g;v*=_,y*=_,l(d,h,v,y)},calc:function(u){const d=u*u,h=d*u;return s+e*u+i*d+r*h}}}const ff=new Z,kp=new T0,Xp=new T0,qp=new T0;class CT extends AT{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new Z){const r=i,l=this.points,u=l.length,d=(u-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/u)+1)*u:m===0&&h===u-1&&(h=u-2,m=1);let p,_;this.closed||h>0?p=l[(h-1)%u]:(ff.subVectors(l[0],l[1]).add(l[0]),p=ff);const g=l[h%u],v=l[(h+1)%u];if(this.closed||h+2<u?_=l[(h+2)%u]:(ff.subVectors(l[u-1],l[u-2]).add(l[u-1]),_=ff),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let b=Math.pow(p.distanceToSquared(g),y),A=Math.pow(g.distanceToSquared(v),y),S=Math.pow(v.distanceToSquared(_),y);A<1e-4&&(A=1),b<1e-4&&(b=A),S<1e-4&&(S=A),kp.initNonuniformCatmullRom(p.x,g.x,v.x,_.x,b,A,S),Xp.initNonuniformCatmullRom(p.y,g.y,v.y,_.y,b,A,S),qp.initNonuniformCatmullRom(p.z,g.z,v.z,_.z,b,A,S)}else this.curveType==="catmullrom"&&(kp.initCatmullRom(p.x,g.x,v.x,_.x,this.tension),Xp.initCatmullRom(p.y,g.y,v.y,_.y,this.tension),qp.initCatmullRom(p.z,g.z,v.z,_.z,this.tension));return r.set(kp.calc(m),Xp.calc(m),qp.calc(m)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new Z().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class yc extends Yn{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,_=m+1,g=e/h,v=i/m,y=[],b=[],A=[],S=[];for(let M=0;M<_;M++){const w=M*v-d;for(let U=0;U<p;U++){const N=U*g-u;b.push(N,-w,0),A.push(0,0,1),S.push(U/h),S.push(1-M/m)}}for(let M=0;M<m;M++)for(let w=0;w<h;w++){const U=w+p*M,N=w+p*(M+1),B=w+1+p*(M+1),I=w+1+p*M;y.push(U,N,I),y.push(N,B,I)}this.setIndex(y),this.setAttribute("position",new $e(b,3)),this.setAttribute("normal",new $e(A,3)),this.setAttribute("uv",new $e(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.width,e.height,e.widthSegments,e.heightSegments)}}function Xo(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Jn(s){const e={};for(let i=0;i<s.length;i++){const r=Xo(s[i]);for(const l in r)e[l]=r[l]}return e}function wT(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function Ty(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const dc={clone:Xo,merge:Jn};var RT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends xc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RT,this.fragmentShader=DT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xo(e.uniforms),this.uniformsGroups=wT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Ay extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class NT extends xc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=TE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UT extends xc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const df=new Z,hf=new Zo,ga=new Z;class Cy extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=ba,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(df,hf,ga),ga.x===1&&ga.y===1&&ga.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,hf,ga.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(df,hf,ga),ga.x===1&&ga.y===1&&ga.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,hf,ga.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zr=new Z,cS=new xe,uS=new xe;class Mi extends Cy{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=uc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,i){return this.getViewBounds(e,cS,uS),i.subVectors(uS,cS)}setViewOffset(e,i,r,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ac*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*r/p,l*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class A0 extends Cy{constructor(e=-1,i=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=_*this.view.offsetY,m=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class LT extends Yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ro=-90,Do=1;class OT extends ui{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Mi(Ro,Do,e,i);l.layers=this.layers,this.add(l);const u=new Mi(Ro,Do,e,i);u.layers=this.layers,this.add(u);const d=new Mi(Ro,Do,e,i);d.layers=this.layers,this.add(d);const h=new Mi(Ro,Do,e,i);h.layers=this.layers,this.add(h);const m=new Mi(Ro,Do,e,i);m.layers=this.layers,this.add(m);const p=new Mi(Ro,Do,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(e===ba)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Of)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,_]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(r,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(g,v,y),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class PT extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=IT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function IT(){this._document.hidden===!1&&this.reset()}function fS(s,e,i,r){const l=FT(r);switch(i){case fy:return s*e;case hy:return s*e/l.components*l.byteLength;case v0:return s*e/l.components*l.byteLength;case Vo:return s*e*2/l.components*l.byteLength;case _0:return s*e*2/l.components*l.byteLength;case dy:return s*e*3/l.components*l.byteLength;case ta:return s*e*4/l.components*l.byteLength;case x0:return s*e*4/l.components*l.byteLength;case Ef:case Tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Af:case Cf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Em:case Am:return Math.max(s,16)*Math.max(e,8)/4;case bm:case Tm:return Math.max(s,8)*Math.max(e,8)/2;case Cm:case wm:case Dm:case Nm:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rm:case Um:case Lm:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Om:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pm:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zm:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Im:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fm:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bm:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hm:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gm:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vm:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case km:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xm:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qm:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ym:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wm:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jm:case Zm:case Km:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Qm:case Jm:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $m:case t0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function FT(s){switch(s){case Fi:case oy:return{byteLength:1,components:1};case lc:case ly:case bi:return{byteLength:2,components:1};case m0:case g0:return{byteLength:2,components:4};case Ca:case p0:case Ma:return{byteLength:4,components:1};case cy:case uy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:o0}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=o0);function wy(){let s=null,e=!1,i=null,r=null;function l(u,d){i(u,d),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){s=u}}}function BT(s){const e=new WeakMap;function i(h,m){const p=h.array,_=h.usage,g=p.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,p,_),h.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,m,p){const _=m.array,g=m.updateRanges;if(s.bindBuffer(p,h),g.length===0)s.bufferSubData(p,0,_);else{g.sort((y,b)=>y.start-b.start);let v=0;for(let y=1;y<g.length;y++){const b=g[v],A=g[y];A.start<=b.start+b.count+1?b.count=Math.max(b.count,A.start+A.count-b.start):(++v,g[v]=A)}g.length=v+1;for(let y=0,b=g.length;y<b;y++){const A=g[y];s.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:l,remove:u,update:d}}var HT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GT=`#ifdef USE_ALPHAHASH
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
#endif`,VT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YT=`#ifdef USE_AOMAP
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
#endif`,WT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jT=`#ifdef USE_BATCHING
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
#endif`,ZT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$T=`#ifdef USE_IRIDESCENCE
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
#endif`,tA=`#ifdef USE_BUMPMAP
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
#endif`,eA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cA=`#define PI 3.141592653589793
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
} // validated`,uA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fA=`vec3 transformedNormal = objectNormal;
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
#endif`,dA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gA="gl_FragColor = linearToOutputTexel( gl_FragColor );",vA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_A=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,SA=`#ifdef USE_ENVMAP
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
#endif`,yA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MA=`#ifdef USE_ENVMAP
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
#endif`,bA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CA=`#ifdef USE_GRADIENTMAP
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
}`,wA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NA=`uniform bool receiveShadow;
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
#endif`,UA=`#ifdef USE_ENVMAP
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
#endif`,LA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IA=`PhysicalMaterial material;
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
#endif`,FA=`uniform sampler2D dfgLUT;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
}`,BA=`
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
#endif`,HA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,GA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZA=`#if defined( USE_POINTS_UV )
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
#endif`,KA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$A=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`#ifdef USE_MORPHTARGETS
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
#endif`,n3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l3=`#ifdef USE_NORMALMAP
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
#endif`,c3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E3=`float getShadowMask() {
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
}`,T3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A3=`#ifdef USE_SKINNING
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
#endif`,C3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w3=`#ifdef USE_SKINNING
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
#endif`,R3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#ifdef USE_TRANSMISSION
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
#endif`,P3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H3=`uniform sampler2D t2D;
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
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q3=`#include <common>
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
}`,Y3=`#if DEPTH_PACKING == 3200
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
}`,W3=`#define DISTANCE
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
}`,j3=`#define DISTANCE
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
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`uniform float scale;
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
}`,J3=`uniform vec3 diffuse;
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
}`,$3=`#include <common>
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#define LAMBERT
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
}`,n2=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,i2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,r2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,o2=`#define PHONG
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
}`,l2=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,c2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,d2=`#define TOON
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
}`,h2=`uniform float size;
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#include <common>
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
}`,g2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:HT,alphahash_pars_fragment:GT,alphamap_fragment:VT,alphamap_pars_fragment:kT,alphatest_fragment:XT,alphatest_pars_fragment:qT,aomap_fragment:YT,aomap_pars_fragment:WT,batching_pars_vertex:jT,batching_vertex:ZT,begin_vertex:KT,beginnormal_vertex:QT,bsdfs:JT,iridescence_fragment:$T,bumpmap_pars_fragment:tA,clipping_planes_fragment:eA,clipping_planes_pars_fragment:nA,clipping_planes_pars_vertex:iA,clipping_planes_vertex:aA,color_fragment:rA,color_pars_fragment:sA,color_pars_vertex:oA,color_vertex:lA,common:cA,cube_uv_reflection_fragment:uA,defaultnormal_vertex:fA,displacementmap_pars_vertex:dA,displacementmap_vertex:hA,emissivemap_fragment:pA,emissivemap_pars_fragment:mA,colorspace_fragment:gA,colorspace_pars_fragment:vA,envmap_fragment:_A,envmap_common_pars_fragment:xA,envmap_pars_fragment:SA,envmap_pars_vertex:yA,envmap_physical_pars_fragment:UA,envmap_vertex:MA,fog_vertex:bA,fog_pars_vertex:EA,fog_fragment:TA,fog_pars_fragment:AA,gradientmap_pars_fragment:CA,lightmap_pars_fragment:wA,lights_lambert_fragment:RA,lights_lambert_pars_fragment:DA,lights_pars_begin:NA,lights_toon_fragment:LA,lights_toon_pars_fragment:OA,lights_phong_fragment:PA,lights_phong_pars_fragment:zA,lights_physical_fragment:IA,lights_physical_pars_fragment:FA,lights_fragment_begin:BA,lights_fragment_maps:HA,lights_fragment_end:GA,logdepthbuf_fragment:VA,logdepthbuf_pars_fragment:kA,logdepthbuf_pars_vertex:XA,logdepthbuf_vertex:qA,map_fragment:YA,map_pars_fragment:WA,map_particle_fragment:jA,map_particle_pars_fragment:ZA,metalnessmap_fragment:KA,metalnessmap_pars_fragment:QA,morphinstance_vertex:JA,morphcolor_vertex:$A,morphnormal_vertex:t3,morphtarget_pars_vertex:e3,morphtarget_vertex:n3,normal_fragment_begin:i3,normal_fragment_maps:a3,normal_pars_fragment:r3,normal_pars_vertex:s3,normal_vertex:o3,normalmap_pars_fragment:l3,clearcoat_normal_fragment_begin:c3,clearcoat_normal_fragment_maps:u3,clearcoat_pars_fragment:f3,iridescence_pars_fragment:d3,opaque_fragment:h3,packing:p3,premultiplied_alpha_fragment:m3,project_vertex:g3,dithering_fragment:v3,dithering_pars_fragment:_3,roughnessmap_fragment:x3,roughnessmap_pars_fragment:S3,shadowmap_pars_fragment:y3,shadowmap_pars_vertex:M3,shadowmap_vertex:b3,shadowmask_pars_fragment:E3,skinbase_vertex:T3,skinning_pars_vertex:A3,skinning_vertex:C3,skinnormal_vertex:w3,specularmap_fragment:R3,specularmap_pars_fragment:D3,tonemapping_fragment:N3,tonemapping_pars_fragment:U3,transmission_fragment:L3,transmission_pars_fragment:O3,uv_pars_fragment:P3,uv_pars_vertex:z3,uv_vertex:I3,worldpos_vertex:F3,background_vert:B3,background_frag:H3,backgroundCube_vert:G3,backgroundCube_frag:V3,cube_vert:k3,cube_frag:X3,depth_vert:q3,depth_frag:Y3,distance_vert:W3,distance_frag:j3,equirect_vert:Z3,equirect_frag:K3,linedashed_vert:Q3,linedashed_frag:J3,meshbasic_vert:$3,meshbasic_frag:t2,meshlambert_vert:e2,meshlambert_frag:n2,meshmatcap_vert:i2,meshmatcap_frag:a2,meshnormal_vert:r2,meshnormal_frag:s2,meshphong_vert:o2,meshphong_frag:l2,meshphysical_vert:c2,meshphysical_frag:u2,meshtoon_vert:f2,meshtoon_frag:d2,points_vert:h2,points_frag:p2,shadow_vert:m2,shadow_frag:g2,sprite_vert:v2,sprite_frag:_2},zt={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Sa={basic:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Jn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Jn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Jn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Jn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Jn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Jn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Jn([zt.common,zt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Jn([zt.lights,zt.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Sa.physical={uniforms:Jn([Sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const pf={r:0,b:0,g:0},vs=new tr,x2=new fn;function S2(s,e,i,r,l,u){const d=new Ie(0);let h=l===!0?0:1,m,p,_=null,g=0,v=null;function y(w){let U=w.isScene===!0?w.background:null;if(U&&U.isTexture){const N=w.backgroundBlurriness>0;U=e.get(U,N)}return U}function b(w){let U=!1;const N=y(w);N===null?S(d,h):N&&N.isColor&&(S(N,1),U=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,u):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(s.autoClear||U)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function A(w,U){const N=y(U);N&&(N.isCubeTexture||N.mapping===Hf)?(p===void 0&&(p=new fi(new Sc(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Xo(Sa.backgroundCube.uniforms),vertexShader:Sa.backgroundCube.vertexShader,fragmentShader:Sa.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(B,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),vs.copy(U.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),p.material.uniforms.envMap.value=N,p.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(vs)),p.material.toneMapped=ze.getTransfer(N.colorSpace)!==Xe,(_!==N||g!==N.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,_=N,g=N.version,v=s.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):N&&N.isTexture&&(m===void 0&&(m=new fi(new yc(2,2),new un({name:"BackgroundMaterial",uniforms:Xo(Sa.background.uniforms),vertexShader:Sa.background.vertexShader,fragmentShader:Sa.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=N,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=ze.getTransfer(N.colorSpace)!==Xe,N.matrixAutoUpdate===!0&&N.updateMatrix(),m.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||g!==N.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,_=N,g=N.version,v=s.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function S(w,U){w.getRGB(pf,Ty(s)),i.buffers.color.setClear(pf.r,pf.g,pf.b,U,u)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,U=1){d.set(w),h=U,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,S(d,h)},render:b,addToRenderList:A,dispose:M}}function y2(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let u=l,d=!1;function h(G,et,rt,lt,X){let L=!1;const O=g(G,lt,rt,et);u!==O&&(u=O,p(u.object)),L=y(G,lt,rt,X),L&&b(G,lt,rt,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(L||d)&&(d=!1,N(G,et,rt,lt),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function m(){return s.createVertexArray()}function p(G){return s.bindVertexArray(G)}function _(G){return s.deleteVertexArray(G)}function g(G,et,rt,lt){const X=lt.wireframe===!0;let L=r[et.id];L===void 0&&(L={},r[et.id]=L);const O=G.isInstancedMesh===!0?G.id:0;let tt=L[O];tt===void 0&&(tt={},L[O]=tt);let it=tt[rt.id];it===void 0&&(it={},tt[rt.id]=it);let K=it[X];return K===void 0&&(K=v(m()),it[X]=K),K}function v(G){const et=[],rt=[],lt=[];for(let X=0;X<i;X++)et[X]=0,rt[X]=0,lt[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:rt,attributeDivisors:lt,object:G,attributes:{},index:null}}function y(G,et,rt,lt){const X=u.attributes,L=et.attributes;let O=0;const tt=rt.getAttributes();for(const it in tt)if(tt[it].location>=0){const At=X[it];let Mt=L[it];if(Mt===void 0&&(it==="instanceMatrix"&&G.instanceMatrix&&(Mt=G.instanceMatrix),it==="instanceColor"&&G.instanceColor&&(Mt=G.instanceColor)),At===void 0||At.attribute!==Mt||Mt&&At.data!==Mt.data)return!0;O++}return u.attributesNum!==O||u.index!==lt}function b(G,et,rt,lt){const X={},L=et.attributes;let O=0;const tt=rt.getAttributes();for(const it in tt)if(tt[it].location>=0){let At=L[it];At===void 0&&(it==="instanceMatrix"&&G.instanceMatrix&&(At=G.instanceMatrix),it==="instanceColor"&&G.instanceColor&&(At=G.instanceColor));const Mt={};Mt.attribute=At,At&&At.data&&(Mt.data=At.data),X[it]=Mt,O++}u.attributes=X,u.attributesNum=O,u.index=lt}function A(){const G=u.newAttributes;for(let et=0,rt=G.length;et<rt;et++)G[et]=0}function S(G){M(G,0)}function M(G,et){const rt=u.newAttributes,lt=u.enabledAttributes,X=u.attributeDivisors;rt[G]=1,lt[G]===0&&(s.enableVertexAttribArray(G),lt[G]=1),X[G]!==et&&(s.vertexAttribDivisor(G,et),X[G]=et)}function w(){const G=u.newAttributes,et=u.enabledAttributes;for(let rt=0,lt=et.length;rt<lt;rt++)et[rt]!==G[rt]&&(s.disableVertexAttribArray(rt),et[rt]=0)}function U(G,et,rt,lt,X,L,O){O===!0?s.vertexAttribIPointer(G,et,rt,X,L):s.vertexAttribPointer(G,et,rt,lt,X,L)}function N(G,et,rt,lt){A();const X=lt.attributes,L=rt.getAttributes(),O=et.defaultAttributeValues;for(const tt in L){const it=L[tt];if(it.location>=0){let K=X[tt];if(K===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(K=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(K=G.instanceColor)),K!==void 0){const At=K.normalized,Mt=K.itemSize,Bt=e.get(K);if(Bt===void 0)continue;const H=Bt.buffer,ut=Bt.type,Y=Bt.bytesPerElement,dt=ut===s.INT||ut===s.UNSIGNED_INT||K.gpuType===p0;if(K.isInterleavedBufferAttribute){const xt=K.data,bt=xt.stride,Dt=K.offset;if(xt.isInstancedInterleavedBuffer){for(let St=0;St<it.locationSize;St++)M(it.location+St,xt.meshPerAttribute);G.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let St=0;St<it.locationSize;St++)S(it.location+St);s.bindBuffer(s.ARRAY_BUFFER,H);for(let St=0;St<it.locationSize;St++)U(it.location+St,Mt/it.locationSize,ut,At,bt*Y,(Dt+Mt/it.locationSize*St)*Y,dt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<it.locationSize;xt++)M(it.location+xt,K.meshPerAttribute);G.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<it.locationSize;xt++)S(it.location+xt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let xt=0;xt<it.locationSize;xt++)U(it.location+xt,Mt/it.locationSize,ut,At,Mt*Y,Mt/it.locationSize*xt*Y,dt)}}else if(O!==void 0){const At=O[tt];if(At!==void 0)switch(At.length){case 2:s.vertexAttrib2fv(it.location,At);break;case 3:s.vertexAttrib3fv(it.location,At);break;case 4:s.vertexAttrib4fv(it.location,At);break;default:s.vertexAttrib1fv(it.location,At)}}}}w()}function B(){D();for(const G in r){const et=r[G];for(const rt in et){const lt=et[rt];for(const X in lt){const L=lt[X];for(const O in L)_(L[O].object),delete L[O];delete lt[X]}}delete r[G]}}function I(G){if(r[G.id]===void 0)return;const et=r[G.id];for(const rt in et){const lt=et[rt];for(const X in lt){const L=lt[X];for(const O in L)_(L[O].object),delete L[O];delete lt[X]}}delete r[G.id]}function z(G){for(const et in r){const rt=r[et];for(const lt in rt){const X=rt[lt];if(X[G.id]===void 0)continue;const L=X[G.id];for(const O in L)_(L[O].object),delete L[O];delete X[G.id]}}}function E(G){for(const et in r){const rt=r[et],lt=G.isInstancedMesh===!0?G.id:0,X=rt[lt];if(X!==void 0){for(const L in X){const O=X[L];for(const tt in O)_(O[tt].object),delete O[tt];delete X[L]}delete rt[lt],Object.keys(rt).length===0&&delete r[et]}}}function D(){ft(),d=!0,u!==l&&(u=l,p(u.object))}function ft(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:D,resetDefaultState:ft,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:S,disableUnusedAttributes:w}}function M2(s,e,i){let r;function l(p){r=p}function u(p,_){s.drawArrays(r,p,_),i.update(_,r,1)}function d(p,_,g){g!==0&&(s.drawArraysInstanced(r,p,_,g),i.update(_,r,g))}function h(p,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,g);let y=0;for(let b=0;b<g;b++)y+=_[b];i.update(y,r,1)}function m(p,_,g,v){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<p.length;b++)d(p[b],_[b],v[b]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,_,0,v,0,g);let b=0;for(let A=0;A<g;A++)b+=_[A]*v[A];i.update(b,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function b2(s,e,i,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==ta&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const E=z===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Fi&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ma&&!E)}function m(z){if(z==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(ue("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=s.getParameter(s.MAX_SAMPLES),I=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:N,maxSamples:B,samples:I}}function E2(s){const e=this;let i=null,r=0,l=!1,u=!1;const d=new Ss,h=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||r!==0||l;return l=v,r=g.length,y},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,y){const b=g.clippingPlanes,A=g.clipIntersection,S=g.clipShadows,M=s.get(g);if(!l||b===null||b.length===0||u&&!S)u?_(null):p();else{const w=u?0:r,U=w*4;let N=M.clippingState||null;m.value=N,N=_(b,v,U,y);for(let B=0;B!==U;++B)N[B]=i[B];M.clippingState=N,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,v,y,b){const A=g!==null?g.length:0;let S=null;if(A!==0){if(S=m.value,b!==!0||S===null){const M=y+A*4,w=v.matrixWorldInverse;h.getNormalMatrix(w),(S===null||S.length<M)&&(S=new Float32Array(M));for(let U=0,N=y;U!==A;++U,N+=4)d.copy(g[U]).applyMatrix4(w,h),d.normal.toArray(S,N),S[N+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}const Br=4,dS=[.125,.215,.35,.446,.526,.582],Ms=20,T2=256,jl=new A0,hS=new Ie;let Yp=null,Wp=0,jp=0,Zp=!1;const A2=new Z;class pS{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,u={}){const{size:d=256,position:h=A2}=u;Yp=this._renderer.getRenderTarget(),Wp=this._renderer.getActiveCubeFace(),jp=this._renderer.getActiveMipmapLevel(),Zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Yp,Wp,jp),this._renderer.xr.enabled=Zp,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===As||e.mapping===Go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yp=this._renderer.getRenderTarget(),Wp=this._renderer.getActiveCubeFace(),jp=this._renderer.getActiveMipmapLevel(),Zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:bi,format:ta,colorSpace:ko,depthBuffer:!1},l=mS(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mS(e,i,r);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=C2(u)),this._blurMaterial=R2(u,e,i),this._ggxMaterial=w2(u,e,i)}return l}_compileMaterial(e){const i=new fi(new Yn,e);this._renderer.compile(i,jl)}_sceneToCubeUV(e,i,r,l,u){const m=new Mi(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(hS),g.toneMapping=Aa,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fi(new Sc,new E0({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,S=A.material;let M=!1;const w=e.background;w?w.isColor&&(S.color.copy(w),e.background=null,M=!0):(S.color.copy(hS),M=!0);for(let U=0;U<6;U++){const N=U%3;N===0?(m.up.set(0,p[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+_[U],u.y,u.z)):N===1?(m.up.set(0,0,p[U]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+_[U],u.z)):(m.up.set(0,p[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+_[U]));const B=this._cubeSize;No(l,N*B,U>2?B:0,B,B),g.setRenderTarget(l),M&&g.render(A,m),g.render(e,m)}g.toneMapping=y,g.autoClear=v,e.background=w}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===As||e.mapping===Go;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=vS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gS());const u=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=u;const h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;No(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,jl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(e,u-1,u);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,u=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[r];h.material=d;const m=d.uniforms,p=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),g=Math.sqrt(p*p-_*_),v=0+p*1.25,y=g*v,{_lodMax:b}=this,A=this._sizeLods[r],S=3*A*(r>b-Br?r-b+Br:0),M=4*(this._cubeSize-A);m.envMap.value=e.texture,m.roughness.value=y,m.mipInt.value=b-i,No(u,S,M,3*A,2*A),l.setRenderTarget(u),l.render(h,jl),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=b-r,No(e,S,M,3*A,2*A),l.setRenderTarget(e),l.render(h,jl)}_blur(e,i,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[l];g.material=p;const v=p.uniforms,y=this._sizeLods[r]-1,b=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*Ms-1),A=u/b,S=isFinite(u)?1+Math.floor(_*A):Ms;S>Ms&&ue(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ms}`);const M=[];let w=0;for(let z=0;z<Ms;++z){const E=z/A,D=Math.exp(-E*E/2);M.push(D),z===0?w+=D:z<S&&(w+=2*D)}for(let z=0;z<M.length;z++)M[z]=M[z]/w;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=M,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:U}=this;v.dTheta.value=b,v.mipInt.value=U-r;const N=this._sizeLods[l],B=3*N*(l>U-Br?l-U+Br:0),I=4*(this._cubeSize-N);No(i,B,I,3*N,2*N),m.setRenderTarget(i),m.render(g,jl)}}function C2(s){const e=[],i=[],r=[];let l=s;const u=s-Br+1+dS.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);e.push(h);let m=1/h;d>s-Br?m=dS[d-s+Br-1]:d===0&&(m=0),i.push(m);const p=1/(h-2),_=-p,g=1+p,v=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,b=6,A=3,S=2,M=1,w=new Float32Array(A*b*y),U=new Float32Array(S*b*y),N=new Float32Array(M*b*y);for(let I=0;I<y;I++){const z=I%3*2/3-1,E=I>2?0:-1,D=[z,E,0,z+2/3,E,0,z+2/3,E+1,0,z,E,0,z+2/3,E+1,0,z,E+1,0];w.set(D,A*b*I),U.set(v,S*b*I);const ft=[I,I,I,I,I,I];N.set(ft,M*b*I)}const B=new Yn;B.setAttribute("position",new ea(w,A)),B.setAttribute("uv",new ea(U,S)),B.setAttribute("faceIndex",new ea(N,M)),r.push(new fi(B,null)),l>Br&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function mS(s,e,i){const r=new ci(s,e,i);return r.texture.mapping=Hf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function No(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function w2(s,e,i){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vf(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function R2(s,e,i){const r=new Float32Array(Ms),l=new Z(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function gS(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function vS(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function Vf(){return`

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
	`}class Ry extends ci{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new by(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Sc(5,5,5),u=new un({name:"CubemapFromEquirect",uniforms:Xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:li,blending:Ta});u.uniforms.tEquirect.value=i;const d=new fi(l,u),h=i.minFilter;return i.minFilter===bs&&(i.minFilter=qn),new OT(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(u)}}function D2(s){let e=new WeakMap,i=new WeakMap,r=null;function l(v,y=!1){return v==null?null:y?d(v):u(v)}function u(v){if(v&&v.isTexture){const y=v.mapping;if(y===_p||y===xp)if(e.has(v)){const b=e.get(v).texture;return h(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const A=new Ry(b.height);return A.fromEquirectangularTexture(s,v),e.set(v,A),v.addEventListener("dispose",p),h(A.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture){const y=v.mapping,b=y===_p||y===xp,A=y===As||y===Go;if(b||A){let S=i.get(v);const M=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return r===null&&(r=new pS(s)),S=b?r.fromEquirectangular(v,S):r.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),S.texture;if(S!==void 0)return S.texture;{const w=v.image;return b&&w&&w.height>0||A&&w&&m(w)?(r===null&&(r=new pS(s)),S=b?r.fromEquirectangular(v):r.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),v.addEventListener("dispose",_),S.texture):null}}}return v}function h(v,y){return y===_p?v.mapping=As:y===xp&&(v.mapping=Go),v}function m(v){let y=0;const b=6;for(let A=0;A<b;A++)v[A]!==void 0&&y++;return y===b}function p(v){const y=v.target;y.removeEventListener("dispose",p);const b=e.get(y);b!==void 0&&(e.delete(y),b.dispose())}function _(v){const y=v.target;y.removeEventListener("dispose",_);const b=i.get(y);b!==void 0&&(i.delete(y),b.dispose())}function g(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:g}}function N2(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&zf("WebGLRenderer: "+r+" extension not supported."),l}}}function U2(s,e,i,r){const l={},u=new WeakMap;function d(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);v.removeEventListener("dispose",d),delete l[v.id];const y=u.get(v);y&&(e.remove(y),u.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(g,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,i.memory.geometries++),v}function m(g){const v=g.attributes;for(const y in v)e.update(v[y],s.ARRAY_BUFFER)}function p(g){const v=[],y=g.index,b=g.attributes.position;let A=0;if(b===void 0)return;if(y!==null){const w=y.array;A=y.version;for(let U=0,N=w.length;U<N;U+=3){const B=w[U+0],I=w[U+1],z=w[U+2];v.push(B,I,I,z,z,B)}}else{const w=b.array;A=b.version;for(let U=0,N=w.length/3-1;U<N;U+=3){const B=U+0,I=U+1,z=U+2;v.push(B,I,I,z,z,B)}}const S=new(b.count>=65535?xy:_y)(v,1);S.version=A;const M=u.get(g);M&&e.remove(M),u.set(g,S)}function _(g){const v=u.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&p(g)}else p(g);return u.get(g)}return{get:h,update:m,getWireframeAttribute:_}}function L2(s,e,i){let r;function l(v){r=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function m(v,y){s.drawElements(r,y,u,v*d),i.update(y,r,1)}function p(v,y,b){b!==0&&(s.drawElementsInstanced(r,y,u,v*d,b),i.update(y,r,b))}function _(v,y,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,u,v,0,b);let S=0;for(let M=0;M<b;M++)S+=y[M];i.update(S,r,1)}function g(v,y,b,A){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<v.length;M++)p(v[M]/d,y[M],A[M]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,u,v,0,A,0,b);let M=0;for(let w=0;w<b;w++)M+=y[w]*A[w];i.update(M,r,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function O2(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=h*(u/3);break;case s.LINES:i.lines+=h*(u/2);break;case s.LINE_STRIP:i.lines+=h*(u-1);break;case s.LINE_LOOP:i.lines+=h*u;break;case s.POINTS:i.points+=h*u;break;default:Be("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function P2(s,e,i){const r=new WeakMap,l=new hn;function u(d,h,m){const p=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=_!==void 0?_.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let ft=function(){E.dispose(),r.delete(h),h.removeEventListener("dispose",ft)};var y=ft;v!==void 0&&v.texture.dispose();const b=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let N=0;b===!0&&(N=1),A===!0&&(N=2),S===!0&&(N=3);let B=h.attributes.position.count*N,I=1;B>e.maxTextureSize&&(I=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const z=new Float32Array(B*I*4*g),E=new my(z,B,I,g);E.type=Ma,E.needsUpdate=!0;const D=N*4;for(let G=0;G<g;G++){const et=M[G],rt=w[G],lt=U[G],X=B*I*4*G;for(let L=0;L<et.count;L++){const O=L*D;b===!0&&(l.fromBufferAttribute(et,L),z[X+O+0]=l.x,z[X+O+1]=l.y,z[X+O+2]=l.z,z[X+O+3]=0),A===!0&&(l.fromBufferAttribute(rt,L),z[X+O+4]=l.x,z[X+O+5]=l.y,z[X+O+6]=l.z,z[X+O+7]=0),S===!0&&(l.fromBufferAttribute(lt,L),z[X+O+8]=l.x,z[X+O+9]=l.y,z[X+O+10]=l.z,z[X+O+11]=lt.itemSize===4?l.w:1)}}v={count:g,texture:E,size:new xe(B,I)},r.set(h,v),h.addEventListener("dispose",ft)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<p.length;S++)b+=p[S];const A=h.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",A),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:u}}function z2(s,e,i,r,l){let u=new WeakMap;function d(p){const _=l.render.frame,g=p.geometry,v=e.get(p,g);if(u.get(v)!==_&&(e.update(v),u.set(v,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),u.get(p)!==_&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const y=p.skeleton;u.get(y)!==_&&(y.update(),u.set(y,_))}return v}function h(){u=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const I2={[l0]:"LINEAR_TONE_MAPPING",[c0]:"REINHARD_TONE_MAPPING",[u0]:"CINEON_TONE_MAPPING",[f0]:"ACES_FILMIC_TONE_MAPPING",[h0]:"AGX_TONE_MAPPING",[Bf]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function F2(s,e,i,r,l){const u=new ci(e,i,{type:s,depthBuffer:r,stencilBuffer:l}),d=new ci(e,i,{type:bi,depthBuffer:!1,stencilBuffer:!1}),h=new Yn;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));const m=new Ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new fi(h,m),_=new A0(-1,1,1,-1,0,1);let g=null,v=null,y=!1,b,A=null,S=[],M=!1;this.setSize=function(w,U){u.setSize(w,U),d.setSize(w,U);for(let N=0;N<S.length;N++){const B=S[N];B.setSize&&B.setSize(w,U)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const U=u.width,N=u.height;for(let B=0;B<S.length;B++){const I=S[B];I.setSize&&I.setSize(U,N)}},this.begin=function(w,U){if(y||w.toneMapping===Aa&&S.length===0)return!1;if(A=U,U!==null){const N=U.width,B=U.height;(u.width!==N||u.height!==B)&&this.setSize(N,B)}return M===!1&&w.setRenderTarget(u),b=w.toneMapping,w.toneMapping=Aa,!0},this.hasRenderPass=function(){return M},this.end=function(w,U){w.toneMapping=b,y=!0;let N=u,B=d;for(let I=0;I<S.length;I++){const z=S[I];if(z.enabled!==!1&&(z.render(w,B,N,U),z.needsSwap!==!1)){const E=N;N=B,B=E}}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,m.defines={},ze.getTransfer(g)===Xe&&(m.defines.SRGB_TRANSFER="");const I=I2[v];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(A),w.render(p,_),A=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),d.dispose(),h.dispose(),m.dispose()}}const Dy=new $n,n0=new fc(1,1),Ny=new my,Uy=new rT,Ly=new by,_S=[],xS=[],SS=new Float32Array(16),yS=new Float32Array(9),MS=new Float32Array(4);function Ko(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let u=_S[l];if(u===void 0&&(u=new Float32Array(l),_S[l]=u),e!==0){r.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,s[d].toArray(u,h)}return u}function En(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function Tn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function kf(s,e){let i=xS[e];i===void 0&&(i=new Int32Array(e),xS[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function B2(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function H2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2fv(this.addr,e),Tn(i,e)}}function G2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;s.uniform3fv(this.addr,e),Tn(i,e)}}function V2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4fv(this.addr,e),Tn(i,e)}}function k2(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;MS.set(r),s.uniformMatrix2fv(this.addr,!1,MS),Tn(i,r)}}function X2(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;yS.set(r),s.uniformMatrix3fv(this.addr,!1,yS),Tn(i,r)}}function q2(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;SS.set(r),s.uniformMatrix4fv(this.addr,!1,SS),Tn(i,r)}}function Y2(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function W2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2iv(this.addr,e),Tn(i,e)}}function j2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3iv(this.addr,e),Tn(i,e)}}function Z2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4iv(this.addr,e),Tn(i,e)}}function K2(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function Q2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2uiv(this.addr,e),Tn(i,e)}}function J2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3uiv(this.addr,e),Tn(i,e)}}function $2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4uiv(this.addr,e),Tn(i,e)}}function tC(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(n0.compareFunction=i.isReversedDepthBuffer()?y0:S0,u=n0):u=Dy,i.setTexture2D(e||u,l)}function eC(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Uy,l)}function nC(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Ly,l)}function iC(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Ny,l)}function aC(s){switch(s){case 5126:return B2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return k2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return W2;case 35668:case 35672:return j2;case 35669:case 35673:return Z2;case 5125:return K2;case 36294:return Q2;case 36295:return J2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return tC;case 35679:case 36299:case 36307:return eC;case 35680:case 36300:case 36308:case 36293:return nC;case 36289:case 36303:case 36311:case 36292:return iC}}function rC(s,e){s.uniform1fv(this.addr,e)}function sC(s,e){const i=Ko(e,this.size,2);s.uniform2fv(this.addr,i)}function oC(s,e){const i=Ko(e,this.size,3);s.uniform3fv(this.addr,i)}function lC(s,e){const i=Ko(e,this.size,4);s.uniform4fv(this.addr,i)}function cC(s,e){const i=Ko(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function uC(s,e){const i=Ko(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function fC(s,e){const i=Ko(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function dC(s,e){s.uniform1iv(this.addr,e)}function hC(s,e){s.uniform2iv(this.addr,e)}function pC(s,e){s.uniform3iv(this.addr,e)}function mC(s,e){s.uniform4iv(this.addr,e)}function gC(s,e){s.uniform1uiv(this.addr,e)}function vC(s,e){s.uniform2uiv(this.addr,e)}function _C(s,e){s.uniform3uiv(this.addr,e)}function xC(s,e){s.uniform4uiv(this.addr,e)}function SC(s,e,i){const r=this.cache,l=e.length,u=kf(i,l);En(r,u)||(s.uniform1iv(this.addr,u),Tn(r,u));let d;this.type===s.SAMPLER_2D_SHADOW?d=n0:d=Dy;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function yC(s,e,i){const r=this.cache,l=e.length,u=kf(i,l);En(r,u)||(s.uniform1iv(this.addr,u),Tn(r,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Uy,u[d])}function MC(s,e,i){const r=this.cache,l=e.length,u=kf(i,l);En(r,u)||(s.uniform1iv(this.addr,u),Tn(r,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Ly,u[d])}function bC(s,e,i){const r=this.cache,l=e.length,u=kf(i,l);En(r,u)||(s.uniform1iv(this.addr,u),Tn(r,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Ny,u[d])}function EC(s){switch(s){case 5126:return rC;case 35664:return sC;case 35665:return oC;case 35666:return lC;case 35674:return cC;case 35675:return uC;case 35676:return fC;case 5124:case 35670:return dC;case 35667:case 35671:return hC;case 35668:case 35672:return pC;case 35669:case 35673:return mC;case 5125:return gC;case 36294:return vC;case 36295:return _C;case 36296:return xC;case 35678:case 36198:case 36298:case 36306:case 35682:return SC;case 35679:case 36299:case 36307:return yC;case 35680:case 36300:case 36308:case 36293:return MC;case 36289:case 36303:case 36311:case 36292:return bC}}class TC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=aC(i.type)}}class AC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=EC(i.type)}}class CC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],r)}}}const Kp=/(\w+)(\])?(\[|\.)?/g;function bS(s,e){s.seq.push(e),s.map[e.id]=e}function wC(s,e,i){const r=s.name,l=r.length;for(Kp.lastIndex=0;;){const u=Kp.exec(r),d=Kp.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){bS(i,p===void 0?new TC(h,s,e):new AC(h,s,e));break}else{let g=i.map[h];g===void 0&&(g=new CC(h),bS(i,g)),i=g}}}class wf{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),m=e.getUniformLocation(i,h.name);wC(h,m,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function ES(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const RC=37297;let DC=0;function NC(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const TS=new ge;function UC(s){ze._getMatrix(TS,ze.workingColorSpace,s);const e=`mat3( ${TS.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(s)){case Lf:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function AS(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),u=(s.getShaderInfoLog(e)||"").trim();if(r&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+NC(s.getShaderSource(e),h)}else return u}function LC(s,e){const i=UC(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const OC={[l0]:"Linear",[c0]:"Reinhard",[u0]:"Cineon",[f0]:"ACESFilmic",[h0]:"AgX",[Bf]:"Neutral",[d0]:"Custom"};function PC(s,e){const i=OC[e];return i===void 0?(ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mf=new Z;function zC(){ze.getLuminanceCoefficients(mf);const s=mf.x.toFixed(4),e=mf.y.toFixed(4),i=mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function FC(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function BC(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),d=u.name;let h=1;u.type===s.FLOAT_MAT2&&(h=2),u.type===s.FLOAT_MAT3&&(h=3),u.type===s.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:s.getAttribLocation(e,d),locationSize:h}}return i}function ec(s){return s!==""}function CS(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wS(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HC=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(s){return s.replace(HC,VC)}const GC=new Map;function VC(s,e){let i=_e[e];if(i===void 0){const r=GC.get(e);if(r!==void 0)i=_e[r],ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return i0(i)}const kC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function RS(s){return s.replace(kC,XC)}function XC(s,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function DS(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const qC={[bf]:"SHADOWMAP_TYPE_PCF",[$l]:"SHADOWMAP_TYPE_VSM"};function YC(s){return qC[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const WC={[As]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE",[Hf]:"ENVMAP_TYPE_CUBE_UV"};function jC(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":WC[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const ZC={[Go]:"ENVMAP_MODE_REFRACTION"};function KC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ZC[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QC={[ry]:"ENVMAP_BLENDING_MULTIPLY",[ME]:"ENVMAP_BLENDING_MIX",[bE]:"ENVMAP_BLENDING_ADD"};function JC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":QC[s.combine]||"ENVMAP_BLENDING_NONE"}function $C(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function tw(s,e,i,r){const l=s.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=YC(i),p=jC(i),_=KC(i),g=JC(i),v=$C(i),y=IC(i),b=FC(u),A=l.createProgram();let S,M,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ec).join(`
`),S.length>0&&(S+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ec).join(`
`),M.length>0&&(M+=`
`)):(S=[DS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),M=[DS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Aa?"#define TONE_MAPPING":"",i.toneMapping!==Aa?_e.tonemapping_pars_fragment:"",i.toneMapping!==Aa?PC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,LC("linearToOutputTexel",i.outputColorSpace),zC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ec).join(`
`)),d=i0(d),d=CS(d,i),d=wS(d,i),h=i0(h),h=CS(h,i),h=wS(h,i),d=RS(d),h=RS(h),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,M=["#define varying in",i.glslVersion===kx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===kx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const U=w+S+d,N=w+M+h,B=ES(l,l.VERTEX_SHADER,U),I=ES(l,l.FRAGMENT_SHADER,N);l.attachShader(A,B),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function z(G){if(s.debug.checkShaderErrors){const et=l.getProgramInfoLog(A)||"",rt=l.getShaderInfoLog(B)||"",lt=l.getShaderInfoLog(I)||"",X=et.trim(),L=rt.trim(),O=lt.trim();let tt=!0,it=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(tt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,A,B,I);else{const K=AS(l,B,"vertex"),At=AS(l,I,"fragment");Be("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+X+`
`+K+`
`+At)}else X!==""?ue("WebGLProgram: Program Info Log:",X):(L===""||O==="")&&(it=!1);it&&(G.diagnostics={runnable:tt,programLog:X,vertexShader:{log:L,prefix:S},fragmentShader:{log:O,prefix:M}})}l.deleteShader(B),l.deleteShader(I),E=new wf(l,A),D=BC(l,A)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let ft=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ft===!1&&(ft=l.getProgramParameter(A,RC)),ft},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=DC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=B,this.fragmentShader=I,this}let ew=0;class nw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new iw(e),i.set(e,r)),r}}class iw{constructor(e){this.id=ew++,this.code=e,this.usedTimes=0}}function aw(s,e,i,r,l,u){const d=new gy,h=new nw,m=new Set,p=[],_=new Map,g=r.logarithmicDepthBuffer;let v=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return m.add(E),E===0?"uv":`uv${E}`}function A(E,D,ft,G,et){const rt=G.fog,lt=et.geometry,X=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,L=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,O=e.get(E.envMap||X,L),tt=O&&O.mapping===Hf?O.image.height:null,it=y[E.type];E.precision!==null&&(v=r.getMaxPrecision(E.precision),v!==E.precision&&ue("WebGLProgram.getParameters:",E.precision,"not supported, using",v,"instead."));const K=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,At=K!==void 0?K.length:0;let Mt=0;lt.morphAttributes.position!==void 0&&(Mt=1),lt.morphAttributes.normal!==void 0&&(Mt=2),lt.morphAttributes.color!==void 0&&(Mt=3);let Bt,H,ut,Y;if(it){const De=Sa[it];Bt=De.vertexShader,H=De.fragmentShader}else Bt=E.vertexShader,H=E.fragmentShader,h.update(E),ut=h.getVertexShaderID(E),Y=h.getFragmentShaderID(E);const dt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),bt=et.isInstancedMesh===!0,Dt=et.isBatchedMesh===!0,St=!!E.map,It=!!E.matcap,ie=!!O,Me=!!E.aoMap,Ue=!!E.lightMap,re=!!E.bumpMap,Se=!!E.normalMap,V=!!E.displacementMap,He=!!E.emissiveMap,Ae=!!E.metalnessMap,Re=!!E.roughnessMap,Wt=E.anisotropy>0,P=E.clearcoat>0,T=E.dispersion>0,j=E.iridescence>0,gt=E.sheen>0,yt=E.transmission>0,mt=Wt&&!!E.anisotropyMap,Vt=P&&!!E.clearcoatMap,Nt=P&&!!E.clearcoatNormalMap,ee=P&&!!E.clearcoatRoughnessMap,se=j&&!!E.iridescenceMap,Tt=j&&!!E.iridescenceThicknessMap,Ct=gt&&!!E.sheenColorMap,Yt=gt&&!!E.sheenRoughnessMap,jt=!!E.specularMap,kt=!!E.specularColorMap,me=!!E.specularIntensityMap,q=yt&&!!E.transmissionMap,Ut=yt&&!!E.thicknessMap,wt=!!E.gradientMap,Xt=!!E.alphaMap,Et=E.alphaTest>0,pt=!!E.alphaHash,Zt=!!E.extensions;let le=Aa;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(le=s.toneMapping);const Qe={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:Bt,fragmentShader:H,defines:E.defines,customVertexShaderID:ut,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:v,batching:Dt,batchingColor:Dt&&et._colorsTexture!==null,instancing:bt,instancingColor:bt&&et.instanceColor!==null,instancingMorph:bt&&et.morphTexture!==null,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ko,alphaToCoverage:!!E.alphaToCoverage,map:St,matcap:It,envMap:ie,envMapMode:ie&&O.mapping,envMapCubeUVHeight:tt,aoMap:Me,lightMap:Ue,bumpMap:re,normalMap:Se,displacementMap:V,emissiveMap:He,normalMapObjectSpace:Se&&E.normalMapType===CE,normalMapTangentSpace:Se&&E.normalMapType===AE,metalnessMap:Ae,roughnessMap:Re,anisotropy:Wt,anisotropyMap:mt,clearcoat:P,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:ee,dispersion:T,iridescence:j,iridescenceMap:se,iridescenceThicknessMap:Tt,sheen:gt,sheenColorMap:Ct,sheenRoughnessMap:Yt,specularMap:jt,specularColorMap:kt,specularIntensityMap:me,transmission:yt,transmissionMap:q,thicknessMap:Ut,gradientMap:wt,opaque:E.transparent===!1&&E.blending===Io&&E.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Et,alphaHash:pt,combine:E.combine,mapUv:St&&b(E.map.channel),aoMapUv:Me&&b(E.aoMap.channel),lightMapUv:Ue&&b(E.lightMap.channel),bumpMapUv:re&&b(E.bumpMap.channel),normalMapUv:Se&&b(E.normalMap.channel),displacementMapUv:V&&b(E.displacementMap.channel),emissiveMapUv:He&&b(E.emissiveMap.channel),metalnessMapUv:Ae&&b(E.metalnessMap.channel),roughnessMapUv:Re&&b(E.roughnessMap.channel),anisotropyMapUv:mt&&b(E.anisotropyMap.channel),clearcoatMapUv:Vt&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&b(E.sheenRoughnessMap.channel),specularMapUv:jt&&b(E.specularMap.channel),specularColorMapUv:kt&&b(E.specularColorMap.channel),specularIntensityMapUv:me&&b(E.specularIntensityMap.channel),transmissionMapUv:q&&b(E.transmissionMap.channel),thicknessMapUv:Ut&&b(E.thicknessMap.channel),alphaMapUv:Xt&&b(E.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Se||Wt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!lt.attributes.uv&&(St||Xt),fog:!!rt,useFog:E.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||lt.attributes.normal===void 0&&Se===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:xt,skinning:et.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Mt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&ft.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:St&&E.map.isVideoTexture===!0&&ze.getTransfer(E.map.colorSpace)===Xe,decodeVideoTextureEmissive:He&&E.emissiveMap.isVideoTexture===!0&&ze.getTransfer(E.emissiveMap.colorSpace)===Xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ya,flipSided:E.side===li,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Zt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&E.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qe.vertexUv1s=m.has(1),Qe.vertexUv2s=m.has(2),Qe.vertexUv3s=m.has(3),m.clear(),Qe}function S(E){const D=[];if(E.shaderID?D.push(E.shaderID):(D.push(E.customVertexShaderID),D.push(E.customFragmentShaderID)),E.defines!==void 0)for(const ft in E.defines)D.push(ft),D.push(E.defines[ft]);return E.isRawShaderMaterial===!1&&(M(D,E),w(D,E),D.push(s.outputColorSpace)),D.push(E.customProgramCacheKey),D.join()}function M(E,D){E.push(D.precision),E.push(D.outputColorSpace),E.push(D.envMapMode),E.push(D.envMapCubeUVHeight),E.push(D.mapUv),E.push(D.alphaMapUv),E.push(D.lightMapUv),E.push(D.aoMapUv),E.push(D.bumpMapUv),E.push(D.normalMapUv),E.push(D.displacementMapUv),E.push(D.emissiveMapUv),E.push(D.metalnessMapUv),E.push(D.roughnessMapUv),E.push(D.anisotropyMapUv),E.push(D.clearcoatMapUv),E.push(D.clearcoatNormalMapUv),E.push(D.clearcoatRoughnessMapUv),E.push(D.iridescenceMapUv),E.push(D.iridescenceThicknessMapUv),E.push(D.sheenColorMapUv),E.push(D.sheenRoughnessMapUv),E.push(D.specularMapUv),E.push(D.specularColorMapUv),E.push(D.specularIntensityMapUv),E.push(D.transmissionMapUv),E.push(D.thicknessMapUv),E.push(D.combine),E.push(D.fogExp2),E.push(D.sizeAttenuation),E.push(D.morphTargetsCount),E.push(D.morphAttributeCount),E.push(D.numDirLights),E.push(D.numPointLights),E.push(D.numSpotLights),E.push(D.numSpotLightMaps),E.push(D.numHemiLights),E.push(D.numRectAreaLights),E.push(D.numDirLightShadows),E.push(D.numPointLightShadows),E.push(D.numSpotLightShadows),E.push(D.numSpotLightShadowsWithMaps),E.push(D.numLightProbes),E.push(D.shadowMapType),E.push(D.toneMapping),E.push(D.numClippingPlanes),E.push(D.numClipIntersection),E.push(D.depthPacking)}function w(E,D){d.disableAll(),D.instancing&&d.enable(0),D.instancingColor&&d.enable(1),D.instancingMorph&&d.enable(2),D.matcap&&d.enable(3),D.envMap&&d.enable(4),D.normalMapObjectSpace&&d.enable(5),D.normalMapTangentSpace&&d.enable(6),D.clearcoat&&d.enable(7),D.iridescence&&d.enable(8),D.alphaTest&&d.enable(9),D.vertexColors&&d.enable(10),D.vertexAlphas&&d.enable(11),D.vertexUv1s&&d.enable(12),D.vertexUv2s&&d.enable(13),D.vertexUv3s&&d.enable(14),D.vertexTangents&&d.enable(15),D.anisotropy&&d.enable(16),D.alphaHash&&d.enable(17),D.batching&&d.enable(18),D.dispersion&&d.enable(19),D.batchingColor&&d.enable(20),D.gradientMap&&d.enable(21),E.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.reversedDepthBuffer&&d.enable(4),D.skinning&&d.enable(5),D.morphTargets&&d.enable(6),D.morphNormals&&d.enable(7),D.morphColors&&d.enable(8),D.premultipliedAlpha&&d.enable(9),D.shadowMapEnabled&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),D.decodeVideoTextureEmissive&&d.enable(20),D.alphaToCoverage&&d.enable(21),E.push(d.mask)}function U(E){const D=y[E.type];let ft;if(D){const G=Sa[D];ft=dc.clone(G.uniforms)}else ft=E.uniforms;return ft}function N(E,D){let ft=_.get(D);return ft!==void 0?++ft.usedTimes:(ft=new tw(s,D,E,l),p.push(ft),_.set(D,ft)),ft}function B(E){if(--E.usedTimes===0){const D=p.indexOf(E);p[D]=p[p.length-1],p.pop(),_.delete(E.cacheKey),E.destroy()}}function I(E){h.remove(E)}function z(){h.dispose()}return{getParameters:A,getProgramCacheKey:S,getUniforms:U,acquireProgram:N,releaseProgram:B,releaseShaderCache:I,programs:p,dispose:z}}function rw(){let s=new WeakMap;function e(d){return s.has(d)}function i(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,m){s.get(d)[h]=m}function u(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:u}}function sw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function NS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function US(){const s=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function d(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function h(v,y,b,A,S,M){let w=s[e];return w===void 0?(w={id:v.id,object:v,geometry:y,material:b,materialVariant:d(v),groupOrder:A,renderOrder:v.renderOrder,z:S,group:M},s[e]=w):(w.id=v.id,w.object=v,w.geometry=y,w.material=b,w.materialVariant=d(v),w.groupOrder=A,w.renderOrder=v.renderOrder,w.z=S,w.group=M),e++,w}function m(v,y,b,A,S,M){const w=h(v,y,b,A,S,M);b.transmission>0?r.push(w):b.transparent===!0?l.push(w):i.push(w)}function p(v,y,b,A,S,M){const w=h(v,y,b,A,S,M);b.transmission>0?r.unshift(w):b.transparent===!0?l.unshift(w):i.unshift(w)}function _(v,y){i.length>1&&i.sort(v||sw),r.length>1&&r.sort(y||NS),l.length>1&&l.sort(y||NS)}function g(){for(let v=e,y=s.length;v<y;v++){const b=s[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:m,unshift:p,finish:g,sort:_}}function ow(){let s=new WeakMap;function e(r,l){const u=s.get(r);let d;return u===void 0?(d=new US,s.set(r,[d])):l>=u.length?(d=new US,u.push(d)):d=u[l],d}function i(){s=new WeakMap}return{get:e,dispose:i}}function lw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Z,color:new Ie};break;case"SpotLight":i={position:new Z,direction:new Z,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":i={color:new Ie,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[e.id]=i,i}}}function cw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let uw=0;function fw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function dw(s){const e=new lw,i=cw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new Z);const l=new Z,u=new fn,d=new fn;function h(p){let _=0,g=0,v=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let y=0,b=0,A=0,S=0,M=0,w=0,U=0,N=0,B=0,I=0,z=0;p.sort(fw);for(let D=0,ft=p.length;D<ft;D++){const G=p[D],et=G.color,rt=G.intensity,lt=G.distance;let X=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Vo?X=G.shadow.map.texture:X=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=et.r*rt,g+=et.g*rt,v+=et.b*rt;else if(G.isLightProbe){for(let L=0;L<9;L++)r.probe[L].addScaledVector(G.sh.coefficients[L],rt);z++}else if(G.isDirectionalLight){const L=e.get(G);if(L.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const O=G.shadow,tt=i.get(G);tt.shadowIntensity=O.intensity,tt.shadowBias=O.bias,tt.shadowNormalBias=O.normalBias,tt.shadowRadius=O.radius,tt.shadowMapSize=O.mapSize,r.directionalShadow[y]=tt,r.directionalShadowMap[y]=X,r.directionalShadowMatrix[y]=G.shadow.matrix,w++}r.directional[y]=L,y++}else if(G.isSpotLight){const L=e.get(G);L.position.setFromMatrixPosition(G.matrixWorld),L.color.copy(et).multiplyScalar(rt),L.distance=lt,L.coneCos=Math.cos(G.angle),L.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),L.decay=G.decay,r.spot[A]=L;const O=G.shadow;if(G.map&&(r.spotLightMap[B]=G.map,B++,O.updateMatrices(G),G.castShadow&&I++),r.spotLightMatrix[A]=O.matrix,G.castShadow){const tt=i.get(G);tt.shadowIntensity=O.intensity,tt.shadowBias=O.bias,tt.shadowNormalBias=O.normalBias,tt.shadowRadius=O.radius,tt.shadowMapSize=O.mapSize,r.spotShadow[A]=tt,r.spotShadowMap[A]=X,N++}A++}else if(G.isRectAreaLight){const L=e.get(G);L.color.copy(et).multiplyScalar(rt),L.halfWidth.set(G.width*.5,0,0),L.halfHeight.set(0,G.height*.5,0),r.rectArea[S]=L,S++}else if(G.isPointLight){const L=e.get(G);if(L.color.copy(G.color).multiplyScalar(G.intensity),L.distance=G.distance,L.decay=G.decay,G.castShadow){const O=G.shadow,tt=i.get(G);tt.shadowIntensity=O.intensity,tt.shadowBias=O.bias,tt.shadowNormalBias=O.normalBias,tt.shadowRadius=O.radius,tt.shadowMapSize=O.mapSize,tt.shadowCameraNear=O.camera.near,tt.shadowCameraFar=O.camera.far,r.pointShadow[b]=tt,r.pointShadowMap[b]=X,r.pointShadowMatrix[b]=G.shadow.matrix,U++}r.point[b]=L,b++}else if(G.isHemisphereLight){const L=e.get(G);L.skyColor.copy(G.color).multiplyScalar(rt),L.groundColor.copy(G.groundColor).multiplyScalar(rt),r.hemi[M]=L,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=v;const E=r.hash;(E.directionalLength!==y||E.pointLength!==b||E.spotLength!==A||E.rectAreaLength!==S||E.hemiLength!==M||E.numDirectionalShadows!==w||E.numPointShadows!==U||E.numSpotShadows!==N||E.numSpotMaps!==B||E.numLightProbes!==z)&&(r.directional.length=y,r.spot.length=A,r.rectArea.length=S,r.point.length=b,r.hemi.length=M,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=N+B-I,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=z,E.directionalLength=y,E.pointLength=b,E.spotLength=A,E.rectAreaLength=S,E.hemiLength=M,E.numDirectionalShadows=w,E.numPointShadows=U,E.numSpotShadows=N,E.numSpotMaps=B,E.numLightProbes=z,r.version=uw++)}function m(p,_){let g=0,v=0,y=0,b=0,A=0;const S=_.matrixWorldInverse;for(let M=0,w=p.length;M<w;M++){const U=p[M];if(U.isDirectionalLight){const N=r.directional[g];N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),g++}else if(U.isSpotLight){const N=r.spot[y];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),y++}else if(U.isRectAreaLight){const N=r.rectArea[b];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(S),d.identity(),u.copy(U.matrixWorld),u.premultiply(S),d.extractRotation(u),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),b++}else if(U.isPointLight){const N=r.point[v];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(S),v++}else if(U.isHemisphereLight){const N=r.hemi[A];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(S),A++}}}return{setup:h,setupView:m,state:r}}function LS(s){const e=new dw(s),i=[],r=[];function l(_){p.camera=_,i.length=0,r.length=0}function u(_){i.push(_)}function d(_){r.push(_)}function h(){e.setup(i)}function m(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:d}}function hw(s){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new LS(s),e.set(l,[h])):u>=d.length?(h=new LS(s),d.push(h)):h=d[u],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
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
}`,gw=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],vw=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],OS=new fn,Zl=new Z,Qp=new Z;function _w(s,e,i){let r=new yy;const l=new xe,u=new xe,d=new hn,h=new NT,m=new UT,p={},_=i.maxTextureSize,g={[Gr]:li,[li]:Gr,[ya]:ya},v=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const b=new Yn;b.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new fi(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let M=this.type;this.render=function(I,z,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;this.type===iE&&(ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=bf);const D=s.getRenderTarget(),ft=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),et=s.state;et.setBlending(Ta),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const rt=M!==this.type;rt&&z.traverse(function(lt){lt.material&&(Array.isArray(lt.material)?lt.material.forEach(X=>X.needsUpdate=!0):lt.material.needsUpdate=!0)});for(let lt=0,X=I.length;lt<X;lt++){const L=I[lt],O=L.shadow;if(O===void 0){ue("WebGLShadowMap:",L,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;l.copy(O.mapSize);const tt=O.getFrameExtents();l.multiply(tt),u.copy(O.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/tt.x),l.x=u.x*tt.x,O.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/tt.y),l.y=u.y*tt.y,O.mapSize.y=u.y));const it=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=it,O.map===null||rt===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===$l){if(L.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ci(l.x,l.y,{format:Vo,type:bi,minFilter:qn,magFilter:qn,generateMipmaps:!1}),O.map.texture.name=L.name+".shadowMap",O.map.depthTexture=new fc(l.x,l.y,Ma),O.map.depthTexture.name=L.name+".shadowMapDepth",O.map.depthTexture.format=$a,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn}else L.isPointLight?(O.map=new Ry(l.x),O.map.depthTexture=new TT(l.x,Ca)):(O.map=new ci(l.x,l.y),O.map.depthTexture=new fc(l.x,l.y,Ca)),O.map.depthTexture.name=L.name+".shadowMap",O.map.depthTexture.format=$a,this.type===bf?(O.map.depthTexture.compareFunction=it?y0:S0,O.map.depthTexture.minFilter=qn,O.map.depthTexture.magFilter=qn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn);O.camera.updateProjectionMatrix()}const K=O.map.isWebGLCubeRenderTarget?6:1;for(let At=0;At<K;At++){if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,At),s.clear();else{At===0&&(s.setRenderTarget(O.map),s.clear());const Mt=O.getViewport(At);d.set(u.x*Mt.x,u.y*Mt.y,u.x*Mt.z,u.y*Mt.w),et.viewport(d)}if(L.isPointLight){const Mt=O.camera,Bt=O.matrix,H=L.distance||Mt.far;H!==Mt.far&&(Mt.far=H,Mt.updateProjectionMatrix()),Zl.setFromMatrixPosition(L.matrixWorld),Mt.position.copy(Zl),Qp.copy(Mt.position),Qp.add(gw[At]),Mt.up.copy(vw[At]),Mt.lookAt(Qp),Mt.updateMatrixWorld(),Bt.makeTranslation(-Zl.x,-Zl.y,-Zl.z),OS.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(OS,Mt.coordinateSystem,Mt.reversedDepth)}else O.updateMatrices(L);r=O.getFrustum(),N(z,E,O.camera,L,this.type)}O.isPointLightShadow!==!0&&this.type===$l&&w(O,E),O.needsUpdate=!1}M=this.type,S.needsUpdate=!1,s.setRenderTarget(D,ft,G)};function w(I,z){const E=e.update(A);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ci(l.x,l.y,{format:Vo,type:bi})),v.uniforms.shadow_pass.value=I.map.depthTexture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(z,null,E,v,A,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(z,null,E,y,A,null)}function U(I,z,E,D){let ft=null;const G=E.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)ft=G;else if(ft=E.isPointLight===!0?m:h,s.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const et=ft.uuid,rt=z.uuid;let lt=p[et];lt===void 0&&(lt={},p[et]=lt);let X=lt[rt];X===void 0&&(X=ft.clone(),lt[rt]=X,z.addEventListener("dispose",B)),ft=X}if(ft.visible=z.visible,ft.wireframe=z.wireframe,D===$l?ft.side=z.shadowSide!==null?z.shadowSide:z.side:ft.side=z.shadowSide!==null?z.shadowSide:g[z.side],ft.alphaMap=z.alphaMap,ft.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,ft.map=z.map,ft.clipShadows=z.clipShadows,ft.clippingPlanes=z.clippingPlanes,ft.clipIntersection=z.clipIntersection,ft.displacementMap=z.displacementMap,ft.displacementScale=z.displacementScale,ft.displacementBias=z.displacementBias,ft.wireframeLinewidth=z.wireframeLinewidth,ft.linewidth=z.linewidth,E.isPointLight===!0&&ft.isMeshDistanceMaterial===!0){const et=s.properties.get(ft);et.light=E}return ft}function N(I,z,E,D,ft){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&ft===$l)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,I.matrixWorld);const rt=e.update(I),lt=I.material;if(Array.isArray(lt)){const X=rt.groups;for(let L=0,O=X.length;L<O;L++){const tt=X[L],it=lt[tt.materialIndex];if(it&&it.visible){const K=U(I,it,D,ft);I.onBeforeShadow(s,I,z,E,rt,K,tt),s.renderBufferDirect(E,null,rt,K,I,tt),I.onAfterShadow(s,I,z,E,rt,K,tt)}}}else if(lt.visible){const X=U(I,lt,D,ft);I.onBeforeShadow(s,I,z,E,rt,X,null),s.renderBufferDirect(E,null,rt,X,I,null),I.onAfterShadow(s,I,z,E,rt,X,null)}}const et=I.children;for(let rt=0,lt=et.length;rt<lt;rt++)N(et[rt],z,E,D,ft)}function B(I){I.target.removeEventListener("dispose",B);for(const E in p){const D=p[E],ft=I.target.uuid;ft in D&&(D[ft].dispose(),delete D[ft])}}}function xw(s,e){function i(){let q=!1;const Ut=new hn;let wt=null;const Xt=new hn(0,0,0,0);return{setMask:function(Et){wt!==Et&&!q&&(s.colorMask(Et,Et,Et,Et),wt=Et)},setLocked:function(Et){q=Et},setClear:function(Et,pt,Zt,le,Qe){Qe===!0&&(Et*=le,pt*=le,Zt*=le),Ut.set(Et,pt,Zt,le),Xt.equals(Ut)===!1&&(s.clearColor(Et,pt,Zt,le),Xt.copy(Ut))},reset:function(){q=!1,wt=null,Xt.set(-1,0,0,0)}}}function r(){let q=!1,Ut=!1,wt=null,Xt=null,Et=null;return{setReversed:function(pt){if(Ut!==pt){const Zt=e.get("EXT_clip_control");pt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Ut=pt;const le=Et;Et=null,this.setClear(le)}},getReversed:function(){return Ut},setTest:function(pt){pt?dt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(pt){wt!==pt&&!q&&(s.depthMask(pt),wt=pt)},setFunc:function(pt){if(Ut&&(pt=IE[pt]),Xt!==pt){switch(pt){case pm:s.depthFunc(s.NEVER);break;case mm:s.depthFunc(s.ALWAYS);break;case gm:s.depthFunc(s.LESS);break;case Ho:s.depthFunc(s.LEQUAL);break;case vm:s.depthFunc(s.EQUAL);break;case _m:s.depthFunc(s.GEQUAL);break;case xm:s.depthFunc(s.GREATER);break;case Sm:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Xt=pt}},setLocked:function(pt){q=pt},setClear:function(pt){Et!==pt&&(Et=pt,Ut&&(pt=1-pt),s.clearDepth(pt))},reset:function(){q=!1,wt=null,Xt=null,Et=null,Ut=!1}}}function l(){let q=!1,Ut=null,wt=null,Xt=null,Et=null,pt=null,Zt=null,le=null,Qe=null;return{setTest:function(De){q||(De?dt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(De){Ut!==De&&!q&&(s.stencilMask(De),Ut=De)},setFunc:function(De,rn,An){(wt!==De||Xt!==rn||Et!==An)&&(s.stencilFunc(De,rn,An),wt=De,Xt=rn,Et=An)},setOp:function(De,rn,An){(pt!==De||Zt!==rn||le!==An)&&(s.stencilOp(De,rn,An),pt=De,Zt=rn,le=An)},setLocked:function(De){q=De},setClear:function(De){Qe!==De&&(s.clearStencil(De),Qe=De)},reset:function(){q=!1,Ut=null,wt=null,Xt=null,Et=null,pt=null,Zt=null,le=null,Qe=null}}}const u=new i,d=new r,h=new l,m=new WeakMap,p=new WeakMap;let _={},g={},v=new WeakMap,y=[],b=null,A=!1,S=null,M=null,w=null,U=null,N=null,B=null,I=null,z=new Ie(0,0,0),E=0,D=!1,ft=null,G=null,et=null,rt=null,lt=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,O=0;const tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(tt)[1]),L=O>=1):tt.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),L=O>=2);let it=null,K={};const At=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),Bt=new hn().fromArray(At),H=new hn().fromArray(Mt);function ut(q,Ut,wt,Xt){const Et=new Uint8Array(4),pt=s.createTexture();s.bindTexture(q,pt),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<wt;Zt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Ut,0,s.RGBA,1,1,Xt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(Ut+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return pt}const Y={};Y[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),dt(s.DEPTH_TEST),d.setFunc(Ho),re(!1),Se(Fx),dt(s.CULL_FACE),Me(Ta);function dt(q){_[q]!==!0&&(s.enable(q),_[q]=!0)}function xt(q){_[q]!==!1&&(s.disable(q),_[q]=!1)}function bt(q,Ut){return g[q]!==Ut?(s.bindFramebuffer(q,Ut),g[q]=Ut,q===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ut),q===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Dt(q,Ut){let wt=y,Xt=!1;if(q){wt=v.get(Ut),wt===void 0&&(wt=[],v.set(Ut,wt));const Et=q.textures;if(wt.length!==Et.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Zt=Et.length;pt<Zt;pt++)wt[pt]=s.COLOR_ATTACHMENT0+pt;wt.length=Et.length,Xt=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,Xt=!0);Xt&&s.drawBuffers(wt)}function St(q){return b!==q?(s.useProgram(q),b=q,!0):!1}const It={[ys]:s.FUNC_ADD,[rE]:s.FUNC_SUBTRACT,[sE]:s.FUNC_REVERSE_SUBTRACT};It[oE]=s.MIN,It[lE]=s.MAX;const ie={[cE]:s.ZERO,[uE]:s.ONE,[fE]:s.SRC_COLOR,[dm]:s.SRC_ALPHA,[vE]:s.SRC_ALPHA_SATURATE,[mE]:s.DST_COLOR,[hE]:s.DST_ALPHA,[dE]:s.ONE_MINUS_SRC_COLOR,[hm]:s.ONE_MINUS_SRC_ALPHA,[gE]:s.ONE_MINUS_DST_COLOR,[pE]:s.ONE_MINUS_DST_ALPHA,[_E]:s.CONSTANT_COLOR,[xE]:s.ONE_MINUS_CONSTANT_COLOR,[SE]:s.CONSTANT_ALPHA,[yE]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(q,Ut,wt,Xt,Et,pt,Zt,le,Qe,De){if(q===Ta){A===!0&&(xt(s.BLEND),A=!1);return}if(A===!1&&(dt(s.BLEND),A=!0),q!==aE){if(q!==S||De!==D){if((M!==ys||N!==ys)&&(s.blendEquation(s.FUNC_ADD),M=ys,N=ys),De)switch(q){case Io:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uf:s.blendFunc(s.ONE,s.ONE);break;case Bx:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hx:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Be("WebGLState: Invalid blending: ",q);break}else switch(q){case Io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bx:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hx:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",q);break}w=null,U=null,B=null,I=null,z.set(0,0,0),E=0,S=q,D=De}return}Et=Et||Ut,pt=pt||wt,Zt=Zt||Xt,(Ut!==M||Et!==N)&&(s.blendEquationSeparate(It[Ut],It[Et]),M=Ut,N=Et),(wt!==w||Xt!==U||pt!==B||Zt!==I)&&(s.blendFuncSeparate(ie[wt],ie[Xt],ie[pt],ie[Zt]),w=wt,U=Xt,B=pt,I=Zt),(le.equals(z)===!1||Qe!==E)&&(s.blendColor(le.r,le.g,le.b,Qe),z.copy(le),E=Qe),S=q,D=!1}function Ue(q,Ut){q.side===ya?xt(s.CULL_FACE):dt(s.CULL_FACE);let wt=q.side===li;Ut&&(wt=!wt),re(wt),q.blending===Io&&q.transparent===!1?Me(Ta):Me(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),u.setMask(q.colorWrite);const Xt=q.stencilWrite;h.setTest(Xt),Xt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),He(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(q){ft!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),ft=q)}function Se(q){q!==eE?(dt(s.CULL_FACE),q!==G&&(q===Fx?s.cullFace(s.BACK):q===nE?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),G=q}function V(q){q!==et&&(L&&s.lineWidth(q),et=q)}function He(q,Ut,wt){q?(dt(s.POLYGON_OFFSET_FILL),(rt!==Ut||lt!==wt)&&(rt=Ut,lt=wt,d.getReversed()&&(Ut=-Ut),s.polygonOffset(Ut,wt))):xt(s.POLYGON_OFFSET_FILL)}function Ae(q){q?dt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function Re(q){q===void 0&&(q=s.TEXTURE0+X-1),it!==q&&(s.activeTexture(q),it=q)}function Wt(q,Ut,wt){wt===void 0&&(it===null?wt=s.TEXTURE0+X-1:wt=it);let Xt=K[wt];Xt===void 0&&(Xt={type:void 0,texture:void 0},K[wt]=Xt),(Xt.type!==q||Xt.texture!==Ut)&&(it!==wt&&(s.activeTexture(wt),it=wt),s.bindTexture(q,Ut||Y[q]),Xt.type=q,Xt.texture=Ut)}function P(){const q=K[it];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(q){Be("WebGLState:",q)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(q){Be("WebGLState:",q)}}function gt(){try{s.texSubImage2D(...arguments)}catch(q){Be("WebGLState:",q)}}function yt(){try{s.texSubImage3D(...arguments)}catch(q){Be("WebGLState:",q)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(q){Be("WebGLState:",q)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(q){Be("WebGLState:",q)}}function Nt(){try{s.texStorage2D(...arguments)}catch(q){Be("WebGLState:",q)}}function ee(){try{s.texStorage3D(...arguments)}catch(q){Be("WebGLState:",q)}}function se(){try{s.texImage2D(...arguments)}catch(q){Be("WebGLState:",q)}}function Tt(){try{s.texImage3D(...arguments)}catch(q){Be("WebGLState:",q)}}function Ct(q){Bt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),Bt.copy(q))}function Yt(q){H.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),H.copy(q))}function jt(q,Ut){let wt=p.get(Ut);wt===void 0&&(wt=new WeakMap,p.set(Ut,wt));let Xt=wt.get(q);Xt===void 0&&(Xt=s.getUniformBlockIndex(Ut,q.name),wt.set(q,Xt))}function kt(q,Ut){const Xt=p.get(Ut).get(q);m.get(Ut)!==Xt&&(s.uniformBlockBinding(Ut,Xt,q.__bindingPointIndex),m.set(Ut,Xt))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},it=null,K={},g={},v=new WeakMap,y=[],b=null,A=!1,S=null,M=null,w=null,U=null,N=null,B=null,I=null,z=new Ie(0,0,0),E=0,D=!1,ft=null,G=null,et=null,rt=null,lt=null,Bt.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:dt,disable:xt,bindFramebuffer:bt,drawBuffers:Dt,useProgram:St,setBlending:Me,setMaterial:Ue,setFlipSided:re,setCullFace:Se,setLineWidth:V,setPolygonOffset:He,setScissorTest:Ae,activeTexture:Re,bindTexture:Wt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:j,texImage2D:se,texImage3D:Tt,updateUBOMapping:jt,uniformBlockBinding:kt,texStorage2D:Nt,texStorage3D:ee,texSubImage2D:gt,texSubImage3D:yt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Vt,scissor:Ct,viewport:Yt,reset:me}}function Sw(s,e,i,r,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,_=new WeakMap;let g;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,T){return y?new OffscreenCanvas(P,T):Pf("canvas")}function A(P,T,j){let gt=1;const yt=Wt(P);if((yt.width>j||yt.height>j)&&(gt=j/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const mt=Math.floor(gt*yt.width),Vt=Math.floor(gt*yt.height);g===void 0&&(g=b(mt,Vt));const Nt=T?b(mt,Vt):g;return Nt.width=mt,Nt.height=Vt,Nt.getContext("2d").drawImage(P,0,0,mt,Vt),ue("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+Vt+")."),Nt}else return"data"in P&&ue("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(P,T,j,gt,yt=!1){if(P!==null){if(s[P]!==void 0)return s[P];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let mt=T;if(T===s.RED&&(j===s.FLOAT&&(mt=s.R32F),j===s.HALF_FLOAT&&(mt=s.R16F),j===s.UNSIGNED_BYTE&&(mt=s.R8)),T===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(mt=s.R8UI),j===s.UNSIGNED_SHORT&&(mt=s.R16UI),j===s.UNSIGNED_INT&&(mt=s.R32UI),j===s.BYTE&&(mt=s.R8I),j===s.SHORT&&(mt=s.R16I),j===s.INT&&(mt=s.R32I)),T===s.RG&&(j===s.FLOAT&&(mt=s.RG32F),j===s.HALF_FLOAT&&(mt=s.RG16F),j===s.UNSIGNED_BYTE&&(mt=s.RG8)),T===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(mt=s.RG8UI),j===s.UNSIGNED_SHORT&&(mt=s.RG16UI),j===s.UNSIGNED_INT&&(mt=s.RG32UI),j===s.BYTE&&(mt=s.RG8I),j===s.SHORT&&(mt=s.RG16I),j===s.INT&&(mt=s.RG32I)),T===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(mt=s.RGB8UI),j===s.UNSIGNED_SHORT&&(mt=s.RGB16UI),j===s.UNSIGNED_INT&&(mt=s.RGB32UI),j===s.BYTE&&(mt=s.RGB8I),j===s.SHORT&&(mt=s.RGB16I),j===s.INT&&(mt=s.RGB32I)),T===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(mt=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(mt=s.RGBA16UI),j===s.UNSIGNED_INT&&(mt=s.RGBA32UI),j===s.BYTE&&(mt=s.RGBA8I),j===s.SHORT&&(mt=s.RGBA16I),j===s.INT&&(mt=s.RGBA32I)),T===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(mt=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(mt=s.R11F_G11F_B10F)),T===s.RGBA){const Vt=yt?Lf:ze.getTransfer(gt);j===s.FLOAT&&(mt=s.RGBA32F),j===s.HALF_FLOAT&&(mt=s.RGBA16F),j===s.UNSIGNED_BYTE&&(mt=Vt===Xe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(mt=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(mt=s.RGB5_A1)}return(mt===s.R16F||mt===s.R32F||mt===s.RG16F||mt===s.RG32F||mt===s.RGBA16F||mt===s.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function N(P,T){let j;return P?T===null||T===Ca||T===cc?j=s.DEPTH24_STENCIL8:T===Ma?j=s.DEPTH32F_STENCIL8:T===lc&&(j=s.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ca||T===cc?j=s.DEPTH_COMPONENT24:T===Ma?j=s.DEPTH_COMPONENT32F:T===lc&&(j=s.DEPTH_COMPONENT16),j}function B(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fn&&P.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){const T=P.target;T.removeEventListener("dispose",I),E(T),T.isVideoTexture&&_.delete(T)}function z(P){const T=P.target;T.removeEventListener("dispose",z),ft(T)}function E(P){const T=r.get(P);if(T.__webglInit===void 0)return;const j=P.source,gt=v.get(j);if(gt){const yt=gt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(P),Object.keys(gt).length===0&&v.delete(j)}r.remove(P)}function D(P){const T=r.get(P);s.deleteTexture(T.__webglTexture);const j=P.source,gt=v.get(j);delete gt[T.__cacheKey],d.memory.textures--}function ft(P){const T=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let yt=0;yt<T.__webglFramebuffer[gt].length;yt++)s.deleteFramebuffer(T.__webglFramebuffer[gt][yt]);else s.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[gt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const j=P.textures;for(let gt=0,yt=j.length;gt<yt;gt++){const mt=r.get(j[gt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),d.memory.textures--),r.remove(j[gt])}r.remove(P)}let G=0;function et(){G=0}function rt(){const P=G;return P>=l.maxTextures&&ue("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),G+=1,P}function lt(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){const j=r.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){const gt=P.image;if(gt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+T)}function L(P,T){const j=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Y(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+T)}function O(P,T){const j=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Y(j,P,T);return}i.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+T)}function tt(P,T){const j=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&j.__version!==P.version){dt(j,P,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+T)}const it={[ym]:s.REPEAT,[Qa]:s.CLAMP_TO_EDGE,[Mm]:s.MIRRORED_REPEAT},K={[Fn]:s.NEAREST,[EE]:s.NEAREST_MIPMAP_NEAREST,[Xu]:s.NEAREST_MIPMAP_LINEAR,[qn]:s.LINEAR,[Sp]:s.LINEAR_MIPMAP_NEAREST,[bs]:s.LINEAR_MIPMAP_LINEAR},At={[wE]:s.NEVER,[LE]:s.ALWAYS,[RE]:s.LESS,[S0]:s.LEQUAL,[DE]:s.EQUAL,[y0]:s.GEQUAL,[NE]:s.GREATER,[UE]:s.NOTEQUAL};function Mt(P,T){if(T.type===Ma&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===Sp||T.magFilter===Xu||T.magFilter===bs||T.minFilter===qn||T.minFilter===Sp||T.minFilter===Xu||T.minFilter===bs)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,it[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,it[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,it[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,K[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fn||T.minFilter!==Xu&&T.minFilter!==bs||T.type===Ma&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I));const gt=T.source;let yt=v.get(gt);yt===void 0&&(yt={},v.set(gt,yt));const mt=lt(T);if(mt!==P.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,j=!0),yt[mt].usedTimes++;const Vt=yt[P.__cacheKey];Vt!==void 0&&(yt[P.__cacheKey].usedTimes--,Vt.usedTimes===0&&D(T)),P.__cacheKey=mt,P.__webglTexture=yt[mt].texture}return j}function H(P,T,j){return Math.floor(Math.floor(P/j)/T)}function ut(P,T,j,gt){const mt=P.updateRanges;if(mt.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,j,gt,T.data);else{mt.sort((Tt,Ct)=>Tt.start-Ct.start);let Vt=0;for(let Tt=1;Tt<mt.length;Tt++){const Ct=mt[Vt],Yt=mt[Tt],jt=Ct.start+Ct.count,kt=H(Yt.start,T.width,4),me=H(Ct.start,T.width,4);Yt.start<=jt+1&&kt===me&&H(Yt.start+Yt.count-1,T.width,4)===kt?Ct.count=Math.max(Ct.count,Yt.start+Yt.count-Ct.start):(++Vt,mt[Vt]=Yt)}mt.length=Vt+1;const Nt=s.getParameter(s.UNPACK_ROW_LENGTH),ee=s.getParameter(s.UNPACK_SKIP_PIXELS),se=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Ct=mt.length;Tt<Ct;Tt++){const Yt=mt[Tt],jt=Math.floor(Yt.start/4),kt=Math.ceil(Yt.count/4),me=jt%T.width,q=Math.floor(jt/T.width),Ut=kt,wt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,me),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),i.texSubImage2D(s.TEXTURE_2D,0,me,q,Ut,wt,j,gt,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Nt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,se)}}function Y(P,T,j){let gt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=s.TEXTURE_3D);const yt=Bt(P,T),mt=T.source;i.bindTexture(gt,P.__webglTexture,s.TEXTURE0+j);const Vt=r.get(mt);if(mt.version!==Vt.__version||yt===!0){i.activeTexture(s.TEXTURE0+j);const Nt=ze.getPrimaries(ze.workingColorSpace),ee=T.colorSpace===Fr?null:ze.getPrimaries(T.colorSpace),se=T.colorSpace===Fr||Nt===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Tt=A(T.image,!1,l.maxTextureSize);Tt=Re(T,Tt);const Ct=u.convert(T.format,T.colorSpace),Yt=u.convert(T.type);let jt=U(T.internalFormat,Ct,Yt,T.colorSpace,T.isVideoTexture);Mt(gt,T);let kt;const me=T.mipmaps,q=T.isVideoTexture!==!0,Ut=Vt.__version===void 0||yt===!0,wt=mt.dataReady,Xt=B(T,Tt);if(T.isDepthTexture)jt=N(T.format===Es,T.type),Ut&&(q?i.texStorage2D(s.TEXTURE_2D,1,jt,Tt.width,Tt.height):i.texImage2D(s.TEXTURE_2D,0,jt,Tt.width,Tt.height,0,Ct,Yt,null));else if(T.isDataTexture)if(me.length>0){q&&Ut&&i.texStorage2D(s.TEXTURE_2D,Xt,jt,me[0].width,me[0].height);for(let Et=0,pt=me.length;Et<pt;Et++)kt=me[Et],q?wt&&i.texSubImage2D(s.TEXTURE_2D,Et,0,0,kt.width,kt.height,Ct,Yt,kt.data):i.texImage2D(s.TEXTURE_2D,Et,jt,kt.width,kt.height,0,Ct,Yt,kt.data);T.generateMipmaps=!1}else q?(Ut&&i.texStorage2D(s.TEXTURE_2D,Xt,jt,Tt.width,Tt.height),wt&&ut(T,Tt,Ct,Yt)):i.texImage2D(s.TEXTURE_2D,0,jt,Tt.width,Tt.height,0,Ct,Yt,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&Ut&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,jt,me[0].width,me[0].height,Tt.depth);for(let Et=0,pt=me.length;Et<pt;Et++)if(kt=me[Et],T.format!==ta)if(Ct!==null)if(q){if(wt)if(T.layerUpdates.size>0){const Zt=fS(kt.width,kt.height,T.format,T.type);for(const le of T.layerUpdates){const Qe=kt.data.subarray(le*Zt/kt.data.BYTES_PER_ELEMENT,(le+1)*Zt/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,le,kt.width,kt.height,1,Ct,Qe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,kt.width,kt.height,Tt.depth,Ct,kt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,jt,kt.width,kt.height,Tt.depth,0,kt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?wt&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,kt.width,kt.height,Tt.depth,Ct,Yt,kt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Et,jt,kt.width,kt.height,Tt.depth,0,Ct,Yt,kt.data)}else{q&&Ut&&i.texStorage2D(s.TEXTURE_2D,Xt,jt,me[0].width,me[0].height);for(let Et=0,pt=me.length;Et<pt;Et++)kt=me[Et],T.format!==ta?Ct!==null?q?wt&&i.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,kt.width,kt.height,Ct,kt.data):i.compressedTexImage2D(s.TEXTURE_2D,Et,jt,kt.width,kt.height,0,kt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?wt&&i.texSubImage2D(s.TEXTURE_2D,Et,0,0,kt.width,kt.height,Ct,Yt,kt.data):i.texImage2D(s.TEXTURE_2D,Et,jt,kt.width,kt.height,0,Ct,Yt,kt.data)}else if(T.isDataArrayTexture)if(q){if(Ut&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,jt,Tt.width,Tt.height,Tt.depth),wt)if(T.layerUpdates.size>0){const Et=fS(Tt.width,Tt.height,T.format,T.type);for(const pt of T.layerUpdates){const Zt=Tt.data.subarray(pt*Et/Tt.data.BYTES_PER_ELEMENT,(pt+1)*Et/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,Tt.width,Tt.height,1,Ct,Yt,Zt)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ct,Yt,Tt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,jt,Tt.width,Tt.height,Tt.depth,0,Ct,Yt,Tt.data);else if(T.isData3DTexture)q?(Ut&&i.texStorage3D(s.TEXTURE_3D,Xt,jt,Tt.width,Tt.height,Tt.depth),wt&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ct,Yt,Tt.data)):i.texImage3D(s.TEXTURE_3D,0,jt,Tt.width,Tt.height,Tt.depth,0,Ct,Yt,Tt.data);else if(T.isFramebufferTexture){if(Ut)if(q)i.texStorage2D(s.TEXTURE_2D,Xt,jt,Tt.width,Tt.height);else{let Et=Tt.width,pt=Tt.height;for(let Zt=0;Zt<Xt;Zt++)i.texImage2D(s.TEXTURE_2D,Zt,jt,Et,pt,0,Ct,Yt,null),Et>>=1,pt>>=1}}else if(me.length>0){if(q&&Ut){const Et=Wt(me[0]);i.texStorage2D(s.TEXTURE_2D,Xt,jt,Et.width,Et.height)}for(let Et=0,pt=me.length;Et<pt;Et++)kt=me[Et],q?wt&&i.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ct,Yt,kt):i.texImage2D(s.TEXTURE_2D,Et,jt,Ct,Yt,kt);T.generateMipmaps=!1}else if(q){if(Ut){const Et=Wt(Tt);i.texStorage2D(s.TEXTURE_2D,Xt,jt,Et.width,Et.height)}wt&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Yt,Tt)}else i.texImage2D(s.TEXTURE_2D,0,jt,Ct,Yt,Tt);S(T)&&M(gt),Vt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function dt(P,T,j){if(T.image.length!==6)return;const gt=Bt(P,T),yt=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+j);const mt=r.get(yt);if(yt.version!==mt.__version||gt===!0){i.activeTexture(s.TEXTURE0+j);const Vt=ze.getPrimaries(ze.workingColorSpace),Nt=T.colorSpace===Fr?null:ze.getPrimaries(T.colorSpace),ee=T.colorSpace===Fr||Vt===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const se=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let pt=0;pt<6;pt++)!se&&!Tt?Ct[pt]=A(T.image[pt],!0,l.maxCubemapSize):Ct[pt]=Tt?T.image[pt].image:T.image[pt],Ct[pt]=Re(T,Ct[pt]);const Yt=Ct[0],jt=u.convert(T.format,T.colorSpace),kt=u.convert(T.type),me=U(T.internalFormat,jt,kt,T.colorSpace),q=T.isVideoTexture!==!0,Ut=mt.__version===void 0||gt===!0,wt=yt.dataReady;let Xt=B(T,Yt);Mt(s.TEXTURE_CUBE_MAP,T);let Et;if(se){q&&Ut&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,me,Yt.width,Yt.height);for(let pt=0;pt<6;pt++){Et=Ct[pt].mipmaps;for(let Zt=0;Zt<Et.length;Zt++){const le=Et[Zt];T.format!==ta?jt!==null?q?wt&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,le.width,le.height,jt,le.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,me,le.width,le.height,0,le.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?wt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,le.width,le.height,jt,kt,le.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,me,le.width,le.height,0,jt,kt,le.data)}}}else{if(Et=T.mipmaps,q&&Ut){Et.length>0&&Xt++;const pt=Wt(Ct[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,me,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Tt){q?wt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ct[pt].width,Ct[pt].height,jt,kt,Ct[pt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,me,Ct[pt].width,Ct[pt].height,0,jt,kt,Ct[pt].data);for(let Zt=0;Zt<Et.length;Zt++){const Qe=Et[Zt].image[pt].image;q?wt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,Qe.width,Qe.height,jt,kt,Qe.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,me,Qe.width,Qe.height,0,jt,kt,Qe.data)}}else{q?wt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,jt,kt,Ct[pt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,me,jt,kt,Ct[pt]);for(let Zt=0;Zt<Et.length;Zt++){const le=Et[Zt];q?wt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,jt,kt,le.image[pt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,me,jt,kt,le.image[pt])}}}S(T)&&M(s.TEXTURE_CUBE_MAP),mt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xt(P,T,j,gt,yt,mt){const Vt=u.convert(j.format,j.colorSpace),Nt=u.convert(j.type),ee=U(j.internalFormat,Vt,Nt,j.colorSpace),se=r.get(T),Tt=r.get(j);if(Tt.__renderTarget=T,!se.__hasExternalTextures){const Ct=Math.max(1,T.width>>mt),Yt=Math.max(1,T.height>>mt);yt===s.TEXTURE_3D||yt===s.TEXTURE_2D_ARRAY?i.texImage3D(yt,mt,ee,Ct,Yt,T.depth,0,Vt,Nt,null):i.texImage2D(yt,mt,ee,Ct,Yt,0,Vt,Nt,null)}i.bindFramebuffer(s.FRAMEBUFFER,P),He(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,yt,Tt.__webglTexture,0,V(T)):(yt===s.TEXTURE_2D||yt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,gt,yt,Tt.__webglTexture,mt),i.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(P,T,j){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const gt=T.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=N(T.stencilBuffer,yt),Vt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;He(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V(T),mt,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,V(T),mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Vt,s.RENDERBUFFER,P)}else{const gt=T.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],Vt=u.convert(mt.format,mt.colorSpace),Nt=u.convert(mt.type),ee=U(mt.internalFormat,Vt,Nt,mt.colorSpace);He(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V(T),ee,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,V(T),ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(P,T,j){const gt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=r.get(T.depthTexture);if(yt.__renderTarget=T,(!yt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),gt){if(yt.__webglInit===void 0&&(yt.__webglInit=!0,T.depthTexture.addEventListener("dispose",I)),yt.__webglTexture===void 0){yt.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,yt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,T.depthTexture);const se=u.convert(T.depthTexture.format),Tt=u.convert(T.depthTexture.type);let Ct;T.depthTexture.format===$a?Ct=s.DEPTH_COMPONENT24:T.depthTexture.format===Es&&(Ct=s.DEPTH24_STENCIL8);for(let Yt=0;Yt<6;Yt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ct,T.width,T.height,0,se,Tt,null)}}else X(T.depthTexture,0);const mt=yt.__webglTexture,Vt=V(T),Nt=gt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,ee=T.depthTexture.format===Es?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===$a)He(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Nt,mt,0,Vt):s.framebufferTexture2D(s.FRAMEBUFFER,ee,Nt,mt,0);else if(T.depthTexture.format===Es)He(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Nt,mt,0,Vt):s.framebufferTexture2D(s.FRAMEBUFFER,ee,Nt,mt,0);else throw new Error("Unknown depthTexture format")}function St(P){const T=r.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const gt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=gt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let gt=0;gt<6;gt++)Dt(T.__webglFramebuffer[gt],P,gt);else{const gt=P.texture.mipmaps;gt&&gt.length>0?Dt(T.__webglFramebuffer[0],P,0):Dt(T.__webglFramebuffer,P,0)}else if(j){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=s.createRenderbuffer(),bt(T.__webglDepthbuffer[gt],P,!1);else{const yt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[gt];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,mt)}}else{const gt=P.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),bt(T.__webglDepthbuffer,P,!1);else{const yt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,mt)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function It(P,T,j){const gt=r.get(P);T!==void 0&&xt(gt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&St(P)}function ie(P){const T=P.texture,j=r.get(P),gt=r.get(T);P.addEventListener("dispose",z);const yt=P.textures,mt=P.isWebGLCubeRenderTarget===!0,Vt=yt.length>1;if(Vt||(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=T.version,d.memory.textures++),mt){j.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Nt]=[];for(let ee=0;ee<T.mipmaps.length;ee++)j.__webglFramebuffer[Nt][ee]=s.createFramebuffer()}else j.__webglFramebuffer[Nt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)j.__webglFramebuffer[Nt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Vt)for(let Nt=0,ee=yt.length;Nt<ee;Nt++){const se=r.get(yt[Nt]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),d.memory.textures++)}if(P.samples>0&&He(P)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Nt=0;Nt<yt.length;Nt++){const ee=yt[Nt];j.__webglColorRenderbuffer[Nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Nt]);const se=u.convert(ee.format,ee.colorSpace),Tt=u.convert(ee.type),Ct=U(ee.internalFormat,se,Tt,ee.colorSpace,P.isXRRenderTarget===!0),Yt=V(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,Ct,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,j.__webglColorRenderbuffer[Nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(j.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){i.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,T);for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)xt(j.__webglFramebuffer[Nt][ee],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ee);else xt(j.__webglFramebuffer[Nt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);S(T)&&M(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Nt=0,ee=yt.length;Nt<ee;Nt++){const se=yt[Nt],Tt=r.get(se);let Ct=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ct,Tt.__webglTexture),Mt(Ct,se),xt(j.__webglFramebuffer,P,se,s.COLOR_ATTACHMENT0+Nt,Ct,0),S(se)&&M(Ct)}i.unbindTexture()}else{let Nt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Nt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Nt,gt.__webglTexture),Mt(Nt,T),T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)xt(j.__webglFramebuffer[ee],P,T,s.COLOR_ATTACHMENT0,Nt,ee);else xt(j.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Nt,0);S(T)&&M(Nt),i.unbindTexture()}P.depthBuffer&&St(P)}function Me(P){const T=P.textures;for(let j=0,gt=T.length;j<gt;j++){const yt=T[j];if(S(yt)){const mt=w(P),Vt=r.get(yt).__webglTexture;i.bindTexture(mt,Vt),M(mt),i.unbindTexture()}}}const Ue=[],re=[];function Se(P){if(P.samples>0){if(He(P)===!1){const T=P.textures,j=P.width,gt=P.height;let yt=s.COLOR_BUFFER_BIT;const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Vt=r.get(P),Nt=T.length>1;if(Nt)for(let se=0;se<T.length;se++)i.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const ee=P.texture.mipmaps;ee&&ee.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let se=0;se<T.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(yt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(yt|=s.STENCIL_BUFFER_BIT)),Nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[se]);const Tt=r.get(T[se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,j,gt,0,0,j,gt,yt,s.NEAREST),m===!0&&(Ue.length=0,re.length=0,Ue.push(s.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ue.push(mt),re.push(mt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Nt)for(let se=0;se<T.length;se++){i.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[se]);const Tt=r.get(T[se]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,Tt,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function V(P){return Math.min(l.maxSamples,P.samples)}function He(P){const T=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(P){const T=d.render.frame;_.get(P)!==T&&(_.set(P,T),P.update())}function Re(P,T){const j=P.colorSpace,gt=P.format,yt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==ko&&j!==Fr&&(ze.getTransfer(j)===Xe?(gt!==ta||yt!==Fi)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",j)),T}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=rt,this.resetTextureUnits=et,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=tt,this.rebindTextures=It,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function yw(s,e){function i(r,l=Fr){let u;const d=ze.getTransfer(l);if(r===Fi)return s.UNSIGNED_BYTE;if(r===m0)return s.UNSIGNED_SHORT_4_4_4_4;if(r===g0)return s.UNSIGNED_SHORT_5_5_5_1;if(r===cy)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===uy)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===oy)return s.BYTE;if(r===ly)return s.SHORT;if(r===lc)return s.UNSIGNED_SHORT;if(r===p0)return s.INT;if(r===Ca)return s.UNSIGNED_INT;if(r===Ma)return s.FLOAT;if(r===bi)return s.HALF_FLOAT;if(r===fy)return s.ALPHA;if(r===dy)return s.RGB;if(r===ta)return s.RGBA;if(r===$a)return s.DEPTH_COMPONENT;if(r===Es)return s.DEPTH_STENCIL;if(r===hy)return s.RED;if(r===v0)return s.RED_INTEGER;if(r===Vo)return s.RG;if(r===_0)return s.RG_INTEGER;if(r===x0)return s.RGBA_INTEGER;if(r===Ef||r===Tf||r===Af||r===Cf)if(d===Xe)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Ef)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Af)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Ef)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Af)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bm||r===Em||r===Tm||r===Am)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===bm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Em)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tm)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Am)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cm||r===wm||r===Rm||r===Dm||r===Nm||r===Um||r===Lm)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Cm||r===wm)return d===Xe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Rm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===Dm)return u.COMPRESSED_R11_EAC;if(r===Nm)return u.COMPRESSED_SIGNED_R11_EAC;if(r===Um)return u.COMPRESSED_RG11_EAC;if(r===Lm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Om||r===Pm||r===zm||r===Im||r===Fm||r===Bm||r===Hm||r===Gm||r===Vm||r===km||r===Xm||r===qm||r===Ym||r===Wm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Om)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Im)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===km)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ym)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wm)return d===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jm||r===Zm||r===Km)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===jm)return d===Xe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Zm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Km)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qm||r===Jm||r===$m||r===t0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Qm)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Jm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$m)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===t0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cc?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const Mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bw=`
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

}`;class Ew{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Ey(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new un({vertexShader:Mw,fragmentShader:bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new fi(new yc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tw extends Wo{constructor(e,i){super();const r=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,_=null,g=null,v=null,y=null,b=null;const A=typeof XRWebGLBinding<"u",S=new Ew,M={},w=i.getContextAttributes();let U=null,N=null;const B=[],I=[],z=new xe;let E=null;const D=new Mi;D.viewport=new hn;const ft=new Mi;ft.viewport=new hn;const G=[D,ft],et=new PT;let rt=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let dt=B[Y];return dt===void 0&&(dt=new Ap,B[Y]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Y){let dt=B[Y];return dt===void 0&&(dt=new Ap,B[Y]=dt),dt.getGripSpace()},this.getHand=function(Y){let dt=B[Y];return dt===void 0&&(dt=new Ap,B[Y]=dt),dt.getHandSpace()};function X(Y){const dt=I.indexOf(Y.inputSource);if(dt===-1)return;const xt=B[dt];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,p||d),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){l.removeEventListener("select",X),l.removeEventListener("selectstart",X),l.removeEventListener("selectend",X),l.removeEventListener("squeeze",X),l.removeEventListener("squeezestart",X),l.removeEventListener("squeezeend",X),l.removeEventListener("end",L),l.removeEventListener("inputsourceschange",O);for(let Y=0;Y<B.length;Y++){const dt=I[Y];dt!==null&&(I[Y]=null,B[Y].disconnect(dt))}rt=null,lt=null,S.reset();for(const Y in M)delete M[Y];e.setRenderTarget(U),y=null,v=null,g=null,l=null,N=null,ut.stop(),r.isPresenting=!1,e.setPixelRatio(E),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){u=Y,r.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,r.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(Y){p=Y},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",X),l.addEventListener("selectstart",X),l.addEventListener("selectend",X),l.addEventListener("squeeze",X),l.addEventListener("squeezestart",X),l.addEventListener("squeezeend",X),l.addEventListener("end",L),l.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await i.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(z),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,bt=null,Dt=null;w.depth&&(Dt=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=w.stencil?Es:$a,bt=w.stencil?cc:Ca);const St={colorFormat:i.RGBA8,depthFormat:Dt,scaleFactor:u};g=this.getBinding(),v=g.createProjectionLayer(St),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),N=new ci(v.textureWidth,v.textureHeight,{format:ta,type:Fi,depthTexture:new fc(v.textureWidth,v.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const xt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,xt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new ci(y.framebufferWidth,y.framebufferHeight,{format:ta,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),ut.setContext(l),ut.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function O(Y){for(let dt=0;dt<Y.removed.length;dt++){const xt=Y.removed[dt],bt=I.indexOf(xt);bt>=0&&(I[bt]=null,B[bt].disconnect(xt))}for(let dt=0;dt<Y.added.length;dt++){const xt=Y.added[dt];let bt=I.indexOf(xt);if(bt===-1){for(let St=0;St<B.length;St++)if(St>=I.length){I.push(xt),bt=St;break}else if(I[St]===null){I[St]=xt,bt=St;break}if(bt===-1)break}const Dt=B[bt];Dt&&Dt.connect(xt)}}const tt=new Z,it=new Z;function K(Y,dt,xt){tt.setFromMatrixPosition(dt.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);const bt=tt.distanceTo(it),Dt=dt.projectionMatrix.elements,St=xt.projectionMatrix.elements,It=Dt[14]/(Dt[10]-1),ie=Dt[14]/(Dt[10]+1),Me=(Dt[9]+1)/Dt[5],Ue=(Dt[9]-1)/Dt[5],re=(Dt[8]-1)/Dt[0],Se=(St[8]+1)/St[0],V=It*re,He=It*Se,Ae=bt/(-re+Se),Re=Ae*-re;if(dt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Re),Y.translateZ(Ae),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(dt.projectionMatrix),Y.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const Wt=It+Ae,P=ie+Ae,T=V-Re,j=He+(bt-Re),gt=Me*ie/P*Wt,yt=Ue*ie/P*Wt;Y.projectionMatrix.makePerspective(T,j,gt,yt,Wt,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function At(Y,dt){dt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(dt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let dt=Y.near,xt=Y.far;S.texture!==null&&(S.depthNear>0&&(dt=S.depthNear),S.depthFar>0&&(xt=S.depthFar)),et.near=ft.near=D.near=dt,et.far=ft.far=D.far=xt,(rt!==et.near||lt!==et.far)&&(l.updateRenderState({depthNear:et.near,depthFar:et.far}),rt=et.near,lt=et.far),et.layers.mask=Y.layers.mask|6,D.layers.mask=et.layers.mask&-5,ft.layers.mask=et.layers.mask&-3;const bt=Y.parent,Dt=et.cameras;At(et,bt);for(let St=0;St<Dt.length;St++)At(Dt[St],bt);Dt.length===2?K(et,D,ft):et.projectionMatrix.copy(D.projectionMatrix),Mt(Y,et,bt)};function Mt(Y,dt,xt){xt===null?Y.matrix.copy(dt.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(dt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(dt.projectionMatrix),Y.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=uc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(v===null&&y===null))return m},this.setFoveation=function(Y){m=Y,v!==null&&(v.fixedFoveation=Y),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Y)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(et)},this.getCameraTexture=function(Y){return M[Y]};let Bt=null;function H(Y,dt){if(_=dt.getViewerPose(p||d),b=dt,_!==null){const xt=_.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let bt=!1;xt.length!==et.cameras.length&&(et.cameras.length=0,bt=!0);for(let ie=0;ie<xt.length;ie++){const Me=xt[ie];let Ue=null;if(y!==null)Ue=y.getViewport(Me);else{const Se=g.getViewSubImage(v,Me);Ue=Se.viewport,ie===0&&(e.setRenderTargetTextures(N,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(N))}let re=G[ie];re===void 0&&(re=new Mi,re.layers.enable(ie),re.viewport=new hn,G[ie]=re),re.matrix.fromArray(Me.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Me.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ie===0&&(et.matrix.copy(re.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),bt===!0&&et.cameras.push(re)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){g=r.getBinding();const ie=g.getDepthInformation(xt[0]);ie&&ie.isValid&&ie.texture&&S.init(ie,l.renderState)}if(Dt&&Dt.includes("camera-access")&&A){e.state.unbindTexture(),g=r.getBinding();for(let ie=0;ie<xt.length;ie++){const Me=xt[ie].camera;if(Me){let Ue=M[Me];Ue||(Ue=new Ey,M[Me]=Ue);const re=g.getCameraImage(Me);Ue.sourceTexture=re}}}}for(let xt=0;xt<B.length;xt++){const bt=I[xt],Dt=B[xt];bt!==null&&Dt!==void 0&&Dt.update(bt,dt,p||d)}Bt&&Bt(Y,dt),dt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:dt}),b=null}const ut=new wy;ut.setAnimationLoop(H),this.setAnimationLoop=function(Y){Bt=Y},this.dispose=function(){}}}const _s=new tr,Aw=new fn;function Cw(s,e){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function r(S,M){M.color.getRGB(S.fogColor.value,Ty(s)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,w,U,N){M.isMeshBasicMaterial?u(S,M):M.isMeshLambertMaterial?(u(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(S,M),g(S,M)):M.isMeshPhongMaterial?(u(S,M),_(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(S,M),v(S,M),M.isMeshPhysicalMaterial&&y(S,M,N)):M.isMeshMatcapMaterial?(u(S,M),b(S,M)):M.isMeshDepthMaterial?u(S,M):M.isMeshDistanceMaterial?(u(S,M),A(S,M)):M.isMeshNormalMaterial?u(S,M):M.isLineBasicMaterial?(d(S,M),M.isLineDashedMaterial&&h(S,M)):M.isPointsMaterial?m(S,M,w,U):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===li&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===li&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const w=e.get(M),U=w.envMap,N=w.envMapRotation;U&&(S.envMap.value=U,_s.copy(N),_s.x*=-1,_s.y*=-1,_s.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),S.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(_s)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function d(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function h(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function m(S,M,w,U){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*w,S.scale.value=U*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function _(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function g(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function v(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function y(S,M,w){S.ior.value=M.ior,M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===li&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=w.texture,S.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,M){M.matcap&&(S.matcap.value=M.matcap)}function A(S,M){const w=e.get(M).light;S.referencePosition.value.setFromMatrixPosition(w.matrixWorld),S.nearDistance.value=w.shadow.camera.near,S.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function ww(s,e,i,r){let l={},u={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,U){const N=U.program;r.uniformBlockBinding(w,N)}function p(w,U){let N=l[w.id];N===void 0&&(b(w),N=_(w),l[w.id]=N,w.addEventListener("dispose",S));const B=U.program;r.updateUBOMapping(w,B);const I=e.render.frame;u[w.id]!==I&&(v(w),u[w.id]=I)}function _(w){const U=g();w.__bindingPointIndex=U;const N=s.createBuffer(),B=w.__size,I=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,B,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,N),N}function g(){for(let w=0;w<h;w++)if(d.indexOf(w)===-1)return d.push(w),w;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(w){const U=l[w.id],N=w.uniforms,B=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let I=0,z=N.length;I<z;I++){const E=Array.isArray(N[I])?N[I]:[N[I]];for(let D=0,ft=E.length;D<ft;D++){const G=E[D];if(y(G,I,D,B)===!0){const et=G.__offset,rt=Array.isArray(G.value)?G.value:[G.value];let lt=0;for(let X=0;X<rt.length;X++){const L=rt[X],O=A(L);typeof L=="number"||typeof L=="boolean"?(G.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,et+lt,G.__data)):L.isMatrix3?(G.__data[0]=L.elements[0],G.__data[1]=L.elements[1],G.__data[2]=L.elements[2],G.__data[3]=0,G.__data[4]=L.elements[3],G.__data[5]=L.elements[4],G.__data[6]=L.elements[5],G.__data[7]=0,G.__data[8]=L.elements[6],G.__data[9]=L.elements[7],G.__data[10]=L.elements[8],G.__data[11]=0):(L.toArray(G.__data,lt),lt+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,et,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(w,U,N,B){const I=w.value,z=U+"_"+N;if(B[z]===void 0)return typeof I=="number"||typeof I=="boolean"?B[z]=I:B[z]=I.clone(),!0;{const E=B[z];if(typeof I=="number"||typeof I=="boolean"){if(E!==I)return B[z]=I,!0}else if(E.equals(I)===!1)return E.copy(I),!0}return!1}function b(w){const U=w.uniforms;let N=0;const B=16;for(let z=0,E=U.length;z<E;z++){const D=Array.isArray(U[z])?U[z]:[U[z]];for(let ft=0,G=D.length;ft<G;ft++){const et=D[ft],rt=Array.isArray(et.value)?et.value:[et.value];for(let lt=0,X=rt.length;lt<X;lt++){const L=rt[lt],O=A(L),tt=N%B,it=tt%O.boundary,K=tt+it;N+=it,K!==0&&B-K<O.storage&&(N+=B-K),et.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=N,N+=O.storage}}}const I=N%B;return I>0&&(N+=B-I),w.__size=N,w.__cache={},this}function A(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ue("WebGLRenderer: Unsupported uniform value type.",w),U}function S(w){const U=w.target;U.removeEventListener("dispose",S);const N=d.indexOf(U.__bindingPointIndex);d.splice(N,1),s.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function M(){for(const w in l)s.deleteBuffer(l[w]);d=[],l={},u={}}return{bind:m,update:p,dispose:M}}const Rw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let va=null;function Dw(){return va===null&&(va=new xT(Rw,16,16,Vo,bi),va.name="DFG_LUT",va.minFilter=qn,va.magFilter=qn,va.wrapS=Qa,va.wrapT=Qa,va.generateMipmaps=!1,va.needsUpdate=!0),va}class Nw{constructor(e={}){const{canvas:i=PE(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:y=Fi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const A=y,S=new Set([x0,_0,v0]),M=new Set([Fi,Ca,lc,cc,m0,g0]),w=new Uint32Array(4),U=new Int32Array(4);let N=null,B=null;const I=[],z=[];let E=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Aa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let ft=!1;this._outputColorSpace=Pi;let G=0,et=0,rt=null,lt=-1,X=null;const L=new hn,O=new hn;let tt=null;const it=new Ie(0);let K=0,At=i.width,Mt=i.height,Bt=1,H=null,ut=null;const Y=new hn(0,0,At,Mt),dt=new hn(0,0,At,Mt);let xt=!1;const bt=new yy;let Dt=!1,St=!1;const It=new fn,ie=new Z,Me=new hn,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function Se(){return rt===null?Bt:1}let V=r;function He(R,$){return i.getContext(R,$)}try{const R={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${o0}`),i.addEventListener("webglcontextlost",Zt,!1),i.addEventListener("webglcontextrestored",le,!1),i.addEventListener("webglcontextcreationerror",Qe,!1),V===null){const $="webgl2";if(V=He($,R),V===null)throw He($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Be("WebGLRenderer: "+R.message),R}let Ae,Re,Wt,P,T,j,gt,yt,mt,Vt,Nt,ee,se,Tt,Ct,Yt,jt,kt,me,q,Ut,wt,Xt;function Et(){Ae=new N2(V),Ae.init(),Ut=new yw(V,Ae),Re=new b2(V,Ae,e,Ut),Wt=new xw(V,Ae),Re.reversedDepthBuffer&&v&&Wt.buffers.depth.setReversed(!0),P=new O2(V),T=new rw,j=new Sw(V,Ae,Wt,T,Re,Ut,P),gt=new D2(D),yt=new BT(V),wt=new y2(V,yt),mt=new U2(V,yt,P,wt),Vt=new z2(V,mt,yt,wt,P),kt=new P2(V,Re,j),Ct=new E2(T),Nt=new aw(D,gt,Ae,Re,wt,Ct),ee=new Cw(D,T),se=new ow,Tt=new hw(Ae),jt=new S2(D,gt,Wt,Vt,b,m),Yt=new _w(D,Vt,Re),Xt=new ww(V,P,Re,Wt),me=new M2(V,Ae,P),q=new L2(V,Ae,P),P.programs=Nt.programs,D.capabilities=Re,D.extensions=Ae,D.properties=T,D.renderLists=se,D.shadowMap=Yt,D.state=Wt,D.info=P}Et(),A!==Fi&&(E=new F2(A,i.width,i.height,l,u));const pt=new Tw(D,V);this.xr=pt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(R){R!==void 0&&(Bt=R,this.setSize(At,Mt,!1))},this.getSize=function(R){return R.set(At,Mt)},this.setSize=function(R,$,ht=!0){if(pt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Mt=$,i.width=Math.floor(R*Bt),i.height=Math.floor($*Bt),ht===!0&&(i.style.width=R+"px",i.style.height=$+"px"),E!==null&&E.setSize(i.width,i.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(At*Bt,Mt*Bt).floor()},this.setDrawingBufferSize=function(R,$,ht){At=R,Mt=$,Bt=ht,i.width=Math.floor(R*ht),i.height=Math.floor($*ht),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(A===Fi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,$,ht,ot){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,$,ht,ot),Wt.viewport(L.copy(Y).multiplyScalar(Bt).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,$,ht,ot){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,$,ht,ot),Wt.scissor(O.copy(dt).multiplyScalar(Bt).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){Wt.setScissorTest(xt=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ht=!0){let ot=0;if(R){let nt=!1;if(rt!==null){const Rt=rt.texture.format;nt=S.has(Rt)}if(nt){const Rt=rt.texture.type,Ft=M.has(Rt),Pt=jt.getClearColor(),Qt=jt.getClearAlpha(),te=Pt.r,fe=Pt.g,de=Pt.b;Ft?(w[0]=te,w[1]=fe,w[2]=de,w[3]=Qt,V.clearBufferuiv(V.COLOR,0,w)):(U[0]=te,U[1]=fe,U[2]=de,U[3]=Qt,V.clearBufferiv(V.COLOR,0,U))}else ot|=V.COLOR_BUFFER_BIT}$&&(ot|=V.DEPTH_BUFFER_BIT),ht&&(ot|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&V.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Zt,!1),i.removeEventListener("webglcontextrestored",le,!1),i.removeEventListener("webglcontextcreationerror",Qe,!1),jt.dispose(),se.dispose(),Tt.dispose(),T.dispose(),gt.dispose(),Vt.dispose(),wt.dispose(),Xt.dispose(),Nt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Mc),pt.removeEventListener("sessionend",kr),Ei.stop()};function Zt(R){R.preventDefault(),qx("WebGLRenderer: Context Lost."),ft=!0}function le(){qx("WebGLRenderer: Context Restored."),ft=!1;const R=P.autoReset,$=Yt.enabled,ht=Yt.autoUpdate,ot=Yt.needsUpdate,nt=Yt.type;Et(),P.autoReset=R,Yt.enabled=$,Yt.autoUpdate=ht,Yt.needsUpdate=ot,Yt.type=nt}function Qe(R){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){const $=R.target;$.removeEventListener("dispose",De),rn($)}function rn(R){An(R),T.remove(R)}function An(R){const $=T.get(R).programs;$!==void 0&&($.forEach(function(ht){Nt.releaseProgram(ht)}),R.isShaderMaterial&&Nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ht,ot,nt,Rt){$===null&&($=Ue);const Ft=nt.isMesh&&nt.matrixWorld.determinant()<0,Pt=qr(R,$,ht,ot,nt);Wt.setMaterial(ot,Ft);let Qt=ht.index,te=1;if(ot.wireframe===!0){if(Qt=mt.getWireframeAttribute(ht),Qt===void 0)return;te=2}const fe=ht.drawRange,de=ht.attributes.position;let Jt=fe.start*te,Fe=(fe.start+fe.count)*te;Rt!==null&&(Jt=Math.max(Jt,Rt.start*te),Fe=Math.min(Fe,(Rt.start+Rt.count)*te)),Qt!==null?(Jt=Math.max(Jt,0),Fe=Math.min(Fe,Qt.count)):de!=null&&(Jt=Math.max(Jt,0),Fe=Math.min(Fe,de.count));const Ye=Fe-Jt;if(Ye<0||Ye===1/0)return;wt.setup(nt,ot,Pt,ht,Qt);let We,Le=me;if(Qt!==null&&(We=yt.get(Qt),Le=q,Le.setIndex(We)),nt.isMesh)ot.wireframe===!0?(Wt.setLineWidth(ot.wireframeLinewidth*Se()),Le.setMode(V.LINES)):Le.setMode(V.TRIANGLES);else if(nt.isLine){let sn=ot.linewidth;sn===void 0&&(sn=1),Wt.setLineWidth(sn*Se()),nt.isLineSegments?Le.setMode(V.LINES):nt.isLineLoop?Le.setMode(V.LINE_LOOP):Le.setMode(V.LINE_STRIP)}else nt.isPoints?Le.setMode(V.POINTS):nt.isSprite&&Le.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)zf("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Le.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const sn=nt._multiDrawStarts,Ot=nt._multiDrawCounts,Hn=nt._multiDrawCount,Ne=Qt?yt.get(Qt).bytesPerElement:1,ti=T.get(ot).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)ti.setValue(V,"_gl_DrawID",Cn),Le.render(sn[Cn]/Ne,Ot[Cn])}else if(nt.isInstancedMesh)Le.renderInstances(Jt,Ye,nt.count);else if(ht.isInstancedBufferGeometry){const sn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Ot=Math.min(ht.instanceCount,sn);Le.renderInstances(Jt,Ye,Ot)}else Le.render(Jt,Ye)};function Bn(R,$,ht){R.transparent===!0&&R.side===ya&&R.forceSinglePass===!1?(R.side=li,R.needsUpdate=!0,Ds(R,$,ht),R.side=Gr,R.needsUpdate=!0,Ds(R,$,ht),R.side=ya):Ds(R,$,ht)}this.compile=function(R,$,ht=null){ht===null&&(ht=R),B=Tt.get(ht),B.init($),z.push(B),ht.traverseVisible(function(nt){nt.isLight&&nt.layers.test($.layers)&&(B.pushLight(nt),nt.castShadow&&B.pushShadow(nt))}),R!==ht&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test($.layers)&&(B.pushLight(nt),nt.castShadow&&B.pushShadow(nt))}),B.setupLights();const ot=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Rt=nt.material;if(Rt)if(Array.isArray(Rt))for(let Ft=0;Ft<Rt.length;Ft++){const Pt=Rt[Ft];Bn(Pt,ht,nt),ot.add(Pt)}else Bn(Rt,ht,nt),ot.add(Rt)}),B=z.pop(),ot},this.compileAsync=function(R,$,ht=null){const ot=this.compile(R,$,ht);return new Promise(nt=>{function Rt(){if(ot.forEach(function(Ft){T.get(Ft).currentProgram.isReady()&&ot.delete(Ft)}),ot.size===0){nt(R);return}setTimeout(Rt,10)}Ae.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Jo=null;function Yf(R){Jo&&Jo(R)}function Mc(){Ei.stop()}function kr(){Ei.start()}const Ei=new wy;Ei.setAnimationLoop(Yf),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(R){Jo=R,pt.setAnimationLoop(R),R===null?Ei.stop():Ei.start()},pt.addEventListener("sessionstart",Mc),pt.addEventListener("sessionend",kr),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ft===!0)return;const ht=pt.enabled===!0&&pt.isPresenting===!0,ot=E!==null&&(rt===null||ht)&&E.begin(D,rt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera($),$=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,$,rt),B=Tt.get(R,z.length),B.init($),z.push(B),It.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),bt.setFromProjectionMatrix(It,ba,$.reversedDepth),St=this.localClippingEnabled,Dt=Ct.init(this.clippingPlanes,St),N=se.get(R,I.length),N.init(),I.push(N),pt.enabled===!0&&pt.isPresenting===!0){const Ft=D.xr.getDepthSensingMesh();Ft!==null&&ir(Ft,$,-1/0,D.sortObjects)}ir(R,$,0,D.sortObjects),N.finish(),D.sortObjects===!0&&N.sort(H,ut),re=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,re&&jt.addToRenderList(N,R),this.info.render.frame++,Dt===!0&&Ct.beginShadows();const nt=B.state.shadowsArray;if(Yt.render(nt,R,$),Dt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ot&&E.hasRenderPass())===!1){const Ft=N.opaque,Pt=N.transmissive;if(B.setupLights(),$.isArrayCamera){const Qt=$.cameras;if(Pt.length>0)for(let te=0,fe=Qt.length;te<fe;te++){const de=Qt[te];Xr(Ft,Pt,R,de)}re&&jt.render(R);for(let te=0,fe=Qt.length;te<fe;te++){const de=Qt[te];na(N,R,de,de.viewport)}}else Pt.length>0&&Xr(Ft,Pt,R,$),re&&jt.render(R),na(N,R,$)}rt!==null&&et===0&&(j.updateMultisampleRenderTarget(rt),j.updateRenderTargetMipmap(rt)),ot&&E.end(D),R.isScene===!0&&R.onAfterRender(D,R,$),wt.resetDefaultState(),lt=-1,X=null,z.pop(),z.length>0?(B=z[z.length-1],Dt===!0&&Ct.setGlobalState(D.clippingPlanes,B.state.camera)):B=null,I.pop(),I.length>0?N=I[I.length-1]:N=null};function ir(R,$,ht,ot){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)B.pushLight(R),R.castShadow&&B.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||bt.intersectsSprite(R)){ot&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(It);const Ft=Vt.update(R),Pt=R.material;Pt.visible&&N.push(R,Ft,Pt,ht,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||bt.intersectsObject(R))){const Ft=Vt.update(R),Pt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Me.copy(Ft.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(It)),Array.isArray(Pt)){const Qt=Ft.groups;for(let te=0,fe=Qt.length;te<fe;te++){const de=Qt[te],Jt=Pt[de.materialIndex];Jt&&Jt.visible&&N.push(R,Ft,Jt,ht,Me.z,de)}}else Pt.visible&&N.push(R,Ft,Pt,ht,Me.z,null)}}const Rt=R.children;for(let Ft=0,Pt=Rt.length;Ft<Pt;Ft++)ir(Rt[Ft],$,ht,ot)}function na(R,$,ht,ot){const{opaque:nt,transmissive:Rt,transparent:Ft}=R;B.setupLightsView(ht),Dt===!0&&Ct.setGlobalState(D.clippingPlanes,ht),ot&&Wt.viewport(L.copy(ot)),nt.length>0&&ia(nt,$,ht),Rt.length>0&&ia(Rt,$,ht),Ft.length>0&&ia(Ft,$,ht),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function Xr(R,$,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[ot.id]===void 0){const Jt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[ot.id]=new ci(1,1,{generateMipmaps:!0,type:Jt?bi:Fi,minFilter:bs,samples:Math.max(4,Re.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace})}const Rt=B.state.transmissionRenderTarget[ot.id],Ft=ot.viewport||L;Rt.setSize(Ft.z*D.transmissionResolutionScale,Ft.w*D.transmissionResolutionScale);const Pt=D.getRenderTarget(),Qt=D.getActiveCubeFace(),te=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(it),K=D.getClearAlpha(),K<1&&D.setClearColor(16777215,.5),D.clear(),re&&jt.render(ht);const fe=D.toneMapping;D.toneMapping=Aa;const de=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),B.setupLightsView(ot),Dt===!0&&Ct.setGlobalState(D.clippingPlanes,ot),ia(R,ht,ot),j.updateMultisampleRenderTarget(Rt),j.updateRenderTargetMipmap(Rt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Fe=0,Ye=$.length;Fe<Ye;Fe++){const We=$[Fe],{object:Le,geometry:sn,material:Ot,group:Hn}=We;if(Ot.side===ya&&Le.layers.test(ot.layers)){const Ne=Ot.side;Ot.side=li,Ot.needsUpdate=!0,$o(Le,ht,ot,sn,Ot,Hn),Ot.side=Ne,Ot.needsUpdate=!0,Jt=!0}}Jt===!0&&(j.updateMultisampleRenderTarget(Rt),j.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Pt,Qt,te),D.setClearColor(it,K),de!==void 0&&(ot.viewport=de),D.toneMapping=fe}function ia(R,$,ht){const ot=$.isScene===!0?$.overrideMaterial:null;for(let nt=0,Rt=R.length;nt<Rt;nt++){const Ft=R[nt],{object:Pt,geometry:Qt,group:te}=Ft;let fe=Ft.material;fe.allowOverride===!0&&ot!==null&&(fe=ot),Pt.layers.test(ht.layers)&&$o(Pt,$,ht,Qt,fe,te)}}function $o(R,$,ht,ot,nt,Rt){R.onBeforeRender(D,$,ht,ot,nt,Rt),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(D,$,ht,ot,R,Rt),nt.transparent===!0&&nt.side===ya&&nt.forceSinglePass===!1?(nt.side=li,nt.needsUpdate=!0,D.renderBufferDirect(ht,$,ot,nt,R,Rt),nt.side=Gr,nt.needsUpdate=!0,D.renderBufferDirect(ht,$,ot,nt,R,Rt),nt.side=ya):D.renderBufferDirect(ht,$,ot,nt,R,Rt),R.onAfterRender(D,$,ht,ot,nt,Rt)}function Ds(R,$,ht){$.isScene!==!0&&($=Ue);const ot=T.get(R),nt=B.state.lights,Rt=B.state.shadowsArray,Ft=nt.state.version,Pt=Nt.getParameters(R,nt.state,Rt,$,ht),Qt=Nt.getProgramCacheKey(Pt);let te=ot.programs;ot.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ot.fog=$.fog;const fe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ot.envMap=gt.get(R.envMap||ot.environment,fe),ot.envMapRotation=ot.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",De),te=new Map,ot.programs=te);let de=te.get(Qt);if(de!==void 0){if(ot.currentProgram===de&&ot.lightsStateVersion===Ft)return Ns(R,Pt),de}else Pt.uniforms=Nt.getUniforms(R),R.onBeforeCompile(Pt,D),de=Nt.acquireProgram(Pt,Qt),te.set(Qt,de),ot.uniforms=Pt.uniforms;const Jt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=Ct.uniform),Ns(R,Pt),ot.needsLights=bc(R),ot.lightsStateVersion=Ft,ot.needsLights&&(Jt.ambientLightColor.value=nt.state.ambient,Jt.lightProbe.value=nt.state.probe,Jt.directionalLights.value=nt.state.directional,Jt.directionalLightShadows.value=nt.state.directionalShadow,Jt.spotLights.value=nt.state.spot,Jt.spotLightShadows.value=nt.state.spotShadow,Jt.rectAreaLights.value=nt.state.rectArea,Jt.ltc_1.value=nt.state.rectAreaLTC1,Jt.ltc_2.value=nt.state.rectAreaLTC2,Jt.pointLights.value=nt.state.point,Jt.pointLightShadows.value=nt.state.pointShadow,Jt.hemisphereLights.value=nt.state.hemi,Jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=nt.state.spotLightMatrix,Jt.spotLightMap.value=nt.state.spotLightMap,Jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),ot.currentProgram=de,ot.uniformsList=null,de}function tl(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=wf.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Ns(R,$){const ht=T.get(R);ht.outputColorSpace=$.outputColorSpace,ht.batching=$.batching,ht.batchingColor=$.batchingColor,ht.instancing=$.instancing,ht.instancingColor=$.instancingColor,ht.instancingMorph=$.instancingMorph,ht.skinning=$.skinning,ht.morphTargets=$.morphTargets,ht.morphNormals=$.morphNormals,ht.morphColors=$.morphColors,ht.morphTargetsCount=$.morphTargetsCount,ht.numClippingPlanes=$.numClippingPlanes,ht.numIntersection=$.numClipIntersection,ht.vertexAlphas=$.vertexAlphas,ht.vertexTangents=$.vertexTangents,ht.toneMapping=$.toneMapping}function qr(R,$,ht,ot,nt){$.isScene!==!0&&($=Ue),j.resetTextureUnits();const Rt=$.fog,Ft=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?$.environment:null,Pt=rt===null?D.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ko,Qt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,te=gt.get(ot.envMap||Ft,Qt),fe=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,de=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!ht.morphAttributes.position,Fe=!!ht.morphAttributes.normal,Ye=!!ht.morphAttributes.color;let We=Aa;ot.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(We=D.toneMapping);const Le=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,sn=Le!==void 0?Le.length:0,Ot=T.get(ot),Hn=B.state.lights;if(Dt===!0&&(St===!0||R!==X)){const ae=R===X&&ot.id===lt;Ct.setState(ot,R,ae)}let Ne=!1;ot.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Hn.state.version||Ot.outputColorSpace!==Pt||nt.isBatchedMesh&&Ot.batching===!1||!nt.isBatchedMesh&&Ot.batching===!0||nt.isBatchedMesh&&Ot.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Ot.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Ot.instancing===!1||!nt.isInstancedMesh&&Ot.instancing===!0||nt.isSkinnedMesh&&Ot.skinning===!1||!nt.isSkinnedMesh&&Ot.skinning===!0||nt.isInstancedMesh&&Ot.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Ot.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Ot.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Ot.instancingMorph===!1&&nt.morphTexture!==null||Ot.envMap!==te||ot.fog===!0&&Ot.fog!==Rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Ct.numPlanes||Ot.numIntersection!==Ct.numIntersection)||Ot.vertexAlphas!==fe||Ot.vertexTangents!==de||Ot.morphTargets!==Jt||Ot.morphNormals!==Fe||Ot.morphColors!==Ye||Ot.toneMapping!==We||Ot.morphTargetsCount!==sn)&&(Ne=!0):(Ne=!0,Ot.__version=ot.version);let ti=Ot.currentProgram;Ne===!0&&(ti=Ds(ot,$,nt));let Cn=!1,ei=!1,ar=!1;const Ve=ti.getUniforms(),pn=Ot.uniforms;if(Wt.useProgram(ti.program)&&(Cn=!0,ei=!0,ar=!0),ot.id!==lt&&(lt=ot.id,ei=!0),Cn||X!==R){Wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ve.setValue(V,"projectionMatrix",R.projectionMatrix),Ve.setValue(V,"viewMatrix",R.matrixWorldInverse);const Hi=Ve.map.cameraPosition;Hi!==void 0&&Hi.setValue(V,ie.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Ve.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ve.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,ei=!0,ar=!0)}if(Ot.needsLights&&(Hn.state.directionalShadowMap.length>0&&Ve.setValue(V,"directionalShadowMap",Hn.state.directionalShadowMap,j),Hn.state.spotShadowMap.length>0&&Ve.setValue(V,"spotShadowMap",Hn.state.spotShadowMap,j),Hn.state.pointShadowMap.length>0&&Ve.setValue(V,"pointShadowMap",Hn.state.pointShadowMap,j)),nt.isSkinnedMesh){Ve.setOptional(V,nt,"bindMatrix"),Ve.setOptional(V,nt,"bindMatrixInverse");const ae=nt.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Ve.setValue(V,"boneTexture",ae.boneTexture,j))}nt.isBatchedMesh&&(Ve.setOptional(V,nt,"batchingTexture"),Ve.setValue(V,"batchingTexture",nt._matricesTexture,j),Ve.setOptional(V,nt,"batchingIdTexture"),Ve.setValue(V,"batchingIdTexture",nt._indirectTexture,j),Ve.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ve.setValue(V,"batchingColorTexture",nt._colorsTexture,j));const aa=ht.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&kt.update(nt,ht,ti),(ei||Ot.receiveShadow!==nt.receiveShadow)&&(Ot.receiveShadow=nt.receiveShadow,Ve.setValue(V,"receiveShadow",nt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&$.environment!==null&&(pn.envMapIntensity.value=$.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Dw()),ei&&(Ve.setValue(V,"toneMappingExposure",D.toneMappingExposure),Ot.needsLights&&Wf(pn,ar),Rt&&ot.fog===!0&&ee.refreshFogUniforms(pn,Rt),ee.refreshMaterialUniforms(pn,ot,Bt,Mt,B.state.transmissionRenderTarget[R.id]),wf.upload(V,tl(Ot),pn,j)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(wf.upload(V,tl(Ot),pn,j),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ve.setValue(V,"center",nt.center),Ve.setValue(V,"modelViewMatrix",nt.modelViewMatrix),Ve.setValue(V,"normalMatrix",nt.normalMatrix),Ve.setValue(V,"modelMatrix",nt.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const ae=ot.uniformsGroups;for(let Hi=0,Gi=ae.length;Hi<Gi;Hi++){const Yr=ae[Hi];Xt.update(Yr,ti),Xt.bind(Yr,ti)}}return ti}function Wf(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function bc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(R,$,ht){const ot=T.get(R);ot.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),T.get(R.texture).__webglTexture=$,T.get(R.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const ht=T.get(R);ht.__webglFramebuffer=$,ht.__useDefaultFramebuffer=$===void 0};const Ec=V.createFramebuffer();this.setRenderTarget=function(R,$=0,ht=0){rt=R,G=$,et=ht;let ot=null,nt=!1,Rt=!1;if(R){const Pt=T.get(R);if(Pt.__useDefaultFramebuffer!==void 0){Wt.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),L.copy(R.viewport),O.copy(R.scissor),tt=R.scissorTest,Wt.viewport(L),Wt.scissor(O),Wt.setScissorTest(tt),lt=-1;return}else if(Pt.__webglFramebuffer===void 0)j.setupRenderTarget(R);else if(Pt.__hasExternalTextures)j.rebindTextures(R,T.get(R.texture).__webglTexture,T.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const fe=R.depthTexture;if(Pt.__boundDepthTexture!==fe){if(fe!==null&&T.has(fe)&&(R.width!==fe.image.width||R.height!==fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(R)}}const Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Rt=!0);const te=T.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(te[$])?ot=te[$][ht]:ot=te[$],nt=!0):R.samples>0&&j.useMultisampledRTT(R)===!1?ot=T.get(R).__webglMultisampledFramebuffer:Array.isArray(te)?ot=te[ht]:ot=te,L.copy(R.viewport),O.copy(R.scissor),tt=R.scissorTest}else L.copy(Y).multiplyScalar(Bt).floor(),O.copy(dt).multiplyScalar(Bt).floor(),tt=xt;if(ht!==0&&(ot=Ec),Wt.bindFramebuffer(V.FRAMEBUFFER,ot)&&Wt.drawBuffers(R,ot),Wt.viewport(L),Wt.scissor(O),Wt.setScissorTest(tt),nt){const Pt=T.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pt.__webglTexture,ht)}else if(Rt){const Pt=$;for(let Qt=0;Qt<R.textures.length;Qt++){const te=T.get(R.textures[Qt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qt,te.__webglTexture,ht,Pt)}}else if(R!==null&&ht!==0){const Pt=T.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,ht)}lt=-1},this.readRenderTargetPixels=function(R,$,ht,ot,nt,Rt,Ft,Pt=0){if(!(R&&R.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=T.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Qt=Qt[Ft]),Qt){Wt.bindFramebuffer(V.FRAMEBUFFER,Qt);try{const te=R.textures[Pt],fe=te.format,de=te.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt),!Re.textureFormatReadable(fe)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(de)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ot&&ht>=0&&ht<=R.height-nt&&V.readPixels($,ht,ot,nt,Ut.convert(fe),Ut.convert(de),Rt)}finally{const te=rt!==null?T.get(rt).__webglFramebuffer:null;Wt.bindFramebuffer(V.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(R,$,ht,ot,nt,Rt,Ft,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=T.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Qt=Qt[Ft]),Qt)if($>=0&&$<=R.width-ot&&ht>=0&&ht<=R.height-nt){Wt.bindFramebuffer(V.FRAMEBUFFER,Qt);const te=R.textures[Pt],fe=te.format,de=te.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt),!Re.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.bufferData(V.PIXEL_PACK_BUFFER,Rt.byteLength,V.STREAM_READ),V.readPixels($,ht,ot,nt,Ut.convert(fe),Ut.convert(de),0);const Fe=rt!==null?T.get(rt).__webglFramebuffer:null;Wt.bindFramebuffer(V.FRAMEBUFFER,Fe);const Ye=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await zE(V,Ye,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Rt),V.deleteBuffer(Jt),V.deleteSync(Ye),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ht=0){const ot=Math.pow(2,-ht),nt=Math.floor(R.image.width*ot),Rt=Math.floor(R.image.height*ot),Ft=$!==null?$.x:0,Pt=$!==null?$.y:0;j.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,ht,0,0,Ft,Pt,nt,Rt),Wt.unbindTexture()};const Tc=V.createFramebuffer(),el=V.createFramebuffer();this.copyTextureToTexture=function(R,$,ht=null,ot=null,nt=0,Rt=0){let Ft,Pt,Qt,te,fe,de,Jt,Fe,Ye;const We=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ht!==null)Ft=ht.max.x-ht.min.x,Pt=ht.max.y-ht.min.y,Qt=ht.isBox3?ht.max.z-ht.min.z:1,te=ht.min.x,fe=ht.min.y,de=ht.isBox3?ht.min.z:0;else{const pn=Math.pow(2,-nt);Ft=Math.floor(We.width*pn),Pt=Math.floor(We.height*pn),R.isDataArrayTexture?Qt=We.depth:R.isData3DTexture?Qt=Math.floor(We.depth*pn):Qt=1,te=0,fe=0,de=0}ot!==null?(Jt=ot.x,Fe=ot.y,Ye=ot.z):(Jt=0,Fe=0,Ye=0);const Le=Ut.convert($.format),sn=Ut.convert($.type);let Ot;$.isData3DTexture?(j.setTexture3D($,0),Ot=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(j.setTexture2DArray($,0),Ot=V.TEXTURE_2D_ARRAY):(j.setTexture2D($,0),Ot=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);const Hn=V.getParameter(V.UNPACK_ROW_LENGTH),Ne=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ti=V.getParameter(V.UNPACK_SKIP_PIXELS),Cn=V.getParameter(V.UNPACK_SKIP_ROWS),ei=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,We.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,te),V.pixelStorei(V.UNPACK_SKIP_ROWS,fe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,de);const ar=R.isDataArrayTexture||R.isData3DTexture,Ve=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const pn=T.get(R),aa=T.get($),ae=T.get(pn.__renderTarget),Hi=T.get(aa.__renderTarget);Wt.bindFramebuffer(V.READ_FRAMEBUFFER,ae.__webglFramebuffer),Wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gi=0;Gi<Qt;Gi++)ar&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,T.get(R).__webglTexture,nt,de+Gi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,T.get($).__webglTexture,Rt,Ye+Gi)),V.blitFramebuffer(te,fe,Ft,Pt,Jt,Fe,Ft,Pt,V.DEPTH_BUFFER_BIT,V.NEAREST);Wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||T.has(R)){const pn=T.get(R),aa=T.get($);Wt.bindFramebuffer(V.READ_FRAMEBUFFER,Tc),Wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,el);for(let ae=0;ae<Qt;ae++)ar?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,nt,de+ae):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,nt),Ve?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,aa.__webglTexture,Rt,Ye+ae):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,aa.__webglTexture,Rt),nt!==0?V.blitFramebuffer(te,fe,Ft,Pt,Jt,Fe,Ft,Pt,V.COLOR_BUFFER_BIT,V.NEAREST):Ve?V.copyTexSubImage3D(Ot,Rt,Jt,Fe,Ye+ae,te,fe,Ft,Pt):V.copyTexSubImage2D(Ot,Rt,Jt,Fe,te,fe,Ft,Pt);Wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ve?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ot,Rt,Jt,Fe,Ye,Ft,Pt,Qt,Le,sn,We.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(Ot,Rt,Jt,Fe,Ye,Ft,Pt,Qt,Le,We.data):V.texSubImage3D(Ot,Rt,Jt,Fe,Ye,Ft,Pt,Qt,Le,sn,We):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Rt,Jt,Fe,Ft,Pt,Le,sn,We.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Rt,Jt,Fe,We.width,We.height,Le,We.data):V.texSubImage2D(V.TEXTURE_2D,Rt,Jt,Fe,Ft,Pt,Le,sn,We);V.pixelStorei(V.UNPACK_ROW_LENGTH,Hn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ti),V.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ei),Rt===0&&$.generateMipmaps&&V.generateMipmap(Ot),Wt.unbindTexture()},this.initRenderTarget=function(R){T.get(R).__webglFramebuffer===void 0&&j.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?j.setTextureCube(R,0):R.isData3DTexture?j.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?j.setTexture2DArray(R,0):j.setTexture2D(R,0),Wt.unbindTexture()},this.resetState=function(){G=0,et=0,rt=null,Wt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const Rf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Uw=new A0(-1,1,1,-1,0,1);class Lw extends Yn{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const Ow=new Lw;class C0{constructor(e){this._mesh=new fi(Ow,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Pw extends Qo{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dc.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new C0(this.material)}render(e,i,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class PS extends Qo{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,r){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),u.buffers.stencil.setClear(h),u.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class zw extends Qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Iw{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const r=e.getSize(new xe);this._width=r.width,this._height=r.height,i=new ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pw(Rf),this.copyPass.material.blending=Ta,this.timer=new zT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let r=!1;for(let l=0,u=this.passes.length;l<u;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),d.needsSwap){if(r){const h=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),m.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}PS!==void 0&&(d instanceof PS?r=!0:d instanceof zw&&(r=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const r=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(r,l),this.renderTarget2.setSize(r,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(r,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Fw extends Qo{constructor(e,i,r=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=r,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,i,r){const l=e.autoClear;e.autoClear=!1;let u,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}}const Bw={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class qo extends Qo{constructor(e,i=1,r,l){super(),this.strength=i,this.radius=r,this.threshold=l,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new ci(u,d,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const g=new ci(u,d,{type:bi});g.texture.name="UnrealBloomPass.h"+_,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const v=new ci(u,d,{type:bi});v.texture.name="UnrealBloomPass.v"+_,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),u=Math.round(u/2),d=Math.round(d/2)}const h=Bw;this.highPassUniforms=dc.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const m=[6,10,14,18,22];u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(m[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new xe(1/u,1/d),u=Math.round(u/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dc.clone(Rf.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:Rf.vertexShader,fragmentShader:Rf.fragmentShader,premultipliedAlpha:!0,blending:Uf,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new E0,this._fsQuad=new C0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let r=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(r,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(r,l),this.renderTargetsVertical[u].setSize(r,l),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2)}render(e,i,r,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let h=this.renderTargetBright;for(let m=0;m<this.nMips;m++)this._fsQuad.material=this.separableBlurMaterials[m],this.separableBlurMaterials[m].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[m].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[m]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[m].uniforms.colorTexture.value=this.renderTargetsHorizontal[m].texture,this.separableBlurMaterials[m].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[m]),e.clear(),this._fsQuad.render(e),h=this.renderTargetsVertical[m];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=d}_getSeparableBlurMaterial(e){const i=[],r=e/3;for(let l=0;l<e;l++)i.push(.39894*Math.exp(-.5*l*l/(r*r))/r);return new un({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}qo.BlurDirectionX=new xe(1,0);qo.BlurDirectionY=new xe(0,1);const gf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Hw extends Qo{constructor(){super(),this.isOutputPass=!0,this.uniforms=dc.clone(gf.uniforms),this.material=new Ay({name:gf.name,uniforms:this.uniforms,vertexShader:gf.vertexShader,fragmentShader:gf.fragmentShader}),this._fsQuad=new C0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===l0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===c0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===u0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===h0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===d0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Jp=[[0,0,0,0,0,2.4,-.54,0,.32],[.035,0,0,0,0,2.5,-.54,.035,.31],[.105,.067,-.06,-.15,.08,4.7,-.64,.48,.1],[.16,.218,-.29,-.36,.51,6.1,-.53,.52,.16],[.3,.27,-.12,-.28,.63,5.6,-.19,.39,.16],[.42,.49,-.21,2.36,.08,4.9,.45,-.13,.16],[.56,.57,-.33,2.65,.14,4.35,.64,-.21,.16],[.68,.9,5.24,4.12,.5,9.9,.15,.09,.12],[.82,1,5.87,4.77,.35,8.9,-.09,.21,.12],[1,1,0,5.1,0,27,.1,.03,0]];function Gw(s){return(e,i)=>{const r=s.aspect<.93;let l=1;for(;Jp[l][0]<e;)l++;const u=Jp[l-1],d=Jp[l],h=e<.16?oi.smootherstep(e,u[0],d[0]):oi.smoothstep(e,u[0],d[0]),[,m,p,_,g,v,y,b,A]=u.map((U,N)=>oi.lerp(U,d[N],h)),S=oi.smoothstep(e,.82,1),M=y+Math.atan2(Math.sin(i),Math.cos(i))*S,w=v+(Math.max(27,34/s.aspect)-27)*S+(r?v*.65*(1-S)*oi.smoothstep(e,0,.14):0);return s.position.set(p+w*Math.sin(M)*Math.cos(b),_+w*Math.sin(b),g+w*Math.cos(M)*Math.cos(b)),s.lookAt(p,_,g),s.projectionMatrix.elements[8]=r?0:-2*A,s.projectionMatrix.elements[9]=r?-.34*(1-S):.075*S,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),m}}function hc(s){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Vw(s,e){const i=new LT;i.setAttribute("position",new $e([0,0,0,-.18,.29,0,0,.3,.085,.18,.29,0,-.15,.64,-.03,0,.64,.04,.15,.64,-.03,0,1,-.17],3)),i.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6]);const r=.55,l=hc(947),u=[],d=[],h=[];for(const p of s){if(p.root||p.radius>.007)continue;const _=p.curve.getPointAt(1),g=Math.sin(_.x*2.12+_.y*1.17)*Math.cos(_.z*1.86-_.y*1.45);if(g<-.09||l()<.21)continue;const v=5+Math.floor(l()*6+4*g),y=p.curve.getTangentAt(.9),b=l()*6.28;for(let A=0;A<v;A++){const S=.42+.58*(A+l())/v,M=p.curve.getPointAt(S),w=b+2.4*A,U=new Z(Math.sin(w),l()*1.7-.98,Math.cos(w)).addScaledVector(y,.84).normalize(),N=new Z().crossVectors(U,new Z(0,1,0)).normalize().applyAxisAngle(U,l()*3.14),B=p.start+(p.end-p.start)*S,I=Math.max(B,r);u.push(...M.toArray(),I+(.995-I)*.28*l()),d.push(...U.toArray(),(.135+.21*l())*(1+g*.29)),h.push(...N.toArray(),l())}}for(const[p,_]of Object.entries({site:u,axis:d,side:h}))i.setAttribute(p,new ST(new Float32Array(_),4));i.instanceCount=u.length/4;const m=new fi(i,new un({uniforms:e,side:ya,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      attribute vec4 site,axis,side;
      uniform float uTime,uGrowth;
      varying vec3 vBlade;
      varying float vLight;
      void main(){
        float opening=smoothstep(site.w,min(1.,site.w+.058),uGrowth);
        vec3 n=cross(axis.xyz,side.xyz);
        float wind=sin(site.x*1.8+site.z+uTime*1.22)+.38*sin(side.w*13.+uTime*2.3);
        vec3 d=axis.xyz+vec3(.13*wind,-.57*(1.-opening),.06*wind);
        vec3 point=site.xyz+axis.w*opening*(d*position.y+side.xyz*position.x+n*position.z);
        vBlade=position;
        float depth=(viewMatrix*vec4(point,0.)).z;
        float facing=abs(dot(n,normalize(cameraPosition-point)));
        float pulse=.5+.5*sin(uTime*1.1-site.y*2.+site.x*1.9+side.w);
        vLight=(.115+1.32*pow(side.w,3.)+.44*pulse)*(.5+.5*facing)*(.55+.6*smoothstep(-5.,4.,depth));
        vec4 eye=modelViewMatrix*vec4(point,1.);
        vLight*=mix(.48,1.,smoothstep(4.,17.,-eye.z));
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 vBlade;
      varying float vLight;
      void main(){
        float vein=exp(-abs(vBlade.x)*90.);
        float light=vLight*(.6+.7*vBlade.y+.23*vein);
        vec3 tint=mix(vec3(.28,.55,.81),vec3(.93,.99,1.),smoothstep(.07,1.1,light));
        gl_FragColor=vec4(tint*light,.74);
      }`}));return m.frustumCulled=!1,m.userData.birth=r,m.renderOrder=2,m}const kw=Math.PI*2;function Cs(s,e){const i=s.phase;if(s.root)return s.radius*Math.pow(1-e,1.22)*(1+.045*Math.exp(-e*9));const r=Math.max(s.graftedTip?.41:0,Math.pow(1-e,s.depth===0?1.17:1.02)),l=s.collar?.64+.36*Math.min(1,e*9):s.depth===0?1+.26*Math.exp(-e*13):1,u=s.depth===0?1:.79+.21*Math.sin(Math.min(1,e*7)*Math.PI/2),d=1+.1*Math.sin(e*11+i)+.052*Math.sin(e*24+i),h=1+Math.exp(-Math.pow((e-(.25+i*.047))/.12,2))*.16;return Math.max(8e-5,s.radius*r*l*d*u*h)}function Xw(s){const e=new Map;for(const i of s){if(!i.attachment||i.radius<.041)continue;const{parent:r,along:l}=i.attachment;e.has(r)||e.set(r,[]),e.get(r).push({along:l,length:Math.max(.19,i.radius*3.2)/r.curve.getLength(),width:Math.min(.38,i.radius/Cs(r,l)*.29),out:i.curve.getTangentAt(.06)})}return e}function qw(s,e,i,r,l,u){const d=Cs(s,e),h=s.phase,m=Math.min(1,s.radius/.185)*(s.root?.3:.65),p=s.collar?0:s.depth===0?Math.exp(-e*13):0,_=h+e*.45,g=.91+m*(.19*Math.sin(e*9+h)+.13*Math.sin(e*17+h*.91)),v=Array.from({length:i},(y,b)=>{const A=b/i*kw+_,S=.1*Math.cos(A*2+e*9-h)+.105*Math.cos(A*3-e*7+h)+.056*Math.cos(A*5+e*17+h),M=Math.pow(.5+.5*Math.cos(A*4+e*12+h),3)*.31*p,w=.12*Math.cos(A-e*7-h)*Math.exp(-Math.pow((e-.31)/.23,2)),U=r.clone().multiplyScalar(Math.cos(A)).addScaledVector(l,Math.sin(A)*g);let N=0;if(u.length){const B=U.clone().normalize();for(const I of u){const z=(e-I.along)/I.length;if(Math.abs(z)<2.5){const E=Math.max(0,B.dot(I.out));N+=I.width*Math.exp(-z*z)*(.21+.79*E*E)}}}return U.multiplyScalar(d*(1+S*m+M+w*m+N))});return{radius:d,profile:v}}function Yw(s){const e=[],i=[],r=[],l=[],u=[];for(const h of s){const m=h.curve.getLength(),p=Math.max(4,Math.ceil(m*10)),_=h.radius>.008?7:4,g=h.curve.getSpacedPoints(p),{normals:v,binormals:y}=h.curve.computeFrenetFrames(p,!1),b=(h.end-h.start)/p;for(let A=0;A<=p;A++){const S=e.length/3,M=g[A],w=g[Math.max(0,A-1)],U=A/p,N=Cs(h,U);for(let B=0;B<_;B++){const I=h.phase+Math.PI*2*B/_,z=v[A].clone().multiplyScalar(Math.cos(I)).addScaledVector(y[A],Math.sin(I));if(e.push(M.x,M.y,M.z),i.push(w.x,w.y,w.z),r.push(z.x,z.y,z.z),l.push(h.start+A*b,b,N,h.path+m*U),A<p){const E=S+B,D=S+(B+1)%_;u.push(E,D,E+_,D,D+_,E+_)}}}}const d=new Yn;return d.setAttribute("position",new $e(e,3)),d.setAttribute("previous",new $e(i,3)),d.setAttribute("normal",new $e(r,3)),d.setAttribute("formation",new $e(l,4)),d.setIndex(u),d}const Ww=`
 uniform float uGrowth,height;
 attribute vec3 previous;
 attribute vec4 formation;
 varying float intensity,vPlane,vAge,vPath;
 varying vec3 vNormal;
 void main(){
   float age=uGrowth-formation.x;
   float t=clamp(1.+age/formation.y,0.,1.);
   vec3 center=mix(previous,position,t);
   float pixel=max(.00001,-(modelViewMatrix*vec4(center,1.)).z*2./(height*projectionMatrix[1][1]));
   float tip=sqrt(smoothstep(0.,.019,age));
   float r=formation.z;
   intensity=min(1.,r/pixel*2.7)*tip;
   vPlane=(viewMatrix*vec4(center,0.)).z;
   vNormal=normal;
   vAge=max(age,0.);
   vPath=formation.w;
   vec3 pos=center+normal*max(r,.58*pixel)*tip;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`;function jw(s){const e=new Map;function i(r,l,u){const d=Cs(l,u),h=l.curve.getPointAt(u),m=Math.min(d,r.radius);function p(A,S){const M=A.curve.getLength(),w=Math.max(0,S-2*d/M),U=Math.min(1,S+5*d/M);return Array.from({length:33},(N,B)=>{const I=w+(U-w)*B/32;return{center:A.curve.getPointAt(I),r:Cs(A,I)}})}const _=p(l,u),g=p(r,0),v=new Z,y=new Z;function b(A,S,M){let w=0,U=0,N=1/0;for(const{center:B}of S)N=Math.min(N,A.distanceToSquared(B));M.set(0,0,0);for(const{center:B,r:I}of S){const z=A.distanceTo(B),E=Math.exp((N-z*z)/(m*m*.38));w+=E*(z-I),U+=E,M.addScaledVector(B,E)}return M.multiplyScalar(-1/U).add(A).normalize(),w/U}return(A,S)=>{if(A.distanceToSquared(h)>25*d*d)return;const M=b(A,_,v),w=b(A,g,y),U=Math.max(Math.abs(M),Math.abs(w))/m;if(U>=1.45)return;const N=oi.smoothstep((M-w)/m,-1,1),B=v.lerp(y,N),I=1-oi.smoothstep(U,.68,1.45);S.lerp(B.normalize(),I).normalize()}}for(const r of s){if(!r.attachment||r.root||r.radius<.063)continue;const{parent:l,along:u}=r.attachment,d=i(r,l,u);for(const h of[l,r])e.has(h)||e.set(h,[]),e.get(h).push(d)}return e}const Oy=`
  varying vec3 vSurface;
  varying vec3 vNormal;
  varying float vPlane;
  varying float vPath;
  varying float vAge;
  varying float vMass;
  varying float vNode;
`,Zw=`
  uniform float uGrowth;
  uniform float uLuminance;
  uniform float uTime;
  ${Oy}

  float grain(vec3 p) {
    p = fract(p * vec3(.1031, .1237, .1379));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  float cloud(vec3 p) {
    vec3 cell = floor(p);
    vec3 f = fract(p);
    vec3 t = f * f * (3.0 - 2.0 * f);
    vec4 lo = vec4(
      grain(cell), grain(cell + vec3(1,0,0)),
      grain(cell + vec3(0,1,0)), grain(cell + vec3(1,1,0))
    );
    vec4 hi = vec4(
      grain(cell + vec3(0,0,1)), grain(cell + vec3(1,0,1)),
      grain(cell + vec3(0,1,1)), grain(cell + vec3(1,1,1))
    );
    vec4 z = mix(lo, hi, t.z);
    return mix(mix(z.x, z.y, t.x), mix(z.z, z.w, t.x), t.y);
  }

  void main() {
    if (vAge < -.0001) discard;
    vec3 normal = normalize(vNormal);
    // A common radial field carries the contour across the root collar.
    float collar = (1. - smoothstep(.34,.78,length(vSurface))) * smoothstep(.085,.18,uGrowth);
    vec3 radial = vSurface * vec3(1.,.24,1.);
    normal = normalize(mix(normal,radial/max(length(radial),.045),.92*collar));
    vec3 site = vSurface * vec3(1.02, .87, 1.08);
    float broad = cloud(site * 1.45 + vec3(9.1, 2.4, 5.2));
    vec3 warped = site + vec3(broad, -broad * .57, broad * .74) * .34;
    float fold = cloud(warped * 3.26 + vec3(4.2, 1.6, 8.5));
    float detail = cloud(warped * 7.65 + vec3(2.4, 8.2, 11.6));
    float resolved = 1.0 - smoothstep(.04, .23, length(fwidth(vSurface)));
    float density = .58 * broad + .30 * fold + .12 * mix(.5, detail, resolved);

    // Broad internal scattering lobes model the volume without a glossy rim.
    vec3 direction = normalize(vec3(-.40, .79, .53));
    float lit = smoothstep(-.78, .93, dot(normal, direction));
    float diffuse = smoothstep(-.93, .66, dot(normal, normalize(vec3(.71, -.13, .70))));
    float front = smoothstep(-5.3, 5.1, vPlane);
    float small = 1.0 - smoothstep(.018, .15, vMass);
    float milk = (.173 + .405 * lit + .129 * diffuse) * (.69 + .65 * density);
    milk += .116 * smoothstep(.23, .79, density) + .096 * small;
    milk *= mix(.69, 1.08, front);

    // Waves follow distance from the base, with local noise breaking up their crests.
    float phase = vPath * .79 - uTime * 1.19 + broad * 1.27 + fold * .61;
    float wave = pow(.5 + .5 * cos(phase), 4.4);
    float ripple = pow(.5 + .5 * cos(phase * 2.13 + detail * 1.37), 9.0);
    float rest = .23 + .60 * smoothstep(.33, .77, density);
    float channel = (wave * .34 + ripple * .09) * rest * (.46 + .54 * lit);
    float down = smoothstep(.49, .85, density);
    float center = exp(-dot(vSurface * vec3(1.0, 1.8, 1.0), vSurface * vec3(1.0, 1.8, 1.0)) * 1.11);
    float hearth = center * (.11 + .40 * (.30 * wave + .70 * smoothstep(.36, .75, density)));
    float knot = vNode * (.27 + .51 * wave) * (.31 + .68 * down) * (.43 + .57 * lit);
    float tip = exp(-max(vAge, 0.0) * 112.0) * smoothstep(.0012, .009, vAge);

    vec3 eye = normalize(cameraPosition - vSurface);
    float edge = 1. - clamp(abs(dot(normal, eye)),0.,1.);
    float rim = pow(edge, 2.45) * (1.02 + .44*wave + .36*down);
    // Average the rim over the pixel footprint of fine branches.
    float subpixel = smoothstep(.34,1.4,length(fwidth(normal)));
    rim = mix(rim,.32,subpixel*.84);
    rim *= 1. - .32 * smoothstep(.18,.83,vNode);
    float veil = pow(edge, 1.25) * (.13 + .18*density);
    float core = .009*milk + .047*channel + .044*knot + .032*hearth;
    float glow = rim + veil + core + .098*small + .53*tip;
    // Advect one continuous film through the fork. Nested shears fold
    // broad currents into smaller eddies without a seam between limbs.
    float clock = .115*uTime;
    vec3 sheet = vSurface * vec3(7.6,3.6,7.6);
    sheet.y -= .62*clock;
    vec3 q = sheet;
    q += .98*sin(q.yzx*1.17 + .54*sin(q.zxy + clock) + clock*.57);
    q += .52*sin(q.zxy*2.08 + vec3(2.,4.,1.) - clock*.71);
    q += .21*sin(q.yzx*4.12 + clock*.9);
    float thickness = dot(q,vec3(.78,.28,-.45)) + .61*sin(q.y+q.x*.8)
      + .26*cloud(q*1.9) + .075*cloud(q*5.1);
    // Phase offsets approximate thin-film interference. Filter fine
    // fringes as the camera pulls back, keeping the white rim clean.
    float optical = 10.5*thickness + .87*edge + clock;
    float span = fwidth(optical);
    float band = 1.-smoothstep(.65,3.4,span);
    float glint = pow(.5+.5*cos(optical*2.41),5.)*(1.-smoothstep(.26,1.55,span));
    vec3 pearl = .5+.5*cos(optical*vec3(.77,.95,1.09)+vec3(2.1,1.4,.4));
    const float iridescence = .28;
    pearl = mix(vec3(dot(pearl, vec3(.22,.56,.22))), pearl, .35);
    vec3 film = vec3(.006,.016,.034) + iridescence * (band*(pearl*vec3(.018,.026,.034) + .019*pearl.b)
      + glint*vec3(.021,.030,.038));
    float weight = (1.-small)*(1.-smoothstep(.06,.68,edge))*(1.-smoothstep(.04,.18,length(fwidth(sheet))));
    // Carry the seed's light along the first growing filaments.
    float dawn = 1. - smoothstep(.074,.21,uGrowth);
    glow += dawn * (.24 + 1.24 * exp(-max(vAge,0.)*52.));
    vec3 tint = mix(vec3(.16,.45,.73),vec3(.85,.96,1.),smoothstep(.05,1.,glow));
    gl_FragColor = vec4((tint * glow + film * weight * (1.-dawn)) * uLuminance, 1.);
  }
`;function Kw(s,e){const i=[],r=[],l=[],u=[],d=[],h=[],m=[],p=[],_=jw(s);for(const v of s){const y=_.get(v),b=v.curve.getLength(),A=Math.ceil(b*(v.radius>.07?30:v.root?21:12))+3,S=v.radius>.2?40:v.radius>.086?30:v.radius>.063?24:v.radius>.018?16:9,M=v.curve.getSpacedPoints(A),{normals:w,binormals:U,tangents:N}=v.curve.computeFrenetFrames(A,!1),B=e.get(v)??[],I=M.map((L,O)=>qw(v,O/A,S,w[O],U[O],B));if(!v.attachment){const L=M[0],O=N[0],tt=I[0].radius*(v.root?.82:.63),it=Math.max(3,Math.round(A*tt/b));for(let K=0;K<it;K++){const At=K/it*Math.PI/2;M[K]=L.clone().addScaledVector(O,-tt*Math.cos(At)).lerp(M[K],Math.sin(At));for(const Mt of I[K].profile)Mt.multiplyScalar(Math.sin(At))}}const z=M.map((L,O)=>v.start+(v.end-v.start)*O/A),E=I.map(({radius:L},O)=>{const tt=O/A,it=N[Math.max(0,O-2)].distanceTo(N[Math.min(A,O+2)]),K=Math.min(1,it*L*2.8),At=B.reduce((Mt,Bt)=>Math.max(Mt,Math.exp(-Math.pow((tt-Bt.along)/Bt.length,2))*(Bt.width*1.8+.2)),0);return Math.min(1,K+At)}),D=new Z,ft=new Z,G=new Z,et=v.attachment,rt=et?.parent.curve.getTangentAt(et.along),lt=et?Cs(et.parent,et.along)*2.1:0,X=I.map(({profile:L},O)=>L.map((tt,it)=>{const K=Math.max(0,O-1),At=Math.min(A,O+1);D.copy(M[K]).add(I[K].profile[it]),ft.copy(M[At]).add(I[At].profile[it]).sub(D),G.subVectors(L[(it+1)%S],L[(it+S-1)%S]);const Mt=new Z().crossVectors(G,ft).normalize();if(O===0&&!et)return N[0].clone().negate();if(O===A)return N[O].clone();if(rt&&O*b/A<lt){const Bt=M[O].clone().sub(M[0]).add(L[it]);Bt.addScaledVector(rt,-Bt.dot(rt)).normalize();const H=O*b/A/lt;Mt.lerp(Bt,.85*(1-H*H*(3-2*H))).normalize()}if(y){const Bt=D.copy(M[O]).add(L[it]);for(const H of y)H(Bt,Mt)}return Mt}));for(let L=0;L<A;L++){const O=i.length/3;for(let tt=0;tt<2;tt++){const it=L+tt;for(let K=0;K<S;K++){const At=M[it],Mt=M[L],Bt=I[it].profile[K],H=I[L].profile[K],ut=X[it][K];i.push(At.x,At.y,At.z),r.push(Mt.x,Mt.y,Mt.z),l.push(Bt.x,Bt.y,Bt.z),u.push(H.x,H.y,H.z),d.push(ut.x,ut.y,ut.z),h.push(z[L],z[L+1],tt),m.push(v.path+b*it/A,I[it].radius,E[it])}}for(let tt=0;tt<S;tt++){const it=(tt+1)%S;p.push(O+tt,O+it,O+S+tt,O+it,O+S+it,O+S+tt)}}}const g=new Yn;return g.setAttribute("position",new $e(i,3)),g.setAttribute("normal",new $e(d,3)),g.setAttribute("aStartPoint",new $e(r,3)),g.setAttribute("aContour",new $e(l,3)),g.setAttribute("aStartContour",new $e(u,3)),g.setAttribute("aSegment",new $e(h,3)),g.setAttribute("aMaterial",new $e(m,3)),g.setIndex(p),g}const Qw=`
  uniform float uGrowth;
  attribute vec3 aStartPoint;
  attribute vec3 aContour;
  attribute vec3 aStartContour;
  attribute vec3 aSegment;
  attribute vec3 aMaterial;
  ${Oy}

  void main() {
    float fraction = clamp((uGrowth - aSegment.x) / (aSegment.y - aSegment.x), 0.0, 1.0);
    float along = aSegment.z * fraction;
    vec3 contour = mix(aStartContour, aContour, along);
    float age = uGrowth - mix(aSegment.x, aSegment.y, along);
    // One monotone expansion envelope, independent of the changing ring
    // radius. A thin distal ring can never overtake a thicker upstream one.
    float tip = sqrt(smoothstep(0.,.068,age));
    tip *= mix(.18,1.,smoothstep(.0,.205,uGrowth));
    vPath = aMaterial.x;
    vAge = age;
    vMass = aMaterial.y;
    vNode = aMaterial.z;
    vSurface = mix(aStartPoint, position, fraction) + contour * tip;
    vNormal = normal;
    vPlane = (viewMatrix * vec4(vSurface, 0.0)).z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vSurface, 1.0);
  }
`;function Jw(s,e,i,r){const l=hc(195123),u=[],d=[],h=[];for(const _ of s){if(_.depth<2||_.depth>4||l()>(_.root?.1:.057))continue;const g=.72+.26*l(),v=_.curve.getPointAt(g),y=_.curve.getTangentAt(g);u.push(v.x,v.y,v.z),d.push(y.x*.49+(l()-.5)*.44,y.y*.38-.27,y.z*.49+(l()-.5)*.46),h.push(_.start+(_.end-_.start)*g+.004,l(),.034+l()*.084)}const m=new Yn;m.setAttribute("position",new $e(u,3)),m.setAttribute("aDirection",new $e(d,3)),m.setAttribute("aParticle",new $e(h,3));const p=new un({uniforms:{uGrowth:e,uTime:i,uPixelRatio:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uGrowth;
      uniform float uTime;
      uniform float uPixelRatio;
      attribute vec3 aDirection;
      attribute vec3 aParticle;
      varying float vPresence;
      void main() {
        float age = uGrowth - aParticle.x;
        float life = clamp(age / aParticle.z, 0.0, 1.0);
        float phase = uTime * mix(.49, 1.15, aParticle.y) + aParticle.y * 41.0;
        float wander = .06 + .13 * aParticle.y;
        vec3 drift = vec3(cos(phase), .52 * sin(phase * .73), sin(phase * .87)) * wander;
        vec3 point = position + aDirection * life * (1.0 + aParticle.y) + drift;
        vec4 eye = modelViewMatrix * vec4(point, 1.0);
        vPresence = smoothstep(.0, .016, age) * (1.0 - smoothstep(.016, aParticle.z, age));
        vPresence *= .12 + .48 * pow(.5 + .5 * sin(phase * 2.8), 3.0);
        gl_Position = projectionMatrix * eye;
        if (vPresence < .002) gl_Position = vec4(3.0, 3.0, 3.0, 1.0);
        gl_PointSize = uPixelRatio * mix(1.4, 3.5, aParticle.y);
      }
    `,fragmentShader:`
      varying float vPresence;
      void main() {
        vec2 point = 2.0 * gl_PointCoord - 1.0;
        float core = exp(-dot(point, point) * 6.8);
        gl_FragColor = vec4(vec3(1.24), core * vPresence);
      }
    `});return new My(m,p)}function $w(s,e,i,r){const l=hc(867301),u=[],d=[],h=s.filter(v=>!v.root&&v.depth>=2&&v.depth<=5),m=1400;for(let v=0;v<m;v++){const y=h[Math.floor(l()*h.length)],b=.52+.46*l(),A=y.curve.getPointAt(b);u.push(A.x,A.y,A.z),d.push(y.start+(y.end-y.start)*b,l(),l(),l())}const p=new Yn;p.setAttribute("position",new $e(u,3)),p.setAttribute("aMote",new $e(d,4));const _=new un({uniforms:{uGrowth:e,uTime:i,uPixelRatio:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uGrowth,uTime,uPixelRatio;
      attribute vec4 aMote;
      varying float vLight;
      void main(){
        float phase=aMote.y*6.2831853+uTime*mix(.18,.43,aMote.z);
        float age=uGrowth-aMote.x;
        float born=smoothstep(.002,.055,age);
        float radius=mix(.14,1.05,pow(aMote.w,1.8));
        vec3 drift=vec3(cos(phase*.83), .75*sin(phase*.57+aMote.z*12.), sin(phase+.3))*radius;
        vec4 eye=modelViewMatrix*vec4(position+drift,1.);
        gl_Position=projectionMatrix*eye;
        float twinkle=.44+.56*pow(.5+.5*sin(phase*2.8+aMote.w*17.),2.);
        vLight=born*twinkle*mix(.19,.58,aMote.z);
        if(vLight<.005)gl_Position=vec4(3.,3.,3.,1.);
        gl_PointSize=clamp((35.+aMote.w*13.)/max(2.,-eye.z),1.2,5.5)*uPixelRatio;
      }
    `,fragmentShader:`
      varying float vLight;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        float core=exp(-r*13.), halo=exp(-r*3.8);
        gl_FragColor=vec4(vec3(.94,.97,1.)*(.75+core*.48),vLight*(.72*core+.28*halo)*(1.-smoothstep(.7,1.,r)));
      }
    `}),g=new My(p,_);return g.frustumCulled=!1,g}const tR=[[-1,0,.49,[0,0,0],[.01,.67,0],[-.13,1.42,.09],[-.42,2.1,.02],[-.61,2.74,-.08],[-.72,3.54,.06],[-1.07,4.27,.13],[-1.15,4.96,-.12],[-1.43,5.71,-.25],[-1.29,6.51,-.22],[-1.07,7.23,-.53],[-1.18,7.94,-.66],[-.87,8.56,-.92],[-.53,9.25,-1.23]],[0,.122,.322,[.19,1.88,.21],[.61,2.52,.23],[.96,3.19,.41],[1.07,3.98,.43],[1.46,4.68,.54],[1.77,5.59,.41],[2.28,6.1,.51],[2.73,6.9,.87],[3.3,7.46,1.11],[3.64,8.12,1.36]],[0,.229,.226,[-1.19,2.73,.32],[-2.08,3.02,.52],[-2.84,3.45,.64],[-3.73,3.62,.49],[-4.45,3.63,.88],[-5.34,3.92,1.26],[-6.39,4.04,1.41]],[0,.339,.236,[-1.39,3.89,-.42],[-2.21,4.56,-.57],[-2.57,5.22,-.74],[-3.18,5.99,-.92],[-3.54,6.8,-1.28],[-4.33,7.53,-1.73]],[0,.415,.216,[-.62,4.85,.56],[-.09,5.64,.72],[.18,6.61,.62],[.74,7.33,.81],[1.13,7.82,.74],[1.46,8.78,.44],[1.96,9.43,.5]],[1,.23,.197,[1.58,3.36,.27],[2.36,3.87,.02],[3.21,4.11,-.23],[4.12,4.61,-.39],[4.91,5.27,-.67],[5.97,5.54,-1],[6.81,5.96,-1.07]],[1,.394,.174,[1.41,4.39,1.3],[1.81,4.46,2.08],[2.48,4.93,2.97],[2.68,5.65,3.64],[3.3,6.05,4.32]],[0,.283,.182,[-.21,3.38,-.97],[.03,4.05,-1.87],[.65,4.8,-2.36],[1.48,5.69,-3.11],[1.9,6.67,-3.43],[2.37,7.48,-4.01]],[0,.52,.163,[-1.62,5.86,.51],[-2.15,6.37,1.41],[-2.55,7.25,1.61],[-2.67,8.01,2.15],[-3.19,8.71,2.51]],[2,.36,.113,[-3.1,3.3,1.49],[-3.53,3.06,2.38],[-4.24,2.91,3.05],[-4.91,3.29,3.63]],[3,.39,.151,[-3.18,5.25,-.53],[-4.22,5.54,-.47],[-4.96,6.21,.19],[-5.69,6.3,.51]],[5,.36,.122,[3.75,4.12,.66],[4.57,3.98,1.29],[5.63,4.04,1.71],[6.13,4.37,2.21]],[3,.28,.128,[-2.54,4.89,-1.63],[-3.11,4.92,-2.6],[-3.84,5.67,-3.51],[-4.33,5.91,-4.22]],[4,.28,.144,[.08,6.55,1.51],[-.14,6.97,2.58],[.18,7.83,3.39],[.65,8.33,4.12]],[1,.61,.121,[2.42,6.21,-.37],[3.27,6.65,-1.23],[4.06,7.6,-1.56],[4.93,7.9,-1.91]],[0,.607,.123,[-1.64,6.91,-1.32],[-1.57,7.51,-2.32],[-2.2,8.24,-3.15],[-2.4,8.83,-3.53]],[1,.18,.124,[1,2.92,-.53],[1.8,3.14,-1.29],[2.38,3.16,-2.34],[3.64,3.56,-3.52],[4.35,4.21,-3.9]],[0,.32,.149,[-1.16,3.77,1.07],[-1.12,4.6,2.1],[-1.64,5.15,3.22],[-2.55,5.86,4.2],[-2.94,6.44,4.7]]];function eR(s=3082,e=1){const i=hc(s),r=()=>i()*2-1,l=()=>new Z(r(),r(),r()),u=[];function d(g,v,y,b=0,A=!1){const S=new CT(g);S.arcLengthDivisions=v>.08?180:Math.max(12,g.length*3);const M=y?y.start+(y.end-y.start)*b+.004:0,w=y?y.path+y.curve.getLength()*b:0,U=M+S.getLength()*(v>.08?.053:.048),N={curve:S,radius:v,start:M,end:U,path:w,phase:i()*6.283,root:A,depth:y?y.depth+1:0,attachment:y?{parent:y,along:b}:void 0};return u.push(N),N}function h(g,v){const y=[g[0]];for(let b=1;b<g.length;b++){const A=g[b-1],S=g[b];y.push(A.clone().lerp(S,.5+r()*.15).addScaledVector(l(),v*A.distanceTo(S)),S)}return y}for(const[g,v,y,...b]of tR){const A=u[g],S=b.map(([M,w,U])=>new Z(M*1.09+.24*Math.sin(w*1.36),w+M*.053,U));A&&S.unshift(A.curve.getPointAt(v)),d(h(S,g===-1?.026:.067),y*(A?.67:.82),A,v)}u[0].collar=!0;const m=u.slice(),p=hc(5984);for(let g=0;g<8;g++){const v=g*2.4,y=Math.cos(v),b=Math.sin(v),A=1.85+p()*2.47,S=(U,N,B)=>new Z(y*A*U-b*B,N,b*A*U+y*B),M=d([new Z(0,0,0),S(.17,-.084,.09),S(.34,-.32,.08),S(.56,-.44,-.16),S(.81,-.59,.07),S(1,-.82,.35)],.135+p()*.095,m[0],0,!0),w=M.end-M.start;M.start=g*.007,M.end=M.start+w*.75,M.attachment=void 0;for(let U=0;U<6;U++){const N=.28+U*.115,B=M.curve.getPointAt(N),I=(U%2?1:-1)*(.35+p()*.47),z=d([B,S(N+.12,B.y-.16,I*.29),S(N+.24,B.y-.22,I*.83),S(N+.39,B.y-.49,I)],.021+p()*.042,M,N,!0);for(let E=0;E<4;E++){const D=.24+E*.175,ft=z.curve.getPointAt(D),G=z.curve.getTangentAt(D);d([ft,ft.clone().addScaledVector(G,.19).addScaledVector(l(),.1),ft.clone().addScaledVector(G,.44).addScaledVector(l(),.22)],.009,z,D,!0)}}}for(const g of m){const v=Math.ceil(g.curve.getLength()*.99),y=g===m[0]?.63:g.depth===1?.36:.23;for(let b=0;b<v;b++){let A=function(lt,X,L,O){const tt=[lt,X];let it=X;for(;it.kids.length;)it=it.kids[0],tt.push(it);const K=tt.map(H=>H.p);K.push(it.p.clone().addScaledVector(it.d,et*(.44+i())).addScaledVector(l(),et*.41));const At=.00345*Math.pow(X.load,.51),Mt=d(K,At,L,O),Bt=Mt.curve.getLengths((K.length-1)*4);for(let H=1;H<tt.length;H++){const ut=tt[H];for(const Y of ut.kids.slice(1))A(ut,Y,Mt,Bt[H*4]/Bt[Bt.length-1])}};const S=y+(.976-y)*(b+.2+i()*.7)/v,M=g.curve.getPointAt(S),w=g.curve.getTangentAt(S),U=b*2.4+g.phase,N=new Z().crossVectors(w,new Z(0,0,1)).normalize().applyAxisAngle(w,U),B=w.clone().multiplyScalar(.69+i()*.58).addScaledVector(N,.71+i()*.62);B.y+=.36,B.normalize();const I=(1.68+i()*1.74)*(1.27-.47*S),z=M.clone().addScaledVector(B,I*.82),E=[],D=(65+i()*126)*e;for(let lt=0;lt<D;lt++){const X=l();if(X.lengthSq()>1){lt--;continue}X.multiplyScalar(.39*I).addScaledVector(B,r()*I*.15).add(z),X.y>1.74&&(X.x/8.84)**2+((X.y-4.19)/7.18)**2+(X.z/7.42)**2<1.09+r()*.07&&E.push(X)}if(E.length<5)continue;const ft=(lt,X)=>({p:lt,d:X,kids:[],sum:new Z,n:0,load:1}),G=[ft(M,w)],et=.115+i()*.065;let rt=E;for(let lt=0;lt<37&&rt.length;lt++){rt=rt.filter(X=>{let L=1/0,O=G[0];for(const tt of G){const it=tt.p.distanceToSquared(X);it<L&&(L=it,O=tt)}return L<et*et*1.52?!1:(O.sum.add(X).sub(O.p),O.n++,!0)});for(const X of G.slice()){if(!X.n||X.kids.length>=3)continue;const L=X.sum.clone().normalize().addScaledVector(X.d,.44).addScaledVector(l(),.23).normalize();if(X.sum.setScalar(0),X.n=0,X.kids.some(tt=>tt.d.dot(L)>.89))continue;const O=ft(X.p.clone().addScaledVector(L,et*(1+r()*.21)),L);X.kids.push(O),G.push(O)}}for(let lt=G.length-1;lt>=0;lt--){const X=G[lt];X.load+=X.kids.reduce((L,O)=>L+O.load,0),X.kids.sort((L,O)=>O.load-L.load)}for(const lt of G[0].kids)A(G[0],lt,g,S)}}for(const g of u.slice()){if(g.root||g.radius>.017||g.radius<.003)continue;const v=Math.floor(g.curve.getLength()*(2.3+i()*2.9));for(let y=0;y<v;y++){const b=.24+.69*(y+i())/v,A=g.curve.getPointAt(b),S=g.curve.getTangentAt(b),M=S.clone().cross(l()).normalize(),w=.12+i()*.31,U=S.addScaledVector(M,.48+i()).normalize().multiplyScalar(w),N=A.clone().add(U);N.y+=w*.25,d(h([A,A.clone().addScaledVector(U,.44).addScaledVector(l(),w*.15),N],.15),.0025+i()*.0015,g,b)}}const _=Math.max(...u.map(g=>g.end))/.975;for(const g of u){if(g.root&&g.attachment){const{parent:y,along:b}=g.attachment;g.radius=Math.min(g.radius,Cs(y,b)*.53)}const v=g.root?0:.08;g.start=v+(1-v)*g.start/_,g.end=v+(1-v)*g.end/_}return u}function nR(){const s=eR(),e={value:1},i={value:0},r={value:1},l={value:800},u={uGrowth:e,uTime:i,uLuminance:{value:.91},height:l},d=new tc,h=s.filter(y=>y.root||y.radius>.023),m=Xw(h.filter(y=>!y.root));d.add(new fi(Kw(h,m),new un({uniforms:u,vertexShader:Qw,fragmentShader:Zw})));const p=s.filter(y=>!y.root&&y.radius<=.023).sort((y,b)=>y.start-b.start),_=new un({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:Ww,fragmentShader:`varying float intensity,vPlane,vAge,vPath; varying vec3 vNormal; uniform float uTime;
 void main(){
   float flow=.5+.5*sin(vPath*2.1-uTime);
   float lum=(.42+.54*smoothstep(-5.,5.,vPlane))*(.74+.28*normalize(vNormal).y+.31*flow);
   gl_FragColor=vec4(vec3(.36,.7,1.)*(.25*lum+.59*exp(-abs(vAge)*66.)),intensity*.64);
 }`});for(let y=0;y<p.length;y+=450){const b=new fi(Yw(p.slice(y,y+450)),_);b.userData.birth=p[y].start,d.add(b)}const g=new fi(new yc(.32,.32),new un({transparent:!0,depthWrite:!1,depthTest:!1,blending:Uf,vertexShader:`varying vec2 point;
        void main(){
          point=uv*2.-1.;
          vec4 eye=modelViewMatrix*vec4(0.,0.,0.,1.);
          eye.xy+=position.xy*length(modelMatrix[0].xyz);
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`varying vec2 point;
        void main(){
          float r=length(point);
          float light=3.*exp(-r*r*200.)+.29*exp(-r*6.);
          gl_FragColor=vec4(vec3(.74,.9,1.)*light,1.-smoothstep(.72,1.,r));
        }`}));g.renderOrder=3,d.add(Vw(s,u),g,Jw(s,e,i,r),$w(s,e,i,r));function v(y,b){e.value=Math.min(1,Math.max(0,y)),i.value=b,g.scale.setScalar(Math.max(0,1-Math.pow(e.value/.124,3)));for(const A of d.children)A.visible=A===g?g.scale.x>0:e.value>(A.userData.birth??0)}return{tree:d,update:v,height:l,pixelRatio:r}}function iR(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var $p={exports:{}},Kl={};var zS;function aR(){if(zS)return Kl;zS=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:u}}return Kl.Fragment=e,Kl.jsx=i,Kl.jsxs=i,Kl}var IS;function rR(){return IS||(IS=1,$p.exports=aR()),$p.exports}var $t=rR(),tm={exports:{}},In={},em={exports:{}},ce={};var FS;function sR(){if(FS)return ce;FS=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(H){return H===null||typeof H!="object"?null:(H=y&&H[y]||H["@@iterator"],typeof H=="function"?H:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function w(H,ut,Y){this.props=H,this.context=ut,this.refs=M,this.updater=Y||A}w.prototype.isReactComponent={},w.prototype.setState=function(H,ut){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,ut,"setState")},w.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function U(){}U.prototype=w.prototype;function N(H,ut,Y){this.props=H,this.context=ut,this.refs=M,this.updater=Y||A}var B=N.prototype=new U;B.constructor=N,S(B,w.prototype),B.isPureReactComponent=!0;var I=Array.isArray;function z(){}var E={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function ft(H,ut,Y){var dt=Y.ref;return{$$typeof:s,type:H,key:ut,ref:dt!==void 0?dt:null,props:Y}}function G(H,ut){return ft(H.type,ut,H.props)}function et(H){return typeof H=="object"&&H!==null&&H.$$typeof===s}function rt(H){var ut={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(Y){return ut[Y]})}var lt=/\/+/g;function X(H,ut){return typeof H=="object"&&H!==null&&H.key!=null?rt(""+H.key):ut.toString(36)}function L(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(z,z):(H.status="pending",H.then(function(ut){H.status==="pending"&&(H.status="fulfilled",H.value=ut)},function(ut){H.status==="pending"&&(H.status="rejected",H.reason=ut)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function O(H,ut,Y,dt,xt){var bt=typeof H;(bt==="undefined"||bt==="boolean")&&(H=null);var Dt=!1;if(H===null)Dt=!0;else switch(bt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(H.$$typeof){case s:case e:Dt=!0;break;case _:return Dt=H._init,O(Dt(H._payload),ut,Y,dt,xt)}}if(Dt)return xt=xt(H),Dt=dt===""?"."+X(H,0):dt,I(xt)?(Y="",Dt!=null&&(Y=Dt.replace(lt,"$&/")+"/"),O(xt,ut,Y,"",function(ie){return ie})):xt!=null&&(et(xt)&&(xt=G(xt,Y+(xt.key==null||H&&H.key===xt.key?"":(""+xt.key).replace(lt,"$&/")+"/")+Dt)),ut.push(xt)),1;Dt=0;var St=dt===""?".":dt+":";if(I(H))for(var It=0;It<H.length;It++)dt=H[It],bt=St+X(dt,It),Dt+=O(dt,ut,Y,bt,xt);else if(It=b(H),typeof It=="function")for(H=It.call(H),It=0;!(dt=H.next()).done;)dt=dt.value,bt=St+X(dt,It++),Dt+=O(dt,ut,Y,bt,xt);else if(bt==="object"){if(typeof H.then=="function")return O(L(H),ut,Y,dt,xt);throw ut=String(H),Error("Objects are not valid as a React child (found: "+(ut==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":ut)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function tt(H,ut,Y){if(H==null)return H;var dt=[],xt=0;return O(H,dt,"","",function(bt){return ut.call(Y,bt,xt++)}),dt}function it(H){if(H._status===-1){var ut=H._result,Y=ut();Y.then(function(dt){(H._status===0||H._status===-1)&&(H._status=1,H._result=dt,Y.status===void 0&&(Y.status="fulfilled",Y.value=dt))},function(dt){(H._status===0||H._status===-1)&&(H._status=2,H._result=dt,Y.status===void 0&&(Y.status="rejected",Y.reason=dt))}),H._status===-1&&(H._status=0,H._result=Y)}if(H._status===1)return H._result.default;throw H._result}var K=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ut=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(ut))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function At(H){var ut=E.T,Y={};Y.types=ut!==null?ut.types:null,E.T=Y;try{var dt=H(),xt=E.S;xt!==null&&xt(Y,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(z,K)}catch(bt){K(bt)}finally{ut!==null&&Y.types!==null&&(ut.types=Y.types),E.T=ut}}function Mt(H){var ut=E.T;if(ut!==null){var Y=ut.types;Y===null?ut.types=[H]:Y.indexOf(H)===-1&&Y.push(H)}else At(Mt.bind(null,H))}var Bt={map:tt,forEach:function(H,ut,Y){tt(H,function(){ut.apply(this,arguments)},Y)},count:function(H){var ut=0;return tt(H,function(){ut++}),ut},toArray:function(H){return tt(H,function(ut){return ut})||[]},only:function(H){if(!et(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return ce.Activity=g,ce.Children=Bt,ce.Component=w,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=N,ce.StrictMode=r,ce.Suspense=m,ce.ViewTransition=v,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,ce.__COMPILER_RUNTIME={__proto__:null,c:function(H){return E.H.useMemoCache(H)}},ce.addTransitionType=Mt,ce.cache=function(H){return function(){return H.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(H,ut,Y){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var dt=S({},H.props),xt=H.key;if(ut!=null)for(bt in ut.key!==void 0&&(xt=""+ut.key),ut)!D.call(ut,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&ut.ref===void 0||(dt[bt]=ut[bt]);var bt=arguments.length-2;if(bt===1)dt.children=Y;else if(1<bt){for(var Dt=Array(bt),St=0;St<bt;St++)Dt[St]=arguments[St+2];dt.children=Dt}return ft(H.type,xt,dt)},ce.createContext=function(H){return H={$$typeof:d,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:u,_context:H},H},ce.createElement=function(H,ut,Y){var dt,xt={},bt=null;if(ut!=null)for(dt in ut.key!==void 0&&(bt=""+ut.key),ut)D.call(ut,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(xt[dt]=ut[dt]);var Dt=arguments.length-2;if(Dt===1)xt.children=Y;else if(1<Dt){for(var St=Array(Dt),It=0;It<Dt;It++)St[It]=arguments[It+2];xt.children=St}if(H&&H.defaultProps)for(dt in Dt=H.defaultProps,Dt)xt[dt]===void 0&&(xt[dt]=Dt[dt]);return ft(H,bt,xt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(H){return{$$typeof:h,render:H}},ce.isValidElement=et,ce.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:it}},ce.memo=function(H,ut){return{$$typeof:p,type:H,compare:ut===void 0?null:ut}},ce.startTransition=At,ce.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},ce.use=function(H){return E.H.use(H)},ce.useActionState=function(H,ut,Y){return E.H.useActionState(H,ut,Y)},ce.useCallback=function(H,ut){return E.H.useCallback(H,ut)},ce.useContext=function(H){return E.H.useContext(H)},ce.useDebugValue=function(){},ce.useDeferredValue=function(H,ut){return E.H.useDeferredValue(H,ut)},ce.useEffect=function(H,ut){return E.H.useEffect(H,ut)},ce.useEffectEvent=function(H){return E.H.useEffectEvent(H)},ce.useId=function(){return E.H.useId()},ce.useImperativeHandle=function(H,ut,Y){return E.H.useImperativeHandle(H,ut,Y)},ce.useInsertionEffect=function(H,ut){return E.H.useInsertionEffect(H,ut)},ce.useLayoutEffect=function(H,ut){return E.H.useLayoutEffect(H,ut)},ce.useMemo=function(H,ut){return E.H.useMemo(H,ut)},ce.useOptimistic=function(H,ut){return E.H.useOptimistic(H,ut)},ce.useReducer=function(H,ut,Y){return E.H.useReducer(H,ut,Y)},ce.useRef=function(H){return E.H.useRef(H)},ce.useState=function(H){return E.H.useState(H)},ce.useSyncExternalStore=function(H,ut,Y){return E.H.useSyncExternalStore(H,ut,Y)},ce.useTransition=function(){return E.H.useTransition()},ce.version="19.3.1",ce}var BS;function w0(){return BS||(BS=1,em.exports=sR()),em.exports}var HS;function oR(){if(HS)return In;HS=1;var s=w0();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,g,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:_,containerInfo:g,implementation:v}}var m=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,In.browser=function(_){return{$$typeof:u,_reason:_}},In.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(_,g,null,v)},In.flushSync=function(_){var g=m.T,v=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=g,r.p=v,r.d.f()}},In.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(_,g))},In.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},In.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,y=p(v,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,A=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?r.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:A}):v==="script"&&r.d.X(_,{crossOrigin:y,integrity:b,fetchPriority:A,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},In.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=p(g.as,g.crossOrigin);r.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(_)},In.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,y=p(v,g.crossOrigin);r.d.L(_,v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},In.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=p(g.as,g.crossOrigin);r.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(_)},In.requestFormReset=function(_){r.d.r(_)},In.unstable_batchedUpdates=function(_,g){return _(g)},In.useFormState=function(_,g,v){return m.H.useFormState(_,g,v)},In.useFormStatus=function(){return m.H.useHostTransitionStatus()},In.version="19.3.1",In}var GS;function Py(){if(GS)return tm.exports;GS=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),tm.exports=oR(),tm.exports}var lR=Py(),nm={exports:{}},Ql={},im={exports:{}},am={};var VS;function cR(){return VS||(VS=1,(function(s){function e(L,O){var tt=L.length;L.push(O);t:for(;0<tt;){var it=tt-1>>>1,K=L[it];if(0<l(K,O))L[it]=O,L[tt]=K,tt=it;else break t}}function i(L){return L.length===0?null:L[0]}function r(L){if(L.length===0)return null;var O=L[0],tt=L.pop();if(tt!==O){L[0]=tt;t:for(var it=0,K=L.length,At=K>>>1;it<At;){var Mt=2*(it+1)-1,Bt=L[Mt],H=Mt+1,ut=L[H];if(0>l(Bt,tt))H<K&&0>l(ut,Bt)?(L[it]=ut,L[H]=tt,it=H):(L[it]=Bt,L[Mt]=tt,it=Mt);else if(H<K&&0>l(ut,tt))L[it]=ut,L[H]=tt,it=H;else break t}}return O}function l(L,O){var tt=L.sortIndex-O.sortIndex;return tt!==0?tt:L.id-O.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var m=[],p=[],_=1,g=null,v=3,y=!1,b=!1,A=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(L){for(var O=i(p);O!==null;){if(O.callback===null)r(p);else if(O.startTime<=L)r(p),O.sortIndex=O.expirationTime,e(m,O);else break;O=i(p)}}function B(L){if(A=!1,N(L),!b)if(i(m)!==null)b=!0,I||(I=!0,et());else{var O=i(p);O!==null&&X(B,O.startTime-L)}}var I=!1,z=-1,E=5,D=-1;function ft(){return S?!0:!(s.unstable_now()-D<E)}function G(){if(S=!1,I){var L=s.unstable_now();D=L;var O=!0;try{t:{b=!1,A&&(A=!1,w(z),z=-1),y=!0;var tt=v;try{e:{for(N(L),g=i(m);g!==null&&!(g.expirationTime>L&&ft());){var it=g.callback;if(typeof it=="function"){g.callback=null,v=g.priorityLevel;var K=it(g.expirationTime<=L);if(L=s.unstable_now(),typeof K=="function"){g.callback=K,N(L),O=!0;break e}g===i(m)&&r(m),N(L)}else r(m);g=i(m)}if(g!==null)O=!0;else{var At=i(p);At!==null&&X(B,At.startTime-L),O=!1}}break t}finally{g=null,v=tt,y=!1}O=void 0}}finally{O?et():I=!1}}}var et;if(typeof U=="function")et=function(){U(G)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,lt=rt.port2;rt.port1.onmessage=G,et=function(){lt.postMessage(null)}}else et=function(){M(G,0)};function X(L,O){z=M(function(){L(s.unstable_now())},O)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(L){L.callback=null},s.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<L?Math.floor(1e3/L):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(L){switch(v){case 1:case 2:case 3:var O=3;break;default:O=v}var tt=v;v=O;try{return L()}finally{v=tt}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(L,O){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var tt=v;v=L;try{return O()}finally{v=tt}},s.unstable_scheduleCallback=function(L,O,tt){var it=s.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?it+tt:it):tt=it,L){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=tt+K,L={id:_++,callback:O,priorityLevel:L,startTime:tt,expirationTime:K,sortIndex:-1},tt>it?(L.sortIndex=tt,e(p,L),i(m)===null&&L===i(p)&&(A?(w(z),z=-1):A=!0,X(B,tt-it))):(L.sortIndex=K,e(m,L),b||y||(b=!0,I||(I=!0,et()))),L},s.unstable_shouldYield=ft,s.unstable_wrapCallback=function(L){var O=v;return function(){var tt=v;v=O;try{return L.apply(this,arguments)}finally{v=tt}}}})(am)),am}var kS;function uR(){return kS||(kS=1,im.exports=cR()),im.exports}var XS;function fR(){if(XS)return Ql;XS=1;var s=uR(),e=w0(),i=Py();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=c,o=f;else{for(var x=!1,C=c.child;C;){if(C===a){x=!0,a=c,o=f;break}if(C===o){x=!0,o=c,a=f;break}C=C.sibling}if(!x){for(C=f.child;C;){if(C===a){x=!0,a=f,o=c;break}if(C===o){x=!0,o=f,a=c;break}C=C.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=v(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,o))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var M=null,w=null;function U(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function N(t,n,a){return t===a?(w=t,!1):t===n?(w!==null&&(M=t),!0):!1}function B(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,E=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),ft=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),lt=Symbol.for("react.consumer"),X=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Mt=Symbol.for("react.legacy_hidden"),Bt=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),ut=Symbol.for("react.recoverable"),Y=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=Y&&t[Y]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Symbol.for("react.client.reference");function bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===xt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case rt:return"Profiler";case et:return"StrictMode";case O:return"Suspense";case tt:return"SuspenseList";case At:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case ft:return"Portal";case X:return t.displayName||"Context";case lt:return(t._context.displayName||"Context")+".Consumer";case L:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case it:return n=t.displayName||null,n!==null?n:bt(t.type)||"Memo";case K:n=t._payload,t=t._init;try{return bt(t(n))}catch{}}return null}var Dt=Array.isArray,St=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},Me=[],Ue=-1;function re(t){return{current:t}}function Se(t){0>Ue||(t.current=Me[Ue],Me[Ue]=null,Ue--)}function V(t,n){Ue++,Me[Ue]=t.current,t.current=n}var He=re(null),Ae=re(null),Re=re(null),Wt=re(null);function P(t,n){switch(V(Re,n),V(Ae,t),V(He,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?W_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=W_(n),t=j_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Se(He),V(He,t)}function T(){Se(He),Se(Ae),Se(Re)}function j(t){var n=t.memoizedState;n!==null&&(mo._currentValue=n.memoizedState,V(Wt,t)),n=He.current;var a=j_(n,t.type);n!==a&&(V(Ae,t),V(He,a))}function gt(t){Ae.current===t&&(Se(He),Se(Ae)),Wt.current===t&&(Se(Wt),mo._currentValue=ie)}var yt,mt;function Vt(t){if(yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);yt=n&&n[1]||"",mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+mt}var Nt=!1;function ee(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Lt){var W=Lt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Lt){W=Lt}_t=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){W=Lt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Lt){if(Lt&&W&&typeof Lt.stack=="string")return[Lt.stack,W.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],C=f[1];if(x&&C){var F=x.split(`
`),J=C.split(`
`);for(c=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(o===F.length||c===J.length)for(o=F.length-1,c=J.length-1;1<=o&&0<=c&&F[o]!==J[c];)c--;for(;1<=o&&0<=c;o--,c--)if(F[o]!==J[c]){if(o!==1||c!==1)do if(o--,c--,0>c||F[o]!==J[c]){var ct=`
`+F[o].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=o&&0<=c);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function se(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return ee(t.type,!1);case 11:return ee(t.type.render,!1);case 1:return ee(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function Tt(t){try{var n="",a=null;do n+=se(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ct=Object.prototype.hasOwnProperty,Yt=s.unstable_scheduleCallback,jt=s.unstable_cancelCallback,kt=s.unstable_shouldYield,me=s.unstable_requestPaint,q=s.unstable_now,Ut=s.unstable_getCurrentPriorityLevel,wt=s.unstable_ImmediatePriority,Xt=s.unstable_UserBlockingPriority,Et=s.unstable_NormalPriority,pt=s.unstable_LowPriority,Zt=s.unstable_IdlePriority,le=s.log,Qe=s.unstable_setDisableYieldValue,De=null,rn=null;function An(t){if(typeof le=="function"&&Qe(t),rn&&typeof rn.setStrictMode=="function")try{rn.setStrictMode(De,t)}catch{}}var Bn=Math.clz32?Math.clz32:Mc,Jo=Math.log,Yf=Math.LN2;function Mc(t){return t>>>=0,t===0?32:31-(Jo(t)/Yf|0)|0}var kr=256,Ei=262144,ir=4194304;function na(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Xr(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~f,o!==0?c=na(o):(x&=C,x!==0?c=na(x):a||(a=C&~t,a!==0&&(c=na(a))))):(C=o&~f,C!==0?c=na(C):x!==0?c=na(x):a||(a=o&~t,a!==0&&(c=na(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function ia(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function $o(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Bn(a),c=1<<o;n|=t[o],a&=~c}return n}function Ds(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tl(){var t=ir;return ir<<=1,(ir&62914560)===0&&(ir=4194304),t}function Ns(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function qr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Wf(t,n,a,o,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var C=t.entanglements,F=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var ct=31-Bn(a),_t=1<<ct;C[ct]=0,F[ct]=-1;var W=J[ct];if(W!==null)for(J[ct]=null,ct=0;ct<W.length;ct++){var st=W[ct];st!==null&&(st.lane&=-536870913)}a&=~_t}o!==0&&bc(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function bc(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Bn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Ec(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Bn(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function Tc(t,n){var a=n&-n;return a=(a&42)!==0?1:el(a),(a&(t.suspendedLanes|n))!==0?0:a}function el(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function R(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:Nx(t.type))}function ht(t,n){var a=It.p;try{return It.p=t,n()}finally{It.p=a}}var ot=Math.random().toString(36).slice(2),nt="__reactFiber$"+ot,Rt="__reactProps$"+ot,Ft="__reactContainer$"+ot,Pt="__reactEvents$"+ot,Qt="__reactListeners$"+ot,te="__reactHandles$"+ot,fe="__reactResources$"+ot,de="__reactMarker$"+ot,Jt="__reactLoad$"+ot;function Fe(t){delete t[nt],delete t[Rt],delete t[Qt],delete t[te]}function Ye(t){var n;if(n=t[nt])return n;for(var a=t.parentNode;a;){if(n=a[Ft]||a[nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=fx(t);t!==null;){if(a=t[nt])return a;t=fx(t)}return n}t=a,a=t.parentNode}return null}function We(t){if(t=t[nt]||t[Ft]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Le(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function sn(t){var n=t[fe];return n||(n=t[fe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ot(t){t[de]=!0}function Hn(t){t[Jt]=void 0}var Ne=new Set,ti={};function Cn(t,n){ei(t,n),ei(t+"Capture",n)}function ei(t,n){for(ti[t]=n,t=0;t<n.length;t++)Ne.add(n[t])}var ar=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ve={},pn={};function aa(t){return Ct.call(pn,t)?!0:Ct.call(Ve,t)?!1:ar.test(t)?pn[t]=!0:(Ve[t]=!0,!1)}var ae=!1;function Hi(){var t=ae;return ae=!1,t}function Gi(t,n,a){if(aa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Yr(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Ra(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function di(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function O0(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function SM(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function jf(t){if(!t._valueTracker){var n=O0(t)?"checked":"value";t._valueTracker=SM(t,n,""+t[n])}}function P0(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=O0(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var yM=/[\n"\\]/g;function Ti(t){return t.replace(yM,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zf(t,n,a,o,c,f,x,C){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+di(n)):t.value!==""+di(n)&&(t.value=""+di(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Kf(t,di(t.value)):Kf(t,di(n)):a!=null?Kf(t,di(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+di(C):t.removeAttribute("name")}function z0(t,n,a,o,c,f,x,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){jf(t);return}a=a!=null?""+di(a):"",n=n!=null?""+di(n):a,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),jf(t)}function Kf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Us(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+di(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function I0(t,n,a){if(n!=null&&(n=""+di(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+di(a):""}function F0(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(Dt(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=di(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),jf(t)}function Ls(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var MM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function B0(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||MM.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function H0(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",ae=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(B0(t,c,o),ae=!0)}else for(var f in n)n.hasOwnProperty(f)&&B0(t,f,n[f])}function Qf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),EM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ac(t){return EM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ra(){}var Jf=null;function $f(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Os=null,Ps=null;function G0(t){var n=We(t);if(n&&(t=n.stateNode)){var a=t[Rt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Rt]||null;if(!c)throw Error(r(90));Zf(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&P0(o)}break t;case"textarea":I0(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Us(t,!!a.multiple,n,!1)}}}var td=!1;function V0(t,n,a){if(td)return t(n,a);td=!0;try{var o=t(n);return o}finally{if(td=!1,(Os!==null||Ps!==null)&&(Au(),Os&&(n=Os,t=Ps,Ps=Os=null,G0(n),t)))for(n=0;n<t.length;n++)G0(t[n])}}function nl(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Rt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ed=!1;if(Da)try{var il={};Object.defineProperty(il,"passive",{get:function(){ed=!0}}),window.addEventListener("test",il,il),window.removeEventListener("test",il,il)}catch{ed=!1}var rr=null,nd=null,Cc=null;function k0(){if(Cc)return Cc;var t,n=nd,a=n.length,o,c="value"in rr?rr.value:rr.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(o=1;o<=x&&n[a-o]===c[f-o];o++);return Cc=c.slice(t,1<o?1-o:void 0)}function wc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Rc(){return!0}function X0(){return!1}function Wn(t){function n(a,o,c,f,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(a=t[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Rc:X0,this.isPropagationStopped=X0,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Rc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Rc)},persist:function(){},isPersistent:Rc}),n}var sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dc=Wn(sr),al=z({},sr,{view:0,detail:0}),TM=Wn(al),id,ad,rl,Nc=z({},al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==rl&&(rl&&t.type==="mousemove"?(id=t.screenX-rl.screenX,ad=t.screenY-rl.screenY):ad=id=0,rl=t),id)},movementY:function(t){return"movementY"in t?t.movementY:ad}}),q0=Wn(Nc),AM=z({},Nc,{dataTransfer:0}),CM=Wn(AM),wM=z({},al,{relatedTarget:0}),rd=Wn(wM),RM=z({},sr,{animationName:0,elapsedTime:0,pseudoElement:0}),DM=Wn(RM),NM=z({},sr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),UM=Wn(NM),LM=z({},sr,{data:0}),Y0=Wn(LM),OM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},PM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=zM[t])?!!n[t]:!1}function sd(){return IM}var FM=z({},al,{key:function(t){if(t.key){var n=OM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=wc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?PM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sd,charCode:function(t){return t.type==="keypress"?wc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),BM=Wn(FM),HM=z({},Nc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),W0=Wn(HM),GM=z({},sr,{submitter:0}),VM=Wn(GM),kM=z({},al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sd}),XM=Wn(kM),qM=z({},sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),YM=Wn(qM),WM=z({},Nc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jM=Wn(WM),ZM=z({},sr,{newState:0,oldState:0,source:0}),KM=Wn(ZM),QM=[9,13,27,32],od=Da&&"CompositionEvent"in window,sl=null;Da&&"documentMode"in document&&(sl=document.documentMode);var JM=Da&&"TextEvent"in window&&!sl,j0=Da&&(!od||sl&&8<sl&&11>=sl),Z0=" ",K0=!1;function Q0(t,n){switch(t){case"keyup":return QM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function J0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var zs=!1;function $M(t,n){switch(t){case"compositionend":return J0(n);case"keypress":return n.which!==32?null:(K0=!0,Z0);case"textInput":return t=n.data,t===Z0&&K0?null:t;default:return null}}function tb(t,n){if(zs)return t==="compositionend"||!od&&Q0(t,n)?(t=k0(),Cc=nd=rr=null,zs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return j0&&n.locale!=="ko"?null:n.data;default:return null}}var eb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!eb[t.type]:n==="textarea"}function tg(t,n,a,o){Os?Ps?Ps.push(o):Ps=[o]:Os=o,n=Uu(n,"onChange"),0<n.length&&(a=new Dc("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var ol=null,ll=null;function nb(t){G_(t,0)}function Uc(t){var n=Le(t);if(P0(n))return t}function eg(t,n){if(t==="change")return n}var ng=!1;if(Da){var ld;if(Da){var cd="oninput"in document;if(!cd){var ig=document.createElement("div");ig.setAttribute("oninput","return;"),cd=typeof ig.oninput=="function"}ld=cd}else ld=!1;ng=ld&&(!document.documentMode||9<document.documentMode)}function ag(){ol&&(ol.detachEvent("onpropertychange",rg),ll=ol=null)}function rg(t){if(t.propertyName==="value"&&Uc(ll)){var n=[];tg(n,ll,t,$f(t)),V0(nb,n)}}function ib(t,n,a){t==="focusin"?(ag(),ol=n,ll=a,ol.attachEvent("onpropertychange",rg)):t==="focusout"&&ag()}function ab(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Uc(ll)}function rb(t,n){if(t==="click")return Uc(n)}function sb(t,n){if(t==="input"||t==="change")return Uc(n)}function ob(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var hi=typeof Object.is=="function"?Object.is:ob;function cl(t,n){if(hi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!Ct.call(n,c)||!hi(t[c],n[c]))return!1}return!0}function ud(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function sg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function og(t,n){var a=sg(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=sg(a)}}function lg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?lg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function cg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ud(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ud(t.document)}return n}function fd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var lb=Da&&"documentMode"in document&&11>=document.documentMode,Is=null,dd=null,ul=null,hd=!1;function ug(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hd||Is==null||Is!==ud(o)||(o=Is,"selectionStart"in o&&fd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ul&&cl(ul,o)||(ul=o,o=Uu(dd,"onSelect"),0<o.length&&(n=new Dc("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Is)))}function Wr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Fs={animationend:Wr("Animation","AnimationEnd"),animationiteration:Wr("Animation","AnimationIteration"),animationstart:Wr("Animation","AnimationStart"),transitionrun:Wr("Transition","TransitionRun"),transitionstart:Wr("Transition","TransitionStart"),transitioncancel:Wr("Transition","TransitionCancel"),transitionend:Wr("Transition","TransitionEnd")},pd={},fg={};Da&&(fg=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function jr(t){if(pd[t])return pd[t];if(!Fs[t])return t;var n=Fs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in fg)return pd[t]=n[a];return t}var dg=jr("animationend"),hg=jr("animationiteration"),pg=jr("animationstart"),cb=jr("transitionrun"),ub=jr("transitionstart"),fb=jr("transitioncancel"),mg=jr("transitionend"),gg=new Map,md="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");md.push("scrollEnd");function Vi(t,n){gg.set(t,n),Cn(n,[t])}var db=0;function Na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Yi.identifierPrefix;var a=db++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function vg(t){if(t==null||typeof t=="string")return t;var n=null,a=ao;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ua(t,n){return t=vg(t),n=vg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Lc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ai=[],Bs=0,gd=0;function Oc(){for(var t=Bs,n=gd=Bs=0;n<t;){var a=Ai[n];Ai[n++]=null;var o=Ai[n];Ai[n++]=null;var c=Ai[n];Ai[n++]=null;var f=Ai[n];if(Ai[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}f!==0&&_g(a,c,f)}}function Pc(t,n,a,o){Ai[Bs++]=t,Ai[Bs++]=n,Ai[Bs++]=a,Ai[Bs++]=o,gd|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function vd(t,n,a,o){return Pc(t,n,a,o),zc(t)}function Zr(t,n){return Pc(t,null,null,n),zc(t)}function _g(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Bn(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function zc(t){if(50<Ul)throw Ul=0,Tu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Hs={};function hb(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(t,n,a,o){return new hb(t,n,a,o)}function _d(t){return t=t.prototype,!(!t||!t.isReactComponent)}function La(t,n){var a=t.alternate;return a===null?(a=ni(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function xg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ic(t,n,a,o,c,f){var x=0;if(o=t,typeof o=="function")_d(o)&&(x=1);else if(typeof o=="string")x=G1(t,a,He.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case At:return t=ni(31,a,n,c),t.elementType=At,t.lanes=f,t;case G:return Kr(a.children,c,f,n);case et:x=8,c|=24;break;case rt:return t=ni(12,a,n,c|2),t.elementType=rt,t.lanes=f,t;case O:return t=ni(13,a,n,c),t.elementType=O,t.lanes=f,t;case tt:return t=ni(19,a,n,c),t.elementType=tt,t.lanes=f,t;case Mt:case H:return t=c|32,t=ni(30,a,n,t),t.elementType=H,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case X:x=10;break t;case lt:x=9;break t;case L:x=11;break t;case it:x=14;break t;case K:x=16,o=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=ni(x,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Kr(t,n,a,o){return t=ni(7,t,o,n),t.lanes=a,t}function xd(t,n,a){return t=ni(6,t,null,n),t.lanes=a,t}function Sg(t){var n=ni(18,null,null,0);return n.stateNode=t,n}function Sd(t,n,a){return n=ni(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var yg=new WeakMap;function Ci(t,n){if(typeof t=="object"&&t!==null){var a=yg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Tt(n)},yg.set(t,n),n)}return{value:t,source:n,stack:Tt(n)}}var Gs=[],Vs=0,Fc=null,fl=0,wi=[],Ri=0,or=null,sa=1,oa="";function Oa(t,n){Gs[Vs++]=fl,Gs[Vs++]=Fc,Fc=t,fl=n}function Mg(t,n,a){wi[Ri++]=sa,wi[Ri++]=oa,wi[Ri++]=or,or=t;var o=sa;t=oa;var c=32-Bn(o)-1;o&=~(1<<c),a+=1;var f=32-Bn(n)+c;if(30<f){var x=c-c%5;f=(o&(1<<x)-1).toString(32),o>>=x,c-=x,sa=1<<32-Bn(n)+c|a<<c|o,oa=f+t}else sa=1<<f|a<<c|o,oa=t}function Bc(t){t.return!==null&&(Oa(t,1),Mg(t,1,0))}function yd(t){for(;t===Fc;)Fc=Gs[--Vs],Gs[Vs]=null,fl=Gs[--Vs],Gs[Vs]=null;for(;t===or;)or=wi[--Ri],wi[Ri]=null,oa=wi[--Ri],wi[Ri]=null,sa=wi[--Ri],wi[Ri]=null}function bg(t,n){wi[Ri++]=sa,wi[Ri++]=oa,wi[Ri++]=or,sa=n.id,oa=n.overflow,or=t}var wn=null,en=null,ye=!1,lr=null,Di=!1,Md=Error(r(519));function cr(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw dl(Ci(n,t)),Md}function Eg(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[nt]=t,n[Rt]=o,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<Ol.length;a++)Te(Ol[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),z0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),F0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||q_(n.textContent,a)?(o.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),o.onScroll!=null&&Te("scroll",n),o.onScrollEnd!=null&&Te("scrollend",n),o.onClick!=null&&(n.onclick=ra),n=!0):n=!1,n||cr(t,!0)}function Hc(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:wn=wn.return}}function ks(t){if(t!==wn)return!1;if(!ye)return Hc(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jh(t.type,t.memoizedProps)),a=!a),a&&en&&cr(t),Hc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));en=ux(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));en=ux(t)}else n===27?(n=en,Tr(t.type)?(t=op,op=null,en=t):en=n):en=wn?Ui(t.stateNode.nextSibling):null;return!0}function Qr(){en=wn=null,ye=!1}function bd(){var t=lr;return t!==null&&(ri===null?ri=t:ri.push.apply(ri,t),lr=null),t}function dl(t){lr===null?lr=[t]:lr.push(t)}var Ed=re(null),Jr=null,Pa=null;function ur(t,n,a){V(Ed,n._currentValue),n._currentValue=a}function za(t){t._currentValue=Ed.current,Se(Ed)}function Gc(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Td(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=c;for(var F=0;F<n.length;F++)if(C.context===n[F]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),Gc(f.return,a,t),o||(x=null);break t}f=C.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),Gc(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Gc(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function $r(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var C=c.type;hi(c.pendingProps.value,x.value)||(t!==null?t.push(C):t=[C])}}else if(c===Wt.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(mo):t=[mo])}c=c.return}return t!==null&&Td(n,t,a,o),n.flags|=262144,t!==null}function Vc(t){for(t=t.firstContext;t!==null;){if(!hi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ts(t){Jr=t,Pa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return Tg(Jr,t)}function kc(t,n){return Jr===null&&ts(t),Tg(t,n)}function Tg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Pa===null){if(t===null)throw Error(r(308));Pa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Pa=Pa.next=n;return a}var pb=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},mb=s.unstable_scheduleCallback,gb=s.unstable_NormalPriority,mn={$$typeof:X,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ad(){return{controller:new pb,data:new Map,refCount:0}}function hl(t){t.refCount--,t.refCount===0&&mb(gb,function(){t.controller.abort()})}function Ag(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var pl=null;function vb(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var ml=null,Cd=0,es=0,Xs=null;function _b(t,n){if(ml===null){var a=ml=[];Cd=0,es=kh(),Xs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Cd++,n.then(Cg,Cg),n}function Cg(){if(--Cd===0&&(pl=null,ml!==null)){Xs!==null&&(Xs.status="fulfilled");var t=ml;ml=null,es=0,Xs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function xb(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var wg=St.S;St.S=function(t,n){if(S_=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&_b(t,n),pl!==null)for(var a=lo;a!==null;)Ag(a,pl),a=a.next;if(a=t.types,a!==null){for(var o=lo;o!==null;)Ag(o,a),o=o.next;if(es!==0){o=pl,o===null&&(o=pl=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}wg!==null&&wg(t,n)};var ns=re(null);function wd(){var t=ns.current;return t!==null?t:tn.pooledCache}function Xc(t,n){n===null?V(ns,ns.current):V(ns,n.pool)}function Rg(){var t=wd();return t===null?null:{parent:mn._currentValue,pool:t}}var qs=Error(r(460)),Rd=Error(r(474)),qc=Error(r(542)),Yc={then:function(){}};function Dg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ng(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ra,ra),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Lg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ra,ra);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Lg(t),t}throw as=n,qs}}function is(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(as=a,qs):a}}var as=null;function Ug(){if(as===null)throw Error(r(459));var t=as;return as=null,t}function Lg(t){if(t===qs||t===qc)throw Error(r(483))}var Ys=null,gl=0;function Wc(t){var n=gl;return gl+=1,Ys===null&&(Ys=[]),Ng(Ys,t,n)}function fr(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function jc(t,n){throw n.$$typeof===E?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Og(t){function n(Q,k){if(t){var at=Q.deletions;at===null?(Q.deletions=[k],Q.flags|=16):at.push(k)}}function a(Q,k){if(!t)return null;for(;k!==null;)n(Q,k),k=k.sibling;return null}function o(Q){for(var k=new Map;Q!==null;)Q.key===null?k.set(Q.index,Q):k.set(Q.key,Q),Q=Q.sibling;return k}function c(Q,k){return Q=La(Q,k),Q.index=0,Q.sibling=null,Q}function f(Q,k,at){return Q.index=at,t?(at=Q.alternate,at!==null?(at=at.index,at<k?(Q.flags|=2,k):at):(Q.flags|=134217730,k)):(Q.flags|=1048576,k)}function x(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function C(Q,k,at,vt){return k===null||k.tag!==6?(k=xd(at,Q.mode,vt),k.return=Q,k):(k=c(k,at),k.return=Q,k)}function F(Q,k,at,vt){var qt=at.type;return qt===G?(Q=ct(Q,k,at.props.children,vt,at.key),fr(Q,at),Q):k!==null&&(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&is(qt)===k.type)?(k=c(k,at.props),fr(k,at),k.return=Q,k):(k=Ic(at.type,at.key,at.props,null,Q.mode,vt),fr(k,at),k.return=Q,k)}function J(Q,k,at,vt){return k===null||k.tag!==4||k.stateNode.containerInfo!==at.containerInfo||k.stateNode.implementation!==at.implementation?(k=Sd(at,Q.mode,vt),k.return=Q,k):(k=c(k,at.children||[]),k.return=Q,k)}function ct(Q,k,at,vt,qt){return k===null||k.tag!==7?(k=Kr(at,Q.mode,vt,qt),k.return=Q,k):(k=c(k,at),k.return=Q,k)}function _t(Q,k,at){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=xd(""+k,Q.mode,at),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return at=Ic(k.type,k.key,k.props,null,Q.mode,at),fr(at,k),at.return=Q,at;case ft:return k=Sd(k,Q.mode,at),k.return=Q,k;case K:return k=is(k),_t(Q,k,at)}if(Dt(k)||dt(k))return k=Kr(k,Q.mode,at,null),k.return=Q,k;if(typeof k.then=="function")return _t(Q,Wc(k),at);if(k.$$typeof===X)return _t(Q,kc(Q,k),at);jc(Q,k)}return null}function W(Q,k,at,vt){var qt=k!==null?k.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return qt!==null?null:C(Q,k,""+at,vt);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case D:return at.key===qt?F(Q,k,at,vt):null;case ft:return at.key===qt?J(Q,k,at,vt):null;case K:return at=is(at),W(Q,k,at,vt)}if(Dt(at)||dt(at))return qt!==null?null:ct(Q,k,at,vt,null);if(typeof at.then=="function")return W(Q,k,Wc(at),vt);if(at.$$typeof===X)return W(Q,k,kc(Q,at),vt);jc(Q,at)}return null}function st(Q,k,at,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return Q=Q.get(at)||null,C(k,Q,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case D:return Q=Q.get(vt.key===null?at:vt.key)||null,F(k,Q,vt,qt);case ft:return Q=Q.get(vt.key===null?at:vt.key)||null,J(k,Q,vt,qt);case K:return vt=is(vt),st(Q,k,at,vt,qt)}if(Dt(vt)||dt(vt))return Q=Q.get(at)||null,ct(k,Q,vt,qt,null);if(typeof vt.then=="function")return st(Q,k,at,Wc(vt),qt);if(vt.$$typeof===X)return st(Q,k,at,kc(k,vt),qt);jc(k,vt)}return null}function Lt(Q,k,at,vt){for(var qt=null,we=null,ne=k,oe=k=0,_n=null;ne!==null&&oe<at.length;oe++){ne.index>oe?(_n=ne,ne=null):_n=ne.sibling;var Oe=W(Q,ne,at[oe],vt);if(Oe===null){ne===null&&(ne=_n);break}t&&ne&&Oe.alternate===null&&n(Q,ne),k=f(Oe,k,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe,ne=_n}if(oe===at.length)return a(Q,ne),ye&&Oa(Q,oe),qt;if(ne===null){for(;oe<at.length;oe++)ne=_t(Q,at[oe],vt),ne!==null&&(k=f(ne,k,oe),we===null?qt=ne:we.sibling=ne,we=ne);return ye&&Oa(Q,oe),qt}for(ne=o(ne);oe<at.length;oe++)_n=st(ne,Q,oe,at[oe],vt),_n!==null&&(t&&(Oe=_n.alternate,Oe!==null&&ne.delete(Oe.key===null?oe:Oe.key)),k=f(_n,k,oe),we===null?qt=_n:we.sibling=_n,we=_n);return t&&ne.forEach(function(Dr){return n(Q,Dr)}),ye&&Oa(Q,oe),qt}function Kt(Q,k,at,vt){if(at==null)throw Error(r(151));for(var qt=null,we=null,ne=k,oe=k=0,_n=null,Oe=at.next();ne!==null&&!Oe.done;oe++,Oe=at.next()){ne.index>oe?(_n=ne,ne=null):_n=ne.sibling;var Dr=W(Q,ne,Oe.value,vt);if(Dr===null){ne===null&&(ne=_n);break}t&&ne&&Dr.alternate===null&&n(Q,ne),k=f(Dr,k,oe),we===null?qt=Dr:we.sibling=Dr,we=Dr,ne=_n}if(Oe.done)return a(Q,ne),ye&&Oa(Q,oe),qt;if(ne===null){for(;!Oe.done;oe++,Oe=at.next())Oe=_t(Q,Oe.value,vt),Oe!==null&&(k=f(Oe,k,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe);return ye&&Oa(Q,oe),qt}for(ne=o(ne);!Oe.done;oe++,Oe=at.next())Oe=st(ne,Q,oe,Oe.value,vt),Oe!==null&&(t&&(_n=Oe.alternate,_n!==null&&ne.delete(_n.key===null?oe:_n.key)),k=f(Oe,k,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe);return t&&ne.forEach(function($1){return n(Q,$1)}),ye&&Oa(Q,oe),qt}function pe(Q,k,at,vt){if(typeof at=="object"&&at!==null&&at.type===G&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case D:t:{for(var qt=at.key;k!==null;){if(k.key===qt){if(qt=at.type,qt===G){if(k.tag===7){a(Q,k.sibling),vt=c(k,at.props.children),fr(vt,at),vt.return=Q,Q=vt;break t}}else if(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&is(qt)===k.type){a(Q,k.sibling),vt=c(k,at.props),fr(vt,at),vt.return=Q,Q=vt;break t}a(Q,k);break}else n(Q,k);k=k.sibling}at.type===G?(vt=Kr(at.props.children,Q.mode,vt,at.key),fr(vt,at),vt.return=Q,Q=vt):(vt=Ic(at.type,at.key,at.props,null,Q.mode,vt),fr(vt,at),vt.return=Q,Q=vt)}return x(Q);case ft:t:{for(qt=at.key;k!==null;){if(k.key===qt)if(k.tag===4&&k.stateNode.containerInfo===at.containerInfo&&k.stateNode.implementation===at.implementation){a(Q,k.sibling),vt=c(k,at.children||[]),vt.return=Q,Q=vt;break t}else{a(Q,k);break}else n(Q,k);k=k.sibling}vt=Sd(at,Q.mode,vt),vt.return=Q,Q=vt}return x(Q);case K:return at=is(at),pe(Q,k,at,vt)}if(Dt(at))return Lt(Q,k,at,vt);if(dt(at)){if(qt=dt(at),typeof qt!="function")throw Error(r(150));return at=qt.call(at),Kt(Q,k,at,vt)}if(typeof at.then=="function")return pe(Q,k,Wc(at),vt);if(at.$$typeof===X)return pe(Q,k,kc(Q,at),vt);jc(Q,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,k!==null&&k.tag===6?(a(Q,k.sibling),vt=c(k,at),vt.return=Q,Q=vt):(a(Q,k),vt=xd(at,Q.mode,vt),vt.return=Q,Q=vt),x(Q)):a(Q,k)}return function(Q,k,at,vt){try{gl=0;var qt=pe(Q,k,at,vt);return Ys=null,qt}catch(ne){if(ne===qs||ne===qc)throw ne;var we=ni(29,ne,null,Q.mode);return we.lanes=vt,we.return=Q,we}}}var rs=Og(!0),Pg=Og(!1),dr=!1;function Dd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function hr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function pr(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ge&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=zc(t),_g(t,null,a),n}return Pc(t,o,n,a),zc(t)}function vl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ec(t,a)}}function Ud(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ld=!1;function _l(){if(Ld){var t=Xs;if(t!==null)throw t}}function xl(t,n,a,o){Ld=!1;var c=t.updateQueue;dr=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,C=c.shared.pending;if(C!==null){c.shared.pending=null;var F=C,J=F.next;F.next=null,x===null?f=J:x.next=J,x=F;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,C=ct.lastBaseUpdate,C!==x&&(C===null?ct.firstBaseUpdate=J:C.next=J,ct.lastBaseUpdate=F))}if(f!==null){var _t=c.baseState;x=0,ct=J=F=null,C=f;do{var W=C.lane&-536870913,st=W!==C.lane;if(st?(Ce&W)===W:(o&W)===W){W!==0&&W===es&&(Ld=!0),ct!==null&&(ct=ct.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Lt=t,Kt=C;W=n;var pe=a;switch(Kt.tag){case 1:if(Lt=Kt.payload,typeof Lt=="function"){_t=Lt.call(pe,_t,W);break t}_t=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=Kt.payload,W=typeof Lt=="function"?Lt.call(pe,_t,W):Lt,W==null)break t;_t=z({},_t,W);break t;case 2:dr=!0}}W=C.callback,W!==null&&(t.flags|=64,st&&(t.flags|=8192),st=c.callbacks,st===null?c.callbacks=[W]:st.push(W))}else st={lane:W,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ct===null?(J=ct=st,F=_t):ct=ct.next=st,x|=W;if(C=C.next,C===null){if(C=c.shared.pending,C===null)break;st=C,C=st.next,st.next=null,c.lastBaseUpdate=st,c.shared.pending=null}}while(!0);ct===null&&(F=_t),c.baseState=F,c.firstBaseUpdate=J,c.lastBaseUpdate=ct,f===null&&(c.shared.lanes=0),yr|=x,t.lanes=x,t.memoizedState=_t}}function zg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Ig(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)zg(a[t],n)}var mr=re(null),Zc=re(0);function Fg(t,n){t=Ga,V(Zc,t),V(mr,n),Ga=t|n.baseLanes}function Od(){V(Zc,Ga),V(mr,mr.current)}function Pd(){Ga=Zc.current,Se(mr),Se(Zc)}var Ln=re(null),Gn=null;function gr(t){var n=t.alternate;V(On,On.current&1),V(Ln,t),Gn===null&&(n===null||mr.current!==null||n.memoizedState!==null)&&(Gn=t)}function zd(t){V(On,On.current),V(Ln,t),Gn===null&&(Gn=t)}function Bg(t){t.tag===22?(V(On,On.current),V(Ln,t),Gn===null&&(Gn=t)):vr()}function vr(){V(On,On.current),V(Ln,Ln.current)}function pi(t){Se(Ln),Gn===t&&(Gn=null),Se(On)}var On=re(0);function Sl(t,n){V(Ln,Ln.current),V(On,n)}function Id(t){Se(On),Se(Ln),Gn===t&&(Gn=null)}function Kc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rp(a)||sp(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ia=0,he=null,Je=null,gn=null,Qc=!1,Ws=!1,ss=!1,Jc=0,yl=0,js=null,Sb=0;function ln(){throw Error(r(321))}function Fd(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!hi(t[a],n[a]))return!1;return!0}function Bd(t,n,a,o,c,f){return Ia=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=t===null||t.memoizedState===null?Mv:bv,ss=!1,f=a(o,c),ss=!1,Ws&&(f=Gg(n,a,o,c)),Hg(t),f}function Hg(t){St.H=ru;var n=Je!==null&&Je.next!==null;if(Ia=0,gn=Je=he=null,Qc=!1,yl=0,js=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&Vc(t)&&(vn=!0))}function Gg(t,n,a,o){he=t;var c=0;do{if(Ws&&(js=null),yl=0,Ws=!1,25<=c)throw Error(r(301));if(c+=1,gn=Je=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}St.H=wb,f=n(a,o)}while(Ws);return f}function yb(){var t=St.H,n=t.useState()[0];return n=typeof n.then=="function"?Ml(n):n,t=t.useState()[0],(Je!==null?Je.memoizedState:null)!==t&&(he.flags|=1024),n}function Hd(){var t=Jc!==0;return Jc=0,t}function Gd(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vd(t){if(Qc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Qc=!1}Ia=0,gn=Je=he=null,Ws=!1,yl=Jc=0,js=null}function jn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?he.memoizedState=gn=t:gn=gn.next=t,gn}function dn(){if(Je===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Je.next;var n=gn===null?he.memoizedState:gn.next;if(n!==null)gn=n,Je=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));Je=t,t={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},gn===null?he.memoizedState=gn=t:gn=gn.next=t}return gn}function $c(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ml(t){var n=yl;return yl+=1,js===null&&(js=[]),t=Ng(js,t,n),n=he,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?Mv:bv),t}function tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ml(t);if(t.$$typeof===ut)return;if(t.$$typeof===X)return Un(t)}throw Error(r(438,String(t)))}function kd(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=he.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=$c(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Bt;return n.index++,a}function Fa(t,n){return typeof n=="function"?n(t):n}function eu(t){var n=dn();return Xd(n,Je,t)}function Xd(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var C=x=null,F=null,J=n,ct=!1;do{var _t=J.lane&-536870913;if(_t!==J.lane?(Ce&_t)===_t:(Ia&_t)===_t){var W=J.revertLane;if(W===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),_t===es&&(ct=!0);else if((Ia&W)===W){J=J.next,W===es&&(ct=!0);continue}else _t={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(C=F=_t,x=f):F=F.next=_t,he.lanes|=W,yr|=W;_t=J.action,ss&&a(f,_t),f=J.hasEagerState?J.eagerState:a(f,_t)}else W={lane:_t,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(C=F=W,x=f):F=F.next=W,he.lanes|=_t,yr|=_t;J=J.next}while(J!==null&&J!==n);if(F===null?x=f:F.next=C,!hi(f,t.memoizedState)&&(vn=!0,ct&&(a=Xs,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=F,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function qd(t){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);hi(f,n.memoizedState)||(vn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Vg(t,n,a){var o=he,c=dn(),f=ye;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!hi((Je||c).memoizedState,a);if(x&&(c.memoizedState=a,vn=!0),c=c.queue,jd(qg.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||x||gn!==null&&(gn.memoizedState.tag&1)!==0,Zs(t?9:8,{destroy:void 0},Xg.bind(null,o,c,a,n),null),t){if(o.flags|=2048,tn===null)throw Error(r(349));f||(Ia&127)!==0||kg(o,n,a)}return a}function kg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=$c(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Xg(t,n,a,o){n.value=a,n.getSnapshot=o,Yg(n)&&Wg(t)}function qg(t,n,a){return a(function(){Yg(n)&&Wg(t)})}function Yg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!hi(t,a)}catch{return!0}}function Wg(t){var n=Zr(t,2);n!==null&&si(n,t,2)}function Yd(t){var n=jn();if(typeof t=="function"){var a=t;if(t=a(),ss){An(!0);try{a()}finally{An(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:t},n}function jg(t,n,a,o){return t.baseState=a,Xd(t,Je,typeof o=="function"?o:Fa)}function Mb(t,n,a,o,c){if(au(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};St.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Zg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Zg(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=St.T,x={};x.types=f!==null?f.types:null,St.T=x;try{var C=a(c,o),F=St.S;F!==null&&F(x,C),Kg(t,n,C)}catch(J){Wd(t,n,J)}finally{f!==null&&x.types!==null&&(f.types=x.types),St.T=f}}else try{f=a(c,o),Kg(t,n,f)}catch(J){Wd(t,n,J)}}function Kg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Qg(t,n,o)},function(o){return Wd(t,n,o)}):Qg(t,n,a)}function Qg(t,n,a){n.status="fulfilled",n.value=a,Jg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Zg(t,a)))}function Wd(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Jg(n),n=n.next;while(n!==o)}t.action=null}function Jg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function $g(t,n){return n}function tv(t,n){if(ye){var a=tn.formState;if(a!==null){t:{var o=he;if(ye){if(en){e:{for(var c=en,f=Di;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ui(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){en=Ui(c.nextSibling),o=c.data==="F!";break t}}cr(o)}o=!1}o&&(n=a[0])}}return a=jn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$g,lastRenderedState:n},a.queue=o,a=xv.bind(null,he,o),o.dispatch=a,o=Yd(!1),f=$d.bind(null,he,!1,o.queue),o=jn(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=Mb.bind(null,he,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function ev(t){var n=dn();return nv(n,Je,t)}function nv(t,n,a){if(n=Xd(t,n,$g)[0],t=eu(Fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Ml(n)}catch(x){throw x===qs?qc:x}else o=n;n=dn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Zs(9,{destroy:void 0},bb.bind(null,c,a),null)),[o,f,t]}function bb(t,n){t.action=n}function iv(t){var n=dn(),a=Je;if(a!==null)return nv(n,a,t);dn(),n=n.memoizedState,a=dn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Zs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=he.updateQueue,n===null&&(n=$c(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function av(){return dn().memoizedState}function nu(t,n,a,o){var c=jn();he.flags|=t,c.memoizedState=Zs(1|n,{destroy:void 0},a,o===void 0?null:o)}function iu(t,n,a,o){var c=dn();o=o===void 0?null:o;var f=c.memoizedState.inst;Je!==null&&o!==null&&Fd(o,Je.memoizedState.deps)?c.memoizedState=Zs(n,f,a,o):(he.flags|=t,c.memoizedState=Zs(1|n,f,a,o))}function rv(t,n){nu(8390656,8,t,n)}function jd(t,n){iu(2048,8,t,n)}function Eb(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=$c(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function sv(t){var n=dn().memoizedState;return Eb({ref:n,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function ov(t,n){return iu(4,2,t,n)}function lv(t,n){return iu(4,4,t,n)}function cv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function uv(t,n,a){a=a!=null?a.concat([t]):null,iu(4,4,cv.bind(null,n,t),a)}function Zd(){}function fv(t,n){var a=dn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Fd(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function dv(t,n){var a=dn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Fd(n,o[1]))return o[0];if(o=t(),ss){An(!0);try{t()}finally{An(!1)}}return a.memoizedState=[o,n],o}function Kd(t,n,a){return a===void 0||(Ia&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=M_(),he.lanes|=t,yr|=t,a)}function hv(t,n,a,o){return hi(a,n)?a:mr.current!==null?(t=Kd(t,a,o),hi(t,n)||(vn=!0),t):(Ia&106)===0||(Ia&1073741824)!==0&&(Ce&261930)===0?(vn=!0,t.memoizedState=a):(t=M_(),he.lanes|=t,yr|=t,n)}function pv(t,n,a,o,c){var f=It.p;It.p=f!==0&&8>f?f:8;var x=St.T,C={};C.types=x!==null?x.types:null,St.T=C,$d(t,!1,n,a);try{var F=c(),J=St.S;if(J!==null&&J(C,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ct=xb(F,o);bl(t,n,ct,_i(t))}else bl(t,n,o,_i(t))}catch(_t){bl(t,n,{then:function(){},status:"rejected",reason:_t},_i())}finally{It.p=f,x!==null&&C.types!==null&&(x.types=C.types),St.T=x}}function Tb(){}function Qd(t,n,a,o){if(t.tag!==5)throw Error(r(476));var c=mv(t).queue;pv(t,c,n,ie,a===null?Tb:function(){return gv(t),a(o)})}function mv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:ie},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function gv(t){var n=mv(t);n.next===null&&(n=t.alternate.memoizedState),bl(t,n.next.queue,{},_i())}function Jd(){return Un(mo)}function vv(){return dn().memoizedState}function _v(){return dn().memoizedState}function Ab(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=_i();t=hr(a);var o=pr(n,t,a);o!==null&&(si(o,n,a),vl(o,n,a)),n={cache:Ad()},t.payload=n;return}n=n.return}}function Cb(t,n,a){var o=_i();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},au(t)?Sv(n,a):(a=vd(t,n,a,o),a!==null&&(si(a,t,o),yv(a,n,o)))}function xv(t,n,a){var o=_i();bl(t,n,a,o)}function bl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(au(t))Sv(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,C=f(x,a);if(c.hasEagerState=!0,c.eagerState=C,hi(C,x))return Pc(t,n,c,0),tn===null&&Oc(),!1}catch{}if(a=vd(t,n,c,o),a!==null)return si(a,t,o),yv(a,n,o),!0}return!1}function $d(t,n,a,o){if(o={lane:2,revertLane:kh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},au(t)){if(n)throw Error(r(479))}else n=vd(t,a,o,2),n!==null&&si(n,t,2)}function au(t){var n=t.alternate;return t===he||n!==null&&n===he}function Sv(t,n){Ws=Qc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function yv(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ec(t,a)}}var ru={readContext:Un,use:tu,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},Mv={readContext:Un,use:tu,useCallback:function(t,n){return jn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:rv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,nu(4194308,4,cv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return nu(4194308,4,t,n)},useInsertionEffect:function(t,n){nu(4,2,t,n)},useMemo:function(t,n){var a=jn();n=n===void 0?null:n;var o=t();if(ss){An(!0);try{t()}finally{An(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=jn();if(a!==void 0){var c=a(n);if(ss){An(!0);try{a(n)}finally{An(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=Cb.bind(null,he,t),[o.memoizedState,t]},useRef:function(t){var n=jn();return t={current:t},n.memoizedState=t},useState:function(t){t=Yd(t);var n=t.queue,a=xv.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zd,useDeferredValue:function(t,n){var a=jn();return Kd(a,t,n)},useTransition:function(){var t=Yd(!1);return t=pv.bind(null,he,t.queue,!0,!1),jn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=he,c=jn();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),tn===null)throw Error(r(349));(Ce&127)!==0||kg(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,rv(qg.bind(null,o,f,t),[t]),o.flags|=2048,Zs(9,{destroy:void 0},Xg.bind(null,o,f,a,n),null),a},useId:function(){var t=jn(),n=tn.identifierPrefix;if(ye){var a=oa,o=sa;a=(o&~(1<<32-Bn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Jc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Sb++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jd,useFormState:tv,useActionState:tv,useOptimistic:function(t){var n=jn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$d.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:kd,useCacheRefresh:function(){return jn().memoizedState=Ab.bind(null,he)},useEffectEvent:function(t){var n=jn(),a={impl:t};return n.memoizedState=a,function(){if((Ge&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},bv={readContext:Un,use:tu,useCallback:fv,useContext:Un,useEffect:jd,useImperativeHandle:uv,useInsertionEffect:ov,useLayoutEffect:lv,useMemo:dv,useReducer:eu,useRef:av,useState:function(){return eu(Fa)},useDebugValue:Zd,useDeferredValue:function(t,n){var a=dn();return hv(a,Je.memoizedState,t,n)},useTransition:function(){var t=eu(Fa)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Ml(t),n]},useSyncExternalStore:Vg,useId:vv,useHostTransitionStatus:Jd,useFormState:ev,useActionState:ev,useOptimistic:function(t,n){var a=dn();return jg(a,Je,t,n)},useMemoCache:kd,useCacheRefresh:_v,useEffectEvent:sv},wb={readContext:Un,use:tu,useCallback:fv,useContext:Un,useEffect:jd,useImperativeHandle:uv,useInsertionEffect:ov,useLayoutEffect:lv,useMemo:dv,useReducer:qd,useRef:av,useState:function(){return qd(Fa)},useDebugValue:Zd,useDeferredValue:function(t,n){var a=dn();return Je===null?Kd(a,t,n):hv(a,Je.memoizedState,t,n)},useTransition:function(){var t=qd(Fa)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Ml(t),n]},useSyncExternalStore:Vg,useId:vv,useHostTransitionStatus:Jd,useFormState:iv,useActionState:iv,useOptimistic:function(t,n){var a=dn();return Je!==null?jg(a,Je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kd,useCacheRefresh:_v,useEffectEvent:sv};function th(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var eh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=_i(),c=hr(o);c.payload=n,a!=null&&(c.callback=a),n=pr(t,c,o),n!==null&&(si(n,t,o),vl(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=_i(),c=hr(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=pr(t,c,o),n!==null&&(si(n,t,o),vl(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=_i(),o=hr(a);o.tag=2,n!=null&&(o.callback=n),n=pr(t,o,a),n!==null&&(si(n,t,a),vl(n,t,a))}};function Ev(t,n,a,o,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!cl(a,o)||!cl(c,f):!0}function Tv(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&eh.enqueueReplaceState(n,n.state,null)}function os(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Av(t){Lc(t)}function Cv(t){console.error(t)}function wv(t){Lc(t)}function su(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Rv(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function nh(t,n,a){return a=hr(a),a.tag=3,a.payload={element:null},a.callback=function(){su(t,n)},a}function Dv(t){return t=hr(t),t.tag=3,t}function Nv(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){Rv(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Rv(n,a,o),typeof c!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function Rb(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&$r(n,a,c,!0),a=Ln.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Cu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Yc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Hh(t,o,c)),!1;case 22:return a.flags|=65536,o===Yc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Hh(t,o,c)),!1}throw Error(r(435,a.tag))}return Hh(t,o,c),Cu(),!1}if(ye)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Md&&(t=Error(r(422),{cause:o}),dl(Ci(t,a)))):(o!==Md&&(n=Error(r(423),{cause:o}),dl(Ci(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=Ci(o,a),c=nh(t.stateNode,o,c),Ud(t,c),cn!==4&&(cn=2)),!1;var f=Error(r(520),{cause:o});if(f=Ci(f,a),Nl===null?Nl=[f]:Nl.push(f),cn!==4&&(cn=2),n===null)return!0;o=Ci(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=nh(a.stateNode,o,t),Ud(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Mr===null||!Mr.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Dv(c),Nv(c,t,a,o),Ud(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ih=Error(r(461)),vn=!1;function yn(t,n,a,o){n.child=t===null?Pg(n,null,a,o):rs(n,t.child,a,o)}function Uv(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var C in o)C!=="ref"&&(x[C]=o[C])}else x=o;return ts(n),o=Bd(t,n,a,x,f,c),C=Hd(),t!==null&&!vn?(Gd(t,n,c),Ba(t,n,c)):(ye&&C&&Bc(n),n.flags|=1,yn(t,n,o,c),n.child)}function Lv(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!_d(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ov(t,n,f,o,c)):(t=Ic(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!fh(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:cl,a(x,o)&&t.ref===n.ref)return Ba(t,n,c)}return n.flags|=1,t=La(f,o),t.ref=n.ref,t.return=n,n.child=t}function Ov(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(cl(f,o)&&t.ref===n.ref)if(vn=!1,n.pendingProps=o=f,fh(t,c))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,Ba(t,n,c)}return ah(t,n,a,o,c)}function Pv(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return zv(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xc(n,f!==null?f.cachePool:null),f!==null?Fg(n,f):Od(),Bg(n);else return o=n.lanes=536870912,zv(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Xc(n,f.cachePool),Fg(n,f),vr(),n.memoizedState=null):(t!==null&&Xc(n,null),Od(),vr());return yn(t,n,c,a),n.child}function El(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function zv(t,n,a,o,c){var f=wd();return f=f===null?null:{parent:mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Xc(n,null),Od(),Bg(n),t!==null&&$r(t,n,o,!0),n.childLanes=c,null}function ou(t,n){return n=lu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Iv(t,n,a){return rs(n,t.child,null,a),t=ou(n,n.pendingProps),t.flags|=2,pi(n),n.memoizedState=null,t}function Db(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(o.mode==="hidden")return t=ou(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},El(null,t);if(zd(n),(t=en)?(t=cx(t,Di),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:or!==null?{id:sa,overflow:oa}:null,retryLane:536870912,hydrationErrors:null},a=Sg(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw cr(n);return n.lanes=536870912,null}return ou(n,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(zd(n),c)if(n.flags&256)n.flags&=-257,n=Iv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||$r(t,n,a,!1),c=(a&t.childLanes)!==0,vn||c){if(mr.current===null){if(o=tn,o!==null&&(x=Tc(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Zr(t,x),si(o,t,x),ih;Cu()}n=Iv(t,n,a)}else t=f.treeContext,en=Ui(x.nextSibling),wn=n,ye=!0,lr=null,Di=!1,t!==null&&bg(n,t),n=ou(n,o),n.flags|=134221824;return n}return t=La(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ks(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ah(t,n,a,o,c){return ts(n),a=Bd(t,n,a,o,void 0,c),o=Hd(),t!==null&&!vn?(Gd(t,n,c),Ba(t,n,c)):(ye&&o&&Bc(n),n.flags|=1,yn(t,n,a,c),n.child)}function Fv(t,n,a,o,c,f){return ts(n),n.updateQueue=null,a=Gg(n,o,a,c),Hg(t),o=Hd(),t!==null&&!vn?(Gd(t,n,f),Ba(t,n,f)):(ye&&o&&Bc(n),n.flags|=1,yn(t,n,a,f),n.child)}function Bv(t,n,a,o,c){if(ts(n),n.stateNode===null){var f=Hs,x=a.contextType;typeof x=="object"&&x!==null&&(f=Un(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=eh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Dd(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Un(x):Hs,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(th(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&eh.enqueueReplaceState(f,f.state,null),xl(n,o,f,c),_l(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var C=n.memoizedProps,F=os(a,C);f.props=F;var J=f.context,ct=a.contextType;x=Hs,typeof ct=="object"&&ct!==null&&(x=Un(ct));var _t=a.getDerivedStateFromProps;ct=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||J!==x)&&Tv(n,f,o,x),dr=!1;var W=n.memoizedState;f.state=W,xl(n,o,f,c),_l(),J=n.memoizedState,C||W!==J||dr?(typeof _t=="function"&&(th(n,a,_t,o),J=n.memoizedState),(F=dr||Ev(n,a,F,o,W,J,x))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=J),f.props=o,f.state=J,f.context=x,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Nd(t,n),x=n.memoizedProps,ct=os(a,x),f.props=ct,_t=n.pendingProps,W=f.context,J=a.contextType,F=Hs,typeof J=="object"&&J!==null&&(F=Un(J)),C=a.getDerivedStateFromProps,(J=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||W!==F)&&Tv(n,f,o,F),dr=!1,W=n.memoizedState,f.state=W,xl(n,o,f,c),_l();var st=n.memoizedState;x!==_t||W!==st||dr||t!==null&&t.dependencies!==null&&Vc(t.dependencies)?(typeof C=="function"&&(th(n,a,C,o),st=n.memoizedState),(ct=dr||Ev(n,a,ct,o,W,st,F)||t!==null&&t.dependencies!==null&&Vc(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,st,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,st,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=st),f.props=o,f.state=st,f.context=F,o=ct):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Ks(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=rs(n,t.child,null,c),n.child=rs(n,null,a,c)):yn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ba(t,n,c),t}function Hv(t,n,a,o){return Qr(),n.flags|=256,yn(t,n,a,o),n.child}var rh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sh(t){return{baseLanes:t,cachePool:Rg()}}function oh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=vi),t}function Gv(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(On.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?gr(n):vr(),(t=en)?(t=cx(t,Di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:or!==null?{id:sa,overflow:oa}:null,retryLane:536870912,hydrationErrors:null},a=Sg(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw cr(n);return sp(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(vr(),c=n.mode,f=lu({mode:"hidden",children:f},c),o=Kr(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=sh(a),o.childLanes=oh(t,x,a),n.memoizedState=rh,El(null,o)):(gr(n),lh(n,f))}var C=t.memoizedState;if(C!==null){var F=C.dehydrated;if(F!==null)return Nb(t,n,f,x,o,F,C,a)}return c?(vr(),c=o.fallback,f=n.mode,C=t.child,F=C.sibling,o=La(C,{mode:"hidden",children:o.children}),o.subtreeFlags=C.subtreeFlags&1206910976,F!==null?c=La(F,c):(c=Kr(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,El(null,o),o=n.child,c=t.child.memoizedState,c===null?c=sh(a):(f=c.cachePool,f!==null?(C=mn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=Rg(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=oh(t,x,a),n.memoizedState=rh,El(t.child,o)):(gr(n),a=t.child,t=a.sibling,a=La(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function lh(t,n){return n=lu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function lu(t,n){return t=ni(22,t,null,n),t.lanes=0,t}function cu(t,n,a){return rs(n,t.child,null,a),t=lh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Nb(t,n,a,o,c,f,x,C){if(a)return n.flags&256?(gr(n),n.flags&=-257,cu(t,n,C)):n.memoizedState!==null?(vr(),n.child=t.child,n.flags|=128,null):(vr(),f=c.fallback,x=n.mode,c=lu({mode:"visible",children:c.children},x),f=Kr(f,x,C,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,rs(n,t.child,null,C),c=n.child,c.memoizedState=sh(C),c.childLanes=oh(t,o,C),n.memoizedState=rh,El(null,c));if(gr(n),sp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(c=Error(r(419)),c.stack="",c.digest=o,dl({value:c,source:null,stack:null})),cu(t,n,C)}if(vn||$r(t,n,C,!1),o=(C&t.childLanes)!==0,vn||o){if(mr.current!==null)return cu(t,n,C);if(o=tn,o!==null&&(c=Tc(o,C),c!==0&&c!==x.retryLane))throw x.retryLane=c,Zr(t,c),si(o,t,c),ih;return rp(f)||Cu(),cu(t,n,C)}return rp(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,en=Ui(f.nextSibling),wn=n,ye=!0,lr=null,Di=!1,t!==null&&bg(n,t),n=lh(n,c.children),n.flags|=134221824,n)}function Vv(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Gc(t.return,n,a)}function kv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Kc(a)===null&&(n=t),t=t.sibling}return n}function uu(t,n,a,o,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function ch(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function uh(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var x=On.current;if(n.flags&128)return Sl(n,x),null;var C=(x&2)!==0;if(C?(x=x&1|2,n.flags|=128):x&=1,Sl(n,x),c==="backwards"&&t!==null?(ch(t),yn(t,n,o,a),ch(t)):yn(t,n,o,a),o=ye?fl:0,!C&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vv(t,a,n);else if(t.tag===19)Vv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=kv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ch(n)),uu(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Kc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}uu(n,!0,a,null,f,o);break;case"together":uu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=kv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),uu(n,!1,c,a,f,o)}return n.child}function Xv(t,n,a){var o=n.pendingProps;return ur(n,n.type,o.value),yn(t,n,o.children,a),n.child}function Ba(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),yr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if($r(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=La(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=La(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Vc(t)))}function Ub(t,n,a){switch(n.tag){case 3:P(n,n.stateNode.containerInfo),ur(n,mn,t.memoizedState.cache),Qr();break;case 27:case 5:j(n);break;case 4:P(n,n.stateNode.containerInfo);break;case 10:ur(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return gr(n),n.flags|=128,null;o=$r(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?Gv(t,n,a):(gr(n),t=Ba(t,n,a),t!==null?t.sibling:null)}gr(n);break;case 19:if(n.flags&128)return uh(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||($r(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return uh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Sl(n,On.current),o)break;return null;case 22:return n.lanes=0,Pv(t,n,a,n.pendingProps);case 24:ur(n,mn,t.memoizedState.cache)}return Ba(t,n,a)}function qv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!fh(t,a)&&(n.flags&128)===0)return vn=!1,Ub(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,ye&&(n.flags&1048576)!==0&&Mg(n,fl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=is(n.elementType),n.type=t,typeof t=="function")_d(t)?(o=os(t,o),n.tag=1,n=Bv(null,n,t,o,a)):(n.tag=0,n=ah(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===L){n.tag=11,n=Uv(null,n,t,o,a);break t}else if(c===it){n.tag=14,n=Lv(null,n,t,o,a);break t}else if(c===X){n.tag=10,n.type=t,n=Xv(null,n,a);break t}}throw n=bt(t)||t,Error(r(306,n,""))}}return n;case 0:return ah(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=os(o,n.pendingProps),Bv(t,n,o,c,a);case 3:t:{if(P(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Nd(t,n),xl(n,o,null,a);var x=n.memoizedState;if(o=x.cache,ur(n,mn,o),o!==f.cache&&Td(n,[mn],a,!0),_l(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Hv(t,n,o,a);break t}else if(o!==c){c=Ci(Error(r(424)),n),dl(c),n=Hv(t,n,o,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,en=Ui(t.firstChild),wn=n,ye=!0,lr=null,Di=!0,a=Pg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Qr(),o===c){n=Ba(t,n,a);break t}yn(t,n,o,a)}n=n.child}return n;case 26:return Ks(t,n),t===null?(a=gx(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Z_(n.type,n.pendingProps,Re.current,n)):n.memoizedState=gx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return j(n),t===null&&ye&&(o=n.stateNode=dx(n.type,n.pendingProps,Re.current),wn=n,Di=!0,c=en,Tr(n.type)?(op=c,en=Ui(o.firstChild)):en=c),yn(t,n,n.pendingProps.children,a),Ks(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=o=en)&&(o=A1(o,n.type,n.pendingProps,Di),o!==null?(n.stateNode=o,wn=n,en=Ui(o.firstChild),Di=!1,c=!0):c=!1),c||cr(n)),j(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,Jh(c,f)?o=null:x!==null&&Jh(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Bd(t,n,yb,null,null,a),mo._currentValue=c),Ks(t,n),yn(t,n,o,a),n.child;case 6:return t===null&&ye&&((t=a=en)&&(a=C1(a,n.pendingProps,Di),a!==null?(n.stateNode=a,wn=n,en=null,t=!0):t=!1),t||cr(n)),null;case 13:return Gv(t,n,a);case 4:return P(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=rs(n,null,o,a):yn(t,n,o,a),n.child;case 11:return Uv(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Ks(t,n),yn(t,n,o,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return Xv(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,ts(n),c=Un(c),o=o(c),n.flags|=1,yn(t,n,o,a),n.child;case 14:return Lv(t,n,n.type,n.pendingProps,a);case 15:return Ov(t,n,n.type,n.pendingProps,a);case 19:return uh(t,n,a);case 31:return Db(t,n,a);case 22:return Pv(t,n,a,n.pendingProps);case 24:return ts(n),o=Un(mn),t===null?(c=wd(),c===null&&(c=tn,f=Ad(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Dd(n),ur(n,mn,c)):((t.lanes&a)!==0&&(Nd(t,n),xl(n,null,null,a),_l()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ur(n,mn,o)):(o=f.cache,ur(n,mn,o),o!==c.cache&&Td(n,[mn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Bc(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Ks(t,n),yn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ha(t){t.flags|=4}function dh(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Sx(n,o):Sx(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(A_())t.flags|=8192;else throw as=Yc,Rd}else t.flags&=-16777217}function Yv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!yx(n))if(A_())t.flags|=8192;else throw as=Yc,Rd}function fu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?tl():536870912,t.lanes|=n,eo|=n)}function Tl(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function nn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Lb(t,n,a){var o=n.pendingProps;switch(yd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),za(mn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ks(n)?Ha(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bd())),nn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ha(n),f!==null?(nn(n),Yv(n,f)):(nn(n),dh(n,c,null,o,a))):f?f!==t.memoizedState?(Ha(n),nn(n),Yv(n,f)):(nn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Ha(n),nn(n),dh(n,c,t,o,a)),null;case 27:if(gt(n),a=Re.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ha(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return nn(n),n.subtreeFlags&=-33554433,null}t=He.current,ks(n)?Eg(n):(t=dx(c,o,a),n.stateNode=t,Ha(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ha(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return nn(n),n.subtreeFlags&=-33554433,null}if(f=He.current,ks(n))Eg(n);else{var x=zl(Re.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}f[nt]=n,f[Rt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(zn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ha(n)}}return nn(n),n.subtreeFlags&=-33554433,dh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Ha(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=Re.current,ks(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=wn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[nt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||q_(t.nodeValue,a)),t||cr(n,!0)}else t=zl(t).createTextNode(o),t[nt]=n,n.stateNode=t}return nn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=ks(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[nt]=n}else Qr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),t=!1}else a=bd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(pi(n),n):(pi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return nn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ks(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[nt]=n}else Qr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),c=!1}else c=bd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(pi(n),n):(pi(n),null)}return pi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),fu(n,n.updateQueue),nn(n),null);case 4:return T(),t===null&&Wh(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return za(n.type),nn(n),null;case 19:if(Id(n),o=n.memoizedState,o===null)return nn(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)Tl(o,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Kc(t),f!==null){for(n.flags|=128,Tl(o,!1),t=f.updateQueue,n.updateQueue=t,fu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)xg(a,t),a=a.sibling;return Sl(n,On.current&1|2),ye&&Oa(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&q()>bu&&(n.flags|=128,c=!0,Tl(o,!1),n.lanes=4194304)}else{if(!c)if(t=Kc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,fu(n,t),Tl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!ye)return nn(n),null}else 2*q()-o.renderingStartTime>bu&&a!==536870912&&(n.flags|=128,c=!0,Tl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=q(),t.sibling=null,f=On.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||ye?Sl(n,f):(a=f,V(Ln,n),V(On,a),Gn===null&&(Gn=n)),ye&&Oa(n,o.treeForkCount),t}return nn(n),null;case 22:case 23:return pi(n),Pd(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&fu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Se(ns),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),za(mn),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(r(156,n.tag))}function Ob(t,n){switch(yd(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return za(mn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(pi(n),n.alternate===null)throw Error(r(340));Qr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(pi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Qr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Id(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return za(n.type),null;case 22:case 23:return pi(n),Pd(),t!==null&&Se(ns),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return za(mn),null;case 25:return null;default:return null}}function Wv(t,n){switch(yd(n),n.tag){case 3:za(mn),T();break;case 26:case 27:case 5:gt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&pi(n);break;case 13:pi(n);break;case 19:Id(n);break;case 10:za(n.type);break;case 22:case 23:pi(n),Pd(),t!==null&&Se(ns);break;case 24:za(mn)}}function Al(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==c)}}catch(C){Ze(n,n.return,C)}}function _r(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var x=o.inst,C=x.destroy;if(C!==void 0){x.destroy=void 0,c=n;var F=a,J=C;try{J()}catch(ct){Ze(c,F,ct)}}}o=o.next}while(o!==f)}}catch(ct){Ze(n,n.return,ct)}}function jv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ig(n,a)}catch(o){Ze(t,t.return,o)}}}function Zv(t,n,a){a.props=os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ze(t,n,o)}}function la(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=Na(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=nx(f)),o=c.ref;break;case 7:if(t.stateNode===null){var x=new xi(t);g(t.child,!1,E1,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(C){Ze(t,n,C)}}function Pn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Ze(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ze(t,n,c)}else a.current=null}function du(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)lx(t.stateNode,n[a])}function Kv(t){for(var n=t.return;n!==null&&(ph(n)&&lx(t.stateNode,n.stateNode),!hh(n));)n=n.return}function Cl(t){for(var n=t.return;n!==null&&(ph(n)&&T1(t.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(t){return t.tag===5||t.tag===3||t.tag===27}function ph(t){return t&&t.tag===7&&t.stateNode!==null}function mh(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Ze(t,t.return,c)}}function gh(t,n,a){try{var o=t.stateNode;s1(o,t.type,a,n),o[Rt]=n}catch(c){Ze(t,t.return,c)}}function Qv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Tr(t.type)||t.tag===4}function vh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Tr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _h(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ra)),du(t,o),ae=!0;else if(c!==4&&(c===27&&(du(t,o),o=null,Tr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(_h(t,n,a,o),t=t.sibling;t!==null;)_h(t,n,a,o),t=t.sibling}function hu(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),du(t,o),ae=!0;else if(c!==4&&(c===27&&(du(t,o),o=null,Tr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(hu(t,n,a,o),t=t.sibling;t!==null;)hu(t,n,a,o),t=t.sibling}function Jv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);zn(n,o,a),n[nt]=t,n[Rt]=a}catch(f){Ze(t,t.return,f)}}var pu=!1,mi=null;function $v(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pu=!0)}var ca=null;function t_(){var t=ca;return ca=null,t}var ii=0;function Qs(t,n,a,o,c){return ii=0,e_(t.child,n,a,o,c)}function e_(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var C=ep(x);o.push(C),C.view&&(f=!0)}else f||ep(x).view&&(f=!0);pu=!0,tx(x,ii===0?n:n+"_"+ii,a),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||e_(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function ua(t,n){for(;t!==null;)t.tag===5?ex(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ua(t.child,n)),t=t.sibling}function mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Ua(n.default,n.share),n!=="none"&&(Qs(t,a,n,null,!1)||ua(t.child,!1))}t=t.sibling}}function xh(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=Na(o,a),f=Ua(o.default,a.paired?o.share:o.enter);f!=="none"?Qs(t,c,f,null,!1)?(mu(t),a.paired||n||ro(t,o.onEnter)):ua(t.child,!1):mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t,n),t=t.sibling;else mu(t)}function Sh(t){if(mi!==null&&mi.size!==0){var n=mi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Ua(a.default,a.share);if(f!=="none"&&(Qs(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,ro(t,a.onShare)):ua(t.child,!1)),n.delete(o),n.size===0)break}}}Sh(t)}t=t.sibling}}}function yh(t){if(t.tag===30){var n=t.memoizedProps,a=Na(n,t.stateNode),o=mi!==null?mi.get(a):void 0,c=Ua(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Qs(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,mi.delete(a),ro(t,n.onShare)):ro(t,n.onExit):ua(t.child,!1)),mi!==null&&Sh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yh(t),t=t.sibling;else mi!==null&&Sh(t)}function n_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Na(n,t.stateNode);n=Ua(n.default,n.update),t.flags&=-5,n!=="none"&&Qs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&n_(t);t=t.sibling}}function Mh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ua(t.child,!1))}Mh(t)}t=t.sibling}}function gu(t){if(t.tag===30)t.stateNode.paired=null,ua(t.child,!1),Mh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gu(t),t=t.sibling;else Mh(t)}function i_(t){for(t=t.child;t!==null;)t.tag===30?ua(t.child,!1):(t.subtreeFlags&33554432)!==0&&i_(t),t=t.sibling}function bh(t,n,a,o,c,f,x){for(var C=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&ii<f.length){var J=f[ii],ct=ep(F);(J.view||ct.view)&&(C=!0);var _t;if(_t=(t.flags&4)===0)if(ct.clip)_t=!0;else{_t=J.rect;var W=ct.rect;_t=_t.y!==W.y||_t.x!==W.x||_t.height!==W.height||_t.width!==W.width}_t&&(t.flags|=4),ct.abs?ct=!J.abs:(J=J.rect,ct=ct.rect,ct=J.height!==ct.height||J.width!==ct.width),ct&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&tx(F,ii===0?a:a+"_"+ii,c),C&&(t.flags&4)!==0||(ca===null&&(ca=[]),ca.push(F,ii===0?o:o+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:bh(t,n.child,a,o,c,f,x)&&(C=!0));n=n.sibling}return C}function a_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=Na(a,o),f=Ua(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var C=t.child;ii=0,c=bh(o,C,c,c,f,x,!1),(t.flags&4)!==0&&c&&ro(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&a_(t);t=t.sibling}}var Rn=!1,ke=!1,fa=!1,Eh=!1,r_=typeof WeakSet=="function"?WeakSet:Set,Dn=null,da=!1,wl=!1,vu=!1,Th=!1;function Pb(t,n,a){if(t=t.containerInfo,Kh=go,t=cg(t),fd(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var C=0,F=-1,J=-1,ct=0,_t=0,W=t,st=null;e:for(;;){for(var Lt;W!==o||f!==0&&W.nodeType!==3||(F=C+f),W!==x||c!==0&&W.nodeType!==3||(J=C+c),W.nodeType===3&&(C+=W.nodeValue.length),(Lt=W.firstChild)!==null;)st=W,W=Lt;for(;;){if(W===t)break e;if(st===o&&++ct===f&&(F=C),st===x&&++_t===c&&(J=C),(Lt=W.nextSibling)!==null)break;W=st,st=W.parentNode}W=Lt}o=F===-1||J===-1?null:{start:F,end:J}}else o=null}o=o||{start:0,end:0}}else o=null;for(Qh={focusedElem:t,selectionRange:o},go=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(t=Dn,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&yh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&$v(t),_u(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&yh(o),_u(a);continue}else if(o!==null&&o.memoizedState!==null){a&&$v(t),_u(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,Dn=o):(a&&n_(t),_u(a))}}mi=null}function _u(t){for(;Dn!==null;){var n=Dn,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=os(n.type,c);a=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Ze(n,n.return,C)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)ap(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":ap(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Na(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Ua(c.default,c.update),c!=="none"&&Qs(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,Dn=o;break}Dn=n.return}}function s_(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ha(t,a),o&4&&Al(5,a);break;case 1:if(ha(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ze(a,a.return,x)}else{var c=os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ze(a,a.return,x)}}o&64&&jv(a),o&512&&la(a,a.return);break;case 3:if(ha(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ig(t,n)}catch(x){Ze(a,a.return,x)}}break;case 27:n===null&&o&4&&Jv(a);case 26:case 5:ha(t,a),n===null&&o&4&&mh(a),o&512&&la(a,a.return);break;case 12:ha(t,a);break;case 31:ha(t,a),o&4&&u_(t,a);break;case 13:ha(t,a),o&4&&f_(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Wb.bind(null,a),w1(t,a))));break;case 22:if(o=a.memoizedState!==null||Rn,!o){var f=n!==null&&n.memoizedState!==null||ke;n=Rn,c=ke,Rn=o,(ke=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),qi(t,a,o)):ha(t,a),Rn=n,ke=c}break;case 30:ha(t,a),o&512&&la(a,a.return);break;case 7:o&512&&la(a,a.return);default:ha(t,a)}}function Ah(t,n){for(t=t.child;t!==null;)o_(t,n),t=t.sibling}function o_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(F){Ze(t,t.return,F)}Ch(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ae=!0}catch(F){Ze(t,t.return,F)}break;case 18:try{var C=t.stateNode;n?$_(C,!0):$_(t.stateNode,!1)}catch(F){Ze(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&Ah(t,n);break;default:Ah(t,n)}}function Ch(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:o_(a,o);break t;case 22:a.memoizedState===null&&Ch(a,o);break t;default:Ch(a,o)}}t=t.sibling}}function l_(t){var n=t.alternate;n!==null&&(t.alternate=null,l_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Fe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,ai=!1;function ki(t,n,a){for(a=a.child;a!==null;)c_(t,n,a),a=a.sibling}function c_(t,n,a){if(rn&&typeof rn.onCommitFiberUnmount=="function")try{rn.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:ke||Pn(a,n),ki(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ke&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ke||Pn(a,n),Cl(a);var o=an,c=ai;Tr(a.type)&&(an=a.stateNode,ai=!1),ki(t,n,a),hx(a.stateNode,a.type,a.memoizedProps),an=o,ai=c;break;case 5:ke||Pn(a,n),Cl(a);case 6:if(a.tag===6&&Cl(a),o=an,c=ai,an=null,ki(t,n,a),an=o,ai=c,an!==null)if(ai)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),ae=!0}catch(f){Ze(a,n,f)}else try{an.removeChild(a.stateNode),ae=!0}catch(f){Ze(a,n,f)}break;case 18:an!==null&&(ai?(t=an,J_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vo(t)):J_(an,a.stateNode));break;case 4:o=an,c=ai,an=a.stateNode.containerInfo,ai=!0,ki(t,n,a),an=o,ai=c;break;case 0:case 11:case 14:case 15:_r(2,a,n),ke||_r(4,a,n),ki(t,n,a);break;case 1:ke||(Pn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Zv(a,n,o)),ki(t,n,a);break;case 21:ki(t,n,a);break;case 22:ke=(o=ke)||a.memoizedState!==null,ki(t,n,a),ke=o;break;case 30:Pn(a,n),ki(t,n,a);break;case 7:ke||Pn(a,n),ki(t,n,a);break;default:ki(t,n,a)}}function u_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vo(t)}catch(a){Ze(n,n.return,a)}}}function f_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vo(t)}catch(a){Ze(n,n.return,a)}}function zb(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new r_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new r_),n;default:throw Error(r(435,t.tag))}}function xu(t,n){var a=zb(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=jb.bind(null,t,o);o.then(c,c)}})}function Zn(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],x=t,C=n,F=C;t:for(;F!==null;){switch(F.tag){case 27:if(Tr(F.type)){an=F.stateNode,ai=!1;break t}break;case 5:an=F.stateNode,ai=!1;break t;case 3:case 4:an=F.stateNode.containerInfo,ai=!0;break t}F=F.return}if(an===null)throw Error(r(160));c_(x,C,f),an=null,ai=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)d_(n,t,a),n=n.sibling}var Xi=null;function d_(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}Zn(n,t,a),Kn(t),c&4&&(_r(3,t,t.return),Al(3,t),_r(5,t,t.return));break;case 1:Zn(n,t,a),Kn(t),c&512&&(ke||o===null||Pn(o,o.return)),c&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Xi,Zn(n,t,a),Kn(t),c&512&&(ke||o===null||Pn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=Z_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[de]||o[nt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),zn(o,n,a),o[nt]=t,Ot(o),n=o;break t;case"link":if(f=xx("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}o=c.createElement(n),zn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=xx("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}o=c.createElement(n),zn(o,n,a),c.head.appendChild(o);break;default:throw Error(r(468,n))}o[nt]=t,Ot(o),n=o}t.stateNode=n}else Rn||fp(f,t.type,t.stateNode);else t.stateNode=_x(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||ke||n.parentNode.removeChild(n)):c.count--,a===null?Rn||fp(f,t.type,t.stateNode):_x(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gh(t,t.memoizedProps,o.memoizedProps);break;case 27:Zn(n,t,a),Kn(t),c&512&&(ke||o===null||Pn(o,o.return)),o!==null&&c&4&&gh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=fa,fa=!1,Zn(n,t,a),fa=f,Kn(t),c&512&&(ke||o===null||Pn(o,o.return)),t.flags&32){n=t.stateNode;try{Ls(n,""),ae=!0}catch(ct){Ze(t,t.return,ct)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,gh(t,n,o!==null?o.memoizedProps:n)),c&1024&&(Eh=!0);break;case 6:if(Zn(n,t,a),Kn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ae=!0}catch(ct){Ze(t,t.return,ct)}}break;case 3:if(ae=!1,Ou=null,f=Xi,Xi=Il(n.containerInfo),Zn(n,t,a),Xi=f,Kn(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{vo(n.containerInfo)}catch(ct){Ze(t,t.return,ct)}Eh&&(Eh=!1,h_(t)),ae=!1;break;case 4:c=fa,fa=Rn,o=Hi(),f=Xi,Xi=Il(t.stateNode.containerInfo),Zn(n,t,a),Kn(t),Xi=f,ae&&wl&&(vu=!0),ae=o,fa=c;break;case 12:Zn(n,t,a),Kn(t);break;case 31:Zn(n,t,a),Kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 13:Zn(n,t,a),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Mu=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var C=Rn,F=ke,J=fa;Rn=C||f,fa=J||f,ke=F||x,Zn(n,t,a),ke=F,fa=J,Rn=C,Kn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||Rn||ke||(n=x||ke,a=Rn,o=ke,Rn=f||Rn,ke=n,xr(t,2),Rn=a,ke=o),!f&&fa||Ah(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,xu(t,a))));break;case 19:Zn(n,t,a),Kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 30:c&512&&(ke||o===null||Pn(o,o.return)),c=Hi(),f=wl,x=(a&335544064)===a,C=t.memoizedProps,wl=x&&Ua(C.default,C.update)!=="none",Zn(n,t,a),Kn(t),x&&o!==null&&ae&&(t.flags|=4),wl=f,ae=c;break;case 21:break;case 7:c&512&&(ke||o===null||Pn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Zn(n,t,a),Kn(t)}}function Kn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Qv(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(ph(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(hh(c))break;c=c.return}var x=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var C=a.stateNode,F=vh(t);hu(t,F,C,x);break;case 5:var J=a.stateNode;a.flags&32&&(Ls(J,""),a.flags&=-33);var ct=vh(t);hu(t,ct,J,x);break;case 3:case 4:var _t=a.stateNode.containerInfo,W=vh(t);_h(t,W,_t,x);break;default:throw Error(r(161))}}catch(st){Ze(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function h_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;h_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,go=!0,n.reset(),go=!1),t=t.sibling}}function Js(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)p_(n,t),n=n.sibling;else a_(n)}function p_(t,n){var a=t.alternate;if(a===null)xh(t,!1);else switch(t.tag){case 3:if(Th=da=!1,t_(),Js(n,t),!da&&!vu){if(t=ca,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];ex(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}ca=null;break;case 5:Js(n,t);break;case 4:o=da,da=!1,Js(n,t),da&&(vu=!0),da=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xh(t,!1):Js(n,t));break;case 30:o=da,c=t_(),da=!1,Js(n,t),da&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=Na(f,x),x=Na(a.memoizedProps,x);var C=Ua(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ii=0,n=bh(t,a,n,x,C,f,!0),ii!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(ro(t,t.memoizedProps.onUpdate),ca=c):c!==null&&(c.push.apply(c,ca),ca=c),da=(t.flags&32)!==0?!0:o;break;default:Js(n,t)}}function ha(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)s_(t,n.alternate,n),n=n.sibling}function xr(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:_r(4,a,a.return),xr(a,o);break;case 1:Pn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Zv(a,a.return,c),xr(a,o);break;case 27:(o&2)!==0&&hx(a.stateNode,a.type,a.memoizedProps);case 5:Pn(a,a.return),a.tag!==5&&a.tag!==27||Cl(a),xr(a,o);break;case 6:Cl(a);break;case 26:Pn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||ke||c.parentNode.removeChild(c),xr(a,o);break;case 22:a.memoizedState===null&&xr(a,o);break;case 30:Pn(a,a.return),xr(a,o);break;case 7:Pn(a,a.return);default:xr(a,o)}t=t.sibling}}function qi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,x=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:qi(c,f,a),Al(4,f);break;case 1:if(qi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ct){Ze(o,o.return,ct)}if(o=f,c=o.updateQueue,c!==null){var F=o.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)zg(J[c],F)}catch(ct){Ze(o,o.return,ct)}}C&&x&64&&jv(f),la(f,f.return);break;case 27:(a&2)!==0&&Jv(f);case 5:f.tag!==5&&f.tag!==27||Kv(f),qi(c,f,a),C&&o===null&&x&4&&mh(f),la(f,f.return);break;case 6:Kv(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||Rn||fp(Il(F.ownerDocument),f.type,F),qi(c,f,a),C&&o===null&&x&4&&mh(f),la(f,f.return);break;case 12:qi(c,f,a);break;case 31:qi(c,f,a),C&&x&4&&u_(c,f);break;case 13:qi(c,f,a),C&&x&4&&f_(c,f);break;case 22:f.memoizedState===null&&qi(c,f,a),la(f,f.return);break;case 30:qi(c,f,a),la(f,f.return);break;case 7:la(f,f.return);default:qi(c,f,a)}n=n.sibling}}function wh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&hl(a))}function Rh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&hl(t))}function Ni(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)m_(t,n,a,o),n=n.sibling;else c&&i_(n)}function m_(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&gu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,o),f&2048&&Al(9,n);break;case 1:Ni(t,n,a,o);break;case 3:Ni(t,n,a,o),c&&Th&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&hl(f)));break;case 12:if(f&2048){Ni(t,n,a,o),f=n.stateNode;try{var x=n.memoizedProps,C=x.id,F=x.onPostCommit;typeof F=="function"&&F(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Ze(n,n.return,J)}}else Ni(t,n,a,o);break;case 31:Ni(t,n,a,o);break;case 13:Ni(t,n,a,o);break;case 23:break;case 22:x=n.stateNode,C=n.alternate,n.memoizedState!==null?(c&&C!==null&&C.memoizedState===null&&gu(C),x._visibility&2?Ni(t,n,a,o):Rl(t,n)):(c&&C!==null&&C.memoizedState!==null&&gu(n),x._visibility&2?Ni(t,n,a,o):(x._visibility|=2,$s(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&wh(C,n);break;case 24:Ni(t,n,a,o),f&2048&&Rh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ua(f.child,!0),ua(n.child,!0))),Ni(t,n,a,o);break;default:Ni(t,n,a,o)}}function $s(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,C=a,F=o,J=x.flags;switch(x.tag){case 0:case 11:case 15:$s(f,x,C,F,c),Al(8,x);break;case 23:break;case 22:var ct=x.stateNode;x.memoizedState!==null?ct._visibility&2?$s(f,x,C,F,c):Rl(f,x):(ct._visibility|=2,$s(f,x,C,F,c)),c&&J&2048&&wh(x.alternate,x);break;case 24:$s(f,x,C,F,c),c&&J&2048&&Rh(x.alternate,x);break;default:$s(f,x,C,F,c)}n=n.sibling}}function Rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:Rl(a,o),c&2048&&wh(o.alternate,o);break;case 24:Rl(a,o),c&2048&&Rh(o.alternate,o);break;default:Rl(a,o)}n=n.sibling}}var ls=8192;function cs(t,n,a){if(t.subtreeFlags&ls)for(t=t.child;t!==null;)g_(t,n,a),t=t.sibling}function g_(t,n,a){switch(t.tag){case 26:cs(t,n,a),t.flags&ls&&(t.memoizedState!==null?V1(a,Xi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&bx(a,t)));break;case 5:cs(t,n,a),t.flags&ls&&(t=t.stateNode,(n&335544128)===n&&bx(a,t));break;case 3:case 4:var o=Xi;Xi=Il(t.stateNode.containerInfo),cs(t,n,a),Xi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=ls,ls=16777216,cs(t,n,a),ls=o):cs(t,n,a));break;case 30:if((t.flags&ls)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,mi===null&&(mi=new Map),mi.set(o,c)}cs(t,n,a);break;default:cs(t,n,a)}}function v_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Dl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Dn=o,x_(o,t)}v_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)__(t),t=t.sibling}function __(t){switch(t.tag){case 0:case 11:case 15:Dl(t),t.flags&2048&&_r(9,t,t.return);break;case 3:Dl(t);break;case 12:Dl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Su(t)):Dl(t);break;default:Dl(t)}}function Su(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Dn=o,x_(o,t)}v_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:_r(8,n,n.return),Su(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Su(n));break;default:Su(n)}t=t.sibling}}function x_(t,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:_r(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:hl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Dn=o;else t:for(a=t;Dn!==null;){o=Dn;var c=o.sibling,f=o.return;if(l_(o),o===a){Dn=null;break t}if(c!==null){c.return=f,Dn=c;break t}Dn=f}}}var Ib={getCacheForType:function(t){var n=Un(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(mn).controller.signal}},Fb=typeof WeakMap=="function"?WeakMap:Map,Ge=0,tn=null,Ee=null,Ce=0,je=0,gi=null,Sr=!1,to=!1,Dh=!1,Ga=0,cn=0,yr=0,us=0,yu=0,vi=0,eo=0,Nl=null,ri=null,Nh=!1,Mu=0,S_=0,bu=1/0,Eu=null,Mr=null,on=0,Yi=null,fs=null,pa=0,Uh=0,Lh=null,y_=null,no=null,io=null,ao=null,Ul=0,Tu=null;function _i(){return(Ge&2)!==0&&Ce!==0?Ce&-Ce:St.T!==null?kh():$()}function M_(){if(vi===0)if((Ce&536870912)===0||ye){var t=Ei;Ei<<=1,(Ei&3932160)===0&&(Ei=262144),vi=t}else vi=536870912;return t=Ln.current,t!==null&&(t.flags|=32),vi}function ro(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=nx(Na(t.memoizedProps,a))),io===null&&(io=[]),io.push(n.bind(null,o))}}function si(t,n,a){(t===tn&&(je===2||je===9)||t.cancelPendingCommit!==null)&&(so(t,0),br(t,Ce,vi,!1)),qr(t,a),((Ge&2)===0||t!==tn)&&(t===tn&&((Ge&2)===0&&(us|=a),cn===4&&br(t,Ce,vi,!1)),ma(t))}function b_(t,n,a){if((Ge&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ia(t,n),c=o?Gb(t,n):Ph(t,n,!0),f=o;do{if(c===0){to&&!o&&br(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Bb(a)){c=Ph(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var C=t;c=Nl;var F=C.current.memoizedState.isDehydrated;if(F&&(so(C,x).flags|=256),x=Ph(C,x,!1),x!==2&&x!==6){if(Dh&&!F){C.errorRecoveryDisabledLanes|=f,us|=f,c=4;break t}f=ri,ri=c,f!==null&&(ri===null?ri=f:ri.push.apply(ri,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){so(t,0),br(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:br(o,n,vi,!Sr);break t;case 2:ri=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Mu+300-q(),10<c)){if(br(o,n,vi,!Sr),Xr(o,0,!0)!==0)break t;pa=n,o.timeoutHandle=tp(E_.bind(null,o,a,ri,Eu,Nh,n,vi,us,eo,Sr,f,"Throttled",-0,0),c);break t}E_(o,a,ri,Eu,Nh,n,vi,us,eo,Sr,f,null,-0,0)}}break}while(!0);ma(t)}function E_(t,n,a,o,c,f,x,C,F,J,ct,_t,W,st){t.timeoutHandle=-1;var Lt=n.subtreeFlags,Kt=(f&335544064)===f;if(_t=null,(Kt||Lt&8192||(Lt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ra},mi=null,g_(n,f,_t),Kt&&(Lt=_t,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=Hl.bind(Lt),Kt.finished.then(Lt,Lt))),Lt=(f&62914560)===f?Mu-q():(f&4194048)===f?S_-q():0,Lt=k1(_t,Lt),Lt!==null)){pa=f,t.cancelPendingCommit=Lt(U_.bind(null,t,n,f,a,o,c,x,C,F,J,ct,_t,null,W,st)),br(t,f,x,!J);return}U_(t,n,f,a,o,c,x,C,F,J,ct,_t)}function Bb(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!hi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function br(t,n,a,o){n=$o(t,n),n&=~yu,n&=~us,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-Bn(c),x=1<<f;o[f]=-1,c&=~x}a!==0&&bc(t,a,n)}function Au(){return(Ge&6)===0?(Ll(0),!1):!0}function Oh(){if(Ee!==null){if(je===0)var t=Ee.return;else t=Ee,Pa=Jr=null,Vd(t),Ys=null,gl=0,t=Ee;for(;t!==null;)Wv(t.alternate,t),t=t.return;Ee=null}}function so(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,c1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),pa=0,Oh(),tn=t,Ee=a=La(t.current,null),Ce=n,je=0,gi=null,Sr=!1,to=ia(t,n),Dh=!1,eo=vi=yu=us=yr=cn=0,ri=Nl=null,Nh=!1,Ga=$o(t,n),Oc(),a}function T_(t,n){he=null,St.H=ru,n===qs||n===qc?(n=Ug(),je=3):n===Rd?(n=Ug(),je=4):je=n===ih?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,gi=n,Ee===null&&(cn=1,su(t,Ci(n,t.current)))}function A_(){var t=Ln.current;return t===null?!0:(Ce&4194048)===Ce?Gn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Gn:!1}function C_(){var t=St.H;return St.H=ru,t===null?ru:t}function w_(){var t=St.A;return St.A=Ib,t}function Cu(){cn=4,Sr||(Ce&4194048)!==Ce&&Ln.current!==null||(to=!0),(yr&134217727)===0&&(us&134217727)===0||tn===null||br(tn,Ce,vi,!1)}function Ph(t,n,a){var o=Ge;Ge|=2;var c=C_(),f=w_();(tn!==t||Ce!==n)&&(Eu=null,so(t,n)),n=!1;var x=cn;t:do try{if(je!==0&&Ee!==null){var C=Ee,F=gi;switch(je){case 8:Oh(),x=6;break t;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var J=je;if(je=0,gi=null,oo(t,C,F,J),a&&to){x=0;break t}break;default:J=je,je=0,gi=null,oo(t,C,F,J)}}Hb(),x=cn;break}catch(ct){T_(t,ct)}while(!0);return n&&t.shellSuspendCounter++,Pa=Jr=null,Ge=o,St.H=c,St.A=f,Ee===null&&(tn=null,Ce=0,Oc()),x}function Hb(){for(;Ee!==null;)R_(Ee)}function Gb(t,n){var a=Ge;Ge|=2;var o=C_(),c=w_();tn!==t||Ce!==n?(Eu=null,bu=q()+500,so(t,n)):to=ia(t,n);t:do try{if(je!==0&&Ee!==null){n=Ee;var f=gi;e:switch(je){case 1:je=0,gi=null,oo(t,n,f,1);break;case 2:case 9:if(Dg(f)){je=0,gi=null,D_(n);break}n=function(){je!==2&&je!==9||tn!==t||(je=7),ma(t)},f.then(n,n);break t;case 3:je=7;break t;case 4:je=5;break t;case 7:Dg(f)?(je=0,gi=null,D_(n)):(je=0,gi=null,oo(t,n,f,7));break;case 5:var x=null;switch(Ee.tag){case 26:x=Ee.memoizedState;case 5:case 27:var C=Ee;if(x?yx(x):C.stateNode.complete){je=0,gi=null;var F=C.sibling;if(F!==null)Ee=F;else{var J=C.return;J!==null?(Ee=J,wu(J)):Ee=null}break e}}je=0,gi=null,oo(t,n,f,5);break;case 6:je=0,gi=null,oo(t,n,f,6);break;case 8:Oh(),cn=6;break t;default:throw Error(r(462))}}Vb();break}catch(ct){T_(t,ct)}while(!0);return Pa=Jr=null,St.H=o,St.A=c,Ge=a,Ee!==null?0:(tn=null,Ce=0,Oc(),cn)}function Vb(){for(;Ee!==null&&!kt();)R_(Ee)}function R_(t){var n=qv(t.alternate,t,Ga);t.memoizedProps=t.pendingProps,n===null?wu(t):Ee=n}function D_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Fv(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Fv(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:Vd(n);var o=n;o===wn&&(ye?(Hc(o),o.tag===5&&o.stateNode!=null&&(en=o.stateNode)):(Hc(o),ye=!0));default:Wv(a,n),n=Ee=xg(n,Ga),n=qv(a,n,Ga)}t.memoizedProps=t.pendingProps,n===null?wu(t):Ee=n}function oo(t,n,a,o){Pa=Jr=null,Vd(n),Ys=null,gl=0;var c=n.return;try{if(Rb(t,c,n,a,Ce)){cn=1,su(t,Ci(a,t.current)),Ee=null;return}}catch(f){if(c!==null)throw Ee=c,f;cn=1,su(t,Ci(a,t.current)),Ee=null;return}n.flags&32768?(ye||o===1?t=!0:to||(Ce&536870912)!==0?t=!1:(Sr=t=!0,(o===2||o===9||o===3||o===6)&&(o=Ln.current,o!==null&&o.tag===13&&(o.flags|=16384))),N_(n,t)):wu(n)}function wu(t){var n=t;do{if((n.flags&32768)!==0){N_(n,Sr);return}t=n.return;var a=Lb(n.alternate,n,Ga);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);cn===0&&(cn=5)}function N_(t,n){do{var a=Ob(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);cn=6,Ee=null}function U_(t,n,a,o,c,f,x,C,F,J,ct,_t){t.cancelPendingCommit=null;do Ru();while(on!==0);if((Ge&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===tn&&(Ee=tn=null,Ce=0),fs=n,Yi=t,pa=a,Lh=c,y_=o,kb(t,n,a,x,C,F,_t)}}function kb(t,n,a,o,c,f,x){var C=n.lanes|n.childLanes;if(Uh=C,C|=gd,Wf(t,a,C,o,c,f),io=null,(a&335544064)===a?(ao=vb(t),o=10262):(ao=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,Zb(Et,function(){return Bh(),null})):(t.callbackNode=null,t.callbackPriority=0),pu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null,c=It.p,It.p=2,f=Ge,Ge|=4;try{Pb(t,n,a)}finally{Ge=f,It.p=c,St.T=o}}on=1,pu?no=m1(x,t.containerInfo,ao,zh,Ih,qb,Fh,Bh,Xb):(zh(),Ih(),Fh())}function Xb(t){if(on!==0){var n=Yi.onRecoverableError;n(t,{componentStack:null})}}function qb(){on===3&&(on=0,p_(fs,Yi),on=4)}function zh(){if(on===1){on=0;var t=Yi,n=fs,a=pa,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null;var c=It.p;It.p=2;var f=Ge;Ge|=4;try{wl=vu=!1,d_(n,t,a),a=Qh;var x=cg(t.containerInfo),C=a.focusedElem,F=a.selectionRange;if(x!==C&&C&&C.ownerDocument&&lg(C.ownerDocument.documentElement,C)){if(F!==null&&fd(C)){var J=F.start,ct=F.end;if(ct===void 0&&(ct=J),"selectionStart"in C)C.selectionStart=J,C.selectionEnd=Math.min(ct,C.value.length);else{var _t=C.ownerDocument||document,W=_t&&_t.defaultView||window;if(W.getSelection){var st=W.getSelection(),Lt=C.textContent.length,Kt=Math.min(F.start,Lt),pe=F.end===void 0?Kt:Math.min(F.end,Lt);!st.extend&&Kt>pe&&(x=pe,pe=Kt,Kt=x);var Q=og(C,Kt),k=og(C,pe);if(Q&&k&&(st.rangeCount!==1||st.anchorNode!==Q.node||st.anchorOffset!==Q.offset||st.focusNode!==k.node||st.focusOffset!==k.offset)){var at=_t.createRange();at.setStart(Q.node,Q.offset),st.removeAllRanges(),Kt>pe?(st.addRange(at),st.extend(k.node,k.offset)):(at.setEnd(k.node,k.offset),st.addRange(at))}}}}for(_t=[],st=C;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<_t.length;C++){var vt=_t[C];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}go=!!Kh,Qh=Kh=null}finally{Ge=f,It.p=c,St.T=o}}t.current=n,on=2}}function Ih(){if(on===2){on=0;var t=Yi,n=fs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var o=It.p;It.p=2;var c=Ge;Ge|=4;try{s_(t,n.alternate,n)}finally{Ge=c,It.p=o,St.T=a}}on=3}}function Fh(){if(on===4||on===3){on=0;var t=no;no=null,me();var n=Yi,a=fs,o=pa,c=y_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?on=5:(on=0,fs=Yi=null,L_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Mr=null),R(o),a=a.stateNode,rn&&typeof rn.onCommitFiberRoot=="function")try{rn.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=St.T,f=It.p,It.p=2,St.T=null;try{for(var x=n.onRecoverableError,C=0;C<c.length;C++){var F=c[C];x(F.value,{componentStack:F.stack})}}finally{St.T=a,It.p=f}}if(c=io,x=ao,ao=null,c!==null&&(io=null,x===null&&(x=[]),t!==null))for(F=0;F<c.length;F++)a=(0,c[F])(x),a!==void 0&&t.finished.finally(a);(pa&3)!==0&&Ru(),ma(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Tu?Ul++:(Ul=0,Tu=n):(Ul=0,Tu=null),Ll(0)}}function L_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,hl(n)))}function Ru(){return no!==null&&(no.skipTransition(),no=null),zh(),Ih(),Fh(),Bh()}function Bh(){if(on!==5)return!1;var t=Yi,n=Uh;Uh=0;var a=R(pa),o=St.T,c=It.p;try{It.p=32>a?32:a,St.T=null,a=Lh,Lh=null;var f=Yi,x=pa;if(on=0,fs=Yi=null,pa=0,(Ge&6)!==0)throw Error(r(331));var C=Ge;if(Ge|=4,__(f.current),m_(f,f.current,x,a),Ge=C,Ll(0,!1),rn&&typeof rn.onPostCommitFiberRoot=="function")try{rn.onPostCommitFiberRoot(De,f)}catch{}return!0}finally{It.p=c,St.T=o,L_(t,n)}}function O_(t,n,a){n=Ci(a,n),n=nh(t.stateNode,n,2),t=pr(t,n,2),t!==null&&(qr(t,2),ma(t))}function Ze(t,n,a){if(t.tag===3)O_(t,t,a);else for(;n!==null;){if(n.tag===3){O_(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Mr===null||!Mr.has(o))){t=Ci(a,t),a=Dv(2),o=pr(n,a,2),o!==null&&(Nv(a,o,n,t),qr(o,2),ma(o));break}}n=n.return}}function Hh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Fb;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Dh=!0,c.add(a),t=Yb.bind(null,t,n,a),n.then(t,t))}function Yb(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(Ce&a)===a&&((cn===4||cn===3&&(Ce&62914560)===Ce&&300>q()-Mu)&&(Ge&2)===0?so(t,0):yu|=a,eo===Ce&&(eo=0)),ma(t)}function P_(t,n){n===0&&(n=tl()),t=Zr(t,n),t!==null&&(qr(t,n),ma(t))}function Wb(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),P_(t,a)}function jb(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),P_(t,a)}function Zb(t,n){return Yt(t,n)}var lo=null,co=null,Gh=!1,Du=!1,Vh=!1,Er=0;function ma(t){t!==co&&t.next===null&&(co===null?lo=co=t:co=co.next=t),Du=!0,Gh||(Gh=!0,Qb())}function Ll(t,n){if(!Vh&&Du){Vh=!0;do for(var a=!1,o=lo;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var x=o.suspendedLanes,C=o.pingedLanes;f=(1<<31-Bn(42|t)+1)-1,f&=c&~(x&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,B_(o,f))}else f=Ce,f=Xr(o,o===tn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||ia(o,f)||(a=!0,B_(o,f));o=o.next}while(a);Vh=!1}}function Kb(){z_()}function z_(){Du=Gh=!1;var t=0;Er!==0&&l1()&&(t=Er);for(var n=q(),a=null,o=lo;o!==null;){var c=o.next,f=I_(o,n);f===0?(o.next=null,a===null?lo=c:a.next=c,c===null&&(co=a)):(a=o,(t!==0||(f&3)!==0)&&(Du=!0)),o=c}on!==0&&on!==5||Ll(t),Er!==0&&(Er=0)}function I_(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Bn(f),C=1<<x,F=c[x];F===-1?((C&a)===0||(C&o)!==0)&&(c[x]=Ds(C,n)):F<=n&&(t.expiredLanes|=C),f&=~C}if(n=tn,a=Ce,a=Xr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(je===2||je===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&jt(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ia(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&jt(o),R(a)){case 2:case 8:a=Xt;break;case 32:a=Et;break;case 268435456:a=Zt;break;default:a=Et}return o=F_.bind(null,t),a=Yt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&jt(o),t.callbackPriority=2,t.callbackNode=null,2}function F_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ru()&&t.callbackNode!==a)return null;var o=Ce;return o=Xr(t,t===tn?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(b_(t,o,n),I_(t,q()),t.callbackNode!=null&&t.callbackNode===a?F_.bind(null,t):null)}function B_(t,n){if(Ru())return null;b_(t,n,!0)}function Qb(){u1(function(){(Ge&6)!==0?Yt(wt,Kb):z_()})}function kh(){if(Er===0){var t=es;t===0&&(t=kr,kr<<=1,(kr&261888)===0&&(kr=256)),Er=t}return Er}function H_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ac(t)}function Jb(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=H_((c[Rt]||null).action),x=o.submitter;x&&(n=(n=x[Rt]||null)?H_(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var C=new Dc("action","action",null,o,c);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Er!==0){var F=new FormData(c,x);Qd(a,{pending:!0,data:F,method:c.method,action:f},null,F)}}else typeof f=="function"&&(C.preventDefault(),F=new FormData(c,x),Qd(a,{pending:!0,data:F,method:c.method,action:f},f,F))},currentTarget:c}]})}}for(var Xh=0;Xh<md.length;Xh++){var qh=md[Xh],$b=qh.toLowerCase(),t1=qh[0].toUpperCase()+qh.slice(1);Vi($b,"on"+t1)}Vi(dg,"onAnimationEnd"),Vi(hg,"onAnimationIteration"),Vi(pg,"onAnimationStart"),Vi("dblclick","onDoubleClick"),Vi("focusin","onFocus"),Vi("focusout","onBlur"),Vi(cb,"onTransitionRun"),Vi(ub,"onTransitionStart"),Vi(fb,"onTransitionCancel"),Vi(mg,"onTransitionEnd"),ei("onMouseEnter",["mouseout","mouseover"]),ei("onMouseLeave",["mouseout","mouseover"]),ei("onPointerEnter",["pointerout","pointerover"]),ei("onPointerLeave",["pointerout","pointerover"]),Cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),e1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ol));function G_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var C=o[x],F=C.instance,J=C.currentTarget;if(C=C.listener,F!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=J;try{f(c)}catch(ct){Lc(ct)}c.currentTarget=null,f=F}else for(x=0;x<o.length;x++){if(C=o[x],F=C.instance,J=C.currentTarget,C=C.listener,F!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=J;try{f(c)}catch(ct){Lc(ct)}c.currentTarget=null,f=F}}}}function Te(t,n){var a=n[Pt];a===void 0&&(a=n[Pt]=new Set);var o=t+"__bubble";a.has(o)||(V_(n,t,2,!1),a.add(o))}function Yh(t,n,a){var o=0;n&&(o|=4),V_(a,t,o,n)}var Nu="_reactListening"+Math.random().toString(36).slice(2);function Wh(t){if(!t[Nu]){t[Nu]=!0,Ne.forEach(function(a){a!=="selectionchange"&&(e1.has(a)||Yh(a,!1,t),Yh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Nu]||(n[Nu]=!0,Yh("selectionchange",!1,n))}}function V_(t,n,a,o){switch(Nx(n)){case 2:var c=W1;break;case 8:c=j1;break;default:c=hp}a=c.bind(null,n,a,t),c=void 0,!ed||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function jh(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var C=o.stateNode.containerInfo;if(C===c)break;if(x===4)for(x=o.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;C!==null;){if(x=Ye(C),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){o=f=x;continue t}C=C.parentNode}}o=o.return}V0(function(){var J=f,ct=$f(a),_t=[];t:{var W=gg.get(t);if(W!==void 0){var st=Dc,Lt=t;switch(t){case"keypress":if(wc(a)===0)break t;case"keydown":case"keyup":st=BM;break;case"focusin":Lt="focus",st=rd;break;case"focusout":Lt="blur",st=rd;break;case"beforeblur":case"afterblur":st=rd;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=q0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=CM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=XM;break;case dg:case hg:case pg:st=DM;break;case mg:st=YM;break;case"scroll":case"scrollend":st=TM;break;case"wheel":st=jM;break;case"copy":case"cut":case"paste":st=UM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=W0;break;case"submit":st=VM;break;case"toggle":case"beforetoggle":st=KM}var Kt=(n&4)!==0,pe=!Kt&&(t==="scroll"||t==="scrollend"),Q=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var k=J,at;k!==null;){var vt=k;if(at=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||at===null||Q===null||(vt=nl(k,Q),vt!=null&&Kt.push(Pl(k,vt,at))),pe)break;k=k.return}0<Kt.length&&(W=new st(W,Lt,null,a,ct),_t.push({event:W,listeners:Kt}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",st&&a!==Jf&&(Lt=a.relatedTarget||a.fromElement)&&(Ye(Lt)||Lt[Ft]))break t;(W||st)&&(Lt=ct.window===ct?ct:(st=ct.ownerDocument)?st.defaultView||st.parentWindow:window,W?(st=a.relatedTarget||a.toElement,W=J,st=st?Ye(st):null,st!==null&&(pe=u(st),Kt=st.tag,st!==pe||Kt!==5&&Kt!==27&&Kt!==6)&&(st=null)):(W=null,st=J),W!==st&&(Kt=q0,vt="onMouseLeave",Q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=W0,vt="onPointerLeave",Q="onPointerEnter",k="pointer"),pe=W==null?Lt:Le(W),at=st==null?Lt:Le(st),Lt=new Kt(vt,k+"leave",W,a,ct),Lt.target=pe,Lt.relatedTarget=at,vt=null,Ye(ct)===J&&(Kt=new Kt(Q,k+"enter",st,a,ct),Kt.target=at,Kt.relatedTarget=pe,vt=Kt),pe=vt,Kt=W&&st?I(W,st,n1):null,W!==null&&k_(_t,Lt,W,Kt,!1),st!==null&&pe!==null&&k_(_t,pe,st,Kt,!0)))}t:{if(W=J?Le(J):window,st=W.nodeName&&W.nodeName.toLowerCase(),st==="select"||st==="input"&&W.type==="file")var qt=eg;else if($0(W))if(ng)qt=sb;else{qt=ab;var we=ib}else st=W.nodeName,!st||st.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?J&&Qf(J.elementType)&&(qt=eg):qt=rb;if(qt&&(qt=qt(t,J))){tg(_t,qt,a,ct);break t}we&&we(t,W,J)}switch(we=J?Le(J):window,t){case"focusin":($0(we)||we.contentEditable==="true")&&(Is=we,dd=J,ul=null);break;case"focusout":ul=dd=Is=null;break;case"mousedown":hd=!0;break;case"contextmenu":case"mouseup":case"dragend":hd=!1,ug(_t,a,ct);break;case"selectionchange":if(lb)break;case"keydown":case"keyup":ug(_t,a,ct)}var ne;if(od)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else zs?Q0(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(j0&&a.locale!=="ko"&&(zs||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&zs&&(ne=k0()):(rr=ct,nd="value"in rr?rr.value:rr.textContent,zs=!0)),we=Uu(J,oe),0<we.length&&(oe=new Y0(oe,t,null,a,ct),_t.push({event:oe,listeners:we}),ne?oe.data=ne:(ne=J0(a),ne!==null&&(oe.data=ne)))),(ne=JM?$M(t,a):tb(t,a))&&(oe=Uu(J,"onBeforeInput"),0<oe.length&&(we=new Y0("onBeforeInput","beforeinput",null,a,ct),_t.push({event:we,listeners:oe}),we.data=ne)),Jb(_t,t,J,a,ct)}G_(_t,n)})}function Pl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Uu(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=nl(t,a),c!=null&&o.unshift(Pl(t,c,f)),c=nl(t,n),c!=null&&o.push(Pl(t,c,f))),t.tag===3)return o;t=t.return}return[]}function n1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function k_(t,n,a,o,c){for(var f=n._reactName,x=[];a!==null&&a!==o;){var C=a,F=C.alternate,J=C.stateNode;if(C=C.tag,F!==null&&F===o)break;C!==5&&C!==26&&C!==27||J===null||(F=J,c?(J=nl(a,f),J!=null&&x.unshift(Pl(a,J,F))):c||(J=nl(a,f),J!=null&&x.push(Pl(a,J,F)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var i1=/\r\n?/g,a1=/\u0000|\uFFFD/g;function X_(t){return(typeof t=="string"?t:""+t).replace(i1,`
`).replace(a1,"")}function q_(t,n){return n=X_(n),X_(t)===n}function Ke(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Ls(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Ls(t,""+o);else return;break;case"className":Yr(t,"class",o);break;case"tabIndex":Yr(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Yr(t,a,o);break;case"style":H0(t,o,f);return;case"data":if(n!=="object"){Yr(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ac(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ke(t,n,"name",c.name,c,null),Ke(t,n,"formEncType",c.formEncType,c,null),Ke(t,n,"formMethod",c.formMethod,c,null),Ke(t,n,"formTarget",c.formTarget,c,null)):(Ke(t,n,"encType",c.encType,c,null),Ke(t,n,"method",c.method,c,null),Ke(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ac(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=ra);return;case"onScroll":o!=null&&Te("scroll",t);return;case"onScrollEnd":o!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Ac(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Gi(t,"popover",o);break;case"xlinkActuate":Ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ra(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ra(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ra(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ra(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Gi(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=bM.get(a)||a,Gi(t,a,o);else return}ae=!0}function Zh(t,n,a,o,c,f){switch(a){case"style":H0(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")Ls(t,o);else if(typeof o=="number"||typeof o=="bigint")Ls(t,""+o);else return;break;case"onScroll":o!=null&&Te("scroll",t);return;case"onScrollEnd":o!=null&&Te("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ra);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ti.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Rt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break t}ae=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Gi(t,a,o)}return}ae=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ke(t,n,f,x,a,null)}}c&&Ke(t,n,"srcSet",a.srcSet,a,null),o&&Ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var C=f=x=c=null,F=null,J=null;for(o in a)if(a.hasOwnProperty(o)){var ct=a[o];if(ct!=null)switch(o){case"name":c=ct;break;case"type":x=ct;break;case"checked":F=ct;break;case"defaultChecked":J=ct;break;case"value":f=ct;break;case"defaultValue":C=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:Ke(t,n,o,ct,a,null)}}z0(t,f,C,F,J,x,c,!1);return;case"select":Te("invalid",t),o=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(C=a[c],C!=null))switch(c){case"value":f=C;break;case"defaultValue":x=C;break;case"multiple":o=C;default:Ke(t,n,c,C,a,null)}n=f,a=x,t.multiple=!!o,n!=null?Us(t,!!o,n,!1):a!=null&&Us(t,!!o,a,!0);return;case"textarea":Te("invalid",t),f=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(C=a[x],C!=null))switch(x){case"value":o=C;break;case"defaultValue":c=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(91));break;default:Ke(t,n,x,C,a,null)}F0(t,o,c,f);return;case"option":for(F in a)a.hasOwnProperty(F)&&(o=a[F],o!=null)&&(F==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":Ke(t,n,F,o,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(o=0;o<Ol.length;o++)Te(Ol[o],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(o=a[J],o!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ke(t,n,J,o,a,null)}return;default:if(Qf(n)){for(ct in a)a.hasOwnProperty(ct)&&(o=a[ct],o!==void 0&&Zh(t,n,ct,o,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(o=a[C],o!=null&&Ke(t,n,C,o,a,null))}var r1={};function s1(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,C=null,F=null,J=null,ct=null;for(st in a){var _t=a[st];if(a.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(st)||Ke(t,n,st,null,o,_t)}}for(var W in o){var st=o[W];if(_t=a[W],o.hasOwnProperty(W)&&(st!=null||_t!=null))switch(W){case"type":st!==_t&&(ae=!0),f=st;break;case"name":st!==_t&&(ae=!0),c=st;break;case"checked":st!==_t&&(ae=!0),J=st;break;case"defaultChecked":st!==_t&&(ae=!0),ct=st;break;case"value":st!==_t&&(ae=!0),x=st;break;case"defaultValue":st!==_t&&(ae=!0),C=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:st!==_t&&Ke(t,n,W,st,o,_t)}}Zf(t,x,C,F,J,ct,f,c);return;case"select":st=x=C=W=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":st=F;default:o.hasOwnProperty(f)||Ke(t,n,f,null,o,F)}for(c in o)if(f=o[c],F=a[c],o.hasOwnProperty(c)&&(f!=null||F!=null))switch(c){case"value":f!==F&&(ae=!0),W=f;break;case"defaultValue":f!==F&&(ae=!0),C=f;break;case"multiple":f!==F&&(ae=!0),x=f;default:f!==F&&Ke(t,n,c,f,o,F)}n=C,a=x,o=st,W!=null?Us(t,!!a,W,!1):!!o!=!!a&&(n!=null?Us(t,!!a,n,!0):Us(t,!!a,a?[]:"",!1));return;case"textarea":st=W=null;for(C in a)if(c=a[C],a.hasOwnProperty(C)&&c!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ke(t,n,C,null,o,c)}for(x in o)if(c=o[x],f=a[x],o.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(ae=!0),W=c;break;case"defaultValue":c!==f&&(ae=!0),st=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Ke(t,n,x,c,o,f)}I0(t,W,st);return;case"option":for(var Lt in a)W=a[Lt],a.hasOwnProperty(Lt)&&W!=null&&!o.hasOwnProperty(Lt)&&(Lt==="selected"?t.selected=!1:Ke(t,n,Lt,null,o,W));for(F in o)W=o[F],st=a[F],o.hasOwnProperty(F)&&W!==st&&(W!=null||st!=null)&&(F==="selected"?(W!==st&&(ae=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Ke(t,n,F,W,o,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)W=a[Kt],a.hasOwnProperty(Kt)&&W!=null&&!o.hasOwnProperty(Kt)&&Ke(t,n,Kt,null,o,W);for(J in o)if(W=o[J],st=a[J],o.hasOwnProperty(J)&&W!==st&&(W!=null||st!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:Ke(t,n,J,W,o,st)}return;default:if(Qf(n)){for(var pe in a)W=a[pe],a.hasOwnProperty(pe)&&W!==void 0&&!o.hasOwnProperty(pe)&&Zh(t,n,pe,void 0,o,W);for(ct in o)W=o[ct],st=a[ct],!o.hasOwnProperty(ct)||W===st||W===void 0&&st===void 0||Zh(t,n,ct,W,o,st);return}}for(var Q in a)W=a[Q],a.hasOwnProperty(Q)&&W!=null&&!o.hasOwnProperty(Q)&&Ke(t,n,Q,null,o,W);for(_t in o)W=o[_t],st=a[_t],!o.hasOwnProperty(_t)||W===st||W==null&&st==null||Ke(t,n,_t,W,o,st)}function Y_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function o1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,x=c.initiatorType,C=c.duration;if(f&&C&&Y_(x)){for(x=0,C=c.responseEnd,o+=1;o<a.length;o++){var F=a[o],J=F.startTime;if(J>C)break;var ct=F.transferSize,_t=F.initiatorType;ct&&Y_(_t)&&(F=F.responseEnd,x+=ct*(F<C?1:(C-J)/(F-J)))}if(--o,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Kh=null,Qh=null;function zl(t){return t.nodeType===9?t:t.ownerDocument}function W_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function j_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Z_(t,n,a,o){return a=zl(a).createElement(t),a[nt]=o,a[Rt]=n,zn(a,t,n),Ot(a),a}function Jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $h=null;function l1(){var t=window.event;return t&&t.type==="popstate"?t===$h?!1:($h=t,!0):($h=null,!1)}var tp=typeof setTimeout=="function"?setTimeout:void 0,c1=typeof clearTimeout=="function"?clearTimeout:void 0,K_=typeof Promise=="function"?Promise:void 0,Q_=typeof requestAnimationFrame=="function"?requestAnimationFrame:tp,u1=typeof queueMicrotask=="function"?queueMicrotask:typeof K_<"u"?function(t){return K_.resolve(null).then(t).catch(f1)}:tp;function f1(t){setTimeout(function(){throw t})}function Tr(t){return t==="head"}function J_(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),vo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")lp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lp(a);for(var f=a.firstChild;f;){var x=f.nextSibling,C=f.nodeName;f[de]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&lp(t.ownerDocument.body);a=c}while(a);vo(n)}function $_(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function tx(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function ex(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function d1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ep(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return d1(n,a,t)}function h1(t){return t.documentElement.clientHeight}function p1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function m1(t,n,a,o,c,f,x,C,F){var J=n.nodeType===9?n:n.ownerDocument;try{var ct=J.startViewTransition({update:function(){var W=J.defaultView,st=W.navigation&&W.navigation.transition,Lt=J.fonts.status;o();var Kt=[];if(Lt==="loaded"&&(h1(J),J.fonts.status==="loading"&&Kt.push(J.fonts.ready)),Lt=Kt.length,t!==null)for(var pe=t.suspenseyImages,Q=0,k=0;k<pe.length;k++){var at=pe[k];if(!at.complete){var vt=at.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<W.innerHeight&&vt.left<W.innerWidth){if(Q+=Mx(at),Q>Pu){Kt.length=Lt;break}at=new Promise(p1.bind(at)),Kt.push(at)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(st?Promise.allSettled([st.finished,W]):W).then(f,f);if(c(),st)return st.finished.then(f,f);f()},types:a});J.__reactViewTransition=ct;var _t=[];return ct.ready.then(function(){for(var W=J.documentElement.getAnimations({subtree:!0}),st=0;st<W.length;st++){var Lt=W[st],Kt=Lt.effect,pe=Kt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){_t.push(Lt),Lt=Kt.getKeyframes();for(var Q=pe=void 0,k=!0,at=0;at<Lt.length;at++){var vt=Lt[at],qt=vt.width;if(pe===void 0)pe=qt;else if(pe!==qt){k=!1;break}if(qt=vt.height,Q===void 0)Q=qt;else if(Q!==qt){k=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}k&&pe!==void 0&&Q!==void 0&&(Kt.setKeyframes(Lt),k=getComputedStyle(Kt.target,Kt.pseudoElement),k.width!==pe||k.height!==Q)&&(k=Lt[0],k.width=pe,k.height=Q,k=Lt[Lt.length-1],k.width=pe,k.height=Q,Kt.setKeyframes(Lt))}}x()},function(W){J.__reactViewTransition===ct&&(J.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&F(W)}finally{o(),c(),x()}}),ct.finished.finally(function(){for(var W=0;W<_t.length;W++)_t[W].cancel();J.__reactViewTransition===ct&&(J.__reactViewTransition=null),C()}),ct}catch{return o(),c(),x(),null}}function ds(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ds.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ds.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},ds.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function nx(t){return{name:t,group:new ds("group",t),imagePair:new ds("image-pair",t),old:new ds("old",t),new:new ds("new",t)}}function xi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}xi.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(ax(f,t,n,a)===-1){var x=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(F){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(c=x.removeEventListener.bind(x,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=uo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:c}),g(this._fragmentFiber.child,!1,g1,t,C,o)}this._eventListeners=f}};function g1(t,n,a,o){return S(t).addEventListener(n,a,o),!1}xi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=ax(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=uo(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,v1,t,a,c),o.splice(n,1),f!==null&&f()}};function v1(t,n,a,o){return S(t).removeEventListener(n,a,o),!1}function uo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ix(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ax(t,n,a,o){if(t.length===0)return-1;o=ix(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&ix(f.optionsOrUseCapture)===o)return c}return-1}xi.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},xi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,rx,t,void 0,void 0)};function rx(t,n){return t.tag===6?!1:(t=S(t),R1(t,n))}xi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,np,n,void 0,void 0);for(var a=n.length-1;0<=a&&!rx(n[a],t);a--);};function np(t,n){return n.push(t),!1}xi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=zl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,_1,t,void 0,void 0))};function _1(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}xi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,x1,t,void 0,void 0)};function x1(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}xi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,S1,t,void 0,void 0);for(var a=n=0;a<Wi.length;a++){var o=Wi[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Wi[n++]=o}Wi.length=n}};function S1(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Wi=[],ip=!1;function y1(t,n,a){Wi.push({fragmentInstance:t,observer:n,instance:a}),ip||(ip=!0,D1(function(){ip=!1;var o=Wi;Wi=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}xi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,M1,t,void 0,void 0),t};function M1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}xi.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},xi.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,np,a,void 0,void 0);var o=S(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),C=c.compareDocumentPosition(t),F=x&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||F||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||b1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function b1(t,n,a,o,c){var f=Ye(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=I(a,f,B),n===null?n=!1:(g(n,!0,U,f,a),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=I(o,f,B),n===null?n=!1:(g(n,!0,N,f,o),f=M,w=M=null,n=f!==null)),n):!1}function sx(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}xi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,np,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=b(this._fragmentFiber);if(o=a?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),sx(t,a);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=S(c),sx(c,a)):S(c).scrollIntoView(t),o+=a?-1:1}};function E1(t,n){return t=S(t),ox(t,n),!1}function ox(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function lx(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,C=0;C<Wi.length;C++){var F=Wi[C];(F.fragmentInstance!==n||F.observer!==f||F.instance!==t)&&(Wi[x++]=F)}Wi.length=x,f.observe(t)}),ox(t,n))}function T1(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?y1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ap(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ap(a),Fe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function A1(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[de])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function C1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ui(t.nextSibling),t===null))return null;return t}function cx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ui(t.nextSibling),t===null))return null;return t}function rp(t){return t.data==="$?"||t.data==="$~"}function sp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function w1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var op=null;function ux(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function fx(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function R1(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function D1(t){Q_(function(){Q_(function(n){return t(n)})})}function dx(t,n,a){switch(n=zl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function hx(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&Ke(t,n,o,null,r1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ra&&(t.onclick=null),Fe(t)}function lp(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Fe(t)}var Li=new Map,px=new Set;function Il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Va=It.d;It.d={f:N1,r:U1,D:L1,C:O1,L:P1,m:z1,X:F1,S:I1,M:B1};function N1(){var t=Va.f(),n=Au();return t||n}function U1(t){var n=We(t);n!==null&&n.tag===5&&n.type==="form"?gv(n):Va.r(t)}var fo=typeof document>"u"?null:document;function mx(t,n,a){var o=fo;if(o&&typeof n=="string"&&n){var c=Ti(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),px.has(c)||(px.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),zn(n,"link",t),Ot(n),o.head.appendChild(n)))}}function L1(t){Va.D(t),mx("dns-prefetch",t,null)}function O1(t,n){Va.C(t,n),mx("preconnect",t,n)}function P1(t,n,a){Va.L(t,n,a);var o=fo;if(o&&t&&n){var c='link[rel="preload"][as="'+Ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ti(a.imageSizes)+'"]')):c+='[href="'+Ti(t)+'"]';var f=c;switch(n){case"style":f=ho(t);break;case"script":f=po(t)}if(!(Li.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Li.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(Fl(f))||n==="script"&&o.querySelector(Bl(f))))){var x=o.createElement("link");zn(x,"link",t),n==="style"&&(x[Jt]=!0,x.onload=x.onerror=function(){Hn(x)}),Ot(x),o.head.appendChild(x)}}}function z1(t,n){Va.m(t,n);var a=fo;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ti(o)+'"][href="'+Ti(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=po(t)}if(!Li.has(f)&&(t=z({rel:"modulepreload",href:t},n),Li.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Bl(f)))return}o=a.createElement("link"),zn(o,"link",t),Ot(o),a.head.appendChild(o)}}}function I1(t,n,a){Va.S(t,n,a);var o=fo;if(o&&t){var c=sn(o).hoistableStyles,f=ho(t);n=n||"default";var x=c.get(f);if(!x){var C={loading:0,preload:null};if(x=o.querySelector(Fl(f)))C.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Li.get(f))&&cp(t,a);var F=x=o.createElement("link");Ot(F),zn(F,"link",t),F._p=new Promise(function(J,ct){F.onload=J,F.onerror=ct}),F.addEventListener("load",function(){C.loading|=1}),F.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Lu(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:C},c.set(f,x)}}}function F1(t,n){Va.X(t,n);var a=fo;if(a&&t){var o=sn(a).hoistableScripts,c=po(t),f=o.get(c);f||(f=a.querySelector(Bl(c)),f||(t=z({src:t,async:!0},n),(n=Li.get(c))&&up(t,n),f=a.createElement("script"),Ot(f),zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function B1(t,n){Va.M(t,n);var a=fo;if(a&&t){var o=sn(a).hoistableScripts,c=po(t),f=o.get(c);f||(f=a.querySelector(Bl(c)),f||(t=z({src:t,async:!0,type:"module"},n),(n=Li.get(c))&&up(t,n),f=a.createElement("script"),Ot(f),zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function gx(t,n,a,o){var c=(c=Re.current)?Il(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ho(a.href),n=sn(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ho(a.href);var f=sn(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(Fl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Li.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(t,f)),H1(c,t,f,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=po(a),n=sn(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function ho(t){return'href="'+Ti(t)+'"'}function Fl(t){return'link[rel="stylesheet"]['+t+"]"}function vx(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function H1(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Jt]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Jt]=!0,n.onload=n.onerror=Hn.bind(null,n),zn(n,"link",a),Ot(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function po(t){return'[src="'+Ti(t)+'"]'}function Bl(t){return"script[async]"+t}function _x(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ti(a.href)+'"]');if(o)return n.instance=o,Ot(o),o;var c=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Ot(o),zn(o,"style",c),Lu(o,a.precedence,t),n.instance=o;case"stylesheet":c=ho(a.href);var f=t.querySelector(Fl(c));if(f)return n.state.loading|=4,n.instance=f,Ot(f),f;o=vx(a),(c=Li.get(c))&&cp(o,c),f=(t.ownerDocument||t).createElement("link"),Ot(f);var x=f;return x._p=new Promise(function(C,F){x.onload=C,x.onerror=F}),zn(f,"link",o),n.state.loading|=4,Lu(f,a.precedence,t),n.instance=f;case"script":return f=po(a.src),(c=t.querySelector(Bl(f)))?(n.instance=c,Ot(c),c):(o=a,(c=Li.get(f))&&(o=z({},a),up(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ot(c),zn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Lu(o,a.precedence,t));return n.instance}function Lu(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,x=0;x<o.length;x++){var C=o[x];if(C.dataset.precedence===n)f=C;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function cp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function up(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ou=null;function xx(t,n,a){if(Ou===null){var o=new Map,c=Ou=new Map;c.set(a,o)}else c=Ou,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[de]||f[nt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var C=o.get(x);C?C.push(f):o.set(x,[f])}}return o}function fp(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function G1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Sx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function yx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Mx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function bx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Mx(n),t.suspenseyImages.push(n)),t=X1.bind(t),n.decode().then(t,t))}function V1(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ho(o.href),f=n.querySelector(Fl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ot(f);return}f=n.ownerDocument||n,o=vx(o),(c=Li.get(c))&&cp(o,c),f=f.createElement("link"),Ot(f);var x=f;x._p=new Promise(function(C,F){x.onload=C,x.onerror=F}),zn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Pu=0;function k1(t,n){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Pu===0&&(Pu=62500*o1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Pu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function Ex(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Iu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Hl(){this.count--,Ex(this)}function X1(){this.imgCount--,Ex(this)}var zu=null;function Iu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zu=new Map,n.forEach(q1,t),zu=null,Hl.call(t))}function q1(t,n){if(!(n.state.loading&4)){var a=zu.get(t);if(a)var o=a.get(null);else{a=new Map,zu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,c),a.set(x,c),this.count++,o=Hl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var mo={$$typeof:X,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function Y1(t,n,a,o,c,f,x,C,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ns(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ns(0),this.hiddenUpdates=Ns(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(t,n,a,o,c,f,x,C,F,J,ct,_t){return t=new Y1(t,n,a,x,F,J,ct,_t,C),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),t.current=f,f.stateNode=t,n=Ad(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Dd(f),t}function Ax(t){return t?(t=Hs,t):Hs}function Cx(t,n,a,o,c,f){c=Ax(c),o.context===null?o.context=c:o.pendingContext=c,o=hr(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=pr(t,o,n),a!==null&&(si(a,t,n),vl(a,t,n))}function wx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dp(t,n){wx(t,n),(t=t.alternate)&&wx(t,n)}function Rx(t){if(t.tag===13||t.tag===31){var n=Zr(t,67108864);n!==null&&si(n,t,67108864),dp(t,67108864)}}function Dx(t){if(t.tag===13||t.tag===31){var n=_i();n=el(n);var a=Zr(t,n);a!==null&&si(a,t,n),dp(t,n)}}var go=!0;function W1(t,n,a,o){var c=St.T;St.T=null;var f=It.p;try{It.p=2,hp(t,n,a,o)}finally{It.p=f,St.T=c}}function j1(t,n,a,o){var c=St.T;St.T=null;var f=It.p;try{It.p=8,hp(t,n,a,o)}finally{It.p=f,St.T=c}}function hp(t,n,a,o){if(go){var c=pp(o);if(c===null)jh(t,n,o,Fu,a),Ux(t,o);else if(K1(c,t,n,a,o))o.stopPropagation();else if(Ux(t,o),n&4&&-1<Z1.indexOf(t)){for(;c!==null;){var f=We(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=na(f.pendingLanes);if(x!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;x;){var F=1<<31-Bn(x);C.entanglements[1]|=F,x&=~F}ma(f),(Ge&6)===0&&(bu=q()+500,Ll(0))}}break;case 31:case 13:C=Zr(f,2),C!==null&&si(C,f,2),Au(),dp(f,2)}if(f=pp(o),f===null&&jh(t,n,o,Fu,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else jh(t,n,o,null,a)}}function pp(t){return t=$f(t),mp(t)}var Fu=null;function mp(t){if(Fu=null,t=Ye(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Fu=t,null}function Nx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ut()){case wt:return 2;case Xt:return 8;case Et:case pt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var gp=!1,Ar=null,Cr=null,wr=null,Gl=new Map,Vl=new Map,Rr=[],Z1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ux(t,n){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":wr=null;break;case"pointerover":case"pointerout":Gl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vl.delete(n.pointerId)}}function kl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=We(n),n!==null&&Rx(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function K1(t,n,a,o,c){switch(n){case"focusin":return Ar=kl(Ar,t,n,a,o,c),!0;case"dragenter":return Cr=kl(Cr,t,n,a,o,c),!0;case"mouseover":return wr=kl(wr,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Gl.set(f,kl(Gl.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Vl.set(f,kl(Vl.get(f)||null,t,n,a,o,c)),!0}return!1}function Lx(t){var n=Ye(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,ht(t.priority,function(){Dx(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,ht(t.priority,function(){Dx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=pp(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Jf=o,a.target.dispatchEvent(o),Jf=null}else return n=We(a),n!==null&&Rx(n),t.blockedOn=a,!1;n.shift()}return!0}function Ox(t,n,a){Bu(t)&&a.delete(n)}function Q1(){gp=!1,Ar!==null&&Bu(Ar)&&(Ar=null),Cr!==null&&Bu(Cr)&&(Cr=null),wr!==null&&Bu(wr)&&(wr=null),Gl.forEach(Ox),Vl.forEach(Ox)}function Hu(t,n){t.blockedOn===n&&(t.blockedOn=null,gp||(gp=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Q1)))}var Gu=null;function Px(t){Gu!==t&&(Gu=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(mp(o||a)===null)continue;break}var f=We(a);f!==null&&(t.splice(n,3),n-=3,Qd(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function vo(t){function n(F){return Hu(F,t)}Ar!==null&&Hu(Ar,t),Cr!==null&&Hu(Cr,t),wr!==null&&Hu(wr,t),Gl.forEach(n),Vl.forEach(n);for(var a=0;a<Rr.length;a++){var o=Rr[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Rr.length&&(a=Rr[0],a.blockedOn===null);)Lx(a),a.blockedOn===null&&Rr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],x=c[Rt]||null;if(typeof f=="function")x||Px(a);else if(x){var C=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Rt]||null)C=x.formAction;else if(mp(c)!==null)continue}else C=x.action;typeof C=="function"?a[o+1]=C:(a.splice(o,3),o-=3),Px(a)}}}function zx(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function vp(t){this._internalRoot=t}Vu.prototype.render=vp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=_i();Cx(a,o,t,n,null,null)},Vu.prototype.unmount=vp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Cx(t.current,2,null,t,null,null),Au(),n[Ft]=null}};function Vu(t){this._internalRoot=t}Vu.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Rr.length&&n!==0&&n<Rr[a].priority;a++);Rr.splice(a,0,t),a===0&&Lx(t)}};var Ix=e.version;if(Ix!=="19.3.1")throw Error(r(527,Ix,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var J1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ku=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ku.isDisabled&&ku.supportsFiber)try{De=ku.inject(J1),rn=ku}catch{}}return Ql.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",c=Av,f=Cv,x=wv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Tx(t,1,!1,null,null,a,o,null,c,f,x,zx),t[Ft]=n.current,Wh(t),new vp(n)},Ql.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,c="",f=Av,x=Cv,C=wv,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=Tx(t,1,!0,n,a??null,o,c,F,f,x,C,zx),n.context=Ax(null),a=n.current,o=_i(),o=el(o),c=hr(o),c.callback=null,pr(a,c,o),a=o,n.current.lanes=a,qr(n,a),ma(n),t[Ft]=n.current,Wh(t),new Vu(n)},Ql.version="19.3.1",Ql}var qS;function dR(){if(qS)return nm.exports;qS=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),nm.exports=fR(),nm.exports}var hR=dR(),Sn=w0();const pR=iR(Sn),zy=tE({__proto__:null,default:pR},[Sn]);var mR=Object.defineProperty,R0=(s,e)=>mR(s,"name",{value:e,configurable:!0});function a0(s,e){if(typeof s=="function")return s(e);s!=null&&(s.current=e)}R0(a0,"setRef");function Iy(...s){return e=>{let i=!1;const r=s.map(l=>{const u=a0(l,e);return!i&&typeof u=="function"&&(i=!0),u});if(i)return()=>{for(let l=0;l<r.length;l++){const u=r[l];typeof u=="function"?u():a0(s[l],null)}}}}R0(Iy,"composeRefs");function Fy(...s){return Sn.useCallback(Iy(...s),s)}R0(Fy,"useComposedRefs");var gR=Object.defineProperty,By=(s,e)=>gR(s,"name",{value:e,configurable:!0});function vR(s){return!(!s||{}.toString.call(s)!=="[object Function]")}By(vR,"isFunction");function Hy(s){return typeof s=="object"&&s!==null&&"then"in s}By(Hy,"isPromiseLike");var _R=Object.defineProperty,Gy=(s,e)=>_R(s,"name",{value:e,configurable:!0}),YS=zy[" use ".trim().toString()],xR=Symbol.for("react.lazy");function D0(s){return s!=null&&typeof s=="object"&&"$$typeof"in s&&s.$$typeof===xR&&"_payload"in s&&Hy(s._payload)}Gy(D0,"isLazyComponent");function Vy(s){let e=s;for(;D0(e)&&typeof YS=="function";)e=YS(e._payload);return e}Gy(Vy,"useUnwrappedLazy");var SR=Object.defineProperty,wa=(s,e)=>SR(s,"name",{value:e,configurable:!0}),WS=zy[" use ".trim().toString()];function ky(s){const e=Sn.forwardRef((i,r)=>{let{children:l,...u}=i,d=null,h=!1;const m=[];l=Vy(l),Sn.Children.forEach(l,v=>{if(jy(v)){h=!0;const y=v;let b="child"in y.props?y.props.child:y.props.children;for(;D0(b)&&typeof WS=="function";)b=WS(b._payload);d=MR(y,b),m.push(d?.props?.children)}else m.push(v)}),d?d=Sn.cloneElement(d,void 0,m):!h&&Sn.Children.count(l)===1&&Sn.isValidElement(l)&&(d=l);const p=d?Wy(d):void 0,_=Fy(r,p);if(!d){if(l||l===0)throw new Error(h?ER(s):bR(s));return l}const g=Yy(u,d.props??{});return d.type!==Sn.Fragment&&(g.ref=r?_:p),Sn.cloneElement(d,g)});return e.displayName=`${s}.Slot`,e}wa(ky,"createSlot");var Xy=ky("Slot"),qy=Symbol.for("radix.slottable");function yR(s){const e=wa(i=>"child"in i?i.children(i.child):i.children,"Slottable");return e.displayName=`${s}.Slottable`,e.__radixId=qy,e}wa(yR,"createSlottable");var MR=wa((s,e)=>"child"in s.props?Sn.isValidElement(e)?Sn.cloneElement(e,void 0,s.props.children(e.props.children)):null:Sn.isValidElement(e)?e:null,"getSlottableElementFromSlottable");function Yy(s,e){const i={...e};for(const r in e){const l=s[r],u=e[r];/^on[A-Z]/.test(r)?l&&u?i[r]=(...h)=>{const m=u(...h);return l(...h),m}:l&&(i[r]=l):r==="style"?i[r]={...l,...u}:r==="className"?i[r]=[l,u].filter(Boolean).join(" "):r==="aria-describedby"&&(i[r]=Zy(u,l))}return{...s,...i}}wa(Yy,"mergeProps");function Wy(s){let e=Object.getOwnPropertyDescriptor(s.props,"ref")?.get,i=e&&"isReactWarning"in e&&e.isReactWarning;return i?s.ref:(e=Object.getOwnPropertyDescriptor(s,"ref")?.get,i=e&&"isReactWarning"in e&&e.isReactWarning,i?s.props.ref:s.props.ref||s.ref)}wa(Wy,"getElementRef");function jy(s){return Sn.isValidElement(s)&&typeof s.type=="function"&&"__radixId"in s.type&&s.type.__radixId===qy}wa(jy,"isSlottable");function Zy(...s){const e=new Set;for(const i of s)if(typeof i=="string")for(const r of String(i).trim().split(/\s+/))r&&e.add(r);return e.size>0?Array.from(e).join(" "):void 0}wa(Zy,"concatAriaDescribedby");var bR=wa(s=>`${s} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,"createSlotError"),ER=wa(s=>`${s} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,"createSlottableError");function Ky(s){var e,i,r="";if(typeof s=="string"||typeof s=="number")r+=s;else if(typeof s=="object")if(Array.isArray(s)){var l=s.length;for(e=0;e<l;e++)s[e]&&(i=Ky(s[e]))&&(r&&(r+=" "),r+=i)}else for(i in s)s[i]&&(r&&(r+=" "),r+=i);return r}function Qy(){for(var s,e,i=0,r="",l=arguments.length;i<l;i++)(s=arguments[i])&&(e=Ky(s))&&(r&&(r+=" "),r+=e);return r}const jS=s=>typeof s=="boolean"?`${s}`:s===0?"0":s,ZS=Qy,Jy=(s,e)=>i=>{var r;if(e?.variants==null)return ZS(s,i?.class,i?.className);const{variants:l,defaultVariants:u}=e,d=Object.keys(l).map(p=>{const _=i?.[p],g=u?.[p];if(_===null)return null;const v=jS(_)||jS(g);return l[p][v]}),h=i&&Object.entries(i).reduce((p,_)=>{let[g,v]=_;return v===void 0||(p[g]=v),p},{}),m=e==null||(r=e.compoundVariants)===null||r===void 0?void 0:r.reduce((p,_)=>{let{class:g,className:v,...y}=_;return Object.entries(y).every(b=>{let[A,S]=b;return Array.isArray(S)?S.includes({...u,...h}[A]):{...u,...h}[A]===S})?[...p,g,v]:p},[]);return ZS(s,d,m,i?.class,i?.className)},TR=(s,e)=>{const i=new Array(s.length+e.length);for(let r=0;r<s.length;r++)i[r]=s[r];for(let r=0;r<e.length;r++)i[s.length+r]=e[r];return i},AR=(s,e)=>({classGroupId:s,validator:e}),$y=(s=new Map,e=null,i)=>({nextPart:s,validators:e,classGroupId:i}),If="-",KS=[],CR="arbitrary..",wR=s=>{const e=DR(s),{conflictingClassGroups:i,conflictingClassGroupModifiers:r}=s;return{getClassGroupId:d=>{if(d.startsWith("[")&&d.endsWith("]"))return RR(d);const h=d.split(If),m=h[0]===""&&h.length>1?1:0;return tM(h,m,e)},getConflictingClassGroupIds:(d,h)=>{if(h){const m=r[d],p=i[d];return m?p?TR(p,m):m:p||KS}return i[d]||KS}}},tM=(s,e,i)=>{if(s.length-e===0)return i.classGroupId;const l=s[e],u=i.nextPart.get(l);if(u){const p=tM(s,e+1,u);if(p)return p}const d=i.validators;if(d===null)return;const h=e===0?s.join(If):s.slice(e).join(If),m=d.length;for(let p=0;p<m;p++){const _=d[p];if(_.validator(h))return _.classGroupId}},RR=s=>s.slice(1,-1).indexOf(":")===-1?void 0:(()=>{const e=s.slice(1,-1),i=e.indexOf(":"),r=e.slice(0,i);return r?CR+r:void 0})(),DR=s=>{const{theme:e,classGroups:i}=s;return NR(i,e)},NR=(s,e)=>{const i=$y();for(const r in s){const l=s[r];N0(l,i,r,e)}return i},N0=(s,e,i,r)=>{const l=s.length;for(let u=0;u<l;u++){const d=s[u];UR(d,e,i,r)}},UR=(s,e,i,r)=>{if(typeof s=="string"){LR(s,e,i);return}if(typeof s=="function"){OR(s,e,i,r);return}PR(s,e,i,r)},LR=(s,e,i)=>{const r=s===""?e:eM(e,s);r.classGroupId=i},OR=(s,e,i,r)=>{if(zR(s)){N0(s(r),e,i,r);return}e.validators===null&&(e.validators=[]),e.validators.push(AR(i,s))},PR=(s,e,i,r)=>{const l=Object.entries(s),u=l.length;for(let d=0;d<u;d++){const[h,m]=l[d];N0(m,eM(e,h),i,r)}},eM=(s,e)=>{let i=s;const r=e.split(If),l=r.length;for(let u=0;u<l;u++){const d=r[u];let h=i.nextPart.get(d);h||(h=$y(),i.nextPart.set(d,h)),i=h}return i},zR=s=>"isThemeGetter"in s&&s.isThemeGetter===!0,IR=s=>{if(s<1)return{get:()=>{},set:()=>{}};let e=0,i=Object.create(null),r=Object.create(null);const l=(u,d)=>{i[u]=d,e++,e>s&&(e=0,r=i,i=Object.create(null))};return{get(u){let d=i[u];if(d!==void 0)return d;if((d=r[u])!==void 0)return l(u,d),d},set(u,d){u in i?i[u]=d:l(u,d)}}},nc="!",QS=":",FR=[],JS=(s,e,i,r,l)=>({modifiers:s,hasImportantModifier:e,baseClassName:i,maybePostfixModifierPosition:r,isExternal:l}),BR=s=>{const{prefix:e,experimentalParseClassName:i}=s;let r=l=>{const u=[];let d=0,h=0,m=0,p;const _=l.length;for(let S=0;S<_;S++){const M=l[S];if(d===0&&h===0){if(M===QS){u.push(l.slice(m,S)),m=S+1;continue}if(M==="/"){p=S;continue}}if(M==="[")d++;else if(M==="]")d--;else if(M==="(")h++;else if(M===")")h--;else if(M==="\\")S++;else if(M==='"'||M==="'")for(;++S<_;){const w=l[S];if(w==="\\")S++;else if(w===M)break}}const g=u.length===0?l:l.slice(m);let v=g,y=!1;g.endsWith(nc)?(v=g.slice(0,-1),y=!0):g.startsWith(nc)&&(v=g.slice(1),y=!0);const b=y&&g.startsWith(nc)?nc.length:0,A=p&&p>m?p-m-b:void 0;return JS(u,y,v,A)};if(e){const l=e+QS,u=r;r=d=>d.startsWith(l)?u(d.slice(l.length)):JS(FR,!1,d,void 0,!0)}if(i){const l=r;r=u=>i({className:u,parseClassName:l})}return r},HR=s=>{const e=new Map;return s.orderSensitiveModifiers.forEach((i,r)=>{e.set(i,1e6+r)}),i=>{const r=[];let l=[];for(let u=0;u<i.length;u++){const d=i[u],h=d[0]==="[",m=e.has(d);h||m?(l.length>0&&(l.sort(),r.push(...l),l=[]),r.push(d)):l.push(d)}return l.length>0&&(l.sort(),r.push(...l)),r}},GR=s=>({cache:IR(s.cacheSize),parseClassName:BR(s),sortModifiers:HR(s),postfixLookupClassGroupIds:VR(s),...wR(s)}),VR=s=>{const e=Object.create(null),i=s.postfixLookupClassGroups;if(i)for(let r=0;r<i.length;r++)e[i[r]]=!0;return e},kR=/\s+/,XR=(s,e)=>{const{parseClassName:i,getClassGroupId:r,getConflictingClassGroupIds:l,sortModifiers:u,postfixLookupClassGroupIds:d}=e,h=[],m=s.trim().split(kR);let p="";for(let _=m.length-1;_>=0;_-=1){const g=m[_],{isExternal:v,modifiers:y,hasImportantModifier:b,baseClassName:A,maybePostfixModifierPosition:S}=i(g);if(v){p=g+(p.length>0?" "+p:p);continue}let M=!!S,w;if(M){const z=A.substring(0,S);w=r(z);const E=w&&d[w]?r(A):void 0;E&&E!==w&&(w=E,M=!1)}else w=r(A);if(!w){if(!M){p=g+(p.length>0?" "+p:p);continue}if(w=r(A),!w){p=g+(p.length>0?" "+p:p);continue}M=!1}const U=y.length===0?"":y.length===1?y[0]:u(y).join(":"),N=b?U+nc:U,B=N+w;if(h.indexOf(B)>-1)continue;h.push(B);const I=l(w,M);for(let z=0;z<I.length;++z){const E=I[z];h.push(N+E)}p=g+(p.length>0?" "+p:p)}return p},qR=(...s)=>{let e=0,i,r,l="";for(;e<s.length;)(i=s[e++])&&(r=nM(i))&&(l&&(l+=" "),l+=r);return l},nM=s=>{if(typeof s=="string")return s;let e,i="";for(let r=0;r<s.length;r++)s[r]&&(e=nM(s[r]))&&(i&&(i+=" "),i+=e);return i},YR=(s,...e)=>{let i,r,l,u;const d=m=>{const p=e.reduce((_,g)=>g(_),s());return i=GR(p),r=i.cache.get,l=i.cache.set,u=h,h(m)},h=m=>{const p=r(m);if(p)return p;const _=XR(m,i);return l(m,_),_};return u=d,(...m)=>u(qR(...m))},WR=[],Mn=s=>{const e=i=>i[s]||WR;return e.isThemeGetter=!0,e.themeKey=s,e},iM=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,aM=/^\((?:(\w[\w-]*):)?(.+)\)$/i,jR=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,ZR=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,KR=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,QR=/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,rM=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,JR=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,$R=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,tD=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Ir=s=>jR.test(s),ve=s=>!!s&&!Number.isNaN(Number(s)),_a=s=>!!s&&Number.isInteger(Number(s)),rm=s=>s.endsWith("%")&&ve(s.slice(0,-1)),ja=s=>ZR.test(s),sM=()=>!0,eD=s=>(KR.test(s)||QR.test(s))&&!rM.test(s),nD=s=>JR.test(s)&&!rM.test(s),U0=()=>!1,iD=s=>$R.test(s),aD=s=>tD.test(s),rD=s=>!Ht(s)&&!Gt(s),sD=s=>s.startsWith("@container")&&(s[10]==="/"&&s[11]!==void 0||s[11]==="s"&&s[16]!==void 0&&s.startsWith("-size/",10)||s[11]==="n"&&s[18]!==void 0&&s.startsWith("-normal/",10)),oD=s=>nr(s,cM,U0),Ht=s=>iM.test(s),xs=s=>nr(s,uM,eD),lD=s=>nr(s,fM,nD),cD=s=>nr(s,xD,ve),uD=s=>nr(s,hM,sM),fD=s=>nr(s,dM,U0),dD=s=>nr(s,oM,U0),hD=s=>nr(s,lM,aD),vf=s=>nr(s,pM,iD),Gt=s=>aM.test(s),Uo=s=>Vr(s,uM),pD=s=>Vr(s,fM,!0),mD=s=>Vr(s,dM),$S=s=>Vr(s,oM),gD=s=>Vr(s,cM),vD=s=>Vr(s,lM),_f=s=>Vr(s,pM,!0),_D=s=>Vr(s,hM,!0),nr=(s,e,i)=>{const r=iM.exec(s);return r?r[1]?e(r[1]):i(r[2]):!1},Vr=(s,e,i=!1)=>{const r=aM.exec(s);return r?r[1]?e(r[1]):i:!1},oM=s=>s==="position"||s==="percentage",lM=s=>s==="image"||s==="url",cM=s=>s==="length"||s==="size"||s==="bg-size",uM=s=>s==="length",fM=s=>s!=="color",xD=s=>s==="number",dM=s=>s==="family-name",hM=s=>s==="number"||s==="weight",pM=s=>s==="shadow",SD=()=>{const s=Mn("color"),e=Mn("font"),i=Mn("text"),r=Mn("font-weight"),l=Mn("tracking"),u=Mn("leading"),d=Mn("breakpoint"),h=Mn("container"),m=Mn("spacing"),p=Mn("radius"),_=Mn("shadow"),g=Mn("inset-shadow"),v=Mn("text-shadow"),y=Mn("drop-shadow"),b=Mn("blur"),A=Mn("perspective"),S=Mn("aspect"),M=Mn("ease"),w=Mn("animate"),U=()=>["auto","avoid","all","avoid-page","page","left","right","column"],N=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],B=()=>[...N(),Gt,Ht],I=()=>["auto","hidden","clip","visible","scroll"],z=()=>["auto","contain","none"],E=()=>[Gt,Ht,m],D=()=>[Ir,"full","auto",...E()],ft=()=>[_a,"none","subgrid",Gt,Ht],G=()=>["auto",{span:["full",_a,Gt,Ht]},_a,Gt,Ht],et=()=>[_a,"auto",Gt,Ht],rt=()=>["auto","min","max","fr",ve,Gt,Ht],lt=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],X=()=>["start","end","center","stretch","center-safe","end-safe"],L=()=>["auto",...E()],O=()=>[Ir,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...E()],tt=()=>[h,Ir,"screen","full","dvw","lvw","svw","min","max","fit",...E()],it=()=>[Ir,"screen","full","lh","dvh","lvh","svh","min","max","fit",...E()],K=()=>[s,Gt,Ht],At=()=>[...N(),$S,dD,{position:[Gt,Ht]}],Mt=()=>["no-repeat",{repeat:["","x","y","space","round"]}],Bt=()=>["auto","cover","contain",gD,oD,{size:[Gt,Ht]}],H=()=>[rm,Uo,xs],ut=()=>["","none","full",p,Gt,Ht],Y=()=>["",ve,Uo,xs],dt=()=>["solid","dashed","dotted","double"],xt=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],bt=()=>[ve,rm,pD,lD],Dt=()=>["","none",b,Gt,Ht],St=()=>["none",ve,Gt,Ht],It=()=>["none",ve,Gt,Ht],ie=()=>[ve,Gt,Ht],Me=()=>[Ir,"full",...E()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[ja],breakpoint:[ja],color:[sM],container:[ja],"drop-shadow":[ja],ease:["in","out","in-out"],font:[rD],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[ja],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[ja],shadow:[ja],spacing:["px",ve],text:[ja],"text-shadow":[ja],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",Ir,Ht,Gt,S]}],container:["container"],"container-type":[{"@container":["","normal","size",Gt,Ht]}],"container-named":[sD],columns:[{columns:[ve,"auto",Ht,Gt,h]}],"break-after":[{"break-after":U()}],"break-before":[{"break-before":U()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only"],"not-sr":["not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],contain:[{contain:["none","content","strict",Gt,Ht]}],"contain-size":[{contain:["size","inline-size"]}],"contain-layout":["contain-layout"],"contain-paint":["contain-paint"],"contain-style":["contain-style"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:B()}],overflow:[{overflow:I()}],"overflow-x":[{"overflow-x":I()}],"overflow-y":[{"overflow-y":I()}],overscroll:[{overscroll:z()}],"overscroll-x":[{"overscroll-x":z()}],"overscroll-y":[{"overscroll-y":z()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:D()}],"inset-x":[{"inset-x":D()}],"inset-y":[{"inset-y":D()}],start:[{"inset-s":D(),start:D()}],end:[{"inset-e":D(),end:D()}],"inset-bs":[{"inset-bs":D()}],"inset-be":[{"inset-be":D()}],top:[{top:D()}],right:[{right:D()}],bottom:[{bottom:D()}],left:[{left:D()}],visibility:["visible","invisible","collapse"],z:[{z:[_a,"auto",Gt,Ht]}],basis:[{basis:[Ir,"full","auto",h,...E()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[ve,Ir,"auto","initial","none",Gt,Ht]}],grow:[{grow:["",ve,Gt,Ht]}],shrink:[{shrink:["",ve,Gt,Ht]}],order:[{order:[_a,"first","last","none",Gt,Ht]}],"grid-cols":[{"grid-cols":ft()}],"col-start-end":[{col:G()}],"col-start":[{"col-start":et()}],"col-end":[{"col-end":et()}],"grid-rows":[{"grid-rows":ft()}],"row-start-end":[{row:G()}],"row-start":[{"row-start":et()}],"row-end":[{"row-end":et()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":rt()}],"auto-rows":[{"auto-rows":rt()}],gap:[{gap:E()}],"gap-x":[{"gap-x":E()}],"gap-y":[{"gap-y":E()}],"justify-content":[{justify:[...lt(),"normal"]}],"justify-items":[{"justify-items":[...X(),"normal"]}],"justify-self":[{"justify-self":["auto",...X()]}],"align-content":[{content:["normal",...lt()]}],"align-items":[{items:[...X(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...X(),{baseline:["","last"]}]}],"place-content":[{"place-content":lt()}],"place-items":[{"place-items":[...X(),"baseline"]}],"place-self":[{"place-self":["auto",...X()]}],p:[{p:E()}],px:[{px:E()}],py:[{py:E()}],ps:[{ps:E()}],pe:[{pe:E()}],pbs:[{pbs:E()}],pbe:[{pbe:E()}],pt:[{pt:E()}],pr:[{pr:E()}],pb:[{pb:E()}],pl:[{pl:E()}],m:[{m:L()}],mx:[{mx:L()}],my:[{my:L()}],ms:[{ms:L()}],me:[{me:L()}],mbs:[{mbs:L()}],mbe:[{mbe:L()}],mt:[{mt:L()}],mr:[{mr:L()}],mb:[{mb:L()}],ml:[{ml:L()}],"space-x":[{"space-x":E()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":E()}],"space-y-reverse":["space-y-reverse"],size:[{size:O()}],"inline-size":[{inline:["auto",...tt()]}],"min-inline-size":[{"min-inline":["auto",...tt()]}],"max-inline-size":[{"max-inline":["none",...tt()]}],"block-size":[{block:["auto",...it()]}],"min-block-size":[{"min-block":["auto",...it()]}],"max-block-size":[{"max-block":["none",...it()]}],w:[{w:[h,"screen",...O()]}],"min-w":[{"min-w":[h,"screen","none",...O()]}],"max-w":[{"max-w":[h,"screen","none","prose",{screen:[d]},...O()]}],h:[{h:["screen","lh",...O()]}],"min-h":[{"min-h":["screen","lh","none",...O()]}],"max-h":[{"max-h":["screen","lh","none",...O()]}],"font-size":[{text:["base",i,Uo,xs]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[r,_D,uD]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",rm,Gt,Ht]}],"font-family":[{font:[mD,fD,e]}],"font-features":[{"font-features":[Gt,Ht]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[l,Gt,Ht]}],"line-clamp":[{"line-clamp":[ve,"none",Gt,Ht]}],leading:[{leading:["none",u,...E()]}],"list-image":[{"list-image":["none",Gt,Ht]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",Gt,Ht]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:K()}],"text-color":[{text:K()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...dt(),"wavy"]}],"text-decoration-thickness":[{decoration:[ve,"from-font","auto",Uo,$S,xs]}],"text-decoration-color":[{decoration:K()}],"underline-offset":[{"underline-offset":[ve,"auto",Gt,Ht]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["text-ellipsis","text-clip"],truncate:["truncate"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:E()}],"tab-size":[{tab:[_a,Gt,Ht]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",Gt,Ht]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",Gt,Ht]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:At()}],"bg-repeat":[{bg:Mt()}],"bg-size":[{bg:Bt()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},_a,Gt,Ht],radial:["",Gt,Ht],conic:["",_a,Gt,Ht]},vD,hD]}],"bg-color":[{bg:K()}],"gradient-from-pos":[{from:H()}],"gradient-via-pos":[{via:H()}],"gradient-to-pos":[{to:H()}],"gradient-from":[{from:K()}],"gradient-via":[{via:K()}],"gradient-to":[{to:K()}],rounded:[{rounded:ut()}],"rounded-s":[{"rounded-s":ut()}],"rounded-e":[{"rounded-e":ut()}],"rounded-t":[{"rounded-t":ut()}],"rounded-r":[{"rounded-r":ut()}],"rounded-b":[{"rounded-b":ut()}],"rounded-l":[{"rounded-l":ut()}],"rounded-ss":[{"rounded-ss":ut()}],"rounded-se":[{"rounded-se":ut()}],"rounded-ee":[{"rounded-ee":ut()}],"rounded-es":[{"rounded-es":ut()}],"rounded-tl":[{"rounded-tl":ut()}],"rounded-tr":[{"rounded-tr":ut()}],"rounded-br":[{"rounded-br":ut()}],"rounded-bl":[{"rounded-bl":ut()}],"border-w":[{border:Y()}],"border-w-x":[{"border-x":Y()}],"border-w-y":[{"border-y":Y()}],"border-w-s":[{"border-s":Y()}],"border-w-e":[{"border-e":Y()}],"border-w-bs":[{"border-bs":Y()}],"border-w-be":[{"border-be":Y()}],"border-w-t":[{"border-t":Y()}],"border-w-r":[{"border-r":Y()}],"border-w-b":[{"border-b":Y()}],"border-w-l":[{"border-l":Y()}],"divide-x":[{"divide-x":Y()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":Y()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...dt(),"hidden","none"]}],"divide-style":[{divide:[...dt(),"hidden","none"]}],"border-color":[{border:K()}],"border-color-x":[{"border-x":K()}],"border-color-y":[{"border-y":K()}],"border-color-s":[{"border-s":K()}],"border-color-e":[{"border-e":K()}],"border-color-bs":[{"border-bs":K()}],"border-color-be":[{"border-be":K()}],"border-color-t":[{"border-t":K()}],"border-color-r":[{"border-r":K()}],"border-color-b":[{"border-b":K()}],"border-color-l":[{"border-l":K()}],"divide-color":[{divide:K()}],"outline-style":[{outline:[...dt(),"none","hidden"]}],"outline-offset":[{"outline-offset":[ve,Gt,Ht]}],"outline-w":[{outline:["",ve,Uo,xs]}],"outline-color":[{outline:K()}],shadow:[{shadow:["","inner","none",_,_f,vf]}],"shadow-color":[{shadow:K()}],"inset-shadow":[{"inset-shadow":["none",g,_f,vf]}],"inset-shadow-color":[{"inset-shadow":K()}],"ring-w":[{ring:Y()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:K()}],"ring-offset-w":[{"ring-offset":[ve,xs]}],"ring-offset-color":[{"ring-offset":K()}],"inset-ring-w":[{"inset-ring":Y()}],"inset-ring-color":[{"inset-ring":K()}],"text-shadow":[{"text-shadow":["none",v,_f,vf]}],"text-shadow-color":[{"text-shadow":K()}],opacity:[{opacity:[ve,Gt,Ht]}],"mix-blend":[{"mix-blend":[...xt(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":xt()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[ve,Gt,Ht]}],"mask-image-linear-from-pos":[{"mask-linear-from":bt()}],"mask-image-linear-to-pos":[{"mask-linear-to":bt()}],"mask-image-linear-from-color":[{"mask-linear-from":K()}],"mask-image-linear-to-color":[{"mask-linear-to":K()}],"mask-image-t-from-pos":[{"mask-t-from":bt()}],"mask-image-t-to-pos":[{"mask-t-to":bt()}],"mask-image-t-from-color":[{"mask-t-from":K()}],"mask-image-t-to-color":[{"mask-t-to":K()}],"mask-image-r-from-pos":[{"mask-r-from":bt()}],"mask-image-r-to-pos":[{"mask-r-to":bt()}],"mask-image-r-from-color":[{"mask-r-from":K()}],"mask-image-r-to-color":[{"mask-r-to":K()}],"mask-image-b-from-pos":[{"mask-b-from":bt()}],"mask-image-b-to-pos":[{"mask-b-to":bt()}],"mask-image-b-from-color":[{"mask-b-from":K()}],"mask-image-b-to-color":[{"mask-b-to":K()}],"mask-image-l-from-pos":[{"mask-l-from":bt()}],"mask-image-l-to-pos":[{"mask-l-to":bt()}],"mask-image-l-from-color":[{"mask-l-from":K()}],"mask-image-l-to-color":[{"mask-l-to":K()}],"mask-image-x-from-pos":[{"mask-x-from":bt()}],"mask-image-x-to-pos":[{"mask-x-to":bt()}],"mask-image-x-from-color":[{"mask-x-from":K()}],"mask-image-x-to-color":[{"mask-x-to":K()}],"mask-image-y-from-pos":[{"mask-y-from":bt()}],"mask-image-y-to-pos":[{"mask-y-to":bt()}],"mask-image-y-from-color":[{"mask-y-from":K()}],"mask-image-y-to-color":[{"mask-y-to":K()}],"mask-image-radial":[{"mask-radial":[Gt,Ht]}],"mask-image-radial-from-pos":[{"mask-radial-from":bt()}],"mask-image-radial-to-pos":[{"mask-radial-to":bt()}],"mask-image-radial-from-color":[{"mask-radial-from":K()}],"mask-image-radial-to-color":[{"mask-radial-to":K()}],"mask-image-radial-shape":[{mask:["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":B()}],"mask-image-conic-pos":[{"mask-conic":[ve,Gt,Ht]}],"mask-image-conic-from-pos":[{"mask-conic-from":bt()}],"mask-image-conic-to-pos":[{"mask-conic-to":bt()}],"mask-image-conic-from-color":[{"mask-conic-from":K()}],"mask-image-conic-to-color":[{"mask-conic-to":K()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:At()}],"mask-repeat":[{mask:Mt()}],"mask-size":[{mask:Bt()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",Gt,Ht]}],filter:[{filter:["","none",Gt,Ht]}],blur:[{blur:Dt()}],brightness:[{brightness:[ve,Gt,Ht]}],contrast:[{contrast:[ve,Gt,Ht]}],"drop-shadow":[{"drop-shadow":["","none",y,_f,vf]}],"drop-shadow-color":[{"drop-shadow":K()}],grayscale:[{grayscale:["",ve,Gt,Ht]}],"hue-rotate":[{"hue-rotate":[ve,Gt,Ht]}],invert:[{invert:["",ve,Gt,Ht]}],saturate:[{saturate:[ve,Gt,Ht]}],sepia:[{sepia:["",ve,Gt,Ht]}],"backdrop-filter":[{"backdrop-filter":["","none",Gt,Ht]}],"backdrop-blur":[{"backdrop-blur":Dt()}],"backdrop-brightness":[{"backdrop-brightness":[ve,Gt,Ht]}],"backdrop-contrast":[{"backdrop-contrast":[ve,Gt,Ht]}],"backdrop-grayscale":[{"backdrop-grayscale":["",ve,Gt,Ht]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[ve,Gt,Ht]}],"backdrop-invert":[{"backdrop-invert":["",ve,Gt,Ht]}],"backdrop-opacity":[{"backdrop-opacity":[ve,Gt,Ht]}],"backdrop-saturate":[{"backdrop-saturate":[ve,Gt,Ht]}],"backdrop-sepia":[{"backdrop-sepia":["",ve,Gt,Ht]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":E()}],"border-spacing-x":[{"border-spacing-x":E()}],"border-spacing-y":[{"border-spacing-y":E()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",Gt,Ht]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[ve,"initial",Gt,Ht]}],ease:[{ease:["linear","initial",M,Gt,Ht]}],delay:[{delay:[ve,Gt,Ht]}],animate:[{animate:["none",w,Gt,Ht]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[A,Gt,Ht]}],"perspective-origin":[{"perspective-origin":B()}],rotate:[{rotate:St()}],"rotate-x":[{"rotate-x":St()}],"rotate-y":[{"rotate-y":St()}],"rotate-z":[{"rotate-z":St()}],scale:[{scale:It()}],"scale-x":[{"scale-x":It()}],"scale-y":[{"scale-y":It()}],"scale-z":[{"scale-z":It()}],"scale-3d":["scale-3d"],skew:[{skew:ie()}],"skew-x":[{"skew-x":ie()}],"skew-y":[{"skew-y":ie()}],transform:[{transform:[Gt,Ht,"","none","gpu","cpu"]}],"transform-origin":[{origin:B()}],"transform-style":[{transform:["3d","flat"]}],"transform-box":[{transform:["content","border","fill","stroke","view"]}],translate:[{translate:Me()}],"translate-x":[{"translate-x":Me()}],"translate-y":[{"translate-y":Me()}],"translate-z":[{"translate-z":Me()}],"translate-none":["translate-none"],"translate-3d":["translate-3d"],zoom:[{zoom:[_a,Gt,Ht]}],accent:[{accent:K()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:K()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",Gt,Ht]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":K()}],"scrollbar-track-color":[{"scrollbar-track":K()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":E()}],"scroll-mx":[{"scroll-mx":E()}],"scroll-my":[{"scroll-my":E()}],"scroll-ms":[{"scroll-ms":E()}],"scroll-me":[{"scroll-me":E()}],"scroll-mbs":[{"scroll-mbs":E()}],"scroll-mbe":[{"scroll-mbe":E()}],"scroll-mt":[{"scroll-mt":E()}],"scroll-mr":[{"scroll-mr":E()}],"scroll-mb":[{"scroll-mb":E()}],"scroll-ml":[{"scroll-ml":E()}],"scroll-p":[{"scroll-p":E()}],"scroll-px":[{"scroll-px":E()}],"scroll-py":[{"scroll-py":E()}],"scroll-ps":[{"scroll-ps":E()}],"scroll-pe":[{"scroll-pe":E()}],"scroll-pbs":[{"scroll-pbs":E()}],"scroll-pbe":[{"scroll-pbe":E()}],"scroll-pt":[{"scroll-pt":E()}],"scroll-pr":[{"scroll-pr":E()}],"scroll-pb":[{"scroll-pb":E()}],"scroll-pl":[{"scroll-pl":E()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",Gt,Ht]}],fill:[{fill:["none",...K()]}],"stroke-w":[{stroke:[ve,Uo,xs,cD]}],stroke:[{stroke:["none",...K()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],"place-content":["align-content","justify-content"],"place-items":["align-items","justify-items"],"place-self":["align-self","justify-self"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],truncate:["text-overflow","overflow","overflow-x","overflow-y","whitespace"],sr:["not-sr","position","size","w","h","p","px","py","ps","pe","pbs","pbe","pt","pr","pb","pl","m","mx","my","ms","me","mbs","mbe","mt","mr","mb","ml","overflow","overflow-x","overflow-y","whitespace"],"not-sr":["sr"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],"mask-image-x-from-pos":["mask-image-r-from-pos","mask-image-l-from-pos"],"mask-image-x-to-pos":["mask-image-r-to-pos","mask-image-l-to-pos"],"mask-image-x-from-color":["mask-image-r-from-color","mask-image-l-from-color"],"mask-image-x-to-color":["mask-image-r-to-color","mask-image-l-to-color"],"mask-image-y-from-pos":["mask-image-t-from-pos","mask-image-b-from-pos"],"mask-image-y-to-pos":["mask-image-t-to-pos","mask-image-b-to-pos"],"mask-image-y-from-color":["mask-image-t-from-color","mask-image-b-from-color"],"mask-image-y-to-color":["mask-image-t-to-color","mask-image-b-to-color"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z","translate-3d"],"translate-x":["translate-none"],"translate-y":["translate-none"],"translate-z":["translate-none"],"translate-3d":["translate-none"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],contain:["contain-size","contain-layout","contain-paint","contain-style"],"contain-size":["contain"],"contain-layout":["contain"],"contain-paint":["contain"],"contain-style":["contain"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}},yD=YR(SD);function Ts(...s){return yD(Qy(s))}const MD=Jy("inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-primary-foreground hover:bg-destructive/90",cool:"dark:inset-shadow-2xs dark:inset-shadow-white/10 bg-linear-to-t border border-b-2 border-zinc-950/40 from-primary to-primary/85 shadow-md shadow-primary/20 ring-1 ring-inset ring-white/25 transition-[filter] duration-200 hover:brightness-110 active:brightness-90 dark:border-x-0 text-primary-foreground dark:text-primary-foreground dark:border-t-0 dark:border-primary/50 dark:ring-white/5",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2",sm:"h-8 rounded-md px-3 text-xs",lg:"h-10 rounded-md px-8",icon:"h-9 w-9"}},defaultVariants:{variant:"default",size:"default"}}),bD=Sn.forwardRef(({className:s,variant:e,size:i,asChild:r=!1,...l},u)=>{const d=r?Xy:"button";return $t.jsx(d,{className:Ts(MD({variant:e,size:i,className:s})),ref:u,...l})});bD.displayName="Button";const ED=Jy("inline-flex items-center transition-colors justify-center cursor-pointer gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",{variants:{variant:{default:"bg-transparent hover:scale-105 duration-300 transition text-primary",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",sm:"h-8 text-xs gap-1.5 px-4 has-[>svg]:px-4",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",xl:"h-12 rounded-md px-8 has-[>svg]:px-6",xxl:"h-14 rounded-md px-10 has-[>svg]:px-8",icon:"size-9"}},defaultVariants:{variant:"default",size:"xxl"}});function xf({className:s,variant:e,size:i,asChild:r=!1,children:l,...u}){const d=r?Xy:"button";return $t.jsx(d,{"data-slot":"button",className:Ts("relative liquid-button",ED({variant:e,size:i,className:s})),...u,children:l})}function TD(){return $t.jsx("svg",{"aria-hidden":"true",width:"0",height:"0",style:{position:"absolute"},children:$t.jsx("defs",{children:$t.jsxs("filter",{id:"container-glass",x:"0%",y:"0%",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:[$t.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.017 0.028",numOctaves:"1",seed:"1",result:"turbulence"}),$t.jsx("feGaussianBlur",{in:"turbulence",stdDeviation:"2",result:"blurredNoise"}),$t.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"blurredNoise",scale:"13",xChannelSelector:"R",yChannelSelector:"B",result:"displaced"}),$t.jsx("feGaussianBlur",{in:"displaced",stdDeviation:"2.5",result:"finalBlur"}),$t.jsx("feComposite",{in:"finalBlur",in2:"finalBlur",operator:"over"})]})})})}const AD={default:{outer:"bg-gradient-to-b from-[#000] to-[#A0A0A0]",inner:"bg-gradient-to-b from-[#FAFAFA] via-[#3E3E3E] to-[#E5E5E5]",button:"bg-gradient-to-b from-[#B9B9B9] to-[#969696]",textColor:"text-white",textShadow:"[text-shadow:_0_-1px_0_rgb(80_80_80_/_100%)]"},primary:{outer:"bg-gradient-to-b from-[#000] to-[#A0A0A0]",inner:"bg-gradient-to-b from-primary via-secondary to-muted",button:"bg-gradient-to-b from-primary to-primary/40",textColor:"text-white",textShadow:"[text-shadow:_0_-1px_0_rgb(30_58_138_/_100%)]"},success:{outer:"bg-gradient-to-b from-[#005A43] to-[#7CCB9B]",inner:"bg-gradient-to-b from-[#E5F8F0] via-[#00352F] to-[#D1F0E6]",button:"bg-gradient-to-b from-[#9ADBC8] to-[#3E8F7C]",textColor:"text-[#FFF7F0]",textShadow:"[text-shadow:_0_-1px_0_rgb(6_78_59_/_100%)]"},error:{outer:"bg-gradient-to-b from-[#5A0000] to-[#FFAEB0]",inner:"bg-gradient-to-b from-[#FFDEDE] via-[#680002] to-[#FFE9E9]",button:"bg-gradient-to-b from-[#F08D8F] to-[#A45253]",textColor:"text-[#FFF7F0]",textShadow:"[text-shadow:_0_-1px_0_rgb(146_64_14_/_100%)]"},gold:{outer:"bg-gradient-to-b from-[#917100] to-[#EAD98F]",inner:"bg-gradient-to-b from-[#FFFDDD] via-[#856807] to-[#FFF1B3]",button:"bg-gradient-to-b from-[#FFEBA1] to-[#9B873F]",textColor:"text-[#FFFDE5]",textShadow:"[text-shadow:_0_-1px_0_rgb(178_140_2_/_100%)]"},bronze:{outer:"bg-gradient-to-b from-[#864813] to-[#E9B486]",inner:"bg-gradient-to-b from-[#EDC5A1] via-[#5F2D01] to-[#FFDEC1]",button:"bg-gradient-to-b from-[#FFE3C9] to-[#A36F3D]",textColor:"text-[#FFF7F0]",textShadow:"[text-shadow:_0_-1px_0_rgb(124_45_18_/_100%)]"}},CD=(s="default",e,i,r)=>{const l=AD[s],u="all 250ms cubic-bezier(0.1, 0.4, 0.2, 1)";return{wrapper:Ts("relative inline-flex transform-gpu rounded-md p-[1.25px] will-change-transform",l.outer),wrapperStyle:{transform:e?"translateY(2.5px) scale(0.99)":"translateY(0) scale(1)",boxShadow:e?"0 1px 2px rgba(0, 0, 0, 0.15)":i&&!r?"0 4px 12px rgba(0, 0, 0, 0.12)":"0 3px 8px rgba(0, 0, 0, 0.08)",transition:u,transformOrigin:"center center"},inner:Ts("absolute inset-[1px] transform-gpu rounded-lg will-change-transform",l.inner),innerStyle:{transition:u,transformOrigin:"center center",filter:i&&!e&&!r?"brightness(1.05)":"none"},button:Ts("relative z-10 m-[1px] rounded-md inline-flex h-11 transform-gpu cursor-pointer items-center justify-center overflow-hidden rounded-md px-6 py-2 text-sm leading-none font-semibold will-change-transform outline-none",l.button,l.textColor,l.textShadow),buttonStyle:{transform:e?"scale(0.97)":"scale(1)",transition:u,transformOrigin:"center center",filter:i&&!e&&!r?"brightness(1.02)":"none"}}},wD=({isPressed:s})=>$t.jsx("div",{className:Ts("pointer-events-none absolute inset-0 z-20 overflow-hidden transition-opacity duration-300",s?"opacity-20":"opacity-0"),children:$t.jsx("div",{className:"absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-neutral-100 to-transparent"})}),RD=Sn.forwardRef(({children:s,className:e,variant:i="default",...r},l)=>{const[u,d]=Sn.useState(!1),[h,m]=Sn.useState(!1),[p,_]=Sn.useState(!1);Sn.useEffect(()=>{_("ontouchstart"in window||navigator.maxTouchPoints>0)},[]);const g=s||"Button",v=CD(i,u,h,p),y=()=>{d(!0)},b=()=>{d(!1)},A=()=>{d(!1),m(!1)},S=()=>{p||m(!0)},M=()=>{d(!0)},w=()=>{d(!1)},U=()=>{d(!1)};return $t.jsxs("div",{className:v.wrapper,style:v.wrapperStyle,children:[$t.jsx("div",{className:v.inner,style:v.innerStyle}),$t.jsxs("button",{ref:l,className:Ts(v.button,e),style:v.buttonStyle,...r,onMouseDown:y,onMouseUp:b,onMouseLeave:A,onMouseEnter:S,onTouchStart:M,onTouchEnd:w,onTouchCancel:U,children:[$t.jsx(wD,{isPressed:u}),g,h&&!u&&!p&&$t.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t rounded-lg from-transparent to-white/5"})]})]})});RD.displayName="MetalButton";function DD(){return $t.jsxs($t.Fragment,{children:[$t.jsx(TD,{}),$t.jsxs("nav",{className:"section-nav glass","aria-label":"LUMEN sections",lang:"en",children:[$t.jsx("span",{className:"section-nav__indicator","aria-hidden":"true"}),$t.jsx(xf,{asChild:!0,variant:"ghost",size:"sm",className:"section-nav__link",children:$t.jsx("a",{href:"#experience","data-section":"experience",children:"Experience"})}),$t.jsx(xf,{asChild:!0,variant:"ghost",size:"sm",className:"section-nav__link",children:$t.jsx("a",{href:"#atlas","data-section":"atlas",children:"Atlas"})})]}),$t.jsx(xf,{asChild:!0,variant:"ghost",size:"lg",className:"experience-atlas glass",children:$t.jsx("a",{href:"#atlas",id:"experience-atlas",tabIndex:-1,"aria-hidden":"true",children:"Explore the atlas"})}),$t.jsxs("section",{className:"atlas",id:"atlas","aria-labelledby":"atlas-heading",hidden:!0,children:[$t.jsxs("div",{className:"atlas-map",children:[$t.jsx("canvas",{id:"atlas-sky","aria-hidden":"true"}),$t.jsxs("div",{className:"atlas-heading",children:[$t.jsx("h2",{id:"atlas-heading",tabIndex:-1,children:"Atlas"}),$t.jsx("p",{children:"Seven threatened tree species."})]}),$t.jsx("div",{id:"atlas-clusters",className:"atlas-clusters","aria-label":"Species constellations"}),$t.jsxs("div",{className:"atlas-legend glass",children:[$t.jsx("span",{children:"• ≈ 1,000 individuals"}),$t.jsx("span",{children:"Faint stars · uncertain range"}),$t.jsx("span",{children:"Single light · survives in cultivation"}),$t.jsx("small",{children:"Counts are published estimates, not live censuses. CR: critically endangered · EN: endangered · VU: vulnerable · EW: extinct in the wild."})]})]}),$t.jsxs("div",{id:"atlas-specimen",className:"atlas-specimen",hidden:!0,children:[$t.jsx("div",{id:"atlas-model-host"}),$t.jsx(xf,{id:"atlas-back",size:"sm",className:"atlas-back glass",type:"button",children:"All species"}),$t.jsxs("header",{className:"atlas-specimen-heading",children:[$t.jsx("p",{id:"atlas-region"}),$t.jsx("h2",{id:"atlas-name"}),$t.jsx("i",{id:"atlas-latin"}),$t.jsx("div",{id:"atlas-population"}),$t.jsx("p",{id:"atlas-preserved-message",hidden:!0,children:"Extinct in the wild; survives in cultivation."})]}),$t.jsxs("article",{className:"atlas-fact glass",id:"atlas-fact",hidden:!0,children:[$t.jsxs("h3",{children:[$t.jsx("span",{id:"atlas-fact-value"})," ",$t.jsx("small",{id:"atlas-fact-unit"})]}),$t.jsx("p",{id:"atlas-fact-text"}),$t.jsx("a",{id:"atlas-fact-source",target:"_blank",rel:"noopener noreferrer"})]}),$t.jsx("div",{className:"atlas-controls glass",id:"atlas-fallback-controls",hidden:!0,children:$t.jsx("button",{type:"button",className:"atlas-replay",id:"atlas-next",children:"Next fact"})})]}),$t.jsxs("div",{id:"atlas-loading","aria-hidden":"true",children:[$t.jsx("div",{className:"atlas-loading-light","aria-hidden":"true"}),$t.jsx("p",{role:"status",children:"Loading specimen…"})]})]})]})}lR.flushSync(()=>hR.createRoot(document.getElementById("interface")).render($t.jsx(DD,{})));const ws=[{id:"aloe",name:"Giant quiver tree",latin:"Aloidendron pillansii",status:"CR",region:"Namibia · South Africa",population:"<9,000",estimate:"Individuals · published 2026",dots:9,upper:!0,file:"Aloidendron-pillansii.html",facts:[{value:"<9,000",unit:"individuals",text:"The giant quiver tree survives in the arid landscapes of Namibia and South Africa; the published estimate is an upper bound.",source:"Journal of Arid Environments, 2026",url:"https://doi.org/10.1016/j.jaridenv.2026.105571"},{value:"51%",unit:"juvenile loss",text:"At a monitored site, juvenile numbers fell by 51% between 2012 and 2024 as drought and plant removal took their toll.",source:"Journal of Arid Environments, 2026",url:"https://doi.org/10.1016/j.jaridenv.2026.105571"},{value:"CR",unit:"critically endangered",text:"Botanical gardens cultivate this rare tree aloe to safeguard its future, alongside protection of its wild habitat.",source:"SANBI, 2026",url:"https://www.sanbi.org/news/attempts-to-heal-the-giant-quiver-tree-aloidendron-pilansii/"}]},{id:"acer",name:"Japanese red maple",latin:"Acer pycnanthum",status:"VU",region:"Honshu · Japan",population:"≈1,500",estimate:"Mature individuals · 2020 report",dots:1.5,file:"Acer-pycnanthum.html",facts:[{value:"1,500",unit:"mature trees",text:"A published estimate places the surviving mature population at roughly 1,500 individuals in Japan.",source:"BGCI, Red List of Acer, 2020",url:"https://www.bgci.org/wp/wp-content/uploads/2020/09/AcerPrintMedRes.pdf#page=31"},{value:"≈60",unit:"localities",text:"The maple grows in scattered seepage wetlands and floodplains. Most local populations are very small.",source:"BGCI, 2020",url:"https://www.bgci.org/wp/wp-content/uploads/2020/09/AcerPrintMedRes.pdf#page=31"},{value:"VU",unit:"vulnerable",text:"Development and commercial forestry threaten the wet habitats on which the species depends.",source:"BGCI / IUCN",url:"https://www.bgci.org/wp/wp-content/uploads/2020/09/AcerPrintMedRes.pdf#page=31"}]},{id:"magnolia",name:"Star magnolia",latin:"Magnolia stellata",status:"EN",region:"Central Honshu · Japan",population:"≈10,000",estimate:"Wild individuals · 2013 report",dots:10,file:"Magnolia-stellata.html",facts:[{value:"≈10,000",unit:"wild individuals",text:"A 2013 account by a Japanese Association of Botanical Gardens conservation specialist estimated about ten thousand wild plants. This is a historical estimate, not a current census.",source:"Yuji Kurashige, Kayōkai, 2013",url:"https://expydoc.com/doc/7149130/%E3%81%99%E3%81%B9%E3%81%A6%E3%82%92%E4%B8%80%E6%8B%AC%E3%81%97%E3%81%A6%E3%83%80%E3%82%A6%E3%83%B3%E3%83%AD%E3%83%BC%E3%83%89%E3%81%99%E3%82%8B---%E8%8A%B1%E8%91%89%E4%BC%9A"},{value:"75%",unit:"small populations",text:"A 2005 study reported that about three quarters of surveyed populations had fewer than 100 individuals, drawing on a 1996 regional survey.",source:"Annals of Botany, 2005",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4246754/"},{value:"3,000",unit:"km² of range",text:"Its native range is restricted to central Japan. Urban development fragments the wetlands where it grows; the species is listed as endangered.",source:"BGCI, Red List of Magnoliaceae, 2016",url:"https://rhodogroup-rhs.org/media/docs/conservation/Magnoliaceae_RedList2016_LowRes.pdf#page=41"}]},{id:"baobab",name:"Grandidier’s baobab",latin:"Adansonia grandidieri",status:"EN",region:"Madagascar",population:">1,000,000",estimate:"Individuals · 2016 assessment",dots:1e3,upper:!1,file:"Adansonia-grandidieri.html",facts:[{value:"30 m",unit:"height",text:"The cylindrical trunk supports a broad crown above Madagascar’s dry landscapes.",source:"Royal Botanic Gardens, Kew",url:"https://www.kew.org/plants/giant-baobab"},{value:">1M",unit:"individuals",text:"Satellite-based research cited in the 2016 Red List assessment estimated more than a million individuals. This is not a present-day census.",source:"IUCN assessment, 2016",url:"https://ecology.ghislainv.fr/publications/Ravaomanalina2016-IUCN-RedList.pdf"},{value:"EN",unit:"endangered",text:"Even a large population can be threatened. Agricultural expansion and poor natural regeneration undermine its future.",source:"Kew / IUCN",url:"https://www.kew.org/plants/giant-baobab"}]},{id:"dracaena",name:"Dragon’s blood tree",latin:"Dracaena cinnabari",status:"VU",region:"Socotra · Yemen",population:"≈80,134",estimate:"Mapped trees · 2019 study (≤1,100 m)",dots:80.134,file:"Dracaena-cinnabari.html",facts:[{value:"80,134",unit:"mapped trees",text:"A remote-sensing survey identified this many dragon’s blood trees on Socotra up to 1,100 metres elevation.",source:"Sustainability, 2019",url:"https://doi.org/10.3390/su11133557"},{value:"0",unit:"annual rings",text:"Unlike many trees, the dragon’s blood tree does not form annual growth rings, so its age must be estimated indirectly.",source:"Forests, 2023",url:"https://doi.org/10.3390/f14040840"},{value:"VU",unit:"vulnerable",text:"Overgrazing prevents many young trees from becoming established. Protecting seedlings is essential for regeneration.",source:"Forests, 2023",url:"https://doi.org/10.3390/f14040840"}]},{id:"sequoia",name:"Giant sequoia",latin:"Sequoiadendron giganteum",status:"EN",region:"Sierra Nevada · California",population:"10,000–100,000",estimate:"Individuals · NatureServe range",dots:100,rangeMin:10,file:"Sequoiadendron-giganteum.html",facts:[{value:"90 m",unit:"height",text:"Giant sequoias are among the most massive living trees, with immense trunks and irregular crowns in old age.",source:"US Forest Service",url:"https://research.fs.usda.gov/feis/species-reviews/seqgig"},{value:"10k–100k",unit:"individuals",text:"NatureServe reports this broad abundance class, not an exact census. The constellation visualises the range.",source:"NatureServe Explorer",url:"https://explorer.natureserve.org/Taxon/ELEMENT_GLOBAL.2.130747/Sequoiadendron_giganteum"},{value:"EN",unit:"endangered",text:"Extreme wildfires threaten ancient groves. Restoration and carefully managed fire help protect new generations.",source:"US National Park Service, 2024",url:"https://www.nps.gov/articles/000/restoring-giant-sequoia-groves-post-high-severity-wildfires-2024.htm"}]},{id:"franklinia",name:"Franklin tree",latin:"Franklinia alatamaha",status:"EW",region:"Georgia · United States",population:"0",estimate:"Known wild individuals · survives in cultivation",dots:0,preserved:!0,file:"Franklinia-alatamaha.html",facts:[{value:"0",unit:"in the wild",text:"Franklinia has vanished from its original habitat on the Altamaha River. It is not globally extinct.",source:"IUCN / Kew",url:"https://www.iucnredlist.org/species/30408/62077322"},{value:"1803",unit:"last reported",text:"The last widely cited observation of a wild Franklin tree was in 1803. Its disappearance remains imperfectly understood.",source:"Arnold Arboretum, Harvard",url:"https://arboretum.harvard.edu/plant-bios/franklin-tree/"},{value:"Still alive",unit:"in cultivation",text:"Seeds collected by William Bartram and the work of botanical gardens kept this species alive.",source:"Arnold Arboretum, Harvard",url:"https://arboretum.harvard.edu/plant-bios/franklin-tree/"}]}];let Hr=!1,qe="map",zi=-1,Ii=-1,Bo=!0,ty=0;const sm=ws.map(()=>0);let pc=0,L0=0,Po=0,Ff=!1,Yo=!1,mc=0,$i=1,Ea=1,sc=1,er,zo,bn,ic=[],Xn,r0=[],mM=[];const Qi=new Mi(38,1,.1,600),ey=new Z(0,0,100),om=new Z,Sf=new Z,Jl=matchMedia("(prefers-reduced-motion: reduce)"),Pe=s=>document.getElementById(s);function gM(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}const Lo=gM(5170),ND=Array.from({length:1650},()=>({p:new Z((Lo()-.5)*290,(Lo()-.5)*200,-18-Lo()*135),phase:Lo()*6.28,size:.25+Lo()**3*1.05,alpha:.14+Lo()**2*.52})),Za=new Z;function yf(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function UD(){er=Pe("atlas"),zo=Pe("atlas-sky"),bn=zo.getContext("2d"),ic=ws.map((d,h)=>{const m=document.createElement("button");return m.className="atlas-cluster"+(d.preserved?" is-preserved":""),m.type="button",m.setAttribute("aria-label",d.name+", "+d.population+", "+d.estimate),m.innerHTML='<span class="atlas-cluster-name">'+yf(d.name)+"</span><i>"+yf(d.latin)+'</i><span class="atlas-cluster-count">'+yf(d.population)+" <small>"+d.status+'</small></span><span class="atlas-cluster-estimate">'+yf(d.estimate)+"</span>",m.onpointerenter=()=>{Ii=h,Bi()},m.onpointerleave=()=>{Ii===h&&(Ii=-1),Bi()},m.onfocus=()=>{Ii=h,Bi()},m.onblur=()=>{Ii===h&&(Ii=-1),Bi()},m.onclick=()=>PD(h),Pe("atlas-clusters").append(m),m}),Pe("atlas-back").onclick=cm,Pe("atlas-next").onclick=()=>LD(Po<.13?.24:Po<.4?.54:Po<.72?1:.24);const s=d=>{qe==="specimen"&&(Yo?gc(Math.min(1,Math.max(0,Po+d*.001))):Xn?.contentWindow?.postMessage({type:"lumen-scroll-delta",delta:d},location.origin))};Pe("atlas-specimen").addEventListener("wheel",d=>{d.ctrlKey||(d.preventDefault(),s(d.deltaY*(d.deltaMode===1?16:d.deltaMode===2?Ea:1)))},{passive:!1});let e,i=0,r=0,l=!1;const u=Pe("atlas-fact");u.addEventListener("touchstart",d=>{d.touches.length===1&&(e=r=d.touches[0].clientY,i=d.touches[0].clientX,l=!1)},{passive:!0}),u.addEventListener("touchmove",d=>{if(e===void 0||d.touches.length!==1)return;const h=d.touches[0],m=e-h.clientY;!l&&Math.abs(h.clientY-r)>6&&Math.abs(h.clientY-r)>Math.abs(h.clientX-i)&&(l=!0),l&&(d.cancelable&&d.preventDefault(),s(m),e=h.clientY)},{passive:!1});for(const d of["touchend","touchcancel"])u.addEventListener(d,()=>{e=void 0,l=!1});addEventListener("keydown",d=>{Hr&&d.key==="Escape"&&cm()}),addEventListener("message",d=>{if(!(d.origin!==location.origin||d.source!==Xn?.contentWindow||!d.data||qe!=="specimen")){if(d.data.type==="lumen-back"){cm();return}d.data.type!=="lumen-growth"||typeof d.data.growth!="number"||(Ff||(Ff=!0,clearTimeout(mc),Xn?.classList.add("is-ready"),Rs(!1)),gc(Math.min(1,Math.max(0,d.data.growth))))}}),new ResizeObserver(()=>{Hr&&(vM(),Bi())}).observe(er)}function vM(){if(Bo=!0,$i=zo.clientWidth,Ea=zo.clientHeight,!$i||!Ea)return;sc=Math.min(devicePixelRatio||1,2),zo.width=Math.round($i*sc),zo.height=Math.round(Ea*sc),Qi.aspect=$i/Ea,Qi.updateProjectionMatrix();const s=$i<690;r0=(s?[[.25,.18],[.75,.18],[.25,.35],[.75,.35],[.25,.52],[.75,.52],[.5,.69]]:[[.18,.34],[.42,.26],[.73,.27],[.26,.65],[.53,.55],[.81,.53],[.68,.735]]).map(([i,r],l)=>{const u=[-8,8,2,-12,4,-5,9][l],d=100-u,h=Math.tan(Qi.fov*Math.PI/360)*d;return new Z((i*2-1)*h*Qi.aspect,(1-r*2)*h,u)}),mM=ws.map((i,r)=>{const l=gM(555+r*91),u=Math.ceil(i.dots),d=i.dots>0?Math.min(s?4.7:9,1.3+Math.log10(1+i.dots)*2.1):3;return Array.from({length:u},(h,m)=>{const p=l()*Math.PI*2,_=Math.acos(2*l()-1),g=Math.pow(l(),.54)*d,v=new Z(Math.cos(p)*Math.sin(_)*g,Math.sin(p)*Math.sin(_)*g*.65,Math.cos(_)*g*.8),y=i.dots-m,b=i.upper?.45:i.rangeMin!==void 0&&m>=i.rangeMin?.19:Math.min(1,y)*(.5+l()*.5);return{offset:v,alpha:b,size:.7+l()*.75,index:m,phase:l()*6.28,speed:.28+l()*.4}})})}function LD(s){if(Yo){gc(s);return}Xn?.contentWindow?.postMessage({type:"lumen-set-growth",growth:s},location.origin)}function Bi(){Hr&&!pc&&(pc=requestAnimationFrame(OD))}function lm(s){return Sf.copy(s).project(Qi),{x:(Sf.x+1)*$i/2,y:(1-Sf.y)*Ea/2,z:Sf.z}}function Mf(s,e,i,r){r<=0||s<-30||s>$i+30||e<-30||e>Ea+30||(bn.globalAlpha=r,bn.beginPath(),bn.arc(s,e,i,0,Math.PI*2),bn.fill())}function OD(s){if(pc=0,!Hr||!$i||!Ea||qe==="specimen")return;if(qe==="map"&&!Jl.matches&&s-ty<31){Bi();return}ty=s;const e=Jl.matches?0:s*.001;let i=qe==="flight"||qe==="return"?Math.min(1,(s-L0)/(Jl.matches?1:1550)):0;const r=i*i*i*(i*(i*6-15)+10);if(qe==="map")Qi.position.copy(ey),om.set(0,0,0);else{const l=r0[zi],u=l.clone().add(new Z(0,0,4)),d=qe==="flight"?r:1-r;Qi.position.copy(ey).lerp(u,d),om.set(0,0,0).lerp(l,d)}Qi.lookAt(om),Qi.updateMatrixWorld(),bn.setTransform(sc,0,0,sc,0,0),bn.clearRect(0,0,$i,Ea),bn.fillStyle="#fff";for(const l of ND){Za.copy(l.p),Za.x+=Math.sin(e*.08+l.phase)*.4,Za.y+=Math.cos(e*.07+l.phase)*.26;const u=lm(Za);u.z<1&&u.z>-1&&Mf(u.x,u.y,l.size,l.alpha*(.77+.23*Math.sin(e*.48+l.phase)))}for(let l=0;l<ws.length;l++){const u=ws[l],d=r0[l],h=lm(d);if(h.z>1||h.z<-1)continue;const m=Math.min(8,100/Math.max(1,Qi.position.distanceTo(d))),p=qe==="map"?Ii===l:l===zi;sm[l]+=(Number(p)-sm[l])*(Jl.matches?1:.13);const _=sm[l],g=qe==="map"?Ii<0?1:.78+.22*_:l===zi?1:.19,v=qe==="flight"&&l===zi?1-.6*r:1,y=bn.createRadialGradient(h.x,h.y,0,h.x,h.y,Math.max(8,(20+25*_+(u.preserved?15:0))*m));if(y.addColorStop(0,"rgba(235,243,255,"+(.065+_*.23+(u.preserved?.11:0))+")"),y.addColorStop(1,"rgba(255,255,255,0)"),bn.globalAlpha=g*v,bn.fillStyle=y,bn.fillRect(h.x-65*m,h.y-65*m,130*m,130*m),bn.fillStyle="#edf5ff",u.preserved){const b=1+.09*Math.sin(e*1.15),A=(17+11*_)*m*b,S=bn.createRadialGradient(h.x,h.y,0,h.x,h.y,A);S.addColorStop(0,"rgba(255,255,255,.96)"),S.addColorStop(.12,"rgba(255,255,255,.42)"),S.addColorStop(.38,"rgba(200,225,255,.10)"),S.addColorStop(1,"rgba(255,255,255,0)"),bn.globalAlpha=g,bn.fillStyle=S,bn.fillRect(h.x-A,h.y-A,2*A,2*A),bn.fillStyle="#fff",Mf(h.x,h.y,Math.min(4,2.4*m*b),g)}else if(!u.uncertain)for(const b of mM[l]){const A=b.phase+e*b.speed;Za.copy(d).add(b.offset),Za.x+=Math.sin(A)*.34,Za.y+=Math.cos(A*.83)*.28,Za.z+=Math.sin(A*.65)*.22;const S=lm(Za);if(S.z<1&&S.z>-1){const M=b.alpha*g*v*(.84+.16*Math.sin(A*1.9)),w=Math.min(3,b.size*m*(1+_*.35));_>.015&&Mf(S.x,S.y,w*2.35,Math.min(.22,M*_*.24)),Mf(S.x,S.y,w,Math.min(1,M*(1+_*.75)))}}if(bn.globalAlpha=1,qe==="map"&&Bo||qe==="return"&&i>=1){ic[l].style.left=h.x+"px",ic[l].style.top=h.y+"px";const b=u.dots>0?Math.min($i<690?4.7:9,1.3+Math.log10(1+u.dots)*2.1):3;ic[l].style.setProperty("--cluster-radius",Math.max($i<690?12:20,b*Ea/(2*Math.tan(Qi.fov*Math.PI/360)*(100-d.z))*.72+9)+"px")}}if(qe==="map"&&(Bo=!1),qe==="flight"&&i>=.54&&Rs(!0),qe==="flight"&&i>=1){zD();return}if(qe==="return"&&i>=1){qe="map",Bo=!0,er.dataset.view="map",Pe("atlas-clusters").inert=!1,ic[zi]?.focus({preventScroll:!0}),Ii=-1,zi=-1,Bi();return}(qe!=="map"||!Jl.matches)&&Bi()}function Rs(s){const e=Pe("atlas-loading");e.classList.toggle("is-visible",s),e.setAttribute("aria-hidden",String(!s))}function PD(s){qe==="map"&&(zi=s,Ii=s,Pe("atlas-clusters").inert=!0,qe="flight",L0=performance.now(),er.dataset.view="flight",Pe("atlas-loading").querySelector("p").textContent="Loading specimen…",Pe("atlas-loading").classList.remove("is-fallback"),Bi())}function zD(){const s=ws[zi];if(!s)return;qe="specimen",er.dataset.view="specimen",Ff=!1,Yo=!1,Po=0,Pe("atlas-specimen").classList.toggle("is-preserved",!!s.preserved),Pe("atlas-specimen").classList.remove("is-fallback"),Pe("atlas-preserved-message").hidden=!s.preserved,Pe("atlas-region").textContent=s.region,Pe("atlas-name").textContent=s.name,Pe("atlas-latin").textContent=s.latin,Pe("atlas-population").textContent=s.population+" · "+s.status+" — "+s.estimate,Rs(!0),Pe("atlas-fallback-controls").hidden=!0,Pe("atlas-specimen").hidden=!1;const e=()=>{Yo=!0,Xn?.remove(),Xn=void 0,Rs(!1),Pe("atlas-specimen").classList.add("is-fallback"),Pe("atlas-fallback-controls").hidden=!1,gc(.24),Pe("atlas-back").focus({preventScroll:!0})};if(document.body.classList.contains("no-webgl")){e();return}Xn=document.createElement("iframe"),Xn.title=s.latin+" — interactive light sculpture",Xn.src=new URL("./atlas-models/"+s.file+"?cinematic=5",location.href).href,Pe("atlas-model-host").replaceChildren(Xn),gc(0),Xn.onload=()=>{Xn?.focus({preventScroll:!0})},clearTimeout(mc),mc=window.setTimeout(()=>{qe!=="specimen"||Ff||e()},8500)}function gc(s){const e=ws[zi];if(!e)return;Po=s;const i=Yo?s<.13?-1:s<.4?0:s<.72?1:2:s>=.135&&s<=.345?0:s>=.385&&s<=.62?1:s>=.655&&s<=.865?2:-1,r=Pe("atlas-fact");if(r.hidden=i<0,i>=0&&r.dataset.fact!==e.id+i){r.dataset.fact=e.id+i;const l=e.facts[i];Pe("atlas-fact-value").textContent=l.value,Pe("atlas-fact-unit").textContent=l.unit,Pe("atlas-fact-text").textContent=l.text;const u=Pe("atlas-fact-source");u.textContent=l.source,u.href=l.url,r.getAnimations().forEach(d=>d.cancel())}if(i>=0){const l=[.235,.49,.75][i],u=Math.abs(s-l),d=Math.min(1,Math.max(0,(u-.065)/.04)),h=Yo?1:1-d*d*(3-2*d);r.style.opacity=String(h),r.style.transform="translateY("+(1-h)*8+"px)",r.style.pointerEvents=h>.6?"auto":"none"}}function cm(){if(!(!Hr||qe==="map"||qe==="return")){if(qe==="flight"){Rs(!1),Pe("atlas-clusters").inert=!1,qe="map",Bo=!0,er.dataset.view="map",zi=-1,Ii=-1,Bi();return}clearTimeout(mc),Rs(!1),Xn?.remove(),Xn=void 0,Pe("atlas-specimen").hidden=!0,qe="return",L0=performance.now(),er.dataset.view="return",Bi()}}function um(s){er||UD(),Hr!==s&&(Hr=s,s?(Pe("atlas-clusters").inert=!1,qe="map",zi=-1,Ii=-1,Bo=!0,er.dataset.view="map",requestAnimationFrame(()=>{Hr&&(vM(),Bi())})):(cancelAnimationFrame(pc),pc=0,clearTimeout(mc),Rs(!1),Xn?.remove(),Xn=void 0,Pe("atlas-specimen").hidden=!0,qe="map",zi=-1))}const Xf=document.querySelector(".section-nav"),Df=Xf.querySelector('[data-section="experience"]'),oc=Xf.querySelector('[data-section="atlas"]'),ID=document.querySelector(".journey"),Ka=document.querySelector("#atlas"),FD=document.querySelector("#atlas-heading"),vc=document.querySelector("#experience-atlas"),BD=matchMedia("(prefers-reduced-motion: reduce)");let Nf=!1,ny=!1,iy=0;function _M(){const s=!Nf&&document.body.hasAttribute("data-experience-end");vc.tabIndex=s?0:-1,vc.setAttribute("aria-hidden",String(!s))}new MutationObserver(_M).observe(document.body,{attributes:!0,attributeFilter:["data-experience-end"]});function qf(){const s=location.hash===oc.hash;if(ny&&Nf===s)return;const e=!s&&Ka.contains(document.activeElement);Nf=s,ny=!0,clearTimeout(iy),s?(Ka.hidden=!1,Ka.inert=!1,um(!0),Ka.offsetWidth,Ka.classList.add("is-open")):(Ka.inert=!0,Ka.classList.remove("is-open"),Ka.hidden?um(!1):iy=window.setTimeout(()=>{Nf||(Ka.hidden=!0,um(!1))},BD.matches?0:490)),ID.inert=s,document.body.toggleAttribute("data-atlas-open",s),Xf.dataset.active=s?"atlas":"experience",_M();const i=s?oc:Df,r=s?Df:oc;i.setAttribute("aria-current","location"),r.removeAttribute("aria-current"),e&&Df.focus({preventScroll:!0})}function xM(s){if(s.button!==0||s.metaKey||s.ctrlKey||s.shiftKey||s.altKey)return;const e=s.target instanceof Element?s.target.closest("a"):null;e!==oc&&e!==Df&&e!==vc||(s.preventDefault(),location.hash!==e.hash&&(history.pushState(null,"",e.hash),qf(),(e===oc||e===vc)&&FD.focus({preventScroll:!0})))}Xf.addEventListener("click",xM);vc.addEventListener("click",xM);window.addEventListener("popstate",qf);window.addEventListener("hashchange",qf);qf();const xa=document.querySelector("#scene"),HD=document.querySelector(".journey"),fm=document.querySelector(".inscription"),ay=matchMedia("(prefers-reduced-motion: reduce)");let s0;try{s0=new Nw({powerPreference:"high-performance",alpha:!1})}catch{document.querySelector("#scene-error").hidden=!1,document.body.classList.add("no-webgl"),xa.hidden=!0,document.querySelector("#scroll-hint").hidden=!0,HD.style.height="auto"}s0&&GD(s0);function GD(s){const e=new hT;e.background=new Ie(0);const i=new Mi(38,1,.075,174),r=Gw(i),l=nR(),{tree:u,pixelRatio:d}=l;e.add(u),s.toneMapping=Bf,xa.append(s.domElement),s.domElement.setAttribute("aria-hidden","true");const h=new Iw(s),m=new qo(new xe(1,1),.26,.12,.53);m.compositeMaterial.uniforms.bloomFactors.value=[1,.7,.36,.14,.035],h.addPass(new Fw(e,i)),h.addPass(m),h.addPass(new Hw);let p=0,_=0,g=0,v=0,y=!1,b=!1,A=1,S=16,M=0,w=0,U=0,N=0;const B=matchMedia("(pointer:coarse)");let I=-1;const z=document.querySelectorAll(".fact");let E=0,D;xa.addEventListener("pointerdown",L=>{_!==1||p!==1||!L.isPrimary||L.button!==0||(xa.setPointerCapture(L.pointerId),D={id:L.pointerId,x:L.clientX})}),xa.addEventListener("pointermove",L=>{!D||D.id!==L.pointerId||(E-=(L.clientX-D.x)*5/xa.clientWidth,D.x=L.clientX,rt())}),xa.addEventListener("lostpointercapture",()=>{D=void 0});function ft(){const L=document.documentElement.scrollHeight-window.innerHeight;p=L>0?oi.clamp(window.scrollY>=L-1?1:window.scrollY/L,0,1):0,rt()}function G(){const L=U,O=N;if(!L||!O)return;const tt=b?Math.min(window.devicePixelRatio||1,2.2,Math.sqrt(167e4/(L*O))):Math.min(Math.max(1.45,window.devicePixelRatio||1),1.7,Math.sqrt(32e5/(L*O))),it=b?Math.max(Math.min(tt,1.45),tt*A):tt,K=b?0:Math.min(4,s.capabilities.maxSamples);h.renderTarget1.samples=K,h.renderTarget2.samples=K,s.setPixelRatio(it),s.setSize(L,O,!1),h.setPixelRatio(it),h.setSize(L,O),b&&m.setSize(Math.round(L*it*.62),Math.round(O*it*.62)),d.value=it,l.height.value=O*it}function et(){const{clientWidth:L,clientHeight:O}=xa;if(!L||!O)return;const tt=L<=650||B.matches&&L<=1024;if(U===L&&N===O&&b===tt){ft();return}b=tt,U=L,N=O,i.aspect=L/O,i.updateProjectionMatrix(),G(),ft()}function rt(){y||(y=!0,requestAnimationFrame(lt))}function lt(L){if(y=!1,document.hidden||document.body.hasAttribute("data-atlas-open")){g=0;return}const O=g?L-g:16,tt=Math.min(O/1e3,b?.075:.045);g=L;const it=Math.abs(p-_)<13e-5,K=ay.matches,At=oi.damp(_,p,b?4.7:3,tt);_=K||it?p:_+oi.clamp(At-_,-(b?.64:.34)*tt,(b?.64:.34)*tt),K||(v+=Math.min(tt,.075));const Mt=1-oi.smoothstep(_,.008,.058);document.querySelector("#scroll-hint").style.opacity=String(Mt);const Bt=oi.smoothstep(_,.915,.997);fm.dataset.placement=_>.8?"wide":"opening",fm.style.setProperty("--ink",String(_>.8?Bt*.84:Mt)),fm.style.setProperty("--drift",_>.8?"0px":`${(1-Mt)*-13}px`),document.body.toggleAttribute("data-experience-end",_>=.935&&p>=.935);const H=_===1&&p===1;xa.classList.toggle("rotatable",H),H||(D=void 0),_<.82&&(E=0);const ut=r(_,E);l.update(ut,K?0:v),I!==_&&z.forEach((Y,dt)=>{const xt=[.23,.49,.75][dt],bt=1-oi.smoothstep(Math.abs(_-xt),.062,.096);Y.style.opacity=String(bt),Array.from(Y.children).forEach((Dt,St)=>{const It=Dt,ie=K?1:oi.smoothstep(bt,St*.18,.64+St*.18);It.style.opacity=String(ie),It.style.transform="translateY("+(1-ie)*10+"px)",It.style.filter=ie===1?"none":"blur("+(1-ie)*4+"px)"}),Y.style.visibility=bt?"visible":"hidden"}),I=_,h.render(),b&&!K&&(S=S*.94+Math.min(O,75)*.06,S>24?(M++,w=0):S<18?(w++,M=0):(M=0,w=0),M>38&&A>.7?(A=Math.max(.7,A-.1),M=0,G()):w>120&&A<1&&it&&(A=Math.min(1,A+.08),w=0,G())),(K||ut<.03)&&_===p?g=0:rt()}function X(){location.hash==="#tree"&&window.scrollTo(0,document.documentElement.scrollHeight),ft()}new MutationObserver(()=>{document.body.hasAttribute("data-atlas-open")||ft()}).observe(document.body,{attributes:!0,attributeFilter:["data-atlas-open"]}),addEventListener("scroll",ft,{passive:!0}),addEventListener("pageshow",ft),document.addEventListener("visibilitychange",()=>{document.hidden||ft()}),addEventListener("hashchange",X),ay.addEventListener("change",ft),new ResizeObserver(et).observe(xa),X(),_=p,et()}
