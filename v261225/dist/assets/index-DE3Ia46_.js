var wd=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)wd(n,r,{get:e[r],enumerable:!0});return t&1||wd(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=`attached`,a=`detached`,o=1e3,s=1001,c=1002,l=1003,u=1004,d=1004,f=1005,p=1005,m=1006,h=1007,g=1007,_=1008,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,I=1028,te=1029,ne=1030,re=1031,ie=1032,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,ct=36492,L=36494,lt=36495,ut=36283,dt=36284,R=36285,ft=36286,pt=2200,mt=2201,ht=2202,gt=2300,_t=2301,vt=2302,yt=2303,bt=2400,xt=2401,St=2402,Ct=2500,wt=2501,Tt=3200,Et=3201,en=3202,tn=3203,nn=`srgb`,rn=`srgb-linear`,an=`linear`,on=`srgb`,sn=7680,cn=7681,ln=7682,un=7683,dn=34055,fn=34056,pn=5386,mn=35044,hn=35048,gn=35040,_n=35045,vn=35049,yn=35041,bn=35046,xn=35050,Sn=35042,Cn=`300 es`,wn=2e3,Tn=2001,En={COMPUTE:`compute`,RENDER:`render`},er={PERSPECTIVE:`perspective`,LINEAR:`linear`,FLAT:`flat`},tr={NORMAL:`normal`,CENTROID:`centroid`,SAMPLE:`sample`,FIRST:`first`,EITHER:`either`},nr={TEXTURE_COMPARE:`depthTextureCompare`},rr={NONE:0,SHARED:1,FULL:2};function ir(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function ar(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}var or={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<`u`&&(or.Float16Array=Float16Array);function sr(e,t){return new or[e](t)}function cr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ur(){let e=lr(`canvas`);return e.style.display=`block`,e}var dr={},fr=null;function pr(e){fr=e}function mr(){return fr}function hr(...e){let t=`THREE.`+e.shift();fr?fr(`log`,t,...e):console.log(t,...e)}function gr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _r(...e){let t=e.join(` `);t in dr||(dr[t]=!0,z(...e))}var vr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},br=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xr=1234567,Sr=Math.PI/180,Cr=180/Math.PI;function wr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(br[e&255]+br[e>>8&255]+br[e>>16&255]+br[e>>24&255]+`-`+br[t&255]+br[t>>8&255]+`-`+br[t>>16&15|64]+br[t>>24&255]+`-`+br[n&63|128]+br[n>>8&255]+`-`+br[n>>16&255]+br[n>>24&255]+br[r&255]+br[r>>8&255]+br[r>>16&255]+br[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function Tr(e,t){return(e%t+t)%t}function Er(e,t,n){return(1-n)*e+n*t}function ei(e){return 2**Math.floor(Math.log2(e))}function ti(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ni(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ri(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ii={DEG2RAD:Sr,RAD2DEG:Cr,generateUUID:wr,clamp:V,euclideanModulo:Tr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Er,damp:function(e,t,n,r){return Er(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Tr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xr=e);let t=xr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sr},radToDeg:function(e){return e*Cr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ei,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ri,denormalize:ni},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oi.copy(this).projectOnVector(e),this.sub(oi)}reflect(e){return this.sub(oi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oi=new U,si=new ai,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _r(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ci.makeScale(e,t)),this}rotate(e){return _r(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ci.makeRotation(-e)),this}translate(e,t){return _r(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ci=new W,li=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ui=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),di=function(){let e={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fi(e.r),e.g=fi(e.g),e.b=fi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pi(e.r),e.g=pi(e.g),e.b=pi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?an:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:r,transfer:on,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),e}();function fi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mi,hi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mi===void 0&&(mi=lr(`canvas`)),mi.width=e.width,mi.height=e.height;let t=mi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fi(t[e]/255)*255):t[e]=fi(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gi=0,_i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vi(r[t].image)):e.push(vi(r[t]))}else e=vi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var yi=class extends _i{constructor(e=null){_r(`Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.`),super(e),this.isSource=!0}},bi=0,xi=new U,Si=class e extends yr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=m,o=_,c=P,l=y,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=wr(),this.name=``,this.source=new _i(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xi).x}get height(){return this.source.getSize(xi).y}get depth(){return this.source.getSize(xi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null,Si.DEFAULT_MAPPING=300,Si.DEFAULT_ANISOTROPY=1;var Ci=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wi=class extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ci(0,0,e,t),this.scissorTest=!1,this.viewport=new Ci(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Si({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _i(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ti=class extends wi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ei=class extends Si{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ea=class extends Ti{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ei(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},ta=class extends Si{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},na=class extends Ti{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ta(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ra.setFromMatrixColumn(e,0).length(),i=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aa,e,oa)}lookAt(e,t,n){let r=this.elements;return la.subVectors(e,t),la.lengthSq()===0&&(la.z=1),la.normalize(),sa.crossVectors(n,la),sa.lengthSq()===0&&(Math.abs(n.z)===1?la.x+=1e-4:la.z+=1e-4,la.normalize(),sa.crossVectors(n,la)),sa.normalize(),ca.crossVectors(la,sa),r[0]=sa.x,r[4]=ca.x,r[8]=la.x,r[1]=sa.y,r[5]=ca.y,r[9]=la.y,r[2]=sa.z,r[6]=ca.z,r[10]=la.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(r[0],r[1],r[2]).length(),o=ra.set(r[4],r[5],r[6]).length(),s=ra.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ia.copy(this);let c=1/a,l=1/o,u=1/s;return ia.elements[0]*=c,ia.elements[1]*=c,ia.elements[2]*=c,ia.elements[4]*=l,ia.elements[5]*=l,ia.elements[6]*=l,ia.elements[8]*=u,ia.elements[9]*=u,ia.elements[10]*=u,t.setFromRotationMatrix(ia),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new U,ia=new G,aa=new U(0,0,0),oa=new U(1,1,1),sa=new U,ca=new U,la=new U,ua=new G,da=new ai,fa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ua.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ua,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return da.setFromEuler(this),this.setFromQuaternion(da,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fa.DEFAULT_ORDER=`XYZ`;var pa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ma=0,ha=new U,ga=new ai,_a=new G,va=new U,ya=new U,ba=new U,xa=new ai,Sa=new U(1,0,0),Ca=new U(0,1,0),wa=new U(0,0,1),Ta={type:`added`},Ea={type:`removed`},eo={type:`childadded`,child:null},to={type:`childremoved`,child:null},no=!0,ro=!0,io=class e extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=wr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new fa,r=new ai,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=no,this.matrixWorldAutoUpdate=ro,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(Sa,e)}rotateY(e){return this.rotateOnAxis(Ca,e)}rotateZ(e){return this.rotateOnAxis(wa,e)}translateOnAxis(e,t){return ha.copy(e).applyQuaternion(this.quaternion),this.position.add(ha.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sa,e)}translateY(e){return this.translateOnAxis(Ca,e)}translateZ(e){return this.translateOnAxis(wa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(ya,va,this.up):_a.lookAt(va,ya,this.up),this.quaternion.setFromRotationMatrix(_a),r&&(_a.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(_a),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ta),eo.child=e,this.dispatchEvent(eo),eo.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ta),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,ba),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,xa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro=e}};io.DEFAULT_UP=new U(0,1,0);var ao=class extends io{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oo={type:`move`},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ao;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},co={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},lo={h:0,s:0,l:0},uo={h:0,s:0,l:0};function fo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,di.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=di.workingColorSpace){return this.r=e,this.g=t,this.b=n,di.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=di.workingColorSpace){if(e=Tr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fo(i,r,e+1/3),this.g=fo(i,r,e),this.b=fo(i,r,e-1/3)}return di.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=co[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return di.workingToColorSpace(po.copy(this),e),Math.round(V(po.r*255,0,255))*65536+Math.round(V(po.g*255,0,255))*256+Math.round(V(po.b*255,0,255))}getHexString(e=nn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=di.workingColorSpace){di.workingToColorSpace(po.copy(this),t);let n=po.r,r=po.g,i=po.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=di.workingColorSpace){return di.workingToColorSpace(po.copy(this),t),e.r=po.r,e.g=po.g,e.b=po.b,e}getStyle(e=nn){di.workingToColorSpace(po.copy(this),e);let t=po.r,n=po.g,r=po.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(lo),this.setHSL(lo.h+e,lo.s+t,lo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lo),e.getHSL(uo),lo.s===0&&(lo.h=uo.h),uo.s===0&&(uo.h=lo.h);let n=Er(lo.h,uo.h,t),r=Er(lo.s,uo.s,t),i=Er(lo.l,uo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},po=new K;K.NAMES=co;var mo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ho=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends io{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=new U,vo=new U,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new Ci,ts=new Ci,ns=new Ci,rs=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_o.subVectors(e,t),r.cross(_o);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_o.subVectors(r,t),vo.subVectors(n,t),yo.subVectors(e,t);let a=_o.dot(_o),o=_o.dot(vo),s=_o.dot(yo),c=vo.dot(vo),l=vo.dot(yo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bo)!==null&&bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bo.x),s.addScaledVector(a,bo.y),s.addScaledVector(o,bo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(es,i.x),a.addScaledVector(ts,i.y),a.addScaledVector(ns,i.z),a}static isFrontFacing(e,t,n,r){return _o.subVectors(n,t),vo.subVectors(e,t),_o.cross(vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _o.subVectors(this.c,this.b),vo.subVectors(this.a,this.b),_o.cross(vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xo.subVectors(r,n),So.subVectors(i,n),wo.subVectors(e,n);let s=xo.dot(wo),c=So.dot(wo);if(s<=0&&c<=0)return t.copy(n);To.subVectors(e,r);let l=xo.dot(To),u=So.dot(To);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xo,a);Eo.subVectors(e,i);let f=xo.dot(Eo),p=So.dot(Eo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(So,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,os):os.fromBufferAttribute(r,t),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),hs.subVectors(this.max,ms),cs.subVectors(e.a,ms),ls.subVectors(e.b,ms),us.subVectors(e.c,ms),!ys(vs,cs,ls,us,hs)))return!1;ds.subVectors(ls,cs),fs.subVectors(us,ls),ps.subVectors(cs,us);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-ps.z,ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,ps.z,0,-ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-ps.y,ps.x,0];return ys(t,cs,ls,us,hs)?(gs.crossVectors(ds,fs),t=[gs.x,gs.y,gs.z],ys(t,cs,ls,us,hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new U,new U,new U,new U,new U,new U,new U,new U],os=new U,ss=new is,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,vs=[1,0,0,0,1,0,0,0,1];function ys(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_s.fromArray(e,a);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),s=t.dot(_s),c=n.dot(_s),l=r.dot(_s);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bs=new U,xs=new H,Ss=0,Cs=class extends yr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mn,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:ti(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix4(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyNormalMatrix(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.transformDirection(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.array):Math.round(e*t)}},ws=class extends Cs{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ts=class extends Cs{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Es=class extends Cs{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},ec=class extends Cs{constructor(e,t,n){super(new Int16Array(e),t,n)}},tc=class extends Cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nc=class extends Cs{constructor(e,t,n){super(new Int32Array(e),t,n)}},rc=class extends Cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ic=class extends Cs{constructor(e,t,n){typeof Float16Array<`u`?super(new Float16Array(e),t,n):(_r(`Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array.`),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},q=class extends Cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},ac=new is,oc=new U,sc=new U,cc=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ac.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oc.subVectors(e,this.center);let t=oc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oc.copy(e.center).add(sc)),this.expandByPoint(oc.copy(e.center).sub(sc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lc=0,uc=new G,dc=new io,fc=new U,pc=new is,mc=new is,hc=new U,gc=new U,_c=new U,J=class e extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=wr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?rc:tc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uc.makeRotationFromQuaternion(e),this.applyMatrix4(uc),this}rotateX(e){return uc.makeRotationX(e),this.applyMatrix4(uc),this}rotateY(e){return uc.makeRotationY(e),this.applyMatrix4(uc),this}rotateZ(e){return uc.makeRotationZ(e),this.applyMatrix4(uc),this}translate(e,t,n){return uc.makeTranslation(e,t,n),this.applyMatrix4(uc),this}scale(e,t,n){return uc.makeScale(e,t,n),this.applyMatrix4(uc),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fc).negate(),this.translate(fc.x,fc.y,fc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pc.setFromBufferAttribute(n),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,pc.min),_c.addVectors(this.boundingBox.max,pc.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(pc.min),this.boundingBox.expandByPoint(pc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(pc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mc.setFromBufferAttribute(n),this.morphTargetsRelative?(gc.addVectors(pc.min,mc.min),_c.addVectors(pc.max,mc.max),pc.expandByPoint(gc),pc.expandByPoint(_c)):(pc.expandByPoint(mc.min),pc.expandByPoint(mc.max))}pc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hc.fromBufferAttribute(a,t),o&&(fc.fromBufferAttribute(e,t),hc.add(fc)),r=Math.max(r,n.distanceToSquared(hc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hc.fromBufferAttribute(e,t),hc.normalize(),e.setXYZ(t,hc.x,hc.y,hc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cs(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mn,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bc=new U,xc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ti(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix4(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyNormalMatrix(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.transformDirection(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){hr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.data.array):Math.round(e*t)}},Sc=new U,Cc=new U,wc=new W,Tc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sc.subVectors(n,t).cross(Cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wc.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ec=0,el=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=wr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},tl=class extends el{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nl,rl=new U,il=new U,al=new U,ol=new H,sl=new H,cl=new G,ll=new U,ul=new U,dl=new U,fl=new H,pl=new H,ml=new H,hl=class extends io{constructor(e=new tl){if(super(),this.isSprite=!0,this.type=`Sprite`,nl===void 0){nl=new J;let e=new vc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);nl.setIndex([0,1,2,0,2,3]),nl.setAttribute(`position`,new xc(e,3,0,!1)),nl.setAttribute(`uv`,new xc(e,2,3,!1))}this.geometry=nl,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),il.setFromMatrixScale(this.matrixWorld),cl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),al.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&il.multiplyScalar(-al.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gl(ll.set(-.5,-.5,0),al,a,il,r,i),gl(ul.set(.5,-.5,0),al,a,il,r,i),gl(dl.set(.5,.5,0),al,a,il,r,i),fl.set(0,0),pl.set(1,0),ml.set(1,1);let o=e.ray.intersectTriangle(ll,ul,dl,!1,rl);if(o===null&&(gl(ul.set(-.5,.5,0),al,a,il,r,i),pl.set(0,1),(o=e.ray.intersectTriangle(ll,dl,ul,!1,rl))===null))return;let s=e.ray.origin.distanceTo(rl);s<e.near||s>e.far||t.push({distance:s,point:rl.clone(),uv:rs.getInterpolation(rl,ll,ul,dl,fl,pl,ml,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gl(e,t,n,r,i,a){ol.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?sl.copy(ol):(sl.x=a*ol.x-i*ol.y,sl.y=i*ol.x+a*ol.y),e.copy(t),e.x+=sl.x,e.y+=sl.y,e.applyMatrix4(cl)}var _l=new U,vl=new U,yl=class extends io{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){_l.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(_l);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){_l.setFromMatrixPosition(e.matrixWorld),vl.setFromMatrixPosition(this.matrixWorld);let n=_l.distanceTo(vl)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},bl=new U,xl=new U,Sl=new U,Cl=new U,wl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bl.copy(this.origin).addScaledVector(this.direction,t),bl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(xl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sl),o=Cl.dot(this.direction),s=-Cl.dot(Sl),c=Cl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xl).addScaledVector(Sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;bl.subVectors(e.center,this.origin);let n=bl.dot(this.direction),r=bl.dot(bl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=I*ae-te*ie,ce=ne*te-re*I;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ee*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tl=class extends el{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},El=new G,eu=new wl,tu=new cc,nu=new U,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new H,uu=new H,du=new H,fu=new Ci,pu=new Ci,mu=new U,hu=new U,gu=class extends io{constructor(e=new J,t=new Tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fu.fromBufferAttribute(a[e],t),o?pu.addScaledVector(fu,r):pu.addScaledVector(fu.sub(n),r))}n.add(pu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(i),eu.copy(e.ray).recast(e.near),tu.containsPoint(eu.origin)===!1&&(eu.intersectSphere(tu,nu)===null||eu.origin.distanceToSquared(nu)>(e.far-e.near)**2)||(El.copy(i).invert(),eu.copy(e.ray).applyMatrix4(El),(n.boundingBox===null||eu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_u(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_u(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_u(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_u(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _u(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ru),e.getVertexAttribute(`position`,c,iu),e.getVertexAttribute(`position`,l,au);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hu.copy(s),hu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hu);return c<n.near||c>n.far?null:{distance:c,point:hu.clone(),object:e}}(e,t,n,r,ru,iu,au,mu);if(u){let t=new U;rs.getBarycoord(mu,ru,iu,au,t),i&&(e.getVertexAttribute(`uv`,s,lu),e.getVertexAttribute(`uv`,c,uu),e.getVertexAttribute(`uv`,l,du),u.uv=new H().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lu),e.getVertexAttribute(`uv1`,c,uu),e.getVertexAttribute(`uv1`,l,du),u.uv1=new H().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),o&&(e.getVertexAttribute(`normal`,s,ou),e.getVertexAttribute(`normal`,c,su),e.getVertexAttribute(`normal`,l,cu),u.normal=new U().addScaledVector(ou,t.x).addScaledVector(su,t.y).addScaledVector(cu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};rs.getNormal(ru,iu,au,n.normal),u.face=n,u.barycoord=t}return u}var vu=new Ci,yu=new Ci,bu=new Ci,xu=new Ci,Su=new Ci,Cu=new U,wu=new cc,Tu=new G,Eu=new wl,ed=class extends gu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new is),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingBox.expandByPoint(Cu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingSphere.expandByPoint(Cu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(r),e.ray.intersectsSphere(wu)!==!1&&(Tu.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Tu),this.boundingBox===null||Eu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Eu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Su.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Su),n.x=Su.x,n.y=Su.y,n.z=Su.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ci,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yu.fromBufferAttribute(r.attributes.skinIndex,e),bu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vu.copy(t),t.set(0,0,0,0)):(vu.set(t.x,t.y,t.z,1),t.set(0,0,0)),vu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bu.getComponent(e);if(r!==0){let i=yu.getComponent(e);xu.copy(vu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xu,r)}}return t.isVector4&&(t.w=vu.w),t.applyMatrix4(this.bindMatrixInverse)}},td=class extends io{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nd=class extends Si{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new G,id=new G,ad=class e{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:id;rd.multiplyMatrices(i,t[r]),rd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nd(t,e,e,P,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new td),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},od=class extends Cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sd=new G,cd=new G,ld=[],ud=new is,dd=new G,fd=new gu,pd=new cc,md=class extends gu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),ud.copy(e.boundingBox).applyMatrix4(sd),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),pd.copy(e.boundingSphere).applyMatrix4(sd),this.boundingSphere.union(pd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fd.geometry=this.geometry,fd.material=this.material,fd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(n),e.ray.intersectsSphere(pd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sd),cd.multiplyMatrices(n,sd),fd.matrixWorld=cd,fd.raycast(e,ld);for(let e=0,n=ld.length;e<n;e++){let n=ld[e];n.instanceId=i,n.object=this,t.push(n)}ld.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(r*this.count),r,this.count,I,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hd=new cc,gd=new H(.5,.5),_d=new U,vd=class{constructor(e=new Tc,t=new Tc,n=new Tc,r=new Tc,i=new Tc,a=new Tc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hd)}intersectsSprite(e){return hd.center.set(0,0,0),hd.radius=.7071067811865476+gd.distanceTo(e.center),hd.applyMatrix4(e.matrixWorld),this.intersectsSphere(hd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_d.x=r.normal.x>0?e.max.x:e.min.x,_d.y=r.normal.y>0?e.max.y:e.min.y,_d.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_d)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new G,bd=class e{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vd),n[e].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function xd(e,t){return e-t}function Sd(e,t){return e.z-t.z}function Cd(e,t){return t.z-e.z}var t=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Td=new G,Ed=new K(1,1,1),ef=new vd,tf=new bd,nf=new is,rf=new cc,af=new U,of=new U,sf=new U,cf=new U,lf=new t,uf=new gu,df=[];function ff(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function pf(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var mf=class extends gu{constructor(e,t,n=t*2,r){super(new J,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new nd(new Uint32Array(e*e),e,e,te,w)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new nd(new Float32Array(e*e*4),e,e,P,T);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new nd(new Float32Array(e*e*4).fill(1),e,e,P,T);t.colorSpace=di.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new Cs(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Cs(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingBoxAt(r,nf).applyMatrix4(Td),e.union(nf)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingSphereAt(r,rf).applyMatrix4(Td),e.union(rf)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=ar(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Td.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(Ed.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?i[o=ar(this._availableGeometryIds)]=r:(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);ff(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,ir(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,ir(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new is,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(af.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new cc;this.getBoundingBoxAt(e,nf),nf.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),af.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(af))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);pf(this._multiDrawCounts,r),pf(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);pf(this._mergedDrawCounts,a),pf(this._mergedDrawStarts,o),pf(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),pf(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),pf(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),pf(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new J,this._initializeGeometry(r));let i=this.geometry;r.index&&pf(r.index.array,i.index.array);for(let e in r.attributes)pf(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(i),e.ray.intersectsSphere(rf)!==!1){uf.material=this.material,uf.geometry.index=a.index,uf.geometry.attributes=a.attributes,uf.geometry.boundingBox===null&&(uf.geometry.boundingBox=new is),uf.geometry.boundingSphere===null&&(uf.geometry.boundingSphere=new cc);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];uf.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,uf.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,uf.geometry.boundingBox),this.getBoundingSphereAt(o,uf.geometry.boundingSphere),uf.raycast(e,df);for(let e=0,n=df.length;e<n;e++){let n=df[e];n.object=this,n.batchId=a,t.push(n)}df.length=0}uf.material=null,uf.geometry.index=null,uf.geometry.attributes={},uf.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?tf:ef;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){Td.copy(this.matrixWorld).invert(),of.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Td),sf.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Td);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td);let n=!1;if(h&&(n=!_.intersectsSphere(rf)),!n){let n=m[t],r=cf.subVectors(rf.center,of).dot(sf);lf.push(n.start,n.count,r,e)}}let t=lf.list,i=this.customSort;i===null?t.sort(n.transparent?Cd:Sd):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}lf.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td),n=!_.intersectsSphere(rf)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},hf=class extends el{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gf=new U,_f=new U,vf=new G,yf=new wl,bf=new cc,xf=new U,Sf=new U,Cf=class extends io{constructor(e=new J,t=new hf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gf.fromBufferAttribute(t,e-1),_f.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gf.distanceTo(_f);e.setAttribute(`lineDistance`,new q(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bf.copy(n.boundingSphere),bf.applyMatrix4(r),bf.radius+=i,e.ray.intersectsSphere(bf)===!1)return;vf.copy(r).invert(),yf.copy(e.ray).applyMatrix4(vf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wf(this,e,yf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wf(this,e,yf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wf(this,e,yf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wf(this,e,yf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gf.fromBufferAttribute(s,i),_f.fromBufferAttribute(s,a),n.distanceSqToSegment(gf,_f,xf,Sf)>r)return;xf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xf);if(!(c<t.near||c>t.far))return{distance:c,point:Sf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tf=new U,Ef=new U,ep=class extends Cf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tf.distanceTo(Ef);e.setAttribute(`lineDistance`,new q(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tp=class extends Cf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},np=class extends el{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new G,ip=new wl,ap=new cc,op=new U,sp=class extends io{constructor(e=new J,t=new np){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(r),ap.radius+=i,e.ray.intersectsSphere(ap)===!1)return;rp.copy(r).invert(),ip.copy(e.ray).applyMatrix4(rp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);op.fromBufferAttribute(l,n),cp(op,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)op.fromBufferAttribute(l,a),cp(op,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cp(e,t,n,r,i,a,o){let s=ip.distanceSqToPoint(e);if(s<n){let n=new U;ip.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lp=class extends Si{constructor(e,t,n,r,i=m,a=m,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},up=class extends lp{constructor(e,t,n,r,i,a,o,s){super({},e,t,n,r,i,a,o,s),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},dp=class extends Si{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=l,this.minFilter=l,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this}},fp=class extends Si{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},pp=class extends fp{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=s,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends fp{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},hp=class extends Si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gp=class extends Si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_p=class extends Si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let l=e?e.parentNode:null;l!==null&&`requestPaint`in l&&(l.onpaint=()=>{this.needsUpdate=!0},l.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&`onpaint`in e&&(e.onpaint=null),super.dispose()}},vp=class extends Si{constructor(e,t,n=w,r,i,a,o=l,s=l,c,u=F,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yp=class extends vp{constructor(e,t=w,n=301,r,i,a=l,o=l,s,c=F){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bp=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xp=class e extends J{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sp=class e extends J{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cp=class e extends J{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wp=class e extends J{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tp=class e extends wp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ep=class e extends J{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},em=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tm=new U,nm=new U,rm=new U,im=new rs,am=class extends J{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(Sr*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=im;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),im.getNormal(rm),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=im[s[e]],d=im[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(rm.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:rm.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;tm.fromBufferAttribute(i,t),nm.fromBufferAttribute(i,n),u.push(tm.x,tm.y,tm.z),u.push(nm.x,nm.y,nm.z)}this.setAttribute(`position`,new q(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},om=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sm=class extends om{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cm=class extends sm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var um=new U,dm=new U,fm=new n,pm=new n,mm=new n,hm=class extends om{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dm.subVectors(n[0],n[1]).add(n[0]),s=dm);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(um.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=um),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fm.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fm.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fm.calc(o),pm.calc(o),mm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _m(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ym=class extends om{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bm=class extends om{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y),vm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xm=class extends om{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sm=class extends om{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cm=class extends om{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wm=class extends om{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y),_m(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tm=class extends om{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gm(a,o.x,s.x,c.x,l.x),gm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Em=Object.freeze({__proto__:null,ArcCurve:cm,CatmullRomCurve3:hm,CubicBezierCurve:ym,CubicBezierCurve3:bm,EllipseCurve:sm,LineCurve:xm,LineCurve3:Sm,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:wm,SplineCurve:Tm}),eh=class extends om{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Em[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Em[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},th=class extends eh{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xm(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cm(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ym(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nh=class extends th{constructor(e){super(e),this.uuid=wr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new th().fromJSON(n))}return this}};function rh(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ih(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ih(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hh(o))}i.sort(dh);for(let e=0;e<i.length;e++)n=fh(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return oh(a,o,n,s,c,l,0),o}function ih(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eh(i/r|0,e[i],e[i+1],a);return a&&bh(a,a.next)&&(eg(a),a=a.next),a}function ah(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bh(n,n.next)||yh(n.prev,n,n.next)===0)){if(eg(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function oh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ch(e,r,i,a):sh(e))t.push(c.i,e.i,l.i),eg(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lh(ah(e),t),oh(e,t,n,r,i,a,2)):o===2&&uh(e,t,n,r,i,a):oh(ah(e),t,n,r,i,a,1);break}}}function sh(e){let t=e.prev,n=e.next;if(yh(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_h(r,o,i,s,a,c,p.x,p.y)&&yh(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ch(e,t,n,r){let i=e.prev,a=e.next;if(yh(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mh(f,p,t,n,r),_=mh(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lh(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bh(r,i)&&xh(r,n,n.next,i)&&wh(r,i)&&wh(i,r)&&(t.push(r.i,n.i,i.i),eg(n),eg(n.next),n=e=i),n=n.next}while(n!==e);return ah(n)}function uh(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vh(o,e)){let s=Th(o,e);o=ah(o,o.next),s=ah(s,s.next),oh(o,t,n,r,i,a,0),oh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dh(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fh(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bh(e,n))return n;do{if(bh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ph(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Th(n,e);return ah(r,r.next),ah(n,n.next)}function ph(e,t){return yh(e.prev,e,t.prev)<0&&yh(t.next,e,e.next)<0}function mh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _h(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gh(e,t,n,r,i,a,o,s)}function vh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wh(e,t)&&wh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yh(e.prev,e,t.prev)||yh(e,t.prev,t))||bh(e,t)&&yh(e.prev,e,e.next)>0&&yh(t.prev,t,t.next)>0)}function yh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bh(e,t){return e.x===t.x&&e.y===t.y}function xh(e,t,n,r){let i=Ch(yh(e,t,n)),a=Ch(yh(e,t,r)),o=Ch(yh(n,r,e)),s=Ch(yh(n,r,t));return!!(i!==a&&o!==s||i===0&&Sh(e,n,t)||a===0&&Sh(e,r,t)||o===0&&Sh(n,e,r)||s===0&&Sh(n,t,r))}function Sh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ch(e){return e>0?1:e<0?-1:0}function wh(e,t){return yh(e.prev,e,e.next)<0?yh(e,t,e.next)>=0&&yh(e,e.prev,t)>=0:yh(e,t,e.prev)<0||yh(e,e.next,t)<0}function Th(e,t){let n=tg(e.i,e.x,e.y),r=tg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eh(e,t,n,r){let i=tg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function eg(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ng=class{static triangulate(e,t,n=2){return rh(e,t,n)}},rg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ig(e),ag(n,e);let a=e.length;t.forEach(ig);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ag(n,t[e]);let o=ng.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ig(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ag(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var og=class e extends J{constructor(e=new nh([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?sg:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rg.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rg.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=rg.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=rg.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Em[i.type]().fromJSON(i)),new e(r,t.options)}},sg={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},cg=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lg=class e extends J{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ug=class e extends Ep{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dg=class e extends J{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fg=class e extends J{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pg=class e extends J{constructor(e=new nh([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rg.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rg.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rg.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mg=class e extends J{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hg=class e extends Ep{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gg=class e extends J{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_g=class e extends J{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new U,d=new U,f=new U,p=new U,m=new U,h=new U,g=new U;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},vg=class e extends J{constructor(e=new wm(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Em[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},yg=class extends J{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,i=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=Math.min(o.count,l+u);e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new q(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bg(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}var xg=Object.freeze({__proto__:null,BoxGeometry:xp,CapsuleGeometry:Sp,CircleGeometry:Cp,ConeGeometry:Tp,CylinderGeometry:wp,DodecahedronGeometry:em,EdgesGeometry:am,ExtrudeGeometry:og,IcosahedronGeometry:cg,LatheGeometry:lg,OctahedronGeometry:ug,PlaneGeometry:dg,PolyhedronGeometry:Ep,RingGeometry:fg,ShapeGeometry:pg,SphereGeometry:mg,TetrahedronGeometry:hg,TorusGeometry:gg,TorusKnotGeometry:_g,TubeGeometry:vg,WireframeGeometry:yg}),Sg=class extends el{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new K(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Cg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tg(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=Cg(e[n]);for(let e in r)t[e]=r[e]}return t}function Tg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:di.workingColorSpace}var e_={clone:Cg,merge:r},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r_=class extends el{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cg(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ci().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},i_=class extends r_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},a_=class extends el{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},o_=class extends a_{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},s_=class extends el{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new K(0xffffff),this.specular=new K(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c_=class extends el{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l_=class extends el{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},u_=class extends el{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d_=class extends el{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},f_=class extends el{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=class extends el{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new K(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},m_=class extends hf{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function h_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function g_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function __(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function v_(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function y_(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function b_(e,t,n,r,i=30){let a=e.clone();a.name=t;let o=[];for(let e=0;e<a.tracks.length;++e){let t=a.tracks[e],s=t.getValueSize(),c=[],l=[];for(let e=0;e<t.times.length;++e){let a=t.times[e]*i;if(!(a<n||a>=r)){c.push(t.times[e]);for(let n=0;n<s;++n)l.push(t.values[e*s+n])}}c.length!==0&&(t.times=h_(c,t.times.constructor),t.values=h_(l,t.values.constructor),o.push(t))}a.tracks=o;let s=1/0;for(let e=0;e<a.tracks.length;++e)s>a.tracks[e].times[0]&&(s=a.tracks[e].times[0]);for(let e=0;e<a.tracks.length;++e)a.tracks[e].shift(-1*s);return a.resetDuration(),a}function x_(e,t=0,n=e,r=30){r<=0&&(r=30);let i=n.tracks.length,a=t/r;for(let t=0;t<i;++t){let r=n.tracks[t],i=r.ValueTypeName;if(i===`bool`||i===`string`)continue;let o=e.tracks.find(function(e){return e.name===r.name&&e.ValueTypeName===i});if(o===void 0)continue;let s=0,c=r.getValueSize();r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(s=c/3);let l=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=u/3);let d=r.times.length-1,f;if(a<=r.times[0]){let e=s,t=c-s;f=r.values.slice(e,t)}else if(a>=r.times[d]){let e=d*c+s,t=e+c-s;f=r.values.slice(e,t)}else{let e=r.createInterpolant();e.evaluate(a),f=e.resultBuffer.slice()}i===`quaternion`&&new ai().fromArray(f).normalize().conjugate().toArray(f);let p=o.times.length;for(let e=0;e<p;++e)if(i===`quaternion`)for(let t=0;t<u;t+=4){let n=e*u+t;ai.multiplyQuaternionsFlat(o.values,n,f,0,o.values,n)}else{let t=e*u+l,n=u-l*2;for(let e=0;e<n;++e)o.values[t+e]-=f[e]}}return e.blendMode=wt,e}var S_=class{static convertArray(e,t){return h_(e,t)}static isTypedArray(e){return cr(e)}static hasTangents(e){return g_(e)}static getKeyframeOrder(e){return __(e)}static sortedArray(e,t,n){return v_(e,t,n)}static flattenJSON(e,t,n,r){y_(e,t,n,r)}static subclip(e,t,n,r,i=30){return b_(e,t,n,r,i)}static makeClipAdditive(e,t=0,n=e,r=30){return x_(e,t,n,r)}},C_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},w_=class extends C_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bt,endingEnd:bt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xt:i=e,o=2*t-n;break;case St:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xt:a=e,s=2*n-t;break;case St:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},T_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},E_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e1=class extends C_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r1(n,t,g,y,r);i[p]=t1(x,o,_,b,m)}return i}};function t1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=h_(t,this.TimeBufferType),this.values=h_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:h_(e.times,Array),values:h_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Array),outTangents:h_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new E_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new T_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new w_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gt:t=this.InterpolantFactoryMethodDiscrete;break;case _t:t=this.InterpolantFactoryMethodLinear;break;case vt:t=this.InterpolantFactoryMethodSmooth;break;case yt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gt;case this.InterpolantFactoryMethodLinear:return _t;case this.InterpolantFactoryMethodSmooth:return vt;case this.InterpolantFactoryMethodBezier:return yt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;g_(this.settings)&&(a1(this.settings.inTangents,e),a1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;g_(this.settings)&&(o1(this.settings.inTangents,e),o1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,g_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i1.prototype.ValueTypeName=``,i1.prototype.TimeBufferType=Float32Array,i1.prototype.ValueBufferType=Float32Array,i1.prototype.DefaultInterpolation=_t;var s1=class extends i1{constructor(e,t,n){super(e,t,n)}};s1.prototype.ValueTypeName=`bool`,s1.prototype.ValueBufferType=Array,s1.prototype.DefaultInterpolation=gt,s1.prototype.InterpolantFactoryMethodLinear=void 0,s1.prototype.InterpolantFactoryMethodSmooth=void 0;var c1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`color`;var l1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};l1.prototype.ValueTypeName=`number`;var u1=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ai.slerpFlat(i,0,a,c-o,a,c,s);return i}},d1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u1(this.times,this.values,this.getValueSize(),e)}};d1.prototype.ValueTypeName=`quaternion`,d1.prototype.InterpolantFactoryMethodSmooth=void 0;var f1=class extends i1{constructor(e,t,n){super(e,t,n)}};f1.prototype.ValueTypeName=`string`,f1.prototype.ValueBufferType=Array,f1.prototype.DefaultInterpolation=gt,f1.prototype.InterpolantFactoryMethodLinear=void 0,f1.prototype.InterpolantFactoryMethodSmooth=void 0;var p1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};p1.prototype.ValueTypeName=`vector`;var m1=class{constructor(e=``,t=-1,n=[],r=Ct){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=wr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(h1(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(i1.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=__(o);o=v_(o,1,c),s=v_(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new l1(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h1(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return l1;case`vector`:case`vector2`:case`vector3`:case`vector4`:return p1;case`color`:return c1;case`quaternion`:return d1;case`bool`:case`boolean`:return s1;case`string`:return f1}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];y_(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Float32Array),outTangents:h_(e.settings.outTangents,Float32Array)}),n}var g1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_1(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_1(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _1(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var v1=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},y1=new v1,b1=class{constructor(e){this.manager=e===void 0?y1:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};b1.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var x1={},S1=class extends Error{constructor(e,t){super(e),this.response=t}},C1=class extends b1{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=g1.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(x1[e]!==void 0){x1[e].push({onLoad:t,onProgress:n,onError:r});return}x1[e]=[],x1[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=x1[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new S1(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{g1.add(`file:${e}`,t);let n=x1[e];delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=x1[e];if(n===void 0)throw this.manager.itemError(e),t;delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},w1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=m1.parse(e[n]);t.push(r)}return t}},T1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=[],o=new fp,s=new C1(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(i.withCredentials);let c=0;function l(l){s.load(e[l],function(e){let n=i.parse(e,!0);a[l]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},(c+=1)===6&&(n.mipmapCount===1&&(o.minFilter=m),o.image=a,o.format=n.format,o.needsUpdate=!0,t&&t(o))},n,r)}if(Array.isArray(e))for(let t=0,n=e.length;t<n;++t)l(t);else s.load(e,function(e){let n=i.parse(e,!0);if(n.isCubemap){let e=n.mipmaps.length/n.mipmapCount;for(let t=0;t<e;t++){a[t]={mipmaps:[]};for(let e=0;e<n.mipmapCount;e++)a[t].mipmaps.push(n.mipmaps[t*n.mipmapCount+e]),a[t].format=n.format,a[t].width=n.width,a[t].height=n.height}o.image=a}else o.image.width=n.width,o.image.height=n.height,o.mipmaps=n.mipmaps;n.mipmapCount===1&&(o.minFilter=m),o.format=n.format,o.needsUpdate=!0,t&&t(o)},n,r);return o}},E1=new WeakMap,e0=class extends b1{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=E1.get(a);e===void 0&&(e=[],E1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=lr(`img`);function s(){l(),t&&t(this);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}E1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),g1.remove(`image:${e}`);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}E1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),g1.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},t0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new hp;i.colorSpace=nn;let a=new e0(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function s(n){a.load(e[n],function(e){i.images[n]=e,++o===6&&(i.needsUpdate=!0,t&&t(i))},void 0,r)}for(let t=0;t<e.length;++t)s(t);return i}},n0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new nd,o=new C1(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?B(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new nd;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?s:t.wrapS,e.wrapT=t.wrapT===void 0?s:t.wrapT,e.magFilter=t.magFilter===void 0?m:t.magFilter,e.minFilter=t.minFilter===void 0?m:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=_),t.mipmapCount===1&&(e.minFilter=m),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},r0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new Si,a=new e0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},i0=class extends io{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},a0=class extends i0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},o0=new G,s0=new U,c0=new U,l0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){o0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(o0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},u0=new U,d0=new ai,f0=new U,p0=class extends io{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},m0=new U,h0=new H,g0=new H,_0=class extends p0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){m0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(m0.x,m0.y).multiplyScalar(-e/m0.z),m0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(m0.x,m0.y).multiplyScalar(-e/m0.z)}getViewSize(e,t){return this.getViewBounds(e,h0,g0),t.subVectors(g0,h0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},v0=class extends l0{constructor(){super(new _0(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},y0=class extends i0{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},b0=class extends l0{constructor(){super(new _0(90,1,.5,500)),this.isPointLightShadow=!0}},x0=class extends i0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},S0=class extends p0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},C0=class extends l0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},w0=class extends i0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.shadow=new C0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},T0=class extends i0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},E0=class extends i0{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type=`RectAreaLight`,this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ev=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*r),t.addScaledVector(a[2],.488603*i),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*r*1.092548),t.addScaledVector(a[5],r*i*1.092548),t.addScaledVector(a[6],.315392*(3*i*i-1)),t.addScaledVector(a[7],n*i*1.092548),t.addScaledVector(a[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*r),t.addScaledVector(a[2],1.023328*i),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*r),t.addScaledVector(a[5],.858086*r*i),t.addScaledVector(a[6],.743125*i*i-.247708),t.addScaledVector(a[7],.858086*n*i),t.addScaledVector(a[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let n=e.x,r=e.y,i=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*i,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*i,t[6]=.315392*(3*i*i-1),t[7]=1.092548*n*i,t[8]=.546274*(n*n-r*r)}},tv=class extends i0{constructor(e=new ev,t=1){super(void 0,t),_r(`LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.`),this.isLightProbe=!0,this.type=`LightProbe`,this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},nv={},rv=class e extends b1{constructor(e){super(e),this.textures={}}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(t){return e.createMaterialFromType(t)}static createMaterialFromType(e){let t={ShadowMaterial:Sg,SpriteMaterial:tl,RawShaderMaterial:i_,ShaderMaterial:r_,PointsMaterial:np,MeshPhysicalMaterial:o_,MeshStandardMaterial:a_,MeshPhongMaterial:s_,MeshToonMaterial:c_,MeshNormalMaterial:l_,MeshLambertMaterial:u_,MeshDepthMaterial:d_,MeshDistanceMaterial:f_,MeshBasicMaterial:Tl,MeshMatcapMaterial:p_,LineDashedMaterial:m_,LineBasicMaterial:hf,Material:el,...nv}[e],n;return t===void 0?(_r(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),n=new el):n=new t,n}static registerMaterial(e,t){nv[e]=t}},iv=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},av=class extends J{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ov=class extends vc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},sv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t={},n={};function r(e,r){if(t[r]!==void 0)return t[r];let i=e.interleavedBuffers[r],a=function(e,t){if(n[t]!==void 0)return n[t];let r=e.arrayBuffers[t],i=new Uint32Array(r).buffer;return n[t]=i,i}(e,i.buffer),o=sr(i.type,a),s;return s=i.isInstancedInterleavedBuffer?new ov(o,i.stride,i.meshPerAttribute):new vc(o,i.stride),s.uuid=i.uuid,i.usage!==void 0&&s.setUsage(i.usage),t[r]=s,s}let i=e.isInstancedBufferGeometry?new av:new J;e.isInstancedBufferGeometry&&typeof e.instanceCount==`number`&&(i.instanceCount=e.instanceCount);let a=e.data.index;if(a!==void 0){let e=sr(a.type,a.array);i.setIndex(new Cs(e,1))}let o=e.data.attributes;for(let t in o){let n=o[t],a;if(n.isInterleavedBufferAttribute)a=new xc(r(e.data,n.data),n.itemSize,n.offset,n.normalized);else{let e=sr(n.type,n.array);a=n.isInstancedBufferAttribute?new od(e,n.itemSize,n.normalized,n.meshPerAttribute):new Cs(e,n.itemSize,n.normalized)}n.name!==void 0&&(a.name=n.name),n.usage!==void 0&&a.setUsage(n.usage),n.gpuType!==void 0&&(a.gpuType=n.gpuType),i.setAttribute(t,a)}let s=e.data.morphAttributes;if(s)for(let t in s){let n=s[t],a=[];for(let t=0,i=n.length;t<i;t++){let i=n[t],o;o=i.isInterleavedBufferAttribute?new xc(r(e.data,i.data),i.itemSize,i.offset,i.normalized):new Cs(sr(i.type,i.array),i.itemSize,i.normalized),i.name!==void 0&&(o.name=i.name),i.usage!==void 0&&o.setUsage(i.usage),i.gpuType!==void 0&&(o.gpuType=i.gpuType),a.push(o)}i.morphAttributes[t]=a}e.data.morphTargetsRelative&&(i.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let e=0,t=c.length;e!==t;++e){let t=c[e],n=t.count===null?1/0:t.count;i.addGroup(t.start,n,t.materialIndex)}let l=e.data.boundingSphere;return l!==void 0&&(i.boundingSphere=new cc().fromJSON(l)),e.name&&(i.name=e.name),e.userData&&(i.userData=e.userData),i}},cv={},lv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new C1(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(n){let a=null;try{a=JSON.parse(n)}catch(t){r!==void 0&&r(t),B(`ObjectLoader: Can't parse `+e+`.`,t.message);return}let o=a.metadata;o===void 0||o.type===void 0||o.type.toLowerCase()===`geometry`?(r!==void 0&&r(Error(`THREE.ObjectLoader: Can't load `+e)),B(`ObjectLoader: Can't load `+e)):i.parse(a,t)},n,r)}async loadAsync(e,t){let n=this,r=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let i=new C1(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let a=await i.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(t){throw Error(`THREE.ObjectLoader: Can't parse `+e+`. `+t.message)}let s=o.metadata;if(s===void 0||s.type===void 0||s.type.toLowerCase()===`geometry`)throw Error(`THREE.ObjectLoader: Can't load `+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,r),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,s,o,n),l=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,l),this.bindLightTargets(c),t!==void 0){let e=!1;for(let t in a)if(a[t].data instanceof HTMLImageElement){e=!0;break}e===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),i=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,i),o=this.parseMaterials(e.materials,a),s=this.parseObject(e.object,r,o,a,t),c=this.parseSkeletons(e.skeletons,s);return this.bindSkeletons(s,c),this.bindLightTargets(s),s}static registerGeometry(e,t){cv[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let r=new nh().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse(function(e){e.isBone&&(r[e.uuid]=e)}),e!==void 0)for(let t=0,i=e.length;t<i;t++){let i=new ad().fromJSON(e[t],r);n[i.uuid]=i}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new sv;for(let i=0,a=e.length;i<a;i++){let a,o=e[i];switch(o.type){case`BufferGeometry`:case`InstancedBufferGeometry`:a=r.parse(o);break;default:o.type in xg?a=xg[o.type].fromJSON(o,t):o.type in cv?a=cv[o.type].fromJSON(o,t):z(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=o.uuid,o.name!==void 0&&(a.name=o.name),o.userData!==void 0&&(a.userData=o.userData),n[o.uuid]=a}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let i=new rv;i.setTextures(t);for(let t=0,a=e.length;t<a;t++){let a=e[t];n[a.uuid]===void 0&&(n[a.uuid]=i.parse(a)),r[a.uuid]=n[a.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],i=m1.parse(r);t[i.uuid]=i}return t}parseImages(e,t){let n=this,r={},i;function a(e){return typeof e==`string`?function(e){return e=n.manager.resolveURL(e),n.manager.itemStart(e),i.load(e,function(){n.manager.itemEnd(e)},void 0,function(){n.manager.itemError(e),n.manager.itemEnd(e)})}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e):e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(i=new e0(new v1(t))).setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let t=0,n=e.length;t<n;t++){let n=e[t],i=n.url;if(Array.isArray(i)){let e=[];for(let t=0,n=i.length;t<n;t++){let n=a(i[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}r[n.uuid]=new _i(e)}else{let e=a(n.url);r[n.uuid]=new _i(e)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function i(e){if(typeof e==`string`){let n=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:t.resourcePath+e;return await r.loadAsync(n)}return e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(r=new e0(this.manager)).setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let t=0,r=e.length;t<r;t++){let r=e[t],a=r.url;if(Array.isArray(a)){let e=[];for(let t=0,n=a.length;t<n;t++){let n=await i(a[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}n[r.uuid]=new _i(e)}else{let e=await i(r.url);n[r.uuid]=new _i(e)}}}return n}parseTextures(e,t){function n(e,t){return typeof e==`number`?e:(z(`ObjectLoader.parseTexture: Constant should be in numeric form.`,e),t[e])}let r={};if(e!==void 0)for(let i=0,a=e.length;i<a;i++){let a=e[i];a.image===void 0&&z(`ObjectLoader: No "image" specified for`,a.uuid),t[a.image]===void 0&&z(`ObjectLoader: Undefined image`,a.image);let o=t[a.image],s=o.data,c;Array.isArray(s)?(c=new hp,s.length===6&&(c.needsUpdate=!0)):(c=s&&s.data?new nd:new Si,s&&(c.needsUpdate=!0)),c.source=o,c.uuid=a.uuid,a.name!==void 0&&(c.name=a.name),a.mapping!==void 0&&(c.mapping=n(a.mapping,uv)),a.channel!==void 0&&(c.channel=a.channel),a.offset!==void 0&&c.offset.fromArray(a.offset),a.repeat!==void 0&&c.repeat.fromArray(a.repeat),a.center!==void 0&&c.center.fromArray(a.center),a.rotation!==void 0&&(c.rotation=a.rotation),a.wrap!==void 0&&(c.wrapS=n(a.wrap[0],dv),c.wrapT=n(a.wrap[1],dv)),a.format!==void 0&&(c.format=a.format),a.internalFormat!==void 0&&(c.internalFormat=a.internalFormat),a.type!==void 0&&(c.type=a.type),a.colorSpace!==void 0&&(c.colorSpace=a.colorSpace),a.minFilter!==void 0&&(c.minFilter=n(a.minFilter,fv)),a.magFilter!==void 0&&(c.magFilter=n(a.magFilter,fv)),a.anisotropy!==void 0&&(c.anisotropy=a.anisotropy),a.flipY!==void 0&&(c.flipY=a.flipY),a.generateMipmaps!==void 0&&(c.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(c.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(c.compareFunction=a.compareFunction),a.normalized!==void 0&&(c.normalized=a.normalized),a.userData!==void 0&&(c.userData=a.userData),r[a.uuid]=c}return r}parseObject(e,t,n,r,i){let a,o,s;function c(e){return t[e]===void 0&&z(`ObjectLoader: Undefined geometry`,e),t[e]}function l(e){if(e!==void 0){if(Array.isArray(e)){let t=[];for(let r=0,i=e.length;r<i;r++){let i=e[r];n[i]===void 0&&z(`ObjectLoader: Undefined material`,i),t.push(n[i])}return t}return n[e]===void 0&&z(`ObjectLoader: Undefined material`,e),n[e]}}function u(e){return r[e]===void 0&&z(`ObjectLoader: Undefined texture`,e),r[e]}switch(e.type){case`Scene`:a=new go,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new K(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type===`Fog`?a.fog=new ho(e.fog.color,e.fog.near,e.fog.far):e.fog.type===`FogExp2`&&(a.fog=new mo(e.fog.color,e.fog.density)),e.fog.name!==``&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case`PerspectiveCamera`:a=new _0(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`OrthographicCamera`:a=new S0(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`AmbientLight`:a=new T0(e.color,e.intensity);break;case`DirectionalLight`:a=new w0(e.color,e.intensity),a.target=e.target||``;break;case`PointLight`:a=new x0(e.color,e.intensity,e.distance,e.decay);break;case`RectAreaLight`:a=new E0(e.color,e.intensity,e.width,e.height);break;case`SpotLight`:a=new y0(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||``,e.map!==void 0&&(a.map=u(e.map));break;case`HemisphereLight`:a=new a0(e.color,e.groundColor,e.intensity);break;case`LightProbe`:a=new tv(new ev().fromArray(e.sh),e.intensity);break;case`SkinnedMesh`:o=c(e.geometry),s=l(e.material),a=new ed(o,s),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case`Mesh`:o=c(e.geometry),s=l(e.material),a=new gu(o,s);break;case`InstancedMesh`:o=c(e.geometry),s=l(e.material);let t=e.count,n=e.instanceMatrix,r=e.instanceColor;a=new md(o,s,t),a.instanceMatrix=new od(new Float32Array(n.array),16),r!==void 0&&(a.instanceColor=new od(new Float32Array(r.array),r.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=u(e.morphTexture.uuid));break;case`BatchedMesh`:o=c(e.geometry),s=l(e.material),a=new mf(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,s),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(e=>{let t=null,n=null;return e.boundingBox!==void 0&&(t=new is().fromJSON(e.boundingBox)),e.boundingSphere!==void 0&&(n=new cc().fromJSON(e.boundingSphere)),{...e,boundingBox:t,boundingSphere:n}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((e,t)=>e-t),a._availableGeometryIds=e.availableGeometryIds.slice().sort((e,t)=>e-t),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=u(e.matricesTexture.uuid),a._indirectTexture=u(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=u(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new cc().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new is().fromJSON(e.boundingBox));break;case`LOD`:a=new yl;break;case`Line`:a=new Cf(c(e.geometry),l(e.material));break;case`LineLoop`:a=new tp(c(e.geometry),l(e.material));break;case`LineSegments`:a=new ep(c(e.geometry),l(e.material));break;case`PointCloud`:case`Points`:a=new sp(c(e.geometry),l(e.material));break;case`Sprite`:a=new hl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case`Group`:a=new ao;break;case`Bone`:a=new td;break;default:a=new io}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new U().fromArray(e.pivot)),e.matrix===void 0?(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)):(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let o=e.children;for(let e=0;e<o.length;e++)a.add(this.parseObject(o[e],t,n,r,i))}if(e.animations!==void 0){let t=e.animations;for(let e=0;e<t.length;e++){let n=t[e];a.animations.push(i[n])}}if(e.type===`LOD`){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let t=e.levels;for(let e=0;e<t.length;e++){let n=t[e],r=a.getObjectByProperty(`uuid`,n.object);r!==void 0&&a.addLevel(r,n.distance,n.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(e){if(e.isSkinnedMesh===!0&&e.skeleton!==void 0){let n=t[e.skeleton];n===void 0?z(`ObjectLoader: No skeleton found with UUID:`,e.skeleton):e.bind(n,e.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,r=e.getObjectByProperty(`uuid`,n);t.target=r===void 0?new io:r}})}},uv={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304},dv={RepeatWrapping:o,ClampToEdgeWrapping:s,MirroredRepeatWrapping:c},fv={NearestFilter:l,NearestMipmapNearestFilter:u,NearestMipmapLinearFilter:f,LinearFilter:m,LinearMipmapNearestFilter:h,LinearMipmapLinearFilter:_},pv=new WeakMap,mv=class extends b1{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{pv.has(a)===!0?(r&&r(pv.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return g1.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),pv.set(s,t),g1.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});g1.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hv,gv=class{static getContext(){return hv===void 0&&(hv=new(window.AudioContext||window.webkitAudioContext)),hv}static setContext(e){hv=e}},_v=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType(`arraybuffer`),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{let r=n.slice(0),a=gv.getContext(),s=e+`#decode`;i.manager.itemStart(s),a.decodeAudioData(r,function(e){t(e),i.manager.itemEnd(s)}).catch(function(e){o(e),i.manager.itemEnd(s)})}catch(e){o(e)}},n,r);function o(t){r?r(t):B(t),i.manager.itemError(e)}}},vv=new G,yv=new G,bv=new G,xv=class{constructor(){this.type=`StereoCamera`,this.aspect=1,this.eyeSep=.064,this.cameraL=new _0,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new _0,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,bv.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,i=t.near*Math.tan(Sr*t.fov*.5)/t.zoom,a,o;yv.elements[12]=-n,vv.elements[12]=n,a=-i*t.aspect+r,o=i*t.aspect+r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(bv),a=-i*t.aspect-r,o=i*t.aspect-r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(bv)}this.cameraL.matrix.copy(e.matrixWorld).multiply(yv),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(vv),this.cameraR.matrixWorldNeedsUpdate=!0}},Sv=-90,Cv=1,wv=class extends io{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _0(Sv,Cv,e,t);r.layers=this.layers,this.add(r);let i=new _0(Sv,Cv,e,t);i.layers=this.layers,this.add(i);let a=new _0(Sv,Cv,e,t);a.layers=this.layers,this.add(a);let o=new _0(Sv,Cv,e,t);o.layers=this.layers,this.add(o);let s=new _0(Sv,Cv,e,t);s.layers=this.layers,this.add(s);let c=new _0(Sv,Cv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tv=class extends _0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ev=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ey.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ey(){this._document.hidden===!1&&this.reset()}var ty=new U,ny=new ai,ry=new U,iy=new U,ay=new U,oy=class extends io{constructor(){super(),this.type=`AudioListener`,this.context=gv.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ev}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter===null?this.gain.disconnect(this.context.destination):(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ty,ny,ry),iy.set(0,0,-1).applyQuaternion(ny),ay.set(0,1,0).applyQuaternion(ny),t.positionX){let e=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ty.x,e),t.positionY.linearRampToValueAtTime(ty.y,e),t.positionZ.linearRampToValueAtTime(ty.z,e),t.forwardX.linearRampToValueAtTime(iy.x,e),t.forwardY.linearRampToValueAtTime(iy.y,e),t.forwardZ.linearRampToValueAtTime(iy.z,e),t.upX.linearRampToValueAtTime(ay.x,e),t.upY.linearRampToValueAtTime(ay.y,e),t.upZ.linearRampToValueAtTime(ay.z,e)}else t.setPosition(ty.x,ty.y,ty.z),t.setOrientation(iy.x,iy.y,iy.z,ay.x,ay.y,ay.z)}},sy=class extends io{constructor(e){super(),this.type=`Audio`,this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType=`empty`,this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType=`audioNode`,this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaNode`,this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaStreamNode`,this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType=`buffer`,this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){z(`Audio: Audio is already playing.`);return}if(this.hasPlaybackControl===!1){z(`Audio: this Audio has no playback control.`);return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress%=this.duration||this.buffer.duration),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||=[],this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(z(`Audio: this Audio has no playback control.`),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType===`buffer`?(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice()):z(`Audio: Audio source type cannot be copied.`),this}clone(e){return new this.constructor(this.listener).copy(this,e)}},cy=new U,ly=new ai,uy=new U,dy=new U,fy=class extends sy{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel=`HRTF`,this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cy,ly,uy),dy.set(0,0,1).applyQuaternion(ly);let t=this.panner;if(t.positionX){let e=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(cy.x,e),t.positionY.linearRampToValueAtTime(cy.y,e),t.positionZ.linearRampToValueAtTime(cy.z,e),t.orientationX.linearRampToValueAtTime(dy.x,e),t.orientationY.linearRampToValueAtTime(dy.y,e),t.orientationZ.linearRampToValueAtTime(dy.z,e)}else t.setPosition(cy.x,cy.y,cy.z),t.setOrientation(dy.x,dy.y,dy.z)}},py=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},my=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){ai.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;ai.multiplyQuaternionsFlat(e,a,e,t,e,n),ai.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},hy=RegExp(`[\\[\\]\\.:\\/]`,`g`),gy=`[^\\[\\]\\.:\\/]`,_y=`((?:WC+[\\/:])*)`.replace(`WC`,gy),vy=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gy),yy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gy),by=RegExp(`^`+_y+`([^\\[\\]:\\/]+)?`+vy+yy+`$`),xy=[`material`,`materials`,`bones`,`map`],Sy=[`__proto__`,`constructor`,`prototype`],Cy=class{constructor(e,t,n){let r=n||wy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hy,``)}static parseTrackName(e){let t=by.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sy.includes(r)||Sy.includes(n.objectIndex)||Sy.includes(i)||Sy.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wy.Composite=Cy,wy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wy.prototype.GetterByBindingType=[wy.prototype._getValue_direct,wy.prototype._getValue_array,wy.prototype._getValue_arrayElement,wy.prototype._getValue_toArray],wy.prototype.SetterByBindingTypeAndVersioning=[[wy.prototype._setValue_direct,wy.prototype._setValue_direct_setNeedsUpdate,wy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_array,wy.prototype._setValue_array_setNeedsUpdate,wy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_arrayElement,wy.prototype._setValue_arrayElement_setNeedsUpdate,wy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_fromArray,wy.prototype._setValue_fromArray_setNeedsUpdate,wy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=wr(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let t=0,n=arguments.length;t!==n;++t)e[arguments[t].uuid]=t;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length,o,s=e.length,c=this.nCachedObjects_;for(let l=0,u=arguments.length;l!==u;++l){let u=arguments[l],d=u.uuid,f=t[d];if(f===void 0){f=s++,t[d]=f,e.push(u);for(let e=0,t=a;e!==t;++e)i[e].push(new wy(u,n[e],r[e]))}else if(f<c){o=e[f];let s=--c,l=e[s];t[l.uuid]=f,e[f]=l,t[d]=s,e[s]=u;for(let e=0,t=a;e!==t;++e){let t=i[e],a=t[s],o=t[f];t[f]=a,o===void 0&&(o=new wy(u,n[e],r[e])),t[s]=o}}else e[f]!==o&&B(`AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.`)}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let o=arguments[a],s=o.uuid,c=t[s];if(c!==void 0&&c>=i){let a=i++,l=e[a];t[l.uuid]=c,e[c]=l,t[s]=a,e[a]=o;for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[a],i=t[c];t[c]=r,t[a]=i}}}this.nCachedObjects_=i}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_,a=e.length;for(let o=0,s=arguments.length;o!==s;++o){let s=arguments[o].uuid,c=t[s];if(c!==void 0){if(delete t[s],c<i){let o=--i,s=e[o],l=--a,u=e[l];c!==o&&(t[s.uuid]=c),e[c]=s,o!==l&&(t[u.uuid]=o),e[o]=u,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[o],i=t[l];t[c]=r,t[o]=i,t.pop()}}else{let i=--a,o=e[i];c!==i&&(t[o.uuid]=c),e[c]=o,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e];t[c]=t[i],t.pop()}}}}this.nCachedObjects_=i}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],i=this._bindings;if(r!==void 0)return i[r];let a=this._paths,o=this._parsedPaths,s=this._objects,c=s.length,l=this.nCachedObjects_,u=Array(c);r=i.length,n[e]=r,a.push(e),o.push(t),i.push(u);for(let n=l,r=s.length;n!==r;++n){let r=s[n];u[n]=new wy(r,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let e=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length-1,o=i[a],s=e[a];t[s]=n,i[n]=o,i.pop(),r[n]=r[a],r.pop(),e[n]=e[a],e.pop()}}},Ey=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:bt,endingEnd:bt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=mt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case wt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Ct:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ht;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=xt,r.endingEnd=xt):(r.endingStart=e?this.zeroSlopeAtStart?xt:bt:St,r.endingEnd=t?this.zeroSlopeAtEnd?xt:bt:St),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},e2=new Float32Array(1),t2=class extends yr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new my(wy.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new T_(new Float32Array(2),new Float32Array(2),1,e2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?m1.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?Ct:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Ey(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?m1.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},n2=class extends wi{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let i=new ta(null,e,t,n);i.isRenderTargetTexture=!0,i.renderTarget=this,this.textures[r]=i}this._setTextureOptions(r)}},r2=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},i2=0,a2=class extends yr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:i2++}),this.name=``,this.usage=mn,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:`dispose`})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let e=0,n=t.length;e<n;e++){let n=t[e];Array.isArray(n)?this.uniforms.push(n.map(e=>e.clone())):this.uniforms.push(n.clone())}return this}clone(){return new this.constructor().copy(this)}},o2=class{constructor(e,t,n,r,i,a=!1){this.isGLBufferAttribute=!0,this.name=``,this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=i,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},s2=new G,c2=class{constructor(e,t,n=0,r=1/0){this.ray=new wl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return s2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s2),this}intersectObject(e,t=!0,n=[]){return u2(e,this,n,t),n.sort(l2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)u2(e[r],this,n,t);return n.sort(l2),n}};function l2(e,t){return e.distance-t.distance}function u2(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)u2(r[e],t,n,!0)}}var d2=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},f2=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=V(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(V(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},p2=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},m2=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},h2=new H,g2=class{constructor(e=new H(1/0,1/0),t=new H(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h2.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h2).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_2=new U,v2=new U,y2=new U,b2=new U,x2=new U,S2=new U,C2=new U,w2=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_2.subVectors(e,this.start),v2.subVectors(this.end,this.start);let n=v2.dot(v2);if(n===0)return 0;let r=v2.dot(_2)/n;return t&&(r=V(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=S2,n=C2){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;y2.subVectors(c,o),b2.subVectors(l,s),x2.subVectors(o,s);let u=y2.dot(y2),d=b2.dot(b2),f=b2.dot(x2);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=V(a,0,1);else{let e=y2.dot(x2);if(d<=r)a=0,i=V(-e/u,0,1);else{let t=y2.dot(b2),n=u*d-t*t;i=n===0?0:V((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=V(-e/u,0,1)):a>1&&(a=1,i=V((t-e)/u,0,1))}}return t.copy(o).addScaledVector(y2,i),n.copy(s).addScaledVector(b2,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},T2=new U,E2=class extends io{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type=`SpotLightHelper`;let n=new J,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let e=0,t=1;e<32;e++,t++){let n=e/32*Math.PI*2,i=t/32*Math.PI*2;r.push(Math.cos(n),Math.sin(n),1,Math.cos(i),Math.sin(i),1)}n.setAttribute(`position`,new q(r,3));let i=new hf({fog:!1,toneMapped:!1});this.cone=new ep(n,i),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),T2.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(T2),this.color===void 0?this.cone.material.color.copy(this.light.color):this.cone.material.color.set(this.color)}},e4=new U,t4=new G,n4=new G,r4=class extends ep{constructor(e){let t=i4(e),n=new J,r=[],i=[];for(let e=0;e<t.length;e++){let n=t[e];n.parent&&n.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),i.push(0,0,0),i.push(0,0,0))}n.setAttribute(`position`,new q(r,3)),n.setAttribute(`color`,new q(i,3));let a=new hf({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type=`SkeletonHelper`,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new K(255),s=new K(65280);this.setColors(o,s)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute(`position`);n4.copy(this.root.matrixWorld).invert();for(let e=0,n=0;e<t.length;e++){let i=t[e];i.parent&&i.parent.isBone&&(t4.multiplyMatrices(n4,i.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n,e4.x,e4.y,e4.z),t4.multiplyMatrices(n4,i.parent.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n+1,e4.x,e4.y,e4.z),n+=2)}n.getAttribute(`position`).needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute(`color`);for(let r=0;r<n.count;r+=2)n.setXYZ(r,e.r,e.g,e.b),n.setXYZ(r+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function i4(e){let t=[];e.isBone===!0&&t.push(e);for(let n=0;n<e.children.length;n++)t.push(...i4(e.children[n]));return t}var a4=class extends gu{constructor(e,t,n){let r=new mg(t,4,2),i=new Tl({wireframe:!0,fog:!1,toneMapped:!1});super(r,i),this.light=e,this.color=n,this.type=`PointLightHelper`,this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color===void 0?this.material.color.copy(this.light.color):this.material.color.set(this.color)}},o4=new U,s4=new K,c4=new K,l4=class extends io{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`HemisphereLightHelper`;let r=new ug(t);r.rotateY(Math.PI*.5),this.material=new Tl({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let i=r.getAttribute(`position`),a=new Float32Array(i.count*3);r.setAttribute(`color`,new Cs(a,3)),this.add(new gu(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute(`color`);s4.copy(this.light.color),c4.copy(this.light.groundColor);for(let e=0,n=t.count;e<n;e++){let r=e<n/2?s4:c4;t.setXYZ(e,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(o4.setFromMatrixPosition(this.light.matrixWorld).negate())}},u4=class extends ep{constructor(e=10,t=10,n=4473924,r=8947848){n=new K(n),r=new K(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new J;l.setAttribute(`position`,new q(s,3)),l.setAttribute(`color`,new q(c,3));let u=new hf({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},d4=class extends ep{constructor(e=10,t=16,n=8,r=64,i=4473924,a=8947848){i=new K(i),a=new K(a);let o=[],s=[];if(t>1)for(let n=0;n<t;n++){let r=n/t*(Math.PI*2),c=Math.sin(r)*e,l=Math.cos(r)*e;o.push(0,0,0),o.push(c,0,l);let u=n&1?i:a;s.push(u.r,u.g,u.b),s.push(u.r,u.g,u.b)}for(let t=0;t<n;t++){let c=t&1?i:a,l=e-e/n*t;for(let e=0;e<r;e++){let t=e/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l;o.push(n,0,i),s.push(c.r,c.g,c.b),t=(e+1)/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l,o.push(n,0,i),s.push(c.r,c.g,c.b)}}let c=new J;c.setAttribute(`position`,new q(o,3)),c.setAttribute(`color`,new q(s,3));let l=new hf({vertexColors:!0,toneMapped:!1});super(c,l),this.type=`PolarGridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},f4=new U,p4=new U,m4=new U,h4=class extends io{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`DirectionalLightHelper`,t===void 0&&(t=1);let r=new J;r.setAttribute(`position`,new q([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let i=new hf({fog:!1,toneMapped:!1});this.lightPlane=new Cf(r,i),this.add(this.lightPlane),(r=new J).setAttribute(`position`,new q([0,0,0,0,0,1],3)),this.targetLine=new Cf(r,i),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),f4.setFromMatrixPosition(this.light.matrixWorld),p4.setFromMatrixPosition(this.light.target.matrixWorld),m4.subVectors(p4,f4),this.lightPlane.lookAt(p4),this.color===void 0?(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)):(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)),this.targetLine.lookAt(p4),this.targetLine.scale.z=m4.length()}},g4=new U,_4=new p0,v4=class extends ep{constructor(e){let t=new J,n=new hf({color:0xffffff,vertexColors:!0,toneMapped:!1}),r=[],i=[],a={};function o(e,t){s(e),s(t)}function s(e){r.push(0,0,0),i.push(0,0,0),a[e]===void 0&&(a[e]=[]),a[e].push(r.length/3-1)}o(`n1`,`n2`),o(`n2`,`n4`),o(`n4`,`n3`),o(`n3`,`n1`),o(`f1`,`f2`),o(`f2`,`f4`),o(`f4`,`f3`),o(`f3`,`f1`),o(`n1`,`f1`),o(`n2`,`f2`),o(`n3`,`f3`),o(`n4`,`f4`),o(`p`,`n1`),o(`p`,`n2`),o(`p`,`n3`),o(`p`,`n4`),o(`u1`,`u2`),o(`u2`,`u3`),o(`u3`,`u1`),o(`c`,`t`),o(`p`,`c`),o(`cn1`,`cn2`),o(`cn3`,`cn4`),o(`cf1`,`cf2`),o(`cf3`,`cf4`),t.setAttribute(`position`,new q(r,3)),t.setAttribute(`color`,new q(i,3)),super(t,n),this.type=`CameraHelper`,this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new K(0xffaa00),l=new K(0xff0000),u=new K(43775),d=new K(0xffffff),f=new K(3355443);this.setColors(c,l,u,d,f)}setColors(e,t,n,r,i){let a=this.geometry.getAttribute(`color`);return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,i.r,i.g,i.b),a.setXYZ(41,i.r,i.g,i.b),a.setXYZ(42,i.r,i.g,i.b),a.setXYZ(43,i.r,i.g,i.b),a.setXYZ(44,i.r,i.g,i.b),a.setXYZ(45,i.r,i.g,i.b),a.setXYZ(46,i.r,i.g,i.b),a.setXYZ(47,i.r,i.g,i.b),a.setXYZ(48,i.r,i.g,i.b),a.setXYZ(49,i.r,i.g,i.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n,r;if(_4.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,r=0;else if(this.camera.coordinateSystem===2e3)n=-1,r=1;else if(this.camera.coordinateSystem===2001)n=0,r=1;else throw Error(`THREE.CameraHelper.update(): Invalid coordinate system: `+this.camera.coordinateSystem);y4(`c`,t,e,_4,0,0,n),y4(`t`,t,e,_4,0,0,r),y4(`n1`,t,e,_4,-1,-1,n),y4(`n2`,t,e,_4,1,-1,n),y4(`n3`,t,e,_4,-1,1,n),y4(`n4`,t,e,_4,1,1,n),y4(`f1`,t,e,_4,-1,-1,r),y4(`f2`,t,e,_4,1,-1,r),y4(`f3`,t,e,_4,-1,1,r),y4(`f4`,t,e,_4,1,1,r),y4(`u1`,t,e,_4,.7,1.1,n),y4(`u2`,t,e,_4,-.7,1.1,n),y4(`u3`,t,e,_4,0,2,n),y4(`cf1`,t,e,_4,-1,0,r),y4(`cf2`,t,e,_4,1,0,r),y4(`cf3`,t,e,_4,0,-1,r),y4(`cf4`,t,e,_4,0,1,r),y4(`cn1`,t,e,_4,-1,0,n),y4(`cn2`,t,e,_4,1,0,n),y4(`cn3`,t,e,_4,0,-1,n),y4(`cn4`,t,e,_4,0,1,n),e.getAttribute(`position`).needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function y4(e,t,n,r,i,a,o){g4.set(i,a,o).unproject(r);let s=t[e];if(s!==void 0){let e=n.getAttribute(`position`);for(let t=0,n=s.length;t<n;t++)e.setXYZ(s[t],g4.x,g4.y,g4.z)}}var b4=new is,x4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),i=new J;i.setIndex(new Cs(n,1)),i.setAttribute(`position`,new Cs(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.object=e,this.type=`BoxHelper`,this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&b4.setFromObject(this.object),b4.isEmpty())return;let e=b4.min,t=b4.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},S4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],i=new J;i.setIndex(new Cs(n,1)),i.setAttribute(`position`,new q(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.box=e,this.type=`Box3Helper`,this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},C4=class extends Cf{constructor(e,t=1,n=0xffff00){let r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],i=new J;i.setAttribute(`position`,new q(r,3)),i.computeBoundingSphere(),super(i,new hf({color:n,toneMapped:!1})),this.type=`PlaneHelper`,this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new J;o.setAttribute(`position`,new q(a,3)),o.computeBoundingSphere(),this.add(new gu(o,new Tl({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},w4=new U,T4,E4,e3=class extends io{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,T4===void 0&&((T4=new J).setAttribute(`position`,new q([0,0,0,0,1,0],3)),(E4=new Tp(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new Cf(T4,new hf({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gu(E4,new Tl({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{w4.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(w4,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t3=class extends ep{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new J;r.setAttribute(`position`,new q(t,3)),r.setAttribute(`color`,new q(n,3));let i=new hf({vertexColors:!0,toneMapped:!1});super(r,i),this.type=`AxesHelper`}setColors(e,t,n){let r=new K,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},n3=class{constructor(){this.type=`ShapePath`,this.color=new K,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new th,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new H);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(z(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=rg.area(n);if(r===0)continue;let a=new g2;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new nh;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new th;n.curves=e.subPath.curves,t.holes.push(n)}return a}},r3=class extends yr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},i3=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),a3=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),i3.floatView[0]=e;let t=i3.uint32View[0],n=t>>23&511;return i3.baseTable[n]+((t&8388607)>>i3.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return i3.uint32View[0]=i3.mantissaTable[i3.offsetTable[t]+(e&1023)]+i3.exponentTable[t],i3.floatView[0]}(e)}};function o3(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case M:return e*t;case I:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case L:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case R:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}var s3=class{static contain(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}(e,t)}static cover(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}(e,t)}static fill(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}static getByteLength(e,t,n,r){return o3(e,t,n,r)}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);var c3=e({ACESFilmicToneMapping:()=>4,AddEquation:()=>100,AddOperation:()=>2,AdditiveAnimationBlendMode:()=>wt,AdditiveBlending:()=>2,AgXToneMapping:()=>6,AlphaFormat:()=>M,AlwaysCompare:()=>519,AlwaysDepth:()=>1,AlwaysStencilFunc:()=>519,AmbientLight:()=>T0,AnimationAction:()=>Ey,AnimationClip:()=>m1,AnimationLoader:()=>w1,AnimationMixer:()=>t2,AnimationObjectGroup:()=>Ty,AnimationUtils:()=>S_,ArcCurve:()=>cm,ArrayCamera:()=>Tv,ArrowHelper:()=>e3,AttachedBindMode:()=>i,Audio:()=>sy,AudioAnalyser:()=>py,AudioContext:()=>gv,AudioListener:()=>oy,AudioLoader:()=>_v,AxesHelper:()=>t3,BackSide:()=>1,BasicDepthPacking:()=>Tt,BasicShadowMap:()=>0,BatchedMesh:()=>mf,BezierInterpolant:()=>e1,Bone:()=>td,BooleanKeyframeTrack:()=>s1,Box2:()=>g2,Box3:()=>is,Box3Helper:()=>S4,BoxGeometry:()=>xp,BoxHelper:()=>x4,BufferAttribute:()=>Cs,BufferGeometry:()=>J,BufferGeometryLoader:()=>sv,ByteType:()=>b,Cache:()=>g1,Camera:()=>p0,CameraHelper:()=>v4,CanvasTexture:()=>gp,CapsuleGeometry:()=>Sp,CatmullRomCurve3:()=>hm,CineonToneMapping:()=>3,CircleGeometry:()=>Cp,ClampToEdgeWrapping:()=>s,Clock:()=>d2,Color:()=>K,ColorKeyframeTrack:()=>c1,ColorManagement:()=>di,Compatibility:()=>nr,CompressedArrayTexture:()=>pp,CompressedCubeTexture:()=>mp,CompressedTexture:()=>fp,CompressedTextureLoader:()=>T1,ConeGeometry:()=>Tp,ConstantAlphaFactor:()=>213,ConstantColorFactor:()=>211,Controls:()=>r3,CubeCamera:()=>wv,CubeDepthTexture:()=>yp,CubeReflectionMapping:()=>301,CubeRefractionMapping:()=>302,CubeTexture:()=>hp,CubeTextureLoader:()=>t0,CubicBezierCurve:()=>ym,CubicBezierCurve3:()=>bm,CubicInterpolant:()=>w_,CullFaceBack:()=>1,CullFaceFront:()=>2,CullFaceFrontBack:()=>3,CullFaceNone:()=>0,Curve:()=>om,CurvePath:()=>eh,CustomBlending:()=>5,CustomToneMapping:()=>5,CylinderGeometry:()=>wp,Cylindrical:()=>p2,Data3DTexture:()=>ta,DataArrayTexture:()=>Ei,DataTexture:()=>nd,DataTextureLoader:()=>n0,DataUtils:()=>a3,DecrementStencilOp:()=>un,DecrementWrapStencilOp:()=>fn,DefaultLoadingManager:()=>y1,DepthFormat:()=>F,DepthStencilFormat:()=>ee,DepthTexture:()=>vp,DetachedBindMode:()=>a,DirectionalLight:()=>w0,DirectionalLightHelper:()=>h4,DiscreteInterpolant:()=>E_,DodecahedronGeometry:()=>em,DoubleSide:()=>2,DstAlphaFactor:()=>206,DstColorFactor:()=>208,DynamicCopyUsage:()=>xn,DynamicDrawUsage:()=>hn,DynamicReadUsage:()=>vn,EdgesGeometry:()=>am,EllipseCurve:()=>sm,EqualCompare:()=>514,EqualDepth:()=>4,EqualStencilFunc:()=>514,EquirectangularReflectionMapping:()=>303,EquirectangularRefractionMapping:()=>304,Euler:()=>fa,EventDispatcher:()=>yr,ExternalTexture:()=>bp,ExtrudeGeometry:()=>og,FileLoader:()=>C1,Float16BufferAttribute:()=>ic,Float32BufferAttribute:()=>q,FloatType:()=>T,Fog:()=>ho,FogExp2:()=>mo,FramebufferTexture:()=>dp,FrontSide:()=>0,Frustum:()=>vd,FrustumArray:()=>bd,GLBufferAttribute:()=>o2,GLSL1:()=>`100`,GLSL3:()=>Cn,GreaterCompare:()=>516,GreaterDepth:()=>6,GreaterEqualCompare:()=>518,GreaterEqualDepth:()=>5,GreaterEqualStencilFunc:()=>518,GreaterStencilFunc:()=>516,GridHelper:()=>u4,Group:()=>ao,HTMLTexture:()=>_p,HalfFloatType:()=>E,HemisphereLight:()=>a0,HemisphereLightHelper:()=>l4,IcosahedronGeometry:()=>cg,ImageBitmapLoader:()=>mv,ImageLoader:()=>e0,ImageUtils:()=>hi,IncrementStencilOp:()=>ln,IncrementWrapStencilOp:()=>dn,InstancedBufferAttribute:()=>od,InstancedBufferGeometry:()=>av,InstancedInterleavedBuffer:()=>ov,InstancedMesh:()=>md,Int16BufferAttribute:()=>ec,Int32BufferAttribute:()=>nc,Int8BufferAttribute:()=>ws,IntType:()=>C,InterleavedBuffer:()=>vc,InterleavedBufferAttribute:()=>xc,Interpolant:()=>C_,InterpolateBezier:()=>yt,InterpolateDiscrete:()=>gt,InterpolateLinear:()=>_t,InterpolateSmooth:()=>vt,InterpolationSamplingMode:()=>tr,InterpolationSamplingType:()=>er,InvertStencilOp:()=>pn,KeepStencilOp:()=>sn,KeyframeTrack:()=>i1,LOD:()=>yl,LatheGeometry:()=>lg,Layers:()=>pa,LessCompare:()=>513,LessDepth:()=>2,LessEqualCompare:()=>515,LessEqualDepth:()=>3,LessEqualStencilFunc:()=>515,LessStencilFunc:()=>513,Light:()=>i0,LightProbe:()=>tv,LightShadow:()=>l0,Line:()=>Cf,Line3:()=>w2,LineBasicMaterial:()=>hf,LineCurve:()=>xm,LineCurve3:()=>Sm,LineDashedMaterial:()=>m_,LineLoop:()=>tp,LineSegments:()=>ep,LinearFilter:()=>m,LinearInterpolant:()=>T_,LinearMipMapLinearFilter:()=>v,LinearMipMapNearestFilter:()=>g,LinearMipmapLinearFilter:()=>_,LinearMipmapNearestFilter:()=>h,LinearSRGBColorSpace:()=>rn,LinearToneMapping:()=>1,LinearTransfer:()=>an,Loader:()=>b1,LoaderUtils:()=>iv,LoadingManager:()=>v1,LoopOnce:()=>pt,LoopPingPong:()=>ht,LoopRepeat:()=>mt,MOUSE:()=>lm,Material:()=>el,MaterialBlending:()=>6,MaterialLoader:()=>rv,MathUtils:()=>ii,Matrix2:()=>m2,Matrix3:()=>W,Matrix4:()=>G,MaxEquation:()=>104,Mesh:()=>gu,MeshBasicMaterial:()=>Tl,MeshDepthMaterial:()=>d_,MeshDistanceMaterial:()=>f_,MeshLambertMaterial:()=>u_,MeshMatcapMaterial:()=>p_,MeshNormalMaterial:()=>l_,MeshPhongMaterial:()=>s_,MeshPhysicalMaterial:()=>o_,MeshStandardMaterial:()=>a_,MeshToonMaterial:()=>c_,MinEquation:()=>103,MirroredRepeatWrapping:()=>c,MixOperation:()=>1,MultiplyBlending:()=>4,MultiplyOperation:()=>0,NearestFilter:()=>l,NearestMipMapLinearFilter:()=>p,NearestMipMapNearestFilter:()=>d,NearestMipmapLinearFilter:()=>f,NearestMipmapNearestFilter:()=>u,NeutralToneMapping:()=>7,NeverCompare:()=>512,NeverDepth:()=>0,NeverStencilFunc:()=>512,NoBlending:()=>0,NoColorSpace:()=>``,NoNormalPacking:()=>``,NoToneMapping:()=>0,NormalAnimationBlendMode:()=>Ct,NormalBlending:()=>1,NormalGAPacking:()=>`ga`,NormalRGPacking:()=>`rg`,NotEqualCompare:()=>517,NotEqualDepth:()=>7,NotEqualStencilFunc:()=>517,NumberKeyframeTrack:()=>l1,Object3D:()=>io,ObjectLoader:()=>lv,ObjectSpaceNormalMap:()=>1,OctahedronGeometry:()=>ug,OneFactor:()=>201,OneMinusConstantAlphaFactor:()=>214,OneMinusConstantColorFactor:()=>212,OneMinusDstAlphaFactor:()=>207,OneMinusDstColorFactor:()=>209,OneMinusSrcAlphaFactor:()=>205,OneMinusSrcColorFactor:()=>203,OrthographicCamera:()=>S0,PCFShadowMap:()=>1,PCFSoftShadowMap:()=>2,PMREMGenerator:()=>d6,Path:()=>th,PerspectiveCamera:()=>_0,Plane:()=>Tc,PlaneGeometry:()=>dg,PlaneHelper:()=>C4,PointLight:()=>x0,PointLightHelper:()=>a4,Points:()=>sp,PointsMaterial:()=>np,PolarGridHelper:()=>d4,PolyhedronGeometry:()=>Ep,PositionalAudio:()=>fy,PropertyBinding:()=>wy,PropertyMixer:()=>my,QuadraticBezierCurve:()=>Cm,QuadraticBezierCurve3:()=>wm,Quaternion:()=>ai,QuaternionKeyframeTrack:()=>d1,QuaternionLinearInterpolant:()=>u1,R11_EAC_Format:()=>_e,RED_GREEN_RGTC2_Format:()=>R,RED_RGTC1_Format:()=>ut,REVISION:()=>`188`,RG11_EAC_Format:()=>ye,RGBADepthPacking:()=>Et,RGBAFormat:()=>P,RGBAIntegerFormat:()=>ae,RGBA_ASTC_10x10_Format:()=>at,RGBA_ASTC_10x5_Format:()=>nt,RGBA_ASTC_10x6_Format:()=>rt,RGBA_ASTC_10x8_Format:()=>it,RGBA_ASTC_12x10_Format:()=>ot,RGBA_ASTC_12x12_Format:()=>st,RGBA_ASTC_4x4_Format:()=>xe,RGBA_ASTC_5x4_Format:()=>Se,RGBA_ASTC_5x5_Format:()=>Ce,RGBA_ASTC_6x5_Format:()=>we,RGBA_ASTC_6x6_Format:()=>Te,RGBA_ASTC_8x5_Format:()=>Ee,RGBA_ASTC_8x6_Format:()=>et,RGBA_ASTC_8x8_Format:()=>tt,RGBA_BPTC_Format:()=>ct,RGBA_ETC2_EAC_Format:()=>ge,RGBA_PVRTC_2BPPV1_Format:()=>pe,RGBA_PVRTC_4BPPV1_Format:()=>fe,RGBA_S3TC_DXT1_Format:()=>se,RGBA_S3TC_DXT3_Format:()=>ce,RGBA_S3TC_DXT5_Format:()=>le,RGBDepthPacking:()=>en,RGBFormat:()=>N,RGBIntegerFormat:()=>ie,RGB_BPTC_SIGNED_Format:()=>L,RGB_BPTC_UNSIGNED_Format:()=>lt,RGB_ETC1_Format:()=>me,RGB_ETC2_Format:()=>he,RGB_PVRTC_2BPPV1_Format:()=>de,RGB_PVRTC_4BPPV1_Format:()=>ue,RGB_S3TC_DXT1_Format:()=>oe,RGDepthPacking:()=>tn,RGFormat:()=>ne,RGIntegerFormat:()=>re,RawShaderMaterial:()=>i_,Ray:()=>wl,Raycaster:()=>c2,RectAreaLight:()=>E0,RedFormat:()=>I,RedIntegerFormat:()=>te,ReinhardToneMapping:()=>2,RenderObjectRefreshType:()=>rr,RenderTarget:()=>wi,RenderTarget3D:()=>n2,RepeatWrapping:()=>o,ReplaceStencilOp:()=>cn,ReverseSubtractEquation:()=>102,RingGeometry:()=>fg,SIGNED_R11_EAC_Format:()=>ve,SIGNED_RED_GREEN_RGTC2_Format:()=>ft,SIGNED_RED_RGTC1_Format:()=>dt,SIGNED_RG11_EAC_Format:()=>be,SRGBColorSpace:()=>nn,SRGBTransfer:()=>on,Scene:()=>go,ShaderChunk:()=>Y,ShaderLib:()=>x3,ShaderMaterial:()=>r_,ShadowMaterial:()=>Sg,Shape:()=>nh,ShapeGeometry:()=>pg,ShapePath:()=>n3,ShapeUtils:()=>rg,ShortType:()=>x,Skeleton:()=>ad,SkeletonHelper:()=>r4,SkinnedMesh:()=>ed,Source:()=>yi,Sphere:()=>cc,SphereGeometry:()=>mg,Spherical:()=>f2,SphericalHarmonics3:()=>ev,SplineCurve:()=>Tm,SpotLight:()=>y0,SpotLightHelper:()=>E2,Sprite:()=>hl,SpriteMaterial:()=>tl,SrcAlphaFactor:()=>204,SrcAlphaSaturateFactor:()=>210,SrcColorFactor:()=>202,StaticCopyUsage:()=>bn,StaticDrawUsage:()=>mn,StaticReadUsage:()=>_n,StereoCamera:()=>xv,StreamCopyUsage:()=>Sn,StreamDrawUsage:()=>gn,StreamReadUsage:()=>yn,StringKeyframeTrack:()=>f1,SubtractEquation:()=>101,SubtractiveBlending:()=>3,TOUCH:()=>wg,TangentSpaceNormalMap:()=>0,TetrahedronGeometry:()=>hg,Texture:()=>Si,TextureLoader:()=>r0,TextureSource:()=>_i,TextureUtils:()=>s3,Timer:()=>Ev,TimestampQuery:()=>En,TorusGeometry:()=>gg,TorusKnotGeometry:()=>_g,Triangle:()=>rs,TriangleFanDrawMode:()=>2,TriangleStripDrawMode:()=>1,TrianglesDrawMode:()=>0,TubeGeometry:()=>vg,UVMapping:()=>300,Uint16BufferAttribute:()=>tc,Uint32BufferAttribute:()=>rc,Uint8BufferAttribute:()=>Ts,Uint8ClampedBufferAttribute:()=>Es,Uniform:()=>r2,UniformsGroup:()=>a2,UniformsLib:()=>X,UniformsUtils:()=>e_,UnsignedByteType:()=>y,UnsignedInt101111Type:()=>j,UnsignedInt248Type:()=>k,UnsignedInt5999Type:()=>A,UnsignedIntType:()=>w,UnsignedShort4444Type:()=>D,UnsignedShort5551Type:()=>O,UnsignedShortType:()=>S,VSMShadowMap:()=>3,Vector2:()=>H,Vector3:()=>U,Vector4:()=>Ci,VectorKeyframeTrack:()=>p1,VideoFrameTexture:()=>up,VideoTexture:()=>lp,WebGL3DRenderTarget:()=>na,WebGLArrayRenderTarget:()=>ea,WebGLCoordinateSystem:()=>wn,WebGLCubeRenderTarget:()=>d3,WebGLRenderTarget:()=>Ti,WebGLRenderer:()=>i7,WebGLUtils:()=>b5,WebGPUCoordinateSystem:()=>Tn,WebXRController:()=>so,WireframeGeometry:()=>yg,WrapAroundEnding:()=>St,ZeroCurvatureEnding:()=>bt,ZeroFactor:()=>200,ZeroSlopeEnding:()=>xt,ZeroStencilOp:()=>0,createCanvasElement:()=>ur,error:()=>B,getConsoleFunction:()=>mr,log:()=>hr,setConsoleFunction:()=>pr,warn:()=>z,warnOnce:()=>_r});function l3(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u3(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},d3=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xp(5,5,5),i=new r_({name:`CubemapFromEquirect`,uniforms:Cg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new wv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},f3=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wv(1,10,null),this._boxMesh=new gu(new xp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=g3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function p3(e,t,n){return new d3(e,{minFilter:_,generateMipmaps:t,type:E,colorSpace:rn,depthBuffer:n})}function m3(e,t,n){return new r_({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function h3(e){return m3(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function g3(e){return m3(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _3=256,v3=256,y3=512,b3=class{constructor(e){this._cubeMapGenerator=new f3(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ei(6/i),16),_3),o=Math.min(2*a,v3),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=p3(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m3(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ei(n),v3),y3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=p3(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},x3={basic:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:r([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:r([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:r([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:r([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:r([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:r([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:r([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:r([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};x3.physical={uniforms:r([x3.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var S3={r:0,b:0,g:0},C3=new G,w3=new W;w3.set(-1,0,0,0,1,0,0,0,1);function T3(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new b3(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(S3,Eg(e)),n.buffers.color.setClear(S3.r,S3.g,S3.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gu(new xp(1,1,1),new r_({name:`BackgroundCubeMaterial`,uniforms:Cg(x3.backgroundCube.uniforms),vertexShader:x3.backgroundCube.vertexShader,fragmentShader:x3.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C3.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(w3),l.material.toneMapped=di.getTransfer(i.colorSpace)!==on,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gu(new dg(2,2),new r_({name:`BackgroundMaterial`,uniforms:Cg(x3.background.uniforms),vertexShader:x3.background.vertexShader,fragmentShader:x3.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=di.getTransfer(i.colorSpace)!==on,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function E3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e6(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t6(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n6(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tc,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r6=256,i6=3,a6=20,o6=256,s6=16,c6=3,l6=new U,u6=new K,d6=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new f3(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l6}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u6));let h=new wv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r6,ei(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r6:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p3(e,!1,!1),n=Math.log2(e)-i6;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p3(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m3(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o6}u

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
	`),this._integrationMaterial=m3(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s6}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s6);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c6)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o6*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m3(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a6}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f6(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d6(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new d6(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new d3(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p6(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_r(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m6(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rc:tc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h6(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g6(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function _6(e,t,n){let r=new WeakMap,i=new Ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ei(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v6(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y6={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b6(e,t,n,r,i,a){let o=new Ti(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new J;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new i_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gu(u,d),p=new S0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ti(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new Ti(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vp(t,n),a===!0&&(l.format=ee,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},di.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y6[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x6=new Si,S6=new vp(1,1),C6=new yp(1),w6=new Ei,T6=new ta,E6=new hp,eb=[],tb=[],nb=new Float32Array(16),rb=new Float32Array(9),ib=new Float32Array(4);function ab(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eb[i];if(a===void 0&&(a=new Float32Array(i),eb[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ob(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sb(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cb(e,t){let n=tb[t];n===void 0&&(n=new Int32Array(t),tb[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ub(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2fv(this.addr,t),sb(n,t)}}function db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ob(n,t))return;e.uniform3fv(this.addr,t),sb(n,t)}}function fb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4fv(this.addr,t),sb(n,t)}}function pb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;ib.set(r),e.uniformMatrix2fv(this.addr,!1,ib),sb(n,r)}}function mb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;rb.set(r),e.uniformMatrix3fv(this.addr,!1,rb),sb(n,r)}}function hb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;nb.set(r),e.uniformMatrix4fv(this.addr,!1,nb),sb(n,r)}}function gb(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _b(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2iv(this.addr,t),sb(n,t)}}function vb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ob(n,t))return;e.uniform3iv(this.addr,t),sb(n,t)}}function yb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4iv(this.addr,t),sb(n,t)}}function bb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2uiv(this.addr,t),sb(n,t)}}function Sb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ob(n,t))return;e.uniform3uiv(this.addr,t),sb(n,t)}}function Cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4uiv(this.addr,t),sb(n,t)}}function wb(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wb(S6):x6,n.setTexture2D(t||a,i)}function Eb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T6,i)}function e8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wb(C6):E6,n.setTextureCube(t||a,i)}function t8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w6,i)}function n8(e,t){e.uniform1fv(this.addr,t)}function r8(e,t){let n=ab(t,this.size,2);e.uniform2fv(this.addr,n)}function i8(e,t){let n=ab(t,this.size,3);e.uniform3fv(this.addr,n)}function a8(e,t){let n=ab(t,this.size,4);e.uniform4fv(this.addr,n)}function o8(e,t){let n=ab(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s8(e,t){let n=ab(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c8(e,t){let n=ab(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l8(e,t){e.uniform1iv(this.addr,t)}function u8(e,t){e.uniform2iv(this.addr,t)}function d8(e,t){e.uniform3iv(this.addr,t)}function f8(e,t){e.uniform4iv(this.addr,t)}function p8(e,t){e.uniform1uiv(this.addr,t)}function m8(e,t){e.uniform2uiv(this.addr,t)}function h8(e,t){e.uniform3uiv(this.addr,t)}function g8(e,t){e.uniform4uiv(this.addr,t)}function _8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i),o;ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wb(S6):x6;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i);ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T6,a[e])}function y8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i),o;ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wb(C6):E6;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i);ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w6,a[e])}var x8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return hb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return yb;case 5125:return bb;case 36294:return xb;case 36295:return Sb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return e8;case 36289:case 36303:case 36311:case 36292:return t8}}(t.type)}},S8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n8;case 35664:return r8;case 35665:return i8;case 35666:return a8;case 35674:return o8;case 35675:return s8;case 35676:return c8;case 5124:case 35670:return l8;case 35667:case 35671:return u8;case 35668:case 35672:return d8;case 35669:case 35673:return f8;case 5125:return p8;case 36294:return m8;case 36295:return h8;case 36296:return g8;case 35678:case 36198:case 36298:case 36306:case 35682:return _8;case 35679:case 36299:case 36307:return v8;case 35680:case 36300:case 36308:case 36293:return y8;case 36289:case 36303:case 36311:case 36292:return b8}}(t.type)}},C8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w8=/(\w+)(\])?(\[|\.)?/g;function T8(e,t){e.seq.push(t),e.map[t.id]=t}function E8(e,t,n){let r=e.name,i=r.length;for(w8.lastIndex=0;;){let a=w8.exec(r),o=w8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T8(n,l===void 0?new x8(s,e,t):new S8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C8(s),T8(n,e)),n=e}}}var ex=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E8(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nx=37297,rx=0,ix=new W;function ax(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ox={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sx=new U;function cx(e){return e!==``}function lx(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ux(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fx(e){return e.replace(dx,px)}function px(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fx(n)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hx(e){return e.replace(mx,gx)}function gx(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _x(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var vx={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yx={302:`ENVMAP_MODE_REFRACTION`},bx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xx(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vx[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cx).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cx).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cx).join(`
`)).length>0&&(g+=`
`)):(h=[_x(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cx).join(`
`),g=[_x(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ox[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){di._getMatrix(ix,di.workingColorSpace,e);let t=`mat3( ${ix.elements.map(e=>e.toFixed(4))} )`;switch(di.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case on:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(di.getLuminanceCoefficients(sx),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sx.x.toFixed(4)}, ${sx.y.toFixed(4)}, ${sx.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cx).join(`
`)),o=fx(o),o=lx(o,n),o=ux(o,n),s=fx(s),s=lx(s,n),s=ux(s,n),o=hx(o),s=hx(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tx(i,i.VERTEX_SHADER,v),x=tx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ax(i,b,`vertex`),n=ax(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ex(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nx)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sx=0,Cx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wx(e),t.set(e,n)),n}},wx=class{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}};function Tx(e,t,n,r,i,a){let o=new pa,s=new Cx,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=x3[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:di.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ut.length-1:null,envMapSize:te?ut[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&di.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&di.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=x3[t];n=e_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xx(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ex(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e5),r.length>1&&r.sort(t||t5),i.length>1&&i.sort(t||t5)}}}function r5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n5,e.set(t,[i])):n>=r.length?(i=new n5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var a5=0;function o5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s5(e){let t=new i5,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o5);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c5(e){let t=new s5(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l5(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c5(e),t.set(n,[a])):r>=i.length?(a=new c5(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d5=`uniform sampler2D shadow_pass;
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
}`,f5=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],p5=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],m5=new G,h5=new U,g5=new U;function _5(e,t,n){let r=new vd,i=new H,a=new H,o=new Ci,s=new d_,c=new f_,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new r_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:u5,fragmentShader:d5}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new J;g.setAttribute(`position`,new Cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gu(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ti(i.x,i.y,{format:ne,type:E,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new vp(i.x,i.y,T),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=F,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l}else u.isPointLight?(f.map=new d3(i.x),f.map.depthTexture=new yp(i.x,w)):(f.map=new Ti(i.x,i.y),f.map.depthTexture=new vp(i.x,i.y,w)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=F,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h5.setFromMatrixPosition(u.matrixWorld),e.position.copy(h5),g5.copy(e.position),g5.add(f5[t]),e.up.copy(p5[t]),e.lookAt(g5),e.updateMatrixWorld(),n.makeTranslation(-h5.x,-h5.y,-h5.z),m5.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(m5,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),S(n,s,i,u,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ti(i.x,i.y,{format:ne,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v5(e,t){let n=new function(){let t=!1,n=new Ci,r=null,i=new Ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new Ci().fromArray(F),te=new Ci().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y5(e,t,n,r,i,a,d){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):lr(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?an:di.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(t){t.removeEventListener(`dispose`,te),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],d.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},le={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_r(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Se(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ee,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=o3(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=o3(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,be(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(di.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,te),P(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,d.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),de(l,a),he(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function b5(e,t){return{convert:function(n,r=``){let i,a=di.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S5=`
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

}`,C5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r_({vertexShader:x5,fragmentShader:S5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gu(new dg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w5=class extends yr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C5,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new H,T=null,E=null,D=new _0;D.viewport=new Ci;let O=new _0;O.viewport=new Ci;let A=[D,O],j=new Tv,M=null,N=null;function I(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ti(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new vp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ti(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new l3;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new _0,o.layers.enable(n),o.viewport=new Ci,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},T5=new G,E5=new W;E5.set(-1,0,0,0,1,0,0,0,1);function e7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t7(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r7=null,i7=class{constructor(e={}){let{canvas:t=ur(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=p,v=new Set([ae,re,te]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,I=null,ie=null,oe=null,se=null;this._outputColorSpace=nn;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new Ci,me=new Ci,he=null,ge=new K(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Ci(0,0,ve,ye),we=new Ci(0,0,ve,ye),Te=!1,Ee=new vd,et=new bd,tt=!1,nt=!1,rt=new G,it=new U,at=new Ci,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function sn(){ut=new p6(L),ut.init(),rn=new b5(L,ut),dt=new t6(L,ut,e,rn),R=new v5(L,ut),dt.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),ft=new g6(L),pt=new Ex,mt=new y5(L,ut,R,pt,dt,rn,ft),ht=new f6(F),gt=new u3(L),an=new E3(L,gt),_t=new m6(L,gt,ft,an),vt=new v6(L,_t,gt,an,ft),Et=new _6(L,dt,mt),Ct=new n6(pt),yt=new Tx(F,ht,ut,dt,an,Ct),bt=new e7(F,pt),xt=new r5,St=new l5(ut),Tt=new T3(F,ht,R,vt,h,c),wt=new _5(F,vt,dt),on=new t7(L,ft,dt,R),en=new e6(L,ut,ft),tn=new h6(L,ut,ft),ft.programs=yt.programs,F.capabilities=dt,F.extensions=ut,F.properties=pt,F.renderLists=xt,F.shadowMap=wt,F.state=R,F.info=ft}g!==1009&&(P=new b6(g,t.width,t.height,o,r,i));let cn=new w5(F,L);function ln(e){e.preventDefault(),hr(`WebGLRenderer: Context Lost.`),ee=!0}function un(){hr(`WebGLRenderer: Context Restored.`),ee=!1;let e=ft.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;sn(),ft.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),tt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=v.has(t)}if(e){let e=ue.texture.type,t=b.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),an.dispose(),on.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:di.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=pt.get(r),x=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let D=!1,O=!1,k=!1,A=w.getUniforms(),M=b.uniforms;if(R.useProgram(w.program)&&(k=O=D=!0),r.id!==de&&(de=r.id,O=!0),D||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,k=O=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,mt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Et.update(i,n,w),(O||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(r7===null&&(r7=new nd(n7,16,16,ne,E),r7.name=`DFG_LUT`,r7.minFilter=m,r7.magFilter=m,r7.wrapS=s,r7.wrapT=s,r7.generateMipmaps=!1,r7.needsUpdate=!0),r7)),O){if(A.setValue(L,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&bt.refreshFogUniforms(M,a),bt.refreshMaterialUniforms(M,r,be,ye,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=T,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}ex.upload(L,En(b),M,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ex.upload(L,En(b),M,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,h=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),h=Math.min(h,f.count)):(p=Math.max(p,0),h=Math.min(h,l.count));let g=h-p;if(g<0||g===1/0)return;an.setup(i,r,c,n,l);let _,v=en;if(l!==null&&(_=gt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Ct.init(this.clippingPlanes,nt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),I!==null&&wt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new l3;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,at.z,s,t)}}else a.visible&&A.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Ct.setGlobalState(F.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ti(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:_,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:di.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&Tt.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Ct.setGlobalState(F.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),F.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=yt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ex.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(ue===null||n)&&P.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),j=St.get(e,N.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),N.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,wn,t.reversedDepth),nt=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,nt),A=xt.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),A.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(xe,Se),(st=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Ct.beginShadows();let i=j.state.shadowsArray;if(wt.render(i,e,t),tt===!0&&Ct.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);st&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(A,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),st&&Tt.render(e),yn(A,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),de=-1,fe=null,N.pop(),N.length>0?(j=N[N.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Ct.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=pt.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=di._getDrawingBufferColorSpace(e),t.unpackColorSpace=di._getUnpackColorSpace()}},a7=new URL(`./`,document.baseURI).href,Z={meta:null},o7=[[-1790,-140,62],[-1689,247,9],[-1479,-937,9],[-1586,-791,9]],s7=[(()=>{let e=[.631,.776],t=[-.776,.631],n=[-1762-e[0]*23,-116-e[1]*23],r=(r,i)=>[n[0]+e[0]*r+t[0]*i,n[1]+e[1]*r+t[1]*i],i=[r(-53,-29),r(53,-29),r(53,29),r(-53,29)];return{n:`Süleymaniye Camii`,x:n[0],z:n[1],a:6100,r:i,f:i,m:[[-1756,-165],[-1808,-118],[-1787,-199],[-1839,-153]],h:53}})()];async function c7(e,t){let n=await fetch(`${a7}data/${e}.gz`);if(!n.ok)throw Error(`${e}: HTTP ${n.status}`);let r=await n.arrayBuffer(),i=new Uint8Array(r,0,2);return i[0]===31&&i[1]===139&&(r=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),t&&t(e),r}var l7=e=>JSON.parse(new TextDecoder().decode(e)),u7=e=>{let t=0,n=0,r=new Float32Array(e.length);for(let i=0;i<e.length;i+=2)t+=e[i],n+=e[i+1],r[i]=t/10,r[i+1]=n/10;return r};async function d7(e){Z.meta=await(await fetch(`${a7}data/meta.json`)).json();let[t,n,r,i]=Z.meta.bounds,[a,o,s,c,l,u,d,f,p]=await Promise.all([`terrain.bin`,`sdf.bin`,`buildings.bin`,`ground.json`,`trees.bin`,`props.json`,`places.bin`,`outer.bin`,`shops.json`].map(t=>c7(t,e))),m=(r-t)/10+1,h=(i-n)/10+1,g=new Int16Array(a);for(let e=0;e<h;e++)for(let t=1;t<m;t++)g[e*m+t]+=g[e*m+t-1];let _=Z.meta.sdfRes,v=(r-t)/_+1,y=(i-n)/_+1,b=new Uint8Array(o);for(let e=0;e<y;e++)for(let t=1;t<v;t++)b[e*v+t]+=b[e*v+t-1];let x=l7(c),S=l.byteLength/6,C=d.byteLength/5;Object.assign(Z,{X0:t,Z0:n,X1:r,Z1:i,terrain:g,tw:m,th:h,sdf:b,sw:v,sh:y,sr:_,bld:s,shops:l7(p),groundRaw:x,...l7(u),outer:f,trees:{n:S,x:new Int16Array(l,0,S),z:new Int16Array(l,S*2,S),k:new Uint8Array(l,S*4,S),s:new Uint8Array(l,S*5,S)},places:{n:C,x:new Int16Array(d,0,C),z:new Int16Array(d,C*2,C),c:new Uint8Array(d,C*4,C)},names:x.names,roads:x.roads.map(e=>({c:e[0],w:e[1]/10,f:e[2],n:e[3],p:u7(e[4])})),rails:x.rails.map(e=>({c:e[0],b:e[1],n:e[2],p:u7(e[3])})),coast:x.coast.map(u7),ferries:x.ferries.map(e=>({n:e[0],p:u7(e[1])})),_:0,walls:x.walls.map(e=>({c:e[0],p:u7(e[1])})),ponds:x.ponds.map(u7)});for(let e of s7)e.i=Z.mosques.length,Z.mosques.push(e)}function f7(e,t){let n=Z,r=Math.min(Math.max((e-n.X0)/10,0),n.tw-1.001),i=Math.min(Math.max((t-n.Z0)/10,0),n.th-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=n.terrain,u=o*n.tw+a,d=n.tw,f=l[u],p=l[u+1],m=l[u+d],h=l[u+d+1];return(s+c<=1?f+(p-f)*s+(m-f)*c:h+(m-h)*(1-s)+(p-h)*(1-c))/20}var p7=e=>{e-=128;let t=Math.abs(e);return Math.sign(e)*(t<=63?t/2:31.5+(t-63)*4)};function m7(e,t){let n=Z,r=(e-n.X0)/n.sr,i=(t-n.Z0)/n.sr;if(r<0||i<0||r>=n.sw-1||i>=n.sh-1)return-99;let a=r|0,o=i|0,s=r-a,c=i-o,l=o*n.sw+a,u=n.sdf;return(p7(u[l])*(1-s)+p7(u[l+1])*s)*(1-c)+(p7(u[l+n.sw])*(1-s)+p7(u[l+n.sw+1])*s)*c}var h7=(e,t)=>[(e-Z.meta.lon0)*Z.meta.ml,-(t-Z.meta.lat0)*Z.meta.mb],g7=a7,_7=new Map;function v7(e){if(_7.has(e))return _7.get(e);let t=Z,n=t.meta,r=n.ntx*n.ntz;if(e<0||e>=r)return[];let i=new Uint32Array(t.bld,0,r*2),a=new DataView(t.bld),o=r*8+i[e*2],s=t.X0+(e%n.ntx+.5)*n.tile,c=t.Z0+((e/n.ntx|0)+.5)*n.tile,l=[];for(let t=0;t<i[e*2+1];t++){let e=a.getUint8(o+1),t={h:a.getUint16(o+4,!0)/10,minh:a.getUint16(o+6,!0)/10,base:a.getInt16(o+8,!0)/20,fl:a.getUint8(o+2),wc:[a.getUint8(o+14),a.getUint8(o+15),a.getUint8(o+16)],cls:a.getUint8(o+17)};o+=21;let n=[],r=0;for(let t=0;t<e;t++){let e=a.getUint8(o++);n.push(e),r+=e}t.r=n.map(e=>{let t=new Float32Array(e*2);for(let n=0;n<e*2;n++)t[n]=a.getInt16(o,!0)/50+(n&1?c:s),o+=2;return t}),o+=r;let i=1e9,u=1e9,d=-1e9,f=-1e9;for(let e=0;e<t.r[0].length;e+=2)i=Math.min(i,t.r[0][e]),d=Math.max(d,t.r[0][e]),u=Math.min(u,t.r[0][e+1]),f=Math.max(f,t.r[0][e+1]);t.bb=[i,u,d,f];let p=(i+d)/2,m=(u+f)/2;o7.some(e=>Math.hypot(p-e[0],m-e[1])<e[2])||l.push(t)}for(let e of l)if(e.minh>0){let t=(e.bb[0]+e.bb[2])/2,n=(e.bb[1]+e.bb[3])/2;l.some(r=>r!==e&&r.minh<e.minh&&r.h>=e.minh-1.2&&y7(r.r[0],t,n))||(e.minh=0)}for(let r of t.mosques){if(((r.z-t.Z0)/n.tile|0)*n.ntx+((r.x-t.X0)/n.tile|0)!==e)continue;let i=new Float32Array(r.f.flat()),a=1e9,o=1e9,s=-1e9,c=-1e9;for(let e=0;e<i.length;e+=2)a=Math.min(a,i[e]),s=Math.max(s,i[e]),o=Math.min(o,i[e+1]),c=Math.max(c,i[e+1]);l.push({h:15,minh:0,base:0,fl:2,wc:[214,204,184],cls:12,r:[i],bb:[a,o,s,c]})}return _7.set(e,l),l}var y7=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2)e[i+1]>n!=e[a+1]>n&&t<(e[a]-e[i])*(n-e[i+1])/(e[a+1]-e[i+1])+e[i]&&(r=!r);return r};function b7(e,t,n){let r=Z,i=r.meta.tile,a=[];for(let o=Math.floor((t-n-60-r.Z0)/i);o<=Math.floor((t+n+60-r.Z0)/i);o++)for(let s=Math.floor((e-n-60-r.X0)/i);s<=Math.floor((e+n+60-r.X0)/i);s++)if(!(s<0||o<0||s>=r.meta.ntx||o>=r.meta.ntz))for(let i of v7(o*r.meta.ntx+s))i.bb[0]<e+n&&i.bb[2]>e-n&&i.bb[1]<t+n&&i.bb[3]>t-n&&a.push(i);return a}var x7={uTime:{value:0},uNight:{value:0},uWet:{value:0},uLayers:{value:null},uLayersN:{value:null},uMean:{value:[]},uShop:{value:null},uGlyph:{value:null},uSdf:{value:null},uBounds:{value:new Ci}};Y.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`,Y.fog_vertex=`#ifdef USE_FOG
vFogV = mvPosition.xyz;
#endif`,Y.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogV; uniform float fogDensity;
#endif`,Y.fog_fragment=`#ifdef USE_FOG
{ float fd = length(vFogV); vec3 fv = vFogV / max(fd, 1e-4); float dy = dot(fv, vec3(viewMatrix[1][0], viewMatrix[1][1], viewMatrix[1][2]));
  const float H = 420.; float hh = exp(-max(cameraPosition.y, 0.) / H); float tt = dy * fd / H; float integ = abs(tt) < 1e-3 ? 1. : (1. - exp(-tt)) / tt;
  float fogFactor = 1. - exp(-fogDensity * fd * hh * integ); fogFactor = min(fogFactor, .985);
  vec3 fc = fogColor;
  #if defined(RE_Direct) && NUM_SUN_LIGHTS > 0
    float sg = pow(max(dot(fv, sunLights[0].direction), 0.), 9.); fc += sunLights[0].color * sg * .085;
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, fogFactor); }
#endif`,Y.tonemapping_pars_fragment=Y.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0., 1.); c = pow(c, vec3(1.2)); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, 1.28), 0.); c *= mix(vec3(.985, .995, 1.03), vec3(1.03, 1.005, .955), smoothstep(.02, .55, l)); return clamp(c * 1.1, 0., 1.); }`);async function S7(e,t){let n=await createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=n.width,i=new OffscreenCanvas(r,n.height).getContext(`2d`,{willReadFrequently:!0});i.drawImage(n,0,0);let a=i.getImageData(0,0,r,n.height).data,s=[];if(t)for(let e=0;e<10;e++){let t=[0,0,0],n=0;for(let i=e*r*r*4;i<(e+1)*r*r*4;i+=52){for(let e=0;e<3;e++)t[e]+=(a[i+e]/255)**2.2;n++}s.push(new U(t[0]/n,t[1]/n,t[2]/n))}let c=new Ei(new Uint8Array(a.buffer),r,r,10);return c.format=P,c.wrapS=c.wrapT=o,c.minFilter=_,c.magFilter=m,c.generateMipmaps=!0,c.anisotropy=8,t&&(c.colorSpace=nn),c.needsUpdate=!0,[c,s]}async function C7(e){let t=await createImageBitmap(await(await fetch(g7+`tex/shops.webp`)).blob(),{colorSpaceConversion:`none`}),n=Math.round(t.height/t.width/.75),r=e?256:512,i=r*.75,a=new OffscreenCanvas(r,i*n).getContext(`2d`,{willReadFrequently:!0});a.imageSmoothingQuality=`high`,a.drawImage(t,0,0,r,i*n);let o=new Ei(new Uint8Array(a.getImageData(0,0,r,i*n).data.buffer),r,i,n);o.format=P,o.wrapS=c,o.wrapT=s,o.minFilter=_,o.magFilter=m,o.generateMipmaps=!0,o.colorSpace=nn,o.needsUpdate=!0,x7.uShop.value=o}async function w7(){let e=await createImageBitmap(await(await fetch(g7+`tex/font.webp`)).blob(),{colorSpaceConversion:`none`}),t=e.width,n=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0);let r=n.getImageData(0,0,t,t).data,i=new Uint8Array(t*t);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=new nd(i,t,t,I);a.unpackAlignment=1,a.minFilter=_,a.magFilter=m,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,x7.uGlyph.value=a}async function T7(e){let[t,n]=await Promise.all([S7(g7+`tex/diff.webp`,!0),S7(g7+`tex/nor.webp`,!1),C7(e),w7()]);x7.uLayers.value=t[0],x7.uMean.value=t[1],x7.uLayersN.value=n[0]}var E7=`
precision highp sampler2DArray;
uniform float uTime, uNight, uWet; uniform sampler2DArray uLayers, uLayersN; uniform vec3 uMean[10];
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vno(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return vno(p)*.5 + vno(p*2.13+7.1)*.28 + vno(p*4.7+3.3)*.22; }
vec3 lay(int l, vec2 uv){ return texture(uLayers, vec3(uv, float(l))).rgb / uMean[l]; }
vec3 layN(int l, vec2 uv){ return texture(uLayersN, vec3(uv, float(l))).xyz * 2. - 1.; }
vec3 dNormal(vec3 n, vec2 uv, vec3 t){ // 导数切线空间扰动 (视图空间)
  vec3 p = -vViewPosition, a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); float det = c.x*d.y - c.y*d.x; if (abs(det) < 1e-12) return n;
  vec3 T = (a*d.y - b*c.y) * sign(det), B = (b*c.x - a*d.x) * sign(det); float s = max(dot(T,T), dot(B,B)); if (s < 1e-16) return n; T /= sqrt(s); B /= sqrt(s); return normalize(T*t.x + B*t.y + n*t.z); }
`;function e9(e,{pars:t=``,color:n=``,normal:r=``,emissive:i=``,rough:a=``,vpars:o=``,vmain:s=``,vbegin:c=``,uniforms:l={},key:u}){return e.onBeforeCompile=u=>{Object.assign(u.uniforms,x7,l,e.userData.u||{}),u.vertexShader=u.vertexShader.replace(`#include <common>`,`#include <common>
${o}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${c}`).replace(`#include <project_vertex>`,`#include <project_vertex>
${s}`),u.fragmentShader=u.fragmentShader.replace(`#include <common>`,`#include <common>`).replace(`void main() {`,`${E7}
${t}
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
${n}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${a}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${r}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${i}`)},e.customProgramCacheKey=()=>u,e}var t9={WALL:0,TILE:1,FLAT:2,STONE:3,LEAD:4,PLAIN:5,GLASS:6,METAL:7,ASHLAR:8,GOLD:9,AWNING:10,BYZ:11,CLOTH:12,ROAD:13,BRICK:14,SIGN:15,SHOP:16,GOODS:17},n9=class{constructor(e=2e4,t=50){this.Q=t,this.or=0,this.n=0,this.ni=0,this.cap=e,this.alloc(e),this.idx=new Uint32Array(e*2),this.k=0,this.fl=1,this.seed=0,this.flags=0,this.col=[200,200,200],this.len=0,this.vs=1}alloc(e){let t=(t,n,r)=>{let i=new t(e*n);return r&&i.set(r),i};this.pos=t(Int16Array,4,this.pos),this.nor=t(Int8Array,4,this.nor),this.uv=t(Int16Array,2,this.uv),this.p=t(Uint8Array,4,this.p),this.c=t(Uint8Array,4,this.c),this.cap=e}set(e,t,n=1,r=0,i=0,a=0){return this.k=e,t&&(this.col=t),this.fl=n,this.seed=r,this.flags=i,this.len=a,this}v(e,t,n,r,i,a,o,s){this.n>=this.cap&&this.alloc(this.cap*2);let c=this.Q,l=this.n++,u=l*4,d=l*2;return this.pos[u]=Math.max(-32767,Math.min(32767,Math.round(e*c))),this.pos[u+1]=Math.round(t*c),this.pos[u+2]=Math.max(-32767,Math.min(32767,Math.round(n*c))),this.nor[u]=r*127,this.nor[u+1]=i*127,this.nor[u+2]=a*127,this.uv[d]=o*50,this.uv[d+1]=s*50,this.p[u]=this.k,this.p[u+1]=this.fl,this.p[u+2]=this.seed,this.p[u+3]=this.flags|this.or,this.c[u]=this.col[0],this.c[u+1]=this.col[1],this.c[u+2]=this.col[2],this.c[u+3]=Math.min(255,this.len*4),l}t(e,t,n){if(this.ni+3>this.idx.length){let e=new Uint32Array(this.idx.length*2);e.set(this.idx),this.idx=e}this.idx[this.ni++]=e,this.idx[this.ni++]=t,this.idx[this.ni++]=n}wall(e,t,n,r,i,a,o=0,s=i,c=a){let l=n-e,u=r-t,d=Math.hypot(l,u);if(d<.02)return;let f=u/d,p=-l/d,m=this.vs,h=this.v(e,i,t,f,0,p,o,(i-s)*m);this.v(n,i,r,f,0,p,o+d,(i-s)*m),this.v(n,c,r,f,0,p,o+d,(c-s)*m),this.v(e,a,t,f,0,p,o,(a-s)*m),this.t(h,h+3,h+2),this.t(h,h+2,h+1)}poly(e,t){let[n,r,i]=e,a=r[0]-n[0],o=r[1]-n[1],s=r[2]-n[2],c=i[0]-n[0],l=i[1]-n[1],u=i[2]-n[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p)||1;d/=m,f/=m,p/=m;let h=t||[a,o,s],g=Math.hypot(...h)||1;h=[h[0]/g,h[1]/g,h[2]/g];let _=[f*h[2]-p*h[1],p*h[0]-d*h[2],d*h[1]-f*h[0]],v=this.n;for(let t of e){let e=[t[0]-n[0],t[1]-n[1],t[2]-n[2]];this.v(t[0],t[1],t[2],d,f,p,e[0]*h[0]+e[1]*h[1]+e[2]*h[2],e[0]*_[0]+e[1]*_[1]+e[2]*_[2])}for(let t=1;t<e.length-1;t++)this.t(v,v+t,v+t+1)}box(e,t,n,r,i,a,o=[1,0],s=!0,c){let l=(i,a)=>[e+o[0]*n*i-o[1]*r*a,t+o[1]*n*i+o[0]*r*a],u=[l(-1,-1),l(1,-1),l(1,1),l(-1,1)];for(let e=0;e<4;e++){let t=u[e],n=u[(e+1)%4];this.len=Math.hypot(n[0]-t[0],n[1]-t[1]),this.wall(t[0],t[1],n[0],n[1],i,a)}if(s){let e=this.k;c!==void 0&&(this.k=c),this.poly([[u[3][0],a,u[3][1]],[u[2][0],a,u[2][1]],[u[1][0],a,u[1][1]],[u[0][0],a,u[0][1]]]),this.k=e}return u}lathe(e,t,n,r=16,i=!0,a=0,o=Math.PI*2,s=!1){let c=n.length;o-a;let l=[];for(let e=0;e<c;e++){let t=n[Math.max(0,e-1)],r=n[Math.min(c-1,e+1)],i=r[0]-t[0],a=r[1]-t[1],o=Math.hypot(i,a)||1;l.push([a/o,-i/o])}let u=Math.max(...n.map(e=>e[0])),d=(i,s,c)=>{let l=this.n;for(let l=0;l<=r;l++){let d=a+(o-a)*l/r,f=Math.cos(d),p=Math.sin(d);this.v(e+f*n[i][0],n[i][1],t+p*n[i][0],f*s[0],s[1],p*s[0],(d-a)*u,c)}return l},f=0;if(i){let e=d(0,l[0],0);for(let t=1;t<c;t++){f+=Math.hypot(n[t][0]-n[t-1][0],n[t][1]-n[t-1][1]);let i=d(t,l[t],f);for(let t=0;t<r;t++)this.t(e+t,i+t,i+t+1),this.t(e+t,i+t+1,e+t+1);e=i}}else for(let e=1;e<c;e++){let t=n[e][0]-n[e-1][0],i=n[e][1]-n[e-1][1],a=Math.hypot(t,i);if(a<.001)continue;let o=[i/a,-t/a],s=d(e-1,o,f);f+=a;let c=d(e,o,f);for(let e=0;e<r;e++)this.t(s+e,c+e,c+e+1),this.t(s+e,c+e+1,s+e+1)}}dome(e,t,n,r,i=n*.95,a=24,o,s){let c=[],l=n>6?9:6;for(let e=0;e<=l;e++){let t=e/l*Math.PI/2;c.push([Math.max(n*Math.cos(t),.02),r+i*Math.sin(t)])}this.lathe(e,t,c,a,!0,o,s)}strip(e,t,n,r=0){n!==void 0&&(this.k=n);for(let n=0;n<e.length-1;n++){let[i,a]=[e[n],e[n+1]],o=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[2]-e[2])||1;return[-(t[2]-e[2])/n,(t[0]-e[0])/n]},s=n?r9(o(e[n-1],i),o(i,a)):o(i,a),c=n<e.length-2?r9(o(i,a),o(a,e[n+2])):o(i,a),l=t/2,u=[i[0]+s[0]*l,i[1],i[2]+s[1]*l],d=[i[0]-s[0]*l,i[1],i[2]-s[1]*l],f=[a[0]+c[0]*l,a[1],a[2]+c[1]*l],p=[a[0]-c[0]*l,a[1],a[2]-c[1]*l];if(this.poly([d,u,f,p]),r){let e=e=>[e[0],e[1]-r,e[2]],t=this.k;this.k=t9.PLAIN,this.poly([e(u),e(f),f,u]),this.poly([e(p),e(d),d,p]),this.poly([e(u),e(d),e(p),e(f)]),this.k=t}}}out(){let e=this.n;return{pos:this.pos.slice(0,e*4),nor:this.nor.slice(0,e*4),uv:this.uv.slice(0,e*2),p:this.p.slice(0,e*4),c:this.c.slice(0,e*4),idx:e<65536?new Uint16Array(this.idx.subarray(0,this.ni)):this.idx.slice(0,this.ni)}}},r9=(e,t)=>{let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r)||1,a=1/Math.max(.5,(n*e[0]+r*e[1])/i);return[n/i*a,r/i*a]};function i9(e){let t=Math.imul(e^0x9e3779b9,0x85ebca6b);return t^=t>>>13,t=Math.imul(t,0xc2b2ae35),((t^=t>>>16)>>>0)/4294967296}function a9(e,t,n=0,r=0,i=[[0,e.ni]],a=[],o=.35,s=1.75){let c=1/e.Q,l=e.pos,u=e.idx,d=new Map,f=[],p=[],m=(e,t,n)=>{let r=[];for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=n?t-a[3]:a[3]-t,c=n?t-o[3]:o[3]-t;if(s>=0&&r.push(a),s>0&&c<0||s<0&&c>0){let e=s/(s-c);r.push([a[0]+(o[0]-a[0])*e,a[1]+(o[1]-a[1])*e,a[2]+(o[2]-a[2])*e,a[3]+(o[3]-a[3])*e])}}return r};for(let[e,a]of i)for(let i=e;i<a;i+=3){let e=u[i]*4,a=u[i+1]*4,h=u[i+2]*4,g=l[e]*c,_=l[e+1]*c,v=l[e+2]*c,y=l[a]*c,b=l[a+1]*c,x=l[a+2]*c,S=l[h]*c,C=l[h+1]*c,w=l[h+2]*c,T=y-g,E=b-_,D=x-v,O=S-g,k=C-_,A=w-v,j=E*A-D*k,M=D*O-T*A,N=T*k-E*O,P=Math.hypot(j,M,N);if(P<1e-5||Math.abs(M)>.6*P)continue;let F=[[g,_,v,0],[y,b,x,0],[S,C,w,0]],ee=NaN;for(let e of F){let i=t(e[0]+n,e[2]+r,e[1]);i!==i||(ee=i),e[3]=i}if(ee!==ee)continue;for(let e of F)e[3]=e[1]-(e[3]===e[3]?e[3]:ee);if(Math.max(F[0][3],F[1][3],F[2][3])<o||Math.min(F[0][3],F[1][3],F[2][3])>s||(F=m(m(F,o,!1),s,!0),F.length<2))continue;let I=0;f=F[0],p=F[1];let te=1e9,ne=-1e9;for(let e=0;e<F.length;e++){te=Math.min(te,F[e][1]),ne=Math.max(ne,F[e][1]);for(let t=e+1;t<F.length;t++){let n=(F[e][0]-F[t][0])**2+(F[e][2]-F[t][2])**2;n>I&&(I=n,f=F[e],p=F[t])}}if(I<4e-4)continue;(f[0]>p[0]||f[0]===p[0]&&f[2]>p[2])&&([f,p]=[p,f]);let re=`${Math.round(f[0]*20)},${Math.round(f[2]*20)},${Math.round(p[0]*20)},${Math.round(p[2]*20)}`,ie=d.get(re);ie?(ie[4]=Math.min(ie[4],te),ie[5]=Math.max(ie[5],ne)):d.set(re,[f[0]+n,f[2]+r,p[0]+n,p[2]+r,te,ne])}for(let e of d.values())a.push(...e);return a}var o9=new U;function s9(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;o9.copy(t),o9[r]=0,o9.normalize();let l=.5*o/(o+s),u=1-o9.angleTo(e)/c;return Math.sign(o9[n])===1?u*l:s/(o+s)+l+l*(1-u)}var c9=class e extends xp{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=s9(m,c,`z`,`y`,i,n),f[a+1]=1-s9(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-s9(m,c,`z`,`y`,i,n),f[a+1]=1-s9(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-s9(m,c,`x`,`z`,i,e),f[a+1]=s9(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-s9(m,c,`x`,`z`,i,e),f[a+1]=1-s9(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-s9(m,c,`x`,`y`,i,e),f[a+1]=1-s9(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=s9(m,c,`x`,`y`,i,e),f[a+1]=1-s9(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},l9=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.i=[],this.col=[1,1,1],this.glow=0,this.tint=0,this.rough=.7,this.m=new G}set(e,{glow:t=0,tint:n=0,rough:r=.7}={}){let i=new K(e);return this.col=[i.r,i.g,i.b],this.glow=t,this.tint=n,this.rough=r,this}at(e=0,t=0,n=0,r=0,i=0,a=0){return this.m.makeRotationFromEuler(new fa(i,r,a,`YXZ`)).setPosition(e,t,n),this}add(e){let t=this.p.length/3,n=e.attributes.position,r=e.attributes.normal,i=new U,a=new W().getNormalMatrix(this.m);for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(this.m),this.p.push(i.x,i.y,i.z),i.fromBufferAttribute(r,e).applyMatrix3(a).normalize(),this.n.push(i.x,i.y,i.z),this.c.push(...this.col),this.a.push(this.glow,this.tint,this.rough);if(e.index)for(let n=0;n<e.index.count;n++)this.i.push(t+e.index.getX(n));else for(let e=0;e<n.count;e++)this.i.push(t+e);return this}box(e,t,n,r,i,a,o=0){let s=this.m.clone();return this.m.multiply(new G().makeRotationY(o).setPosition(e,t,n)),this.add(new xp(r,i,a)),this.m=s,this}rbox(e,t,n,r,i,a,o=.03,s=2){return this.add(new c9(r,i,a,s,Math.min(o,r*.49,i*.49,a*.49)).translate(e,t,n))}pane(e,t,n,r,i,a=.08,o=0){a=Math.min(a,r/2.01,i/2.01);let s=r/2,c=i/2,l=new nh;return l.moveTo(-s+a,-c),l.lineTo(s-a,-c),l.absarc(s-a,-c+a,a,-Math.PI/2,0),l.lineTo(s,c-a),l.absarc(s-a,c-a,a,0,Math.PI/2),l.lineTo(-s+a,c),l.absarc(-s+a,c-a,a,Math.PI/2,Math.PI),l.lineTo(-s,-c+a),l.absarc(-s+a,-c+a,a,Math.PI,Math.PI*1.5),this.add(new pg(l,4).rotateY(o).translate(e,t,n))}rloft(e,{r:t=.22,rb:n=.07,e:r=[0,0],q:i=4}={}){let a=e.map(e=>e.slice());for(let[e,t]of[[0,r[0]],[1,r[1]]]){if(!t)continue;let n=e?a[a.length-1]:a[0],r=e?-1:1,i=[];for(let e=0;e<=4;e++){let a=e/4*Math.PI/2,o=t*(1-Math.sin(a)),s=Math.min(1,(n[3]-n[2])/(t*2.6))*o;i.push([n[0]+r*t*(1-Math.cos(a)),n[1]-o,n[2]+s*.5,n[3]-s*.8,n[4]-o])}e?a.splice(a.length-1,1,...i.reverse()):a.splice(0,1,...i)}let o=([e,r,a,o,s])=>{let c=o-a,l=Math.min(t,c*.4,s*.8),u=Math.min(n,c*.24),d=[[0,a]],f=r*.6+s*.4;for(let e=0;e<=i;e++){let t=e/i*Math.PI/2;d.push([r*.985-u+Math.sin(t)*u,a+u-Math.cos(t)*u])}d.push([r,a+c*.25],[(r+f)/2,a+c*.48]),a+c*.72<o-l?d.push([f,a+c*.72]):d.push([(f+s)/2,(a+c*.48+o-l)/2]);for(let e=0;e<=i+1;e++){let t=e/(i+1)*Math.PI/2;d.push([s-l+Math.cos(t)*l,o-l+Math.sin(t)*l])}return d.push([0,o+Math.min(.03,c*.012)]),[...d.map(([t,n])=>[e,n,t]),...d.slice(1,-1).reverse().map(([t,n])=>[e,n,-t])]},s=[],c=[],l=o(a[0]).length;for(let e of a)for(let t of o(e))s.push(...t);for(let e=0;e<a.length-1;e++)for(let t=0;t<l;t++){let n=e*l+t,r=e*l+(t+1)%l;c.push(n,n+l,r,r,n+l,r+l)}let u=new J;u.setAttribute(`position`,new q(s,3)),u.setIndex(c),u.computeVertexNormals(),this.add(u);for(let[e,t]of[[0,1],[a.length-1,0]]){let n=o(a[e]),r=(a[e][2]+a[e][3])/2,i=[a[e][0],r,0],s=[];for(let e of n)i.push(...e);for(let e=0;e<l;e++){let n=1+e,r=1+(e+1)%l;t?s.push(0,n,r):s.push(0,r,n)}let c=new J;c.setAttribute(`position`,new q(i,3)),c.setIndex(s),c.computeVertexNormals(),this.add(c)}return this}cyl(e,t,n,r,i,a,o=10,s=0,c=0){let l=this.m.clone();return this.m.multiply(new G().makeRotationFromEuler(new fa(s,0,c)).setPosition(e,t,n)),this.add(new wp(i,r,a,o)),this.m=l,this}sph(e,t,n,r,i=1,a=1,o=1,s=10){let c=this.m.clone();return this.m.multiply(new G().makeScale(i,a,o).setPosition(e,t,n)),this.add(new mg(r,s,Math.max(6,s*.7|0))),this.m=c,this}lathe(e,t,n,r,i=14){let a=this.m.clone();return this.m.multiply(new G().makeTranslation(e,t,n)),this.add(new lg(r.map(([e,t])=>new H(e,t)),i)),this.m=a,this}loft(e){let t=new J,n=[],r=[],i=([e,t,n,r,i])=>{let a=r-n;return[[e,n,-t*.94],[e,n+a*.25,-t],[e,n+a*.72,-(t*.6+i*.4)],[e,r-a*.06,-i],[e,r,-i*.82],[e,r,i*.82],[e,r-a*.06,i],[e,n+a*.72,t*.6+i*.4],[e,n+a*.25,t],[e,n,t*.94]]};e.forEach(e=>i(e).forEach(e=>n.push(...e)));for(let t=0;t<e.length-1;t++)for(let e=0;e<10;e++){let n=t*10+e,i=t*10+(e+1)%10;r.push(n,i,n+10,i,i+10,n+10)}for(let[t,n]of[[0,1],[(e.length-1)*10,0]])for(let e=1;e<9;e++)n?r.push(t,t+e+1,t+e):r.push(t,t+e,t+e+1);t.setAttribute(`position`,new q(n,3)),t.setIndex(r);let a=t.toNonIndexed();a.computeVertexNormals();let o=a.attributes.position,s=a.attributes.normal,c=new Map;for(let e=0;e<o.count;e++){let t=[o.getX(e),o.getY(e),o.getZ(e)].map(e=>e.toFixed(3)).join();(c.get(t)||c.set(t,[]).get(t)).push(e)}let l=s.array.slice();for(let e of c.values())for(let t of e){let n=new U().fromBufferAttribute(s,t),r=new U;for(let t of e){let e=new U().fromBufferAttribute(s,t);n.dot(e)>.72&&r.add(e)}r.normalize(),l.set([r.x,r.y,r.z],t*3)}return s.array.set(l),this.add(a)}build(){let e=new J;return e.setAttribute(`position`,new q(this.p,3)),e.setAttribute(`normal`,new q(this.n,3)),e.setAttribute(`color`,new q(this.c,3)),e.setAttribute(`aG`,new q(this.a,3)),e.setIndex(this.i),e}};function u9({key:e=`kit`,vert:t=``,vpars:n=``,side:r=0}={}){let i=new a_({vertexColors:!0,side:r});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,x7),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aG; attribute vec3 iC; varying vec3 vG; varying vec3 vIC; varying vec3 vWK; uniform float uTime, uNight;
${n}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vG = aG; vIC = iC; ${t}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWK = transformed;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uNight; varying vec3 vG; varying vec3 vIC; varying vec3 vWK;
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix(vec3(1.), vIC, vG.y);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vG.z;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vG.x * mix(.12, 1., uNight);`)},i.customProgramCacheKey=()=>e,i}function d9(e,t,n,r=!0){let i=new od(new Float32Array(n*3).fill(1),3);i.setUsage(hn),e.setAttribute(`iC`,i);let a=new md(e,t,n);return a.instanceMatrix.setUsage(hn),a.count=0,a.cap=n,a.frustumCulled=!1,a.castShadow=r,a.receiveShadow=!0,a}var f9=new G;function p9(e,t,n,r,i,a,o=1,s){let c=Math.cos(a)*o,l=Math.sin(a)*o;f9.set(c,0,l,n,0,o,0,r,-l,0,c,i,0,0,0,1),e.setMatrixAt(t,f9),s&&e.geometry.attributes.iC.setXYZ(t,s[0],s[1],s[2])}function m9(e,t){e.count=t,e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.iC.needsUpdate=!0}var h9=e=>{let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));r[0]=n[0],r[t-1]=n[t-2];for(let e=1;e<t-1;e++)r[e]=n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]);return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}},g9={sedan:{L:[-2.27,2.27],w:[[-2.27,.6],[-2.22,.73],[-2.08,.825],[-1.8,.868],[-1.2,.888],[.6,.89],[1.4,.882],[1.8,.858],[2.05,.79],[2.2,.68],[2.27,.54]],y:[[-2.27,.5],[-2.2,.39],[-1.95,.29],[-1,.235],[1,.235],[1.95,.25],[2.2,.32],[2.27,.42]],b:[[-2.27,.76],[-2.2,.87],[-2,.935],[-1.2,.945],[.3,.905],[1.1,.865],[1.75,.775],[2.1,.67],[2.27,.56]],d:[[-2.27,.78],[-2.18,.93],[-1.95,1],[-1.7,1.015],[1.15,.955],[1.7,.87],[2.08,.73],[2.27,.57]],r:1.46,ws:[1.16,.28],rs:[-1.82,-1.05],rw:.6,sg:[-1.42,.98],pil:[-.42,-1.16],dr:[.88,-.42,-1.3],wx:[-1.36,1.38],R:.325},hatch:{L:[-1.98,1.98],w:[[-1.98,.62],[-1.93,.75],[-1.8,.835],[-1.5,.868],[-1,.882],[.6,.884],[1.2,.874],[1.55,.845],[1.78,.775],[1.92,.67],[1.98,.53]],y:[[-1.98,.5],[-1.9,.38],[-1.65,.29],[-1,.24],[1,.24],[1.7,.26],[1.92,.33],[1.98,.43]],b:[[-1.98,.8],[-1.9,.93],[-1.7,.985],[-1,.975],[.3,.93],[1,.89],[1.5,.8],[1.82,.69],[1.98,.57]],d:[[-1.98,.82],[-1.92,.97],[-1.8,1.02],[1.06,.985],[1.5,.895],[1.82,.745],[1.98,.58]],r:1.5,ws:[1.08,.26],rs:[-1.86,-1.38],rw:.61,sg:[-1.5,.9],pil:[-.4,-1.1],dr:[.8,-.4,-1.16],wx:[-1.22,1.24],R:.32},van:{L:[-2.78,2.78],w:[[-2.78,.74],[-2.74,.85],[-2.62,.93],[-2.3,.965],[1.4,.97],[2.1,.955],[2.45,.9],[2.68,.79],[2.78,.64]],y:[[-2.78,.46],[-2.7,.37],[-2.4,.31],[2.3,.3],[2.68,.36],[2.78,.46]],b:[[-2.78,1.02],[-2.7,1.14],[-2.4,1.22],[1.3,1.22],[1.9,1.16],[2.4,1.02],[2.68,.86],[2.78,.7]],d:[[-2.78,1.04],[-2.68,1.2],[-2.5,1.27],[2.05,1.24],[2.45,1.09],[2.7,.9],[2.78,.71]],r:2.34,ws:[2.1,1.22],rs:[-2.77,-2.5],rw:.8,sg:[-2.38,1.92],pil:[.78,-.28,-1.32],dr:[1.62,.78,-.28],wx:[-1.72,1.76],R:.36}};function _9(e,t,n,r,i,a,o=!1,s=5){let c=o?10:20,l=i/.325;if(e.at(t,n,r,0,a*Math.PI/2),e.set(723724,{rough:.92}),e.lathe(0,0,0,(o?[[i*.66,.1],[i*.97,.09],[i,.05],[i,-.09]]:[[i*.64,.085],[i*.7,.105],[i*.9,.108],[i*.975,.085],[i,.045],[i,-.05],[i*.97,-.09],[i*.8,-.1]]).map(([e,t])=>[e,t*l]).reverse(),c),e.set(o?9277587:s?1382170:0x9a9da0,{rough:.5}),e.lathe(0,0,0,[[i*.67,(o?.1:.045)*l],[0,(o?.095:.04)*l]],o?10:18),!o){e.set(0xb4b7ba,{rough:.3}),e.lathe(0,0,0,[[i*.6,.06],[i*.63,.095],[i*.68,.1],[i*.7,.08]].map(([e,t])=>[e,t*l]).reverse(),20),e.lathe(0,0,0,[[i*(s?.17:.3),.04],[i*(s?.16:.27),.088],[i*.09,.096],[0,.097]].map(([e,t])=>[e,t*l]),12);for(let t=0;t<s;t++){let n=e.m.clone();e.m.multiply(new G().makeRotationY(t/s*6.2832)),e.rbox(i*.38,.072,0,i*.5,.03,i*.17,.012,1),e.m=n}}e.at()}var v9=14;function y9(e=0,t=!1){let n=g9[e===1?`hatch`:e===3?`van`:`sedan`],[r,i]=n.L,a=h9(n.w),o=h9(n.y),s=h9(n.b),c=h9(n.d),l=n.R+.06,u=new l9,d=h9([[n.rs[0],0],[n.rs[1],.93],[n.rs[1]+.45,.99],[(n.rs[1]+n.ws[1])/2,1],[n.ws[1]-.35,.985],[n.ws[1],.93],[n.ws[0],0]].filter((e,t,n)=>!t||e[0]>n[t-1][0]+.02)),f=e=>{let t=a(e),r=s(e),i=c(e),u=e<=n.rs[0]||e>=n.ws[0]?0:d(e),f=i+(n.r-i)*u,p=o(e),m=t*.72;for(let r of n.wx){let i=Math.abs(e-r);i<l&&(p=Math.max(p,n.R+Math.sqrt(l*l-i*i)),m=t-.3)}p=Math.min(p,r-.12);let h=[.925,.9,.865,.82,.66,.36,0],g=[0,.22,.42,.6,.82,.96,1],_=n.rw,v=[t*.925,(t*.925+_+.05)/2+.016,_+.05,_+.005,_*.8,_*.42,0],y=[r,(r+n.r-.085)/2,n.r-.085,n.r-.035,n.r-.006,n.r+.004,n.r+.006],b=[[0,p],[m,p],[t*.972,p],[t*.995,p+.16*(r-p)],[t,p+.5*(r-p)],[t*.988,r-.12*Math.min(1,(r-p)/.4)],[t*.962,r-.035]];for(let e=0;e<7;e++)b.push([h[e]*t*(1-u)+v[e]*u,(r+(i-r)*g[e])*(1-u)+(y[e]+(e>2?f-(i+(n.r-i)*u):0))*u]);return b},p=[r,i],m=i-r;for(let e of t?[.03,.12]:[.008,.025,.055,.1,.16])p.push(r+m*e,i-m*e);for(let e of n.wx)for(let n=0,r=t?4:10;n<=r;n++)p.push(e+l*Math.cos(n/r*Math.PI)*.999);for(let e of n.wx)p.push(e-l-.03,e+l+.03);p.push(n.ws[0],n.ws[1],n.rs[0],n.rs[1],n.sg[0],n.sg[1]),t||p.push((n.ws[0]+n.ws[1])/2,n.ws[0]-.05,n.ws[1]+.05,(n.rs[0]+n.rs[1])/2,n.rs[0]+.05,n.rs[1]-.05,n.ws[1]-.3,n.rs[1]+.3,n.sg[0]-.1,n.sg[1]+.08);let h=n.pil.map(e=>[e-.035,e+.035]);for(let e of h)p.push(...e);let g=t?[]:n.dr.map(e=>[e-.007,e+.007]);for(let e of g)p.push(...e);p.sort((e,t)=>e-t);let _=[p[0]];for(let e of p)e-_[_.length-1]>.0125&&_.push(e);_[_.length-1]=i;let v=t?[0,2,4,6,7,9,11,13]:[...Array(v9).keys()],y=v.length,b=2*y-2,x=[],S={},C=(e,t,n,r)=>(S[e]=S[e]||[]).push(t,n,r);for(let e of _){let t=f(e);for(let n=0;n<b;n++){let r=n<y,i=t[v[r?n:b-n]];x.push(e,i[1],r?i[0]:-i[0])}}let w=(e,[t,n])=>e>Math.min(t,n)&&e<Math.max(t,n),T=_.length;for(let e=0;e<T-1;e++){let r=(_[e]+_[e+1])/2;for(let i=0;i<b;i++){let a=i<y-1?v[i]:v[b-i-1],o=`paint`;a<2?o=`dark`:a>=7&&a<9?w(r,n.sg)&&!h.some(e=>w(r,e))?o=`glass`:w(r,n.sg)&&(o=`dark`):a>=(t?11:10)&&(w(r,t?n.ws:[n.ws[0]-.03,n.ws[1]+.03])||w(r,t?n.rs:[n.rs[0]+.03,n.rs[1]-.03]))&&(o=`glass`),o===`paint`&&a>=2&&a<7&&g.some(e=>w(r,e))&&(o=`dark`);let s=e*b+i,c=e*b+(i+1)%b,l=s+b,u=c+b;C(o,s,l,c),C(o,c,l,u)}}for(let[e,t]of[[0,1],[(T-1)*b,0]]){let n=x.length/3,r=0,i=0;for(let t=0;t<b;t++)r+=x[(e+t)*3],i+=x[(e+t)*3+1];x.push(r/b+(t?-.018:.018),i/b,0);for(let r=0;r<b;r++){let i=e+r,a=e+(r+1)%b;t?C(`paint`,n,i,a):C(`paint`,n,a,i)}}let E=new J;E.setAttribute(`position`,new q(x,3)),E.setIndex(Object.values(S).flat()),E.computeVertexNormals();let D=E.attributes.normal.array,O={paint:[0xffffff,{tint:1,rough:.28}],glass:[658962,{rough:.05}],dark:[723982,{rough:.8}]};for(let e in S){let t=new Map,n=[],r=[],i=[];for(let a of S[e]){let e=t.get(a);e===void 0&&(e=t.size,t.set(a,e),n.push(x[a*3],x[a*3+1],x[a*3+2]),r.push(D[a*3],D[a*3+1],D[a*3+2])),i.push(e)}let a=new J;a.setAttribute(`position`,new q(n,3)),a.setAttribute(`normal`,new q(r,3)),a.setIndex(i),u.set(...O[e]).add(a)}for(let e of n.wx)for(let r of[-1,1])_9(u,e,n.R,r*(a(e)-.115),n.R,r,t);let k=(e,n,r,i,a,o,s=12)=>u.sph(e,n,r,1,i,a,o,t?6:s),A=e===3?[2.55,.83,.7]:e===1?[1.8,.665,.635]:[2.06,.645,.645],j=e===3?[-2.68,1,.8]:e===1?[-1.86,.86,.7]:[-2.13,.8,.7];u.set(0xfff4dc,{glow:2.2,rough:.12});for(let e of[-1,1])k(A[0],A[1],e*A[2],.15,.062,.15);u.set(0xb01410,{glow:1.5,rough:.2});for(let t of[-1,1])k(j[0],j[1],t*j[2],.09,e===3?.17:.07,.13);if(t)return e===2&&(u.set(0xf2c230,{glow:1.2}),u.box(-.35,1.52,0,.2,.13,.5)),u.build();u.set(855568,{rough:.55}),u.rbox(i-.035,.52,0,.1,.085,.82,.035,2),u.rbox(i-.07,.385,0,.1,.07,1,.03,2),u.set(0xe9e9e4,{rough:.5}),u.rbox(r-.012,e===3?.72:.62,0,.03,.11,.5,.012,1),u.rbox(i+.012,.455,0,.025,.1,.48,.01,1),u.set(0xffffff,{tint:1,rough:.28});let M=n.sg[1]-.14,N=s(M)+.06;for(let e of[-1,1])k(M,N,e*(a(M)+.075),.055,.062,.095,12);u.set(855568);for(let e of[-1,1])u.rbox(M,N-.035,e*(a(M)+.005),.05,.03,.1,.012,1);u.set(2369322,{rough:.35});for(let e of n.dr.slice(0,2))for(let t of[-1,1])u.rbox(e-.72,s(e)-.1,t*(a(e)*.988+.004),.15,.022,.022,.01,1);if(e===2){u.set(0xf2c230,{glow:1.2}),u.rbox(-.35,1.525,0,.2,.13,.5,.045,3),u.set(1052688);for(let e=-4;e<4;e++)for(let t of[-1,1])u.box(e*.3+(t>0?.15:0)+.05,.7,t*.8895,.15,.075,.008)}return u.build()}var b9=new Map,x9=(e,t)=>e*4096+t,S9=(e,t)=>[Math.floor((e-Z.X0)/100),Math.floor((t-Z.Z0)/100)];function C9(e,t,n=.5){for(let r of b7(e,t,n))if(!(r.minh>2.6)){if(y7(r.r[0],e,t)&&!(r.r[1]&&y7(r.r[1],e,t)))return r;if(n>0)for(let i of r.r)for(let a=0,o=i.length-2;a<i.length;o=a,a+=2){let s=i[a]-i[o],c=i[a+1]-i[o+1],l=Math.max(0,Math.min(1,((e-i[o])*s+(t-i[o+1])*c)/(s*s+c*c||1))),u=i[o]+s*l-e,d=i[o+1]+c*l-t;if(u*u+d*d<n*n)return r}}return null}function w9(e,t,n=0){let r=[];for(let i=Math.floor((e-n-Z.X0)/100);i<=Math.floor((e+n-Z.X0)/100);i++)for(let e=Math.floor((t-n-Z.Z0)/100);e<=Math.floor((t+n-Z.Z0)/100);e++){let t=b9.get(x9(i,e));t&&r.push(...t)}return r}function T9(e,t,n,r){let i=[],[a,o]=S9(e,t),[s,c]=S9(n,r),l=new Set;for(let e=a;e<=s;e++)for(let t=o;t<=c;t++)for(let n of b9.get(x9(e,t))||[])!l.has(n)&&n.r.c>0&&n.r.c<=10&&!(n.r.f&1)&&(l.add(n),i.push(n.ax,n.az,n.bx,n.bz));return new Float32Array(i)}function E9(e,t,n=60,r=null){let i=null,a=n;for(let o of w9(e,t,n)){if(r&&!r(o.r))continue;let n=o.bx-o.ax,s=o.bz-o.az,c=Math.max(0,Math.min(1,((e-o.ax)*n+(t-o.az)*s)/(n*n+s*s||1))),l=o.ax+n*c,u=o.az+s*c,d=Math.hypot(l-e,u-t);d<a&&(a=d,i={s:o,r:o.r,x:l,z:u,d,t:c})}return i}var eS={0:[2.3,.16],1:[1.7,.04],2:[7.5,1.1],3:[2.3,.16],4:[1.1,.35],5:[.92,.2]},tS={lamp:[[`c`,0,0,.14,7]],lamp2:[[`c`,0,0,.17,3]],bench:[[`b`,0,-.05,.86,.28,.95]],stop:[[`s`,-1.9,-.72,1.9,-.72,.06,2.5],[`s`,1.94,-.6,1.94,.6,.08,2.3],[`c`,2.8,.3,.07,3],[`b`,-.3,-.45,1.2,.18,.55]],sig:[[`c`,0,0,.1,3.4]],bin:[[`c`,0,0,.26,.95]],skip:[[`b`,0,0,.78,.49,1.3]],boll:[[`c`,0,0,.12,.9]],fount:[[`c`,0,0,2.6,2.3]],cesme:[[`b`,0,.15,1,.65,2.7]],stat:[[`b`,0,0,1.05,1.05,4]],metro:[[`s`,-2.5,1.9,2.5,1.9,.08,1.3],[`s`,-2.5,-1.9,2.5,-1.9,.08,1.3],[`s`,-2.5,-1.9,-2.5,1.9,.08,1.3],[`c`,3.4,1.9,.1,3.6]],bike:[[`b`,0,0,2.05,.55,1.1]],pier:[[`b`,0,0,7,3.5,4.4]],kiosk:[[`b`,0,.05,1.1,.98,2.5]],simit:[[`b`,0,0,.8,.45,2]],table:[[`c`,0,0,.34,.78],[`c`,.76,0,.2,.9],[`c`,-.38,.65,.2,.9],[`c`,-.35,-.66,.2,.9]],flag:[[`c`,0,0,.1,12]]},nS=(e,t)=>{let[,n,r,i,a,o=1]=e,s=Math.cos(a)*o,c=Math.sin(a)*o,l=(e,t)=>n+s*e+c*t,u=(e,t)=>i-c*e+s*t,d=r-.6;return t.map(e=>e[0]===`c`?nw(l(e[1],e[2]),u(e[1],e[2]),l(e[1],e[2]),u(e[1],e[2]),e[3]*o,d,r+e[4]*o):e[0]===`s`?nw(l(e[1],e[2]),u(e[1],e[2]),l(e[3],e[4]),u(e[3],e[4]),e[5]*o,d,r+e[6]*o):tw(l(e[1],e[2]),u(e[1],e[2]),s/o,-c/o,e[3]*o,e[4]*o,d,r+e[5]*o))},rS=[[.62,.63,.64],[.8,.8,.78],[.8,.8,.78],[.8,.8,.78],[.03,.03,.035],[.1,.105,.11],[.28,.29,.3],[.05,.09,.22],[.32,.03,.025],[.42,.36,.28]],iS=[.86,.52,.02],aS=()=>{let e=new l9().set(3356730,{rough:.5});return e.cyl(0,.35,0,.13,.1,.7,8),e.cyl(0,3.7,0,.075,.05,7.2,8),e.box(.65,7.22,0,1.4,.06,.06),e.set(0xffd9a0,{glow:7}),e.box(1.2,7.15,0,.55,.05,.2),e.set(3356730),e.box(1.2,7.21,0,.66,.07,.26),e.build()},oS=()=>{let e=new l9().set(1909794,{rough:.45});e.lathe(0,0,0,[[.2,0],[.2,.1],[.13,.2],[.09,.9],[.055,1.1],[.045,3.2],[.07,3.25],[.03,3.35]],10),e.box(0,3.1,0,.9,.04,.04);for(let t of[-1,1])e.set(0xffe2b0,{glow:6}),e.lathe(t*.45,2.75,0,[[.06,0],[.12,.28],[.03,.3]],8),e.set(1909794),e.lathe(t*.45,3.03,0,[[.15,0],[.03,.12],[.01,.2]],8);return e.build()},sS=()=>{let e=new l9().set(8016432,{rough:.7});for(let t=0;t<4;t++)e.box(0,.45,-.18+t*.12,1.7,.035,.09);for(let t=0;t<3;t++)e.box(0,.6+t*.13,-.27-t*.03,1.7,.09,.03);e.set(2237994);for(let t of[-.7,.7])e.box(t,.22,0,.05,.44,.45),e.box(t,.68,-.29,.05,.5,.04);return e.build()},cS=()=>{let e=new l9().set(3817798,{rough:.4});for(let t of[-1.9,1.9])e.box(t,1.25,-.7,.08,2.5,.08);return e.box(0,2.52,0,4.2,.1,1.7),e.set(0x9db4bc,{rough:.08}),e.box(0,1.35,-.72,3.7,1.9,.03),e.set(745390,{glow:.8}),e.box(0,2.66,.83,4.2,.24,.04),e.set(0xe8e8e4,{glow:1.6}),e.box(1.92,1.35,0,.12,1.8,1.2),e.set(0xb9443a,{glow:1}),e.box(1.99,1.35,0,.02,1.6,1),e.set(9071176),e.box(-.3,.48,-.45,2.4,.06,.35),e.set(3817798),e.box(2.8,1.4,.3,.07,2.8,.07),e.set(745390,{glow:.8}),e.box(2.8,2.75,.3,.5,.6,.06),e.build()},lS=()=>{let e=new l9().set(2764080);e.cyl(0,1.7,0,.07,.06,3.4,8),e.box(0,3.1,0,.34,1,.26);for(let[t,n,r]of[[3.42,0xff2a18,4],[3.1,3811848,0],[2.78,666132,0]])e.set(n,{glow:r}),e.cyl(0,t,.14,.11,.11,.04,12,Math.PI/2);return e.build()},uS=()=>{let e=new l9().set(3103292);return e.lathe(0,0,0,[[.2,0],[.24,.75],[.26,.8],[.2,.92],[.02,.95]],12),e.build()},dS=()=>{let e=new l9().set(4025162,{rough:.8});e.box(0,.7,0,1.5,1,.9),e.set(2830124),e.box(0,1.24,0,1.56,.1,.98);for(let t of[-.6,.6])for(let n of[-.35,.35])e.cyl(t,.1,n,.1,.1,.06,8,Math.PI/2);return e.build()},fS=()=>new l9().set(3816768).lathe(0,0,0,[[.1,0],[.09,.7],[.12,.74],[.1,.86],[.01,.9]],10).build(),pS=()=>{let e=new l9().set(0xcfc8b8,{rough:.8});return e.lathe(0,0,0,[[2.6,0],[2.6,.6],[2.45,.62],[2.45,.3],[.4,.3],[.35,1.2],[1.1,1.45],[1.15,1.55],[.3,1.5],[.2,2.2],[.02,2.35]],12),e.set(6130840,{rough:.05}),e.cyl(0,.46,0,2.45,2.45,.04,12),e.build()},mS=()=>{let e=new l9().set(0xd8d2c4,{rough:.7});return e.box(0,1.3,0,1.8,2.6,.5),e.box(0,2.7,0,2.1,.2,.7),e.set(0xb9b2a2),e.box(0,1.5,.26,1.1,1.6,.04),e.box(0,.3,.5,1.2,.5,.6),e.set(0xb08a3a,{rough:.3}),e.cyl(0,1,.34,.03,.03,.18,6,Math.PI/2),e.build()},hS=()=>{let e=new l9().set(0xb7b0a2,{rough:.8});return e.box(0,.3,0,2,.6,2),e.box(0,1.3,0,1.2,1.6,1.2),e.set(4149574,{rough:.45}),e.lathe(0,2.1,0,[[.34,0],[.3,.8],[.36,1.4],[.16,1.62],[.1,1.7]],12),e.sph(0,3.95,0,.17),e.box(.3,3.2,.15,.14,.7,.14,.4),e.build()},gS=()=>{let e=new l9().set(5923432,{rough:.3});for(let t of[-1,1])e.box(0,.6,t*1.9,5,1.2,.14);e.box(-2.5,.6,0,.14,1.2,3.8),e.set(1316634),e.box(0,.04,0,4.8,.08,3.6),e.set(0x9db4bc,{rough:.08}),e.box(0,2.9,0,5.4,.08,4.4),e.set(5923432);for(let t of[-2.4,2.4])for(let n of[-1.9,1.9])e.box(t,1.45,n,.1,2.9,.1);e.box(3.4,1.8,1.9,.14,3.6,.14),e.set(0xe8e8e8,{glow:2}),e.box(3.4,3.8,1.9,.16,1.1,1.1),e.set(0xd02028,{glow:2.4});for(let t of[-.3,.3])e.box(3.4,3.8,1.9+t,.2,.7,.14);return e.box(3.4,3.9,1.76,.2,.14,.4),e.box(3.4,3.9,2.04,.2,.14,.4),e.build()},_S=()=>{let e=new l9().set(2237994);e.box(0,.1,0,4.2,.08,.5);for(let t=0;t<5;t++){let n=-1.8+t*.9;e.set(1118481,{rough:.9});for(let t of[-.55,.5])e.add(new gg(.31,.025,6,16).rotateY(Math.PI/2).translate(n,.42,t));e.set(1740634,{rough:.3}),e.box(n,.62,0,.05,.06,.75),e.box(n,.85,.42,.4,.04,.04),e.box(n,.92,-.25,.1,.05,.24)}return e.build()},vS=()=>{let e=new l9().set(0xe6e0d2,{rough:.8});e.box(0,2.2,0,14,4.4,7),e.set(9325108),e.box(0,4.6,0,15.4,.35,8.4),e.set(3039095,{rough:.1});for(let t=-3;t<=3;t++)for(let n of[-1,1])e.box(t*1.9,1.7,n*3.52,1.2,2.2,.06);e.set(1331340,{glow:1.2}),e.box(0,3.75,3.56,8,.6,.08),e.set(0xf4f4f0,{glow:1.6});for(let t=0;t<9;t++)e.box(-2.8+t*.7,3.75,3.62,.3,.3,.03);return e.build()},yS=()=>{let e=new l9().set(8138536,{rough:.5});e.box(0,1.2,0,2.2,2.4,1.8),e.set(2763306),e.box(0,2.5,0,2.6,.14,2.3),e.set(0xffe9c0,{glow:2.2}),e.box(0,1.6,.91,1.7,.9,.04);for(let t=0;t<9;t++)e.set([0xd84a3a,3830472,0xe8c040,5810264][t%4],{glow:.5}),e.box(-.7+t%5*.35,.95+(t>4?.3:0),1,.26,.22,.16);return e.build()},bS=()=>{let e=new l9().set(0xb3221c,{rough:.35});e.box(0,.85,0,1.5,.5,.8),e.set(0xd8b04a,{rough:.3}),e.box(0,.59,0,1.54,.04,.84),e.box(0,1.11,0,1.54,.04,.84),e.set(0xbfd0d4,{rough:.05}),e.box(0,1.4,-.38,1.4,.55,.02),e.set(0xb3221c);for(let t of[-.72,.72])for(let n of[-.36,.36])e.box(t,1.55,n,.035,.9,.035);e.set(0xb3221c),e.box(0,2.05,0,1.8,.1,1.05),e.set(0xe9e2d2);for(let t=-3;t<=3;t+=2)e.box(t*.25,2.06,0,.22,.11,1.07);e.set(0xa86a2c,{rough:.8});for(let t=0;t<12;t++)e.add(new gg(.085,.028,5,10).rotateX(Math.PI/2).translate(-.55+t%6*.22,1.17+(t>5?.06:0),t>5?.12:-.1));e.set(1842206);for(let t of[-1,1])e.add(new gg(.33,.035,6,18).translate(-.3,.36,t*.44));return e.box(.6,.3,0,.05,.6,.05),e.build()},xS=()=>{let e=new l9().set(7031340,{rough:.6});e.cyl(0,.72,0,.36,.36,.04,14),e.set(2500650),e.cyl(0,.36,0,.035,.035,.7,6),e.cyl(0,.02,0,.24,.24,.03,10);for(let t of[0,2.1,4.2]){let n=Math.cos(t)*.72,r=Math.sin(t)*.72;e.set(0x9a5a30,{rough:.6}),e.box(n,.45,r,.38,.04,.38,-t),e.box(n+Math.cos(t)*.18,.7,r+Math.sin(t)*.18,.03,.45,.36,-t),e.set(3811868),e.cyl(n,.22,r,.02,.02,.44,5)}return e.set(0xb8401c,{rough:.1}),e.cyl(.12,.79,.05,.025,.035,.09,8),e.cyl(-.1,.79,-.1,.025,.035,.09,8),e.build()},SS=()=>{let e=new l9().set(3811868);return e.cyl(0,1.25,0,.03,.03,2.5,6),e.set(0xffffff,{tint:1,rough:.85}),e.lathe(0,2.1,0,[[1.5,0],[.8,.32],[.02,.52]],8),e.lathe(0,2.08,0,[[.02,.5],[.8,.3],[1.5,-.02]],8),e.build()},CS=()=>{let e=new l9().set(0xd8d8d6,{rough:.3});e.cyl(0,6,0,.09,.05,12,8),e.set(0xc8102e,{rough:.85}),e.box(1.55,10.9,0,3,2,.03),e.set(0xffffff);let t=new nh;t.absarc(0,0,.5,.55,Math.PI*2-.55,!1),t.absarc(.13,0,.4,Math.PI*2-.7,.7,!0);for(let[n,r]of[[.02,0],[-.02,Math.PI]]){let i=new pg(t,20);r&&(i.scale(-1,1,1),i.index.array.reverse(),i.computeVertexNormals()),e.add(i.translate(1.1,10.9,n));let a=new nh;for(let e=0;e<10;e++){let t=e*Math.PI/5+Math.PI,n=e%2?.1:.25;a[e?`lineTo`:`moveTo`](Math.cos(t)*n,Math.sin(t)*n)}let o=new pg(a);r&&(o.scale(-1,1,1),o.index.array.reverse()),e.add(o.translate(1.78,10.9,n))}return e.build()},wS=()=>{let e=new r_({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:x7.uNight},vertexShader:`varying vec2 vP; void main(){ vP = position.xz / 7.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform float uNight; void main(){ float d = 1. - min(length(vP), 1.); gl_FragColor = vec4(vec3(1., .66, .32) * d * d * .8 * uNight, 1.); }`});return e.polygonOffset=!0,e.polygonOffsetFactor=-4,e.polygonOffsetUnits=-8,e},TS={bus_stop:`stop`,bench:`bench`,traffic_signals:`sig`,fountain:`fount`,drinking_water:`cesme`,street_lamp:`lamp2`,waste_basket:`bin`,recycling:`skip`,bicycle_rental:`bike`,ferry_terminal:`pier`,subway_station:`metro`,artwork:`stat`,bollard:`boll`,toilets:`kiosk`},ES=new Set([`stop`,`bench`,`sig`,`cesme`,`kiosk`,`metro`,`pier`,`bike`]),eC=class{constructor(e,t,n){this.trees=n,this.q=t,this.cells=new Map,this.last=new U(1e9,0,0);let r=this.mat=u9(),i=u9({key:`flag`,vert:`if (position.x > .12 && position.y > 9.) { float w = position.x * .9; transformed.z += sin(position.x * 2.4 - uTime * 5.) * .16 * w * .6; transformed.y += sin(position.x * 1.7 - uTime * 4.) * .05 * w; }`,side:2}),a={lamp:[aS,420,260],lamp2:[oS,220,170],bench:[sS,160,130],stop:[cS,60,300],sig:[lS,90,220],bin:[uS,90,110],skip:[dS,60,150],boll:[fS,260,90],fount:[pS,24,260],cesme:[mS,24,220],stat:[hS,30,260],metro:[gS,12,320],bike:[_S,12,200],pier:[vS,40,1500],kiosk:[yS,40,220],simit:[bS,60,150],table:[xS,320,95],umb:[SS,160,170],flag:[CS,60,700],car0:[()=>y9(0),260,230],car1:[()=>y9(1),260,230],car3:[()=>y9(3),60,230]};this.T={};for(let n in a){let[o,s,c]=a[n],l=d9(o(),n===`flag`?i:r,s,!!t.shadow&&![`boll`,`bin`].includes(n));if(e.add(l),this.T[n]={m:l,r:c*(t.low?.6:1),L:[]},n.startsWith(`car`)){let i=this.T[n].lo=d9(y9(+n[3],!0),r,s,!!t.shadow);e.add(i)}}this.hiR=t.low?24:48,this.box={};for(let e of[`car0`,`car1`,`car3`]){let t=this.T[e].m.geometry;t.computeBoundingBox();let n=t.boundingBox;this.box[e]=[(n.min.x+n.max.x)/2,(n.max.x-n.min.x)/2-.05,Math.min(.95,(n.max.z-n.min.z)/2-.06),n.max.y]}this.pool=new md(new Cp(7,20).rotateX(-Math.PI/2),wS(),640),this.pool.frustumCulled=!1,this.pool.count=0,e.add(this.pool),this.stat=new Map;for(let e in Z.props){let t=TS[e];if(!t)continue;let n=Z.props[e];for(let[e,r]of n)this.addStat(t,e,r)}let o=[[-1080,1062],[470,-1800],[-1360,-1520],[-740,210],[-330,210],[-1500,300],[-2250,900]];for(let e of Z.named)/Belediye|Valili|Kaymakam|Saray|Okulu|Lisesi|Üniversite/i.test(e.n)&&e.a>1200&&o.push([e.x+14,e.z+Math.sqrt(e.a)*.7]);for(let[e,t]of o)m7(e,t)>2&&this.addStat(`flag`,e,t)}addStat(e,t,n){let[r,i]=S9(t,n),a=x9(r,i);(this.stat.get(a)||this.stat.set(a,[]).get(a)).push([e,t,n])}cell(e,t){let n=x9(e,t),r=this.cells.get(n);if(r)return r;r=[],this.cells.set(n,r);let i=Z.X0+e*100,a=Z.Z0+t*100,o=(e,t)=>e>=i&&e<i+100&&t>=a&&t<a+100,s=(e,t,n,i=0,a=1,o=null,s=0)=>r.push([e,t,lC(t,n,f7(t,n)+1)+s,n,i,a,o]);for(let[e,t,r]of this.stat.get(n)||[]){let n=i9(t*7+r)*6.28;if(ES.has(e)){let i=E9(t,r,50,e=>e.c<=8);if(i){let a=i.x-t,o=i.z-r,s=Math.hypot(a,o),c=i.r.w/2+(e===`stop`?1.3:.7);s<c&&e!==`pier`&&(s<.3&&(a=-(i.s.bz-i.s.az),o=i.s.bx-i.s.ax,s=Math.hypot(a,o)||1),t=i.x-a/s*c,r=i.z-o/s*c,a=i.x-t,o=i.z-r),n=Math.atan2(a,o)}}e!==`pier`&&e!==`flag`&&C9(t,r,.3)||m7(t,r)<(e===`pier`?-30:.8)||s(e,t,r,n)}for(let e of b9.get(n)||[]){let t=e.r,n=t.c;if(t.f&1||e.L<1)continue;let r=(e.bx-e.ax)/e.L,i=(e.bz-e.az)/e.L,a=-i,c=r,l=Math.round(t.p[0]*3+t.p[1]*7),u=(t,n)=>[e.ax+r*t+a*n,e.az+i*t+c*n],d=n<=5?30:n===8?22:n===6?26:0;if(d&&n>0)for(let r=Math.ceil((e.u-8)/d),l;(l=r*d+8-e.u)<e.L;r++){if(l<0)continue;let e=r%2?1:-1,d=u(l,e*(n===8?t.w/2-.4:t.w/2+.75));!o(...d)||m7(...d)<1.5||C9(d[0],d[1],.25)||s(n===8||n===6||t.f&2?`lamp2`:`lamp`,...d,Math.atan2(i*0+-c*-e,-a*e),1)}if((n===4||n===5)&&t.w>3.5){for(let a=Math.ceil(e.u/5.9),c;(c=a*5.9-e.u)<e.L;a++)if(!(e.u+c<9||t.len-e.u-c<9))for(let e of[-1,1]){let d=i9(l*31+a*7+e);if(d>(n===5?.42:.3))continue;let f=u(c,e*(t.w/2-(t.w>6?1.05:.35)));if(!o(...f)||m7(...f)<3||C9(f[0],f[1],1))continue;let p=i9(l+a*131+e*5);s(p<.5?`car0`:p<.92?`car1`:`car3`,...f,Math.atan2(-i*e,r*e)+(d-.2)*.06,1,rS[(p*997|0)%rS.length])}}if(n===8||n===3)for(let r=Math.ceil(e.u/90),i;(i=r*90-e.u)<e.L;r++){if(i9(l+r*17)>.45)continue;let d=u(i+11>e.L?i:i+11,t.w/2+(n===8?-1.6:1.6));o(...d)&&m7(...d)>2&&!C9(d[0],d[1],1.1)&&s(`simit`,...d,Math.atan2(a,c)+Math.PI)}}let c=Z.places;if(!this.pi){this.pi=new Map;for(let e=0;e<c.n;e++)if(c.c[e]<=4){let t=x9(...S9(c.x[e]*.2,c.z[e]*.2));(this.pi.get(t)||this.pi.set(t,[]).get(t)).push(e)}}let l=0;for(let e of this.pi.get(n)||[]){if(l>26||i9(e*3)>.6)continue;let t=c.x[e]*.2,n=c.z[e]*.2,i=E9(t,n,26,e=>e.c>=3&&e.c<=9);if(!i)continue;let a=i.x-t,o=i.z-n,u=Math.hypot(a,o);if(u<1)continue;let d=null;for(let e=0;e<u;e+=.5)if(!C9(t+a/u*e,n+o/u*e,.75)){d=e;break}if(d===null)continue;let f=i.r.c<=7?i.r.w/2+.6:.8;if(u-d<f)continue;let p=-o/u,m=a/u,h=[[.72,.1,.08],[.82,.78,.68],[.06,.25,.16],[.08,.14,.32]][e%4];for(let i=-1;i<=1;i++){let c=t+a/u*(d+.25)+p*i*2.2,f=n+o/u*(d+.25)+m*i*2.2;m7(c,f)<1.2||uC(c,f)||C9(c,f,.7)||r.some(e=>e[0]===`table`&&Math.hypot(e[1]-c,e[3]-f)<1.7)||(s(`table`,c,f,i9(e+i)*6.28),l++,(i===0||i9(e*5+i)<.3)&&s(`umb`,c,f,0,1,h))}}for(let e=r.length-1;e>=0;e--)this.onPath(r[e])&&!this.nudge(r[e])&&r.splice(e,1);return this.solid(r,e,t),r}nudge(e){if(![`kiosk`,`cesme`,`stat`,`fount`,`pier`].includes(e[0]))return!1;let[,t,,n]=e;for(let r=.8;r<(e[0]===`pier`?12:7);r+=.8)for(let i=0;i<12;i++)if(e[1]=t+Math.cos(i*.5236)*r,e[3]=n+Math.sin(i*.5236)*r,!(e[0]!==`pier`&&m7(e[1],e[3])<1||this.onPath(e)))return e[0]!==`pier`&&(e[2]=lC(e[1],e[3],f7(e[1],e[3])+1)),!0;return e[1]=t,e[3]=n,e[0]===`pier`}onPath(e){let t=e[0].startsWith(`car`);if(!t&&![`lamp`,`lamp2`,`bench`,`bin`,`skip`,`boll`,`bike`,`sig`,`table`,`kiosk`,`simit`,`cesme`,`stat`,`fount`,`pier`].includes(e[0]))return!1;let n=t?null:tS[e[0]];if(!t&&!n)return!1;let r=[],i=Math.cos(e[4]),a=Math.sin(e[4]);if(t)for(let t of[-1.7,0,1.7])r.push([e[1]+i*t,e[3]-a*t,1.3]);else for(let t of nS(e,n))if(t.hw)for(let e of[-1,0,1])r.push([t.x+t.ux*t.hw*e,t.z+t.uz*t.hw*e,t.hd+.4]);else r.push([(t.ax+t.bx)/2,(t.az+t.bz)/2,t.r+.4]);for(let[e,t,n]of r)for(let r of w9(e,t)){if(r.r.c<1||r.r.c>10)continue;let i=r.bx-r.ax,a=r.bz-r.az,o=Math.max(0,Math.min(1,((e-r.ax)*i+(t-r.az)*a)/(i*i+a*a||1)));if(Math.hypot(r.ax+i*o-e,r.az+a*o-t)<n)return!0}return!1}at(e,t){return this.cell(...S9(e,t))}solid(e,t,n){for(let t of e)if(t[0].startsWith(`car`)){let e=this.box[t[0]];t.hit=[rw(tw(t[1]+Math.cos(t[4])*e[0],t[3]-Math.sin(t[4])*e[0],Math.cos(t[4]),-Math.sin(t[4]),e[1],e[2],t[2]-.5,t[2]+e[3]))]}else tS[t[0]]&&(t.hit=nS(t,tS[t[0]]).map(rw));let r=this.trees;if(r)for(let e=0;e<2;e++)for(let i=0;i<2;i++)for(let a of r.grid.get((Math.floor((Z.X0+t*100+e*50+1)/50)+200)*1e3+Math.floor((Z.Z0+n*100+i*50+1)/50)+200)||[]){let e=Z.trees.s[a]/100;rw(nw(r.X[a],r.Z[a],r.X[a],r.Z[a],(r.V[a]===3?.3:.24)*e,r.Y[a]-1,r.Y[a]+3))}}update(e){if(this.last.distanceToSquared(e)<100)return;let t=e.y-f7(e.x,e.z)>320,n=40,r=this.T;for(let e in r)r[e].L.length=0;let i=!0,[a,o]=S9(e.x,e.z),s=[];for(let e=-8;e<=8;e++)for(let t=-8;t<=8;t++)s.push([Math.hypot(e,t),a+e,o+t]);if(s.sort((e,t)=>e[0]-t[0]),!t)for(let[t,a,o]of s){if(a<0||o<0)continue;let s=t<=3.5,c=this.cells.get(x9(a,o));!c&&(s||(this.stat.get(x9(a,o))||[]).some(e=>e[0]===`pier`))&&(n-->0?c=this.cell(a,o):i=!1);let l=c||(this.stat.get(x9(a,o))||[]).filter(e=>e[0]===`pier`||e[0]===`flag`).map(e=>[e[0],e[1],lC(e[1],e[2]),e[2],i9(e[1]*7+e[2])*6.28,1,null]);for(let t of l){let n=r[t[0]],i=Math.hypot(t[1]-e.x,t[3]-e.z,t[2]-e.y);i<n.r&&n.L.push([i,t])}}i&&this.last.copy(e);let c=0,l=new G;for(let e in r){let t=r[e];t.L.sort((e,t)=>e[0]-t[0]);let n=Math.min(t.L.length,t.m.cap),i=0,a=0;for(let r=0;r<n;r++){let n=t.L[r][1];if(t.lo&&t.L[r][0]>this.hiR?p9(t.lo,a++,n[1],n[2],n[3],n[4],n[5],n[6]):p9(t.m,i++,n[1],n[2],n[3],n[4],n[5],n[6]),(e===`lamp`||e===`lamp2`)&&c<640){let t=e===`lamp`?1.2:0;l.makeTranslation(n[1]+Math.cos(n[4])*t,n[2]+.07,n[3]-Math.sin(n[4])*t),e===`lamp2`&&l.scale(new U(.7,1,.7)),this.pool.setMatrixAt(c++,l)}}m9(t.m,i),t.lo&&m9(t.lo,a)}this.pool.count=c,this.pool.instanceMatrix.needsUpdate=!0,this.pool.visible=x7.uNight.value>.05}},tC=[],nC=[],rC=new Map,iC=e=>{let t=0;for(let n=2;n<e.length;n+=2)t+=Math.hypot(e[n]-e[n-2],e[n+1]-e[n-1]);return t};function aC(e,t){let n=[];for(let r=0;r+3<e.length;r+=2){let i=Math.hypot(e[r+2]-e[r],e[r+3]-e[r+1]),a=Math.max(1,Math.round(i/t));for(let t=0;t<a;t++)n.push([e[r]+(e[r+2]-e[r])*t/a,e[r+1]+(e[r+3]-e[r+1])*t/a])}return n.push([e[e.length-2],e[e.length-1]]),n}function oC(e,t){let n={pts:e,w:t};nC.push(n);for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=t/2+1;for(let e=Math.floor((Math.min(r[0],i[0])-a)/60);e<=Math.floor((Math.max(r[0],i[0])+a)/60);e++)for(let n=Math.floor((Math.min(r[2],i[2])-a)/60);n<=Math.floor((Math.max(r[2],i[2])+a)/60);n++){let a=e*10007+n;(rC.get(a)||rC.set(a,[]).get(a)).push([r,i,t])}}}function sC(e,t,n=1e9){let r=-1e9;for(let[i,a,o]of rC.get(Math.floor(e/60)*10007+Math.floor(t/60))||[]){let s=a[0]-i[0],c=a[2]-i[2],l=s*s+c*c||1,u=((e-i[0])*s+(t-i[2])*c)/l;if(u<-.02||u>1.02||Math.abs((e-i[0])*c-(t-i[2])*s)/Math.sqrt(l)>o/2)continue;let d=i[1]+(a[1]-i[1])*Math.min(1,Math.max(0,u));d<=n+1.6&&d>r&&(r=d)}return r}var cC=(e,t,n)=>{let r=NaN,i=6;for(let[a,o,s]of rC.get(Math.floor(e/60)*10007+Math.floor(t/60))||[]){let c=o[0]-a[0],l=o[2]-a[2],u=Math.hypot(c,l)||1,d=((e-a[0])*c+(t-a[2])*l)/(u*u);if(d<-.02-.6/u||d>1.02+.6/u||Math.abs((e-a[0])*l-(t-a[2])*c)/u>s/2+.9)continue;let f=a[1]+(o[1]-a[1])*Math.min(1,Math.max(0,d));Math.abs(f-n)<i&&(i=Math.abs(f-n),r=f)}return r},lC=(e,t,n=1e9)=>Math.max(f7(e,t),sC(e,t,n)),uC=(e,t,n=1e9)=>sC(e,t,n)>f7(e,t)+.3,dC=(e,t,n,r)=>{for(let i of w9((e+n)/2,(t+r)/2)){if(i.r.c<1||i.r.c>10)continue;let a=n-e,o=r-t,s=i.bx-i.ax,c=i.bz-i.az,l=a*c-o*s;if(Math.abs(l)<1e-6)continue;let u=i.ax-e,d=i.az-t,f=(u*c-d*s)/l,p=(u*o-d*a)/l,m=(i.r.w/2+.3)/(Math.hypot(a,o)||1),h=.6/(i.L||1);if(f>-m&&f<1+m&&p>-h&&p<1+h)return!0}return!1},fC=(e,t,n)=>{for(let[r,i,a]of rC.get(Math.floor(e/60)*10007+Math.floor(t/60))||[]){let o=i[0]-r[0],s=i[2]-r[2],c=Math.hypot(o,s)||1,l=((e-r[0])*o+(t-r[2])*s)/c;if(l<-2.2||l>c+2.2||Math.abs((e-r[0])*s-(t-r[2])*o)/c>a/2+.3)continue;let u=r[1]+(i[1]-r[1])*Math.min(1,Math.max(0,l/c));if(Math.abs(u-n)<1.6)return!0}return!1},pC=(e,t)=>{for(let n of w9(e,t)){if(n.r.f&1)continue;let r=n.bx-n.ax,i=n.bz-n.az,a=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.az)*i)/(r*r+i*i||1)));if(Math.hypot(n.ax+r*a-e,n.az+i*a-t)<n.r.w/2+.4)return!0}return!1},mC=12,hC=2.4,gC=.42,_C=(e,t)=>(e+4096)*16384+t+4096,vC=[],yC=new Map,bC=96,xC=new Map,SC=new Map,CC=new Map,wC={dyn:[],street:null,player:null},TC=(e,t,n,r,i,a,o,s)=>({ax:e,az:t,bx:n,bz:r,r:i,y0:a,y1:o,h:s}),EC=(e,t,n,r)=>{let i=Math.floor((Math.min(n.ax,n.bx)-r)/t),a=Math.floor((Math.max(n.ax,n.bx)+r)/t),o=Math.floor((Math.min(n.az,n.bz)-r)/t),s=Math.floor((Math.max(n.az,n.bz)+r)/t);for(let t=i;t<=a;t++)for(let r=o;r<=s;r++){let i=_C(t,r),a=e.get(i);a?a.push(n):e.set(i,[n])}},ew=(e,t)=>{let n=Math.floor(e/mC),r=Math.floor(t/mC),i=_C(n,r),a=xC.get(i);if(a)return a;let o=n*mC,s=r*mC,c=o+mC/2,l=s+mC/2;if(wC.street)for(let e of[-26,0,26])for(let t of[-26,0,26])wC.street.at(c+e,l+t);return a={s:(yC.get(_C(Math.floor(c/bC),Math.floor(l/bC)))||vC).filter(e=>Math.min(e.ax,e.bx)<o+mC+hC&&Math.max(e.ax,e.bx)>o-hC&&Math.min(e.az,e.bz)<s+mC+hC&&Math.max(e.az,e.bz)>s-hC),b:b7(c,l,8.4)},xC.size>3e4&&xC.clear(),xC.set(i,a),a},tw=(e,t,n,r,i,a,o,s)=>{let c=Math.abs(n)*i+Math.abs(r)*a,l=Math.abs(r)*i+Math.abs(n)*a;return{ax:e-c,az:t-l,bx:e+c,bz:t+l,x:e,z:t,ux:n,uz:r,hw:i,hd:a,y0:o,y1:s}},nw=(e,t,n,r,i,a,o)=>TC(e,t,n,r,i,a,o),rw=e=>(EC(SC,mC,e,hC),e);function iw(e,t,n){let r=new Map,i=new Map;for(let e=0;e<t.length;e+=6)EC(r,mC,TC(t[e],t[e+1],t[e+2],t[e+3],.04,t[e+4],t[e+5]),hC);for(let e=0;n&&e<n.length;e+=7)EC(i,mC,tw(n[e],n[e+1],n[e+2],n[e+3],n[e+4],n[e+5],-99,n[e+6]),.2);CC.set(e,{m:r,q:i})}var aw=e=>CC.delete(e),ow=(e,t)=>{let n=Z.meta,r=Math.floor((e-Z.X0)/n.tile);return Math.floor((t-Z.Z0)/n.tile)*n.ntx+r},sw=(e,t,n)=>{if(!CC.size)return;let r=ow(e,t),i=e=>{let t=CC.get(e);t&&n(t),(t=CC.get(~e))&&n(t)};i(r);for(let[n,a]of cw){let o=ow(e+n,t+a);o!==r&&i(o)}},cw=[[-3,0],[3,0],[0,-3],[0,3]],lw=(e,t)=>{for(let n of w9(e,t)){let r=n.bx-n.ax,i=n.bz-n.az,a=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.az)*i)/(r*r+i*i||1)));if(Math.hypot(n.ax+r*a-e,n.az+i*a-t)<n.r.w/2+.4)return!0}return!1};function uw(e,t,n){let r=lC(e,t,n-1.1);{let i=sC(e,t,n-.2);i>r+.05&&i<=n+1.4&&lw(e,t)&&(r=i)}let i=_C(Math.floor(e/mC),Math.floor(t/mC));return sw(e,t,a=>{for(let o of a.q.get(i)||vC)if(o.y1>r&&o.y1<n+gC+.05){let n=e-o.x,i=t-o.z;Math.abs(n*o.ux+i*o.uz)<o.hw+.1&&Math.abs(-n*o.uz+i*o.ux)<o.hd+.1&&(r=o.y1)}}),r}var dw=0,fw=0,pw=0,mw=null,hw=null,gw=(e,t,n)=>{e>dw&&(dw=e,fw=t,pw=n,wC.last=hw)},_w=(e,t,n,r,i,a)=>{if(e.off)return;if(hw=e,e.h!==void 0){if(mw===null&&(mw=f7(t,n)),i+gC>mw+e.h||a<mw-1.5)return}else if(i+gC>e.y1||a<e.y0)return;if(e.hw!==void 0){let i=t-e.x,a=n-e.z,o=i*e.ux+a*e.uz,s=-i*e.uz+a*e.ux,c=Math.abs(o)-e.hw,l=Math.abs(s)-e.hd;if(c>r||l>r)return;let u=o<0?-1:1,d=s<0?-1:1;if(c<=0||l<=0)c>l?gw(r-c,e.ux*u,e.uz*u):gw(r-l,-e.uz*d,e.ux*d);else{let t=Math.hypot(c,l);if(t<r){let n=c/t*u,i=l/t*d;gw(r-t,e.ux*n-e.uz*i,e.uz*n+e.ux*i)}}return}let o=e.bx-e.ax,s=e.bz-e.az,c=o*o+s*s,l=c?Math.max(0,Math.min(1,((t-e.ax)*o+(n-e.az)*s)/c)):0,u=t-e.ax-o*l,d=n-e.az-s*l,f=r+e.r,p=u*u+d*d;if(p>=f*f)return;let m=Math.sqrt(p);if(m>1e-4)gw(f-m,u/m,d/m);else{let e=Math.sqrt(c)||1;c?gw(f,-s/e,o/e):gw(f,1,0)}},vw=(e,t,n,r,i,a)=>{if(hw=e,e.minh>0&&a<e.base+e.minh||e.base&&i+gC>e.base+e.h)return;let o=e.bb;if(t<o[0]-r||t>o[2]+r||n<o[1]-r||n>o[3]+r)return;let s=y7(e.r[0],t,n);for(let r=1;s&&r<e.r.length;r++)y7(e.r[r],t,n)&&(s=!1);let c=s?1e9:r*r,l=0,u=0;for(let r of e.r)for(let e=0,i=r.length-2;e<r.length;i=e,e+=2){let a=r[e]-r[i],o=r[e+1]-r[i+1],s=Math.max(0,Math.min(1,((t-r[i])*a+(n-r[i+1])*o)/(a*a+o*o||1))),d=t-r[i]-a*s,f=n-r[i+1]-o*s,p=d*d+f*f;p<c&&(c=p,l=d,u=f)}if(!s&&c>=r*r)return;let d=Math.sqrt(c)||1e-5;s?gw(d+r,-l/d,-u/d):gw(r-d,l/d,u/d)};function yw(e,t,n,r,i,a){dw=0,mw=null;let o=ew(e,t),s=_C(Math.floor(e/mC),Math.floor(t/mC));for(let a of o.s)_w(a,e,t,n,r,i);for(let o of SC.get(s)||vC)o!==a.skip&&_w(o,e,t,n,r,i);if(sw(e,t,a=>{for(let o of a.m.get(s)||vC)_w(o,e,t,n,r,i)}),!a.solo)for(let o of wC.dyn)o.own===a.own&&o.own||_w(o,e,t,n,r,i);for(let a of o.b)vw(a,e,t,n,r,i);return dw}var bw=(e,t,n=.34,r=lC(e,t),i=1.7,a=vC)=>yw(e,t,n,r,r+i,a);function xw(e,t=.34,n=1.7,r=8){let i=e.y??lC(e.x,e.z);e.hit=null;for(let a=0;a<r;a++){if(yw(e.x,e.z,t,i,i+n,e)<.002)return!0;e.x+=fw*(dw+.001),e.z+=pw*(dw+.001),e.hit=[fw,pw]}return yw(e.x,e.z,t,i,i+n,e)<.02}var Sw=(e,t,n,r,i,a,o,s)=>{let c=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);return c(e,t,n,r,i,a)*c(e,t,n,r,o,s)<0&&c(i,a,o,s,e,t)*c(i,a,o,s,n,r)<0};function Cw(e,t,n,r,i,a=1.7,o){let s=Math.hypot(n-e,r-t),c=Math.max(1,Math.ceil(s/5));for(let s=0;s<c;s++){let l=e+(n-e)*s/c,u=t+(r-t)*s/c,d=e+(n-e)*(s+1)/c,f=t+(r-t)*(s+1)/c,p=(l+d)/2,m=(u+f)/2,h=_C(Math.floor(p/mC),Math.floor(m/mC)),g=ew(p,m),_=f7(p,m),v=i??lC(p,m),y=e=>e.off||e.hw!==void 0||(e.h===void 0?v+gC>e.y1||v+a<e.y0:v+gC>_+e.h||v+a<_-1.5)?!1:Sw(l,u,d,f,e.ax,e.az,e.bx,e.bz);for(let e of g.s)if((!o||e.h>=2)&&y(e))return!0;if(!o){let e=!1;if(sw(p,m,t=>{if(!e){for(let n of t.m.get(h)||vC)if(y(n)){e=!0;break}}}),e)return!0}for(let e of g.b)if(!(e.minh>0&&v+a<e.base+e.minh||e.base&&v+gC>e.base+e.h)){for(let t of e.r)for(let e=0,n=t.length-2;e<t.length;n=e,e+=2)if(Sw(l,u,d,f,t[n],t[n+1],t[e],t[e+1]))return!0}}return!1}var ww=(e,t)=>{for(let n of w9(e,t)){if(n.r.f&1)continue;let r=n.bx-n.ax,i=n.bz-n.az,a=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.az)*i)/(r*r+i*i||1)));if(Math.hypot(n.ax+r*a-e,n.az+i*a-t)<Math.max(.6,n.r.w/2-.3))return!0}return!1},Tw=(e,t,n)=>m7(e,t)<.5&&sC(e,t,n+.8)<-1e8&&!fC(e,t,n)&&!ww(e,t),Ew=(e,t,n)=>{let r=sC(e,t,n+.5);return r>n+.5&&r<n+2.1&&!(r<=n+1.4&&lw(e,t))};function eT(e,t,n,r=.34,i=1.7){let a=Math.max(1,Math.ceil(Math.hypot(t,n)/Math.max(.1,r*.6))),o=!1;for(let s=0;s<a;s++){let s=e.x,c=e.z;e.x+=t/a,e.z+=n/a;let l=xw(e,r,i);if(e.hit&&(o=!0),l&&e.hit&&Cw(s,c,e.x,e.z,e.y,i)&&yw(s,c,r*.5,e.y,e.y+i,e)<.01&&(l=!1),l&&!e.air&&Ew(e.x,e.z,e.y)&&!Ew(s,c,e.y)&&(l=!1),l&&!e.air&&Tw(e.x,e.z,e.y)&&(o=!0,Tw(s,c,e.y)?l=!0:!Tw(e.x,c,e.y)&&yw(e.x,c,r,e.y,e.y+i,e)<.02?e.z=c:!Tw(s,e.z,e.y)&&yw(s,e.z,r,e.y,e.y+i,e)<.02?e.x=s:l=!1),!l)return e.x=s,e.z=c,!0}return o}function tT(e,t,n=.4,r,i=60){let a=(e,t)=>{let i=r??lC(e,t);return yw(e,t,n,i,i+1.7,vC)<.01&&!Tw(e,t,i)};if(a(e,t))return[e,t];for(let n=.5;n<i;n+=n<6?.5:2)for(let r=0,i=Math.max(8,Math.round(n*4));r<i;r++){let o=r/i*6.2832,s=e+Math.cos(o)*n,c=t+Math.sin(o)*n;if(a(s,c))return[s,c]}return[e,t]}function nT(e,t,n=45){let r=Math.ceil(n/.8),i=r*2+1,a=new Uint8Array(i*i),o=[r*i+r];a[o[0]]=1;for(let n=0;n<o.length;n++){let s=o[n],c=s%i-r,l=(s/i|0)-r,u=E9(e+c*.8,t+l*.8,6,e=>e.c>=3&&e.c<=10);if(u&&u.d<Math.max(.9,u.r.w/2))return!0;for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=c+n,d=l+s;if(Math.abs(u)>r||Math.abs(d)>r)continue;let f=(d+r)*i+u+r;if(a[f])continue;a[f]=1;let p=e+u*.8,m=t+d*.8,h=lC(p,m);yw(p,m,.3,h,h+1.7,vC)<.02&&!Tw(p,m,h)&&o.push(f)}}return!1}var rT=(e,t,n,r,i=.3)=>{let a=Math.hypot(n-e,r-t),o=Math.ceil(a/.5);for(let a=1;a<=o;a++)if(bw(e+(n-e)*a/o,t+(r-t)*a/o,i)>.02)return!1;return!Cw(e,t,n,r)},iT=[{w:6,d:3.4,y:0,c:[1,2,20],t:`咖啡馆`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/comfy_cafe`},{w:7,d:3.8,y:0,c:[1],t:`咖啡馆`,by:`Ross Dunn`,lic:`CC BY-SA 2.0`,url:`https://commons.wikimedia.org/wiki/File:Happy_Goat_Coffee_(35097840166).jpg`},{w:5,d:3.2,y:0,c:[1],t:`咖啡馆`,by:`Ross Dunn`,lic:`CC BY-SA 2.0`,url:`https://commons.wikimedia.org/wiki/File:Inside_Bridgehead_Coffee_Shop_(29685669166).jpg`},{w:6,d:3.2,y:0,c:[2],t:`餐厅`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/bush_restaurant`},{w:6.5,d:3.4,y:0,c:[2,5],t:`餐厅`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/warm_restaurant`},{w:6,d:3,y:0,c:[3,2],t:`酒馆`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/cowboy_town_saloon`},{w:6,d:3,y:0,c:[3],t:`酒馆`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/warm_bar`},{w:2.3,d:.7,y:.42,c:[4,1,23],t:`糕点柜`,by:`Marsupium`,lic:`CC BY 4.0`,url:`https://commons.wikimedia.org/wiki/File:Interior_of_D%C3%A9lices_Patisserie_02.jpg`},{w:2.6,d:.5,y:.35,c:[6],t:`水果`,by:`Frankie Fouganthin`,lic:`CC BY-SA 4.0`,url:`https://commons.wikimedia.org/wiki/File:Fresh_fruits_and_vegetables_in_2020_06.jpg`},{w:2.2,d:.6,y:.55,c:[7],t:`肉铺`,by:`Sharon Hahn Darlin`,lic:`CC BY 2.0`,url:`https://commons.wikimedia.org/wiki/File:Prizren,_Kosovo_2023-02-04_butcher_shop_window.jpg`},{w:1.9,d:.42,y:.7,c:[10],t:`首饰`,by:`Markus Bernet`,lic:`CC BY-SA 2.5`,url:`https://commons.wikimedia.org/wiki/File:Ponte_Vecchio_jewellery.jpg`},{w:4.6,d:2.4,y:.05,c:[12],t:`药房`,by:`Karl Gruber`,lic:`CC BY 3.0 at`,url:`https://commons.wikimedia.org/wiki/File:Sonnentor_2191.jpg`},{w:5.4,d:2.8,y:0,c:[13],t:`美发`,by:`Wikidenizen (English Wikipedia)`,lic:`CC BY 2.0`,url:`https://commons.wikimedia.org/wiki/File:Salon_interior.jpg`},{w:4.4,d:2.6,y:.5,c:[14],t:`数码`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/phone_shop`},{w:4.6,d:2.4,y:0,c:[15],t:`五金`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/carpentry_shop_02`},{w:5.4,d:2.6,y:0,c:[15,26,21],t:`家居`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/decor_shop`},{w:5,d:2.6,y:0,c:[25,21],t:`毛线与布艺`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/witsand_woolshop`},{w:1.9,d:.45,y:.3,c:[],t:`花店`,by:`Ardfern`,lic:`CC BY-SA 3.0`,url:`https://commons.wikimedia.org/wiki/File:Flowers,_Dublin,_October_2010_(01).JPG`},{w:8,d:4,y:0,c:[17,18],t:`前台`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/st_fagans_interior`},{w:6,d:3,y:0,c:[17,14],t:`办公室`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/poly_haven_studio`},{w:8,d:4,y:0,c:[19],t:`健身房`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/gym_01`},{w:7,d:3.6,y:0,c:[20],t:`酒店大堂`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/lythwood_lounge`},{w:12,d:6,y:0,c:[22],t:`汽修`,by:`Poly Haven`,lic:`CC0`,url:`https://polyhaven.com/a/autoshop_01`},{w:1.3,d:.35,y:.7,c:[23],t:`软糖`,by:`Dan (Brussels)`,lic:`CC BY-SA 2.0`,url:`https://commons.wikimedia.org/wiki/File:Lokum,_Istanbul_(2250781529).jpg`},{w:3.76,d:1.2,y:0,c:[8],t:`服装`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[8,21],t:`服装`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[9],t:`鞋`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[9],t:`箱包`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[11,28],t:`书`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[27,28],t:`酒`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[4,1],t:`面包`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[16,21],t:`礼品`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[25],t:`地毯`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[24],t:`香料`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[26],t:`彩灯`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`},{w:3.76,d:1.2,y:0,c:[26],t:`瓷盘`,by:`自制布景 (模型: Poly Haven)`,lic:`CC0`,url:`https://polyhaven.com/models`}],aT=[150,153,155],oT=[30,31,33],sT=[214,214,210],cT=[66,44,30],lT=[84,88,92],uT=[[[178,28,30],[250,250,248],aT],[[24,62,140],[250,250,250],aT],[[232,190,40],[26,24,22],lT],[[22,112,62],[250,250,246],aT],[[240,240,236],[176,26,30],sT],[[240,240,236],[24,54,120],sT],[[240,240,236],[28,28,30],lT],[[214,100,26],[252,250,244],lT],[[18,18,20],[216,174,88],oT],[[22,23,25],[244,244,240],oT],[[88,20,28],[226,190,110],cT],[[52,34,24],[226,188,116],cT],[[16,108,118],[250,250,246],aT],[[120,78,44],[248,238,214],[92,60,36]],[[58,62,66],[246,246,242],lT],[[196,206,210],[40,44,50],aT],[[24,44,72],[230,196,120],[24,40,62]],[[206,150,168],[44,30,36],sT],[[110,46,118],[250,246,250],lT],[[28,74,58],[234,214,160],[26,58,46]],[[226,218,198],[84,46,26],[120,82,50]],[[196,36,34],[252,218,60],lT]],dT=e=>e.toFixed(3),fT=`uniform highp sampler2DArray uShop; uniform sampler2D uGlyph; const vec3 SP[${uT.length*3}] = vec3[${uT.length*3}](${uT.flat().map(e=>`vec3(${e.map(e=>((e/255)**2.2).toFixed(4)).join(`,`)})`).join(`,`)}); const vec4 PM[${iT.length}] = vec4[${iT.length}](${iT.map(e=>`vec4(${dT(e.w)},${dT(e.d)},${dT(e.y)},0.)`).join(`,`)}); const int RL = ${Math.max(0,iT.findIndex(e=>e.t===`家居`))};
`,pT=`
int kd = int(vP.x + .5); vec3 bc = pow(vC.rgb / 255., vec3(2.2)); float bR = .92, bM = 0.; vec3 bE = vec3(0.), tn = vec3(0., 0., 1.); vec2 tuv = vUvB; float ao = 1.;
vec2 buv = vUvB; float fw = max(length(dFdx(buv)), length(dFdy(buv))); fw = max(fw, .002); float sd = vP.z; int fg = int(vP.w + .5); float nearF = 1. - smoothstep(.02, .12, fw);
vec3 Nw = normalize(vWN); vec3 Vw = normalize(vWP - cameraPosition);
if (kd == 0 || kd == 3 || kd == 6) {
  float L = max(vC.a * .25, .5), H = 3.2; float u = buv.x, y = buv.y; float fl = max(vP.y, 1.); bool stone = kd == 3; if (stone) H = 4.6;
  float h1 = h11(sd + 1.7), h2 = h11(sd * 1.37 + 9.2), h3 = h11(sd * 2.11 + 4.4), h4 = h11(sd * .73 + 14.);
  vec3 wall = bc; float n1 = fbm(vWP.xz * .35 + y * .5 + sd), n2 = vno(vec2(dot(vWP.xz, vec2(.9, 1.1)) * 1.6, y * .22 + sd));
  if (stone) { wall *= mix(vec3(1.), lay(5, vec2(u, y) / 2.6), .75); if (h1 < .16 && bc.r < .85) wall = mix(wall, bc * lay(6, vec2(u, y) / 3.2) * vec3(.86, .74, .66), .75); if (nearF > 0.) { tn = mix(vec3(0,0,1), layN(5, vec2(u, y) / 2.6), nearF); } }
  else { wall *= mix(vec3(1.), lay(4, vec2(u, y) / 3.7 + sd), .42); if (nearF > 0.) tn = mix(vec3(0,0,1), layN(4, vec2(u, y) / 2.3), nearF * .7); }
  wall *= .84 + .3 * n1; wall *= mix(1., .72, smoothstep(.45, .95, n2) * (.35 + .4 * h4)); // 雨痕
  wall *= mix(.68, 1., smoothstep(-.3, 2.2, y));
  bool party = (fg & 1) == 1 && (fg & 64) == 0; bool side = (fg & 65) == 65; float top = fl * H; bool front = gl_FrontFacing;
  if (kd == 6) { // 玻璃幕墙
    vec2 g = vec2(1.5, 1.6); vec2 c = vec2(u, y) / g, f = fract(c), id = floor(c); float m = max(smoothstep(.05 + fw, .05 - fw, min(f.x, 1. - f.x) * g.x), smoothstep(.07 + fw, .07 - fw, min(f.y, 1. - f.y) * g.y)); float sp = step(.5, fract(floor(y / 1.6) * .5)); 
    vec3 gc = mix(vec3(.05, .09, .12), vec3(.09, .13, .13), h1); gc *= .7 + .6 * h21(id + sd); gc = mix(gc, gc * .5 + bc * .12, sp * step(.3, h2)); float far = smoothstep(.4, 1.6, fw); bc = mix(mix(gc, vec3(.42), m * .8), gc * .86 + vec3(.05), far); bR = mix(.07, .5, m); bM = .35;
    if (sd > 249.) { bc = vec3(.012, .02, .05) + .12 * m; bR = .15; } else { float lit = step(1. - .34 * uNight, h21(id * vec2(1., .5) + sd * 3.)); bE = vec3(1., .82, .56) * lit * (1. - m) * .14 * uNight; }
  } else if (!front || party || y > top + .02 || y < .0) {
    if (party && !stone) wall = mix(wall, vec3(.40, .34, .30) * lay(4, vec2(u, y) / 3.), .35 + .4 * h2); if (y > top + .02 && front) { float c = smoothstep(fw, -fw, abs(y - top - .12) - .1); wall = mix(wall * .96, wall * 1.18, c); } if (!front) wall *= .7; bc = wall;
  } else {
    float flo = min(floor(y / H), fl - 1.), fy = y - flo * H; bool gfl = flo < .5;
    float tw = stone ? mix(3., 4.4, h1) : mix(2.35, 3.7, h1); if ((fg & 8) == 8) tw = 1.9; float nb = max(1., floor((L - .3) / tw)); if (side) nb = 1.; float bw = L / nb; float id = floor(u / bw); float x = u - (id + .5) * bw; float ch = h21(vec2(id + sd * 1.7, flo + sd * .31));
    vec3 T = vec3(-Nw.z, 0., Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .12); 
    {
      float ww = min(stone ? mix(1.1, 1.7, h2) : mix(1.05, 2.05, h2), bw * .74), wh = stone ? 2.3 : mix(1.35, 1.8, h3), sy = stone ? 1.15 : mix(.75, 1.02, h4); if (side) ww = min(.6, bw * .6); if ((fg & 8) == 8) { ww = min(1., bw * .55); wh = min(1.8, top * .7); sy = .3; } bool door = gfl && !stone && abs(id - floor(nb * .5)) < .5 && (fg & 2) == 2 && !side; if (door) { sy = -.05; wh = 2.35; ww = min(1.25, bw * .6); }
      bool arch = stone || h1 > .84; vec2 c = vec2(x, fy - sy - wh * .5), h = vec2(ww, wh) * .5;
      #define RECT(q) (arch && (q).y > h.y - h.x ? length((q) - vec2(0., h.y - h.x)) - h.x : max(abs((q).x) - h.x, abs((q).y) - h.y))
      bool has = door || h21(vec2(id * 3.1 + sd, flo * 1.3)) > (stone ? 0. : .05); float d = has ? RECT(c) : 1.; float w = smoothstep(fw, -fw, d); float dep = stone ? .4 : .17; vec2 c2 = c + vt * dep; float d2 = RECT(c2); float in2 = smoothstep(fw, -fw, d2);
      float sur = has ? smoothstep(fw, -fw, d - (h3 > .45 ? .13 : 0.)) * step(.45, h3) : 0.; vec3 trim = mix(vec3(.72, .69, .62), wall * 1.25, .4); float sill = has && !door ? smoothstep(fw, -fw, max(abs(x) - h.x - .1, abs(fy - sy + .05) - .06)) : 0.; float sh = has ? smoothstep(.45, 0., sy - .1 - fy) * step(fy, sy - .1) * step(abs(x), h.x + .1) * .22 : 0.;
      float cor = smoothstep(fw, -fw, abs(fy - H + .1) - .07) * step(h2, .45) ; vec3 o = wall * (1. - sh); o = mix(o, trim, max(max(sur, sill), cor * .7)); 
      float fr = max(smoothstep(-.06 - fw, -.06 + fw, d2), smoothstep(.032 + fw, .032 - fw, abs(c2.x))); if (h4 > .5) fr = max(fr, smoothstep(.028 + fw, .028 - fw, abs(c2.y - h.y * .45))); vec3 fcx = h2 > .3 ? vec3(.72, .71, .68) : vec3(.16, .10, .065);
      float cu = h21(vec2(id * 5.3, flo * 2.7 + sd)); vec2 c3 = c + vt * .45; float cur = cu < .55 ? smoothstep(.0, .04, abs(c3.x) - h.x * (cu * 1.1)) : cu < .8 ? step(h.y * (1. - (cu - .55) * 5.), c3.y) : 0.; vec3 gl = mix(vec3(.022, .028, .032), vec3(.46, .43, .38) * (.8 + .2 * sin(c3.x * 40.)), cur * .8); float gr = .07;
      if (door) { gl = mix(vec3(.10, .05, .03), vec3(.05, .07, .07), h3) * (.8 + .3 * step(.5, fract(c2.y * 1.6))); gr = .45; fcx *= .4; }
      if (gfl && !door && !stone) { float gx = abs(fract(c.x * 7.) - .5), gy = abs(fract(c.y * 2.4) - .5); float bar = max(smoothstep(.09 + fw * 7., .09, gx), smoothstep(.05 + fw * 3., .05, gy)); gl = mix(gl, vec3(.05), bar * (1. - smoothstep(.02, .07, fw))); }
      vec3 inn = mix(gl, fcx, fr * (stone ? .5 : 1.)); inn = mix(wall * .42, inn, in2); bc = mix(o, inn, w); bR = mix(.92, mix(.6, gr, in2 * (1. - fr)), w); tn = mix(tn, vec3(0, 0, 1), w);
      float lit = step(1. - .42 * uNight, h21(vec2(id * 1.7 + sd * 3.1, flo * 4.1 + sd))) * (door ? 0. : 1.); vec3 lc = mix(vec3(1., .70, .38), vec3(1., .88, .70), h21(vec2(sd, id + flo))); bE = lc * lit * w * in2 * (1. - fr) * (.35 + .6 * cur) * uNight * .42;
      float cov = has ? ww * wh / (bw * H) : 0.; float far = smoothstep(.35, 1.5, fw); vec3 av = mix(wall, mix(vec3(.04, .05, .055), vec3(.3), .28), cov); bc = mix(bc, av, far); bR = mix(bR, .8, far); bE = mix(bE, lc * lit * cov * uNight * .42, far);
    }
  }
} else if (kd == 1) { vec2 q = vec2(buv.x, buv.y) / 2.1; vec3 tx = lay(7, q); float n = fbm(vWP.xz * .5 + sd); float far = smoothstep(.12, .7, fw); bc *= mix(mix(vec3(1.), tx, .85), vec3(1.), far) * (.72 + .5 * n); bc = mix(bc, vec3(.13, .13, .09), smoothstep(.62, .9, fbm(vWP.xz * 1.1 + 40.)) * .4); tn = mix(vec3(0,0,1), layN(7, q), 1. - far); bR = .85; }
else if (kd == 2) { float n = fbm(vWP.xz * .4 + sd), m = fbm(vWP.xz * 2.3); bc *= (.62 + .55 * n) * (.85 + .25 * m) * mix(vec3(1.), lay(4, vWP.xz / 5.), .5); bR = .95; }
else if (kd == 4) { float s1 = abs(fract(buv.x / 1.15) - .5) * 1.15, s2 = abs(fract(buv.y / 2.4 + floor(buv.x / 1.15) * .5) - .5) * 2.4; float l = max(smoothstep(.06 + fw, .03, s1), smoothstep(.05 + fw, .02, s2)) * (1. - smoothstep(.15, .6, fw)); float n = fbm(vWP.xz * .6 + vWP.y * .4); bc *= (.75 + .45 * n) * (1. - .28 * l); bR = .48 + .25 * n; bM = .3; if (s1 < .12 && fw < .1) tn = vec3((fract(buv.x / 1.15) - .5) * -1.6, 0., 1.); }
else if (kd == 5) { bc *= mix(vec3(1.), lay(4, buv / 3.), .4) * (.85 + .25 * fbm(vWP.xz * .7 + vWP.y)); }
else if (kd == 8) { vec2 q = buv / 2.4; bc *= mix(vec3(1.), lay(5, q), .8) * (.8 + .35 * fbm(vec2(buv.x * .5, buv.y * .25))); tn = mix(vec3(0,0,1), layN(5, q), nearF); }
else if (kd == 9) { bR = .28; bM = .95; }
else if (kd == 7) { bR = .45; bM = .15; if (sd > 199. && sd < 201.) { float b = abs(fract(buv.x * 8.) - .5); float a = max(smoothstep(.12 + fw * 8., .12, .5 - b), step(.94, buv.y)); if (a < .5 && (fw < .12 || h21(floor(gl_FragCoord.xy)) > .34)) discard; } if (sd > 209.) { float r = length(fract(vec2(buv.x * 1.18, buv.y * 1.7)) - .5); bc *= .8 + .2 * step(.3, r); } }
else if (kd == 10) { if (sd < 150.) bc = mix(bc, vec3(.78, .75, .68), step(.5, fract(buv.x * 1.9))); bc *= .9; bE = bc * uNight * .15; }
else if (kd == 11) { vec2 q = buv / 2.8; float bd = smoothstep(.0, .06, .32 - abs(fract(buv.y / 2.1) - .5) * 2.1 + .0); vec3 st = bc * lay(6, q) * (.7 + .5 * fbm(buv * .5)); vec3 br = vec3(.30, .13, .08) * (.75 + .4 * step(.18, fract(buv.y * 7.))) * (.7 + .5 * fbm(buv)); bc = mix(st, br, bd * .85); bc = mix(bc, vec3(.05, .06, .03), smoothstep(.6, .85, fbm(buv * .35 + 9.)) * .45); tn = mix(vec3(0,0,1), layN(6, q), nearF); }
else if (kd == 16) { // 店面: 壁柱 / 招牌 / 踢脚 / 凹门 / 橱窗与店堂 (照片按真实深度做视差)
  float W = vC.a * .25, HS = vP.y * .025, X = W - buv.x, y = buv.y; int S = fg & 7, pi = int(vC.g + .5), L = int(vC.r + .5); bool trad = S < 3 || S == 4;
  vec3 cB = SP[pi * 3], cT = SP[pi * 3 + 1], cF = SP[pi * 3 + 2]; float h1 = h11(sd + 3.1), h2 = h11(sd * 1.7 + 8.), h3 = h11(sd * .61 + 21.), wear = .84 + .24 * fbm(vWP.xz * 2.3 + vWP.y * 2.9);
  vec3 T = vec3(Nw.z, 0., -Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .1); vec2 p = vec2(X, y);
  float pw = trad ? .2 : .07, FH = clamp(HS * .17, .44, .62), y2 = HS - (trad ? .14 : .05), y1 = y2 - FH, wt = y1 - (trad ? .1 : .04), sr = S == 3 ? .1 : S == 4 ? .92 : S == 7 ? .0 : S == 6 ? .3 : .38 + .24 * h1;
  float dw = S == 3 ? 1.15 : 1., dh = min(2.3, wt - .02); int dS = S == 0 || S == 4 ? (W < 3.7 ? 1 : W > 5.6 && h2 > .5 && S == 4 ? 2 : 0) : S == 2 ? 2 : S == 1 ? 1 : h2 < .4 ? 0 : h2 < .7 ? 1 : 2; float dx = dS == 0 ? W * .5 : dS == 1 ? pw + .08 + dw * .5 : W - pw - .08 - dw * .5; if (S == 7) dx = -9.;
  vec3 frame = cF * wear; float e; vec3 o = frame; // 木作
  e = abs(X - W * .5) - W * .5 + pw; if (trad && e > 0.) { float g = abs(abs(e - pw * .5) - pw * .28); o *= 1. - .4 * smoothstep(.012 + fw, .004, g) * step(.3, y) * step(y, y1 - .15); o *= y < .22 ? .8 : 1.06; }
  bool gl = X > pw + .04 && X < W - pw - .04 && y > sr && y < wt, dr = abs(X - dx) < dw * .5 && y > .0 && y < wt; if (dr) gl = false;
  if (!gl && !dr && y > .0 && y < sr) { float n = max(1., floor(W / 1.3)), f = abs(fract(X / W * n) - .5) * W / n; float pl = max(f - W / n * .5 + .13, abs(y - sr * .5) - sr * .5 + .11); o *= 1. - .38 * smoothstep(.014 + fw, .004, abs(pl)); if (h3 > .72 && S != 4) { vec2 tq = fract(vec2(X / .15, y / .075)); o = mix(cF, vec3(.5), .3) * wear * (.72 + .28 * step(.05, tq.x) * step(.08, tq.y)); } }
  bc = o; bR = .55;
  if (S == 5 && X > pw && X < W - pw && y < wt && y > .0) { float sl = fract(y / .088); vec3 sc = h1 < .5 ? vec3(.30, .31, .32) : h1 < .75 ? cF * .8 + .03 : vec3(.42, .41, .38); bc = sc * (.55 + .6 * smoothstep(.0, .5, sl) * smoothstep(1., .72, sl)) * (.75 + .4 * fbm(vec2(X * .8, y * .5) + sd)); bc = mix(bc, sc * .8, smoothstep(.05, .15, fw)); bc *= y < .12 ? .55 : 1.; bR = .5; bM = .3; }
  else if ((gl || dr) && S != 5) {
    float x0 = gl ? (X < dx ? pw + .04 : dx + dw * .5) : dx - dw * .5, x1 = gl ? (X < dx ? min(dx - dw * .5, W - pw - .04) : W - pw - .04) : dx + dw * .5; if (S == 7) { x0 = pw; x1 = W - pw; } float ww = x1 - x0, n = max(1., floor(ww / (S == 4 ? .8 : 1.7) + .5)), cx = (X - x0) / ww * n, bx = abs(fract(cx + .5) - .5) * ww / n; float bars = 1e3, rec = dr ? (trad ? .5 : .12) : .07;
    vec2 q0 = p + vt * rec; float inX = step(x0, q0.x) * step(q0.x, x1), inY = step(dr ? 0. : sr, q0.y) * step(q0.y, wt); // 门窗洞侧壁
    vec2 q = q0; float qc = (q.x - x0) / ww * n; bx = abs(fract(qc + .5) - .5) * ww / n; bars = bx - (S == 3 ? .022 : .036); float edge = min(min(q.x - x0, x1 - q.x), min(q.y - (dr ? .0 : sr), wt - q.y)) - .045; bars = min(bars, edge); float tr = dr ? dh - .14 : S == 4 ? mix(sr, wt, .7) : wt - .5; if (dr || (trad && wt > 2.3)) bars = min(bars, abs(q.y - tr) - .035); if (S == 4 && !dr && q.y > tr) { float k = ww / n / 2.; bars = min(bars, min(abs(fract((q.x - x0) / k + .5) - .5) * k, 9.) - .014); }
    if (dr && q.y < tr) { bars = min(bars, min(dw * .5 - abs(q.x - dx) - .11, q.y - .32)); } if (S == 7) bars = 9.;
    float fr = smoothstep(fw, -fw, bars); 
    // 店堂: 射线与盒子求交, 后墙贴照片, 侧墙/地/顶用照片边缘的模糊色
    vec4 M = PM[L]; float RW = max(W, 3.); vec2 r = q0; float D = M.y, t = D; vec2 lo = vec2(-.3, .0), hi = vec2(RW + .3, max(HS, 3.1)); float side = 0.; vec2 tb = vec2(vt.x > 0. ? (hi.x - r.x) / vt.x : (lo.x - r.x) / min(vt.x, -1e-4), vt.y > 0. ? (hi.y - r.y) / max(vt.y, 1e-4) : (lo.y - r.y) / min(vt.y, -1e-4)); 
    vec2 hb = r + vt * D; vec2 uvp = vec2((hb.x - W * .5) / M.x + .5 + (W > M.x ? .0 : (h2 - .5) * max(0., 1. - W / M.x)), (hb.y - M.z) / (M.x * .75)); bool room = D > 1.; float lod = log2(max(fw * 512. / M.x, .01)); vec3 ph; float lum = 1.;
    if (!room && (uvp.y < 0. || uvp.y > 1.)) { if (uvp.y < 0.) ph = mix(vec3(.10, .075, .05), cF * .6, .3) * (.6 + .5 * smoothstep(-.6, 0., uvp.y)); else { M = PM[RL]; D = M.y; hb = r + vt * D; uvp = vec2((hb.x - W * .5) / M.x + .5 + h3, clamp((hb.y - M.z) / (M.x * .75), .02, .98)); ph = textureLod(uShop, vec3(uvp.x, 1. - uvp.y, float(RL)), lod + 1.5).rgb * .55; } }
    else { float tm = min(tb.x, tb.y); if (room && tm < D) { vec2 h = r + vt * tm; uvp = vec2((h.x - W * .5) / M.x + .5, clamp((h.y - M.z) / (M.x * .75), .04, .96)); side = 1.; lum = .45 + .4 * tm / D; if (tb.y < tb.x) uvp.y = vt.y > 0. ? .96 : .05; } uvp.y = min(uvp.y, .985); ph = textureLod(uShop, vec3(uvp.x, 1. - uvp.y, float(L)), max(0., lod) + side * 4.5).rgb * lum; }
    float warm = step(.22, h3); vec3 inn = ph * mix(.62, 1., uNight * warm); if (S == 6 && !dr) { float fb = smoothstep(fw, -fw, abs(q.y - 1.25) - .42); inn = mix(inn, vec3(.42, .45, .46), fb * .8); } if (S == 6 && h1 > .5 && !dr) { inn = mix(inn, vec3(.5, .49, .46) * (.75 + .25 * step(.25, fract(q.y / .05))), smoothstep(fw, -fw, tr - .3 * h2 - q.y)); }
    float shade = smoothstep(0., .35, wt - y) * .35 + .65; vec3 fc = trad || S == 7 ? cF * wear : mix(cF, vec3(.05), .6); if (dr && q.y < .32) fc *= .85; if (dr) { float hd = abs(q.x - (dx + (h1 > .5 ? .36 : -.36))); fr = max(fr, smoothstep(fw + .012, .006, hd) * step(.85, q.y) * step(q.y, 1.45)); if (hd < .02 && q.y > .85 && q.y < 1.45) fc = vec3(.62, .48, .22); }
    bc = mix(inn * shade, fc, fr); vec3 rev = cF * wear * .5; bc = mix(rev, bc, inX * inY); float vis = (1. - fr) * inX * inY; bR = mix(.55, S == 7 ? .9 : .06, vis);
    bE = inn * vec3(1., .86, .66) * vis * mix(.10, warm > .5 ? 1.15 : .10, uNight); }
  if (y > y1 - (trad ? .1 : .04)) { bc = frame * (trad ? .8 : .5); bR = .6; if (y > y1 && y < y2 && X > (trad ? .05 : .02) && X < W - (trad ? .05 : .02)) { bc = cB * wear; float tw = vC.b * .05, yc = (y1 + y2) * .5; float ln = step(.32, h21(vec2(floor((X - W * .5) / max(FH * .32, .05)), sd))) * smoothstep(fw, -fw, max(abs(X - W * .5) - tw, abs(y - yc) - FH * .24)); bc = mix(bc, cT, ln * .62); bE = bc * uNight * vec3(1., .82, .55) * .30; } else if (y >= y2) bc = frame * 1.12; }
  if (y < .0) { bc = vec3(.16, .155, .145) * wear; bR = .9; } bc *= mix(.72, 1., smoothstep(-.05, .5, y));
}
else if (kd == 15) { // 招牌板与字 (SDF)
  int pi = int(vC.a + .5); vec3 cB = SP[pi * 3] * (.84 + .24 * fbm(vWP.xz * 2.3 + vWP.y * 2.9)); float a = 0.; if ((fg & 2) == 0) { float s = texture(uGlyph, vUvB * 10. / 1024.).r, w = clamp(fwidth(s) * .75, .015, .4); a = smoothstep(.5 - w, .5 + w, s); } vec3 ct = pow(vC.rgb / 255., vec3(2.2)); bool lit = (fg & 1) == 1;
  bc = mix(cB, ct, a); bR = mix(.5, .35, a); bE = bc * uNight * (lit ? mix(.10, 1.6, a) : .34) * (lit ? vec3(1.) : vec3(1., .82, .55)); }
else if (kd == 17) { int L = int(vC.r + .5); vec2 q = vec2(-buv.x, buv.y) / (PM[L].x * vec2(1., .75)); bc = texture(uShop, vec3(q.x, 1. - q.y, float(L))).rgb * .8; bR = .7; bE = bc * uNight * .25; }
else if (kd == 13) { float W = vC.a * .25; bc = vec3(.078) * mix(vec3(1.), lay(0, vWP.xz / 3.3), .8) * (.8 + .4 * fbm(vWP.xz * .7)); tn = mix(vec3(0,0,1), layN(0, vWP.xz / 3.3), nearF); float ln = max(1., floor((W - 1.) / 3.3 + .3)), lw = (W - 1.) / ln, xx = (buv.x - .5) / lw; float f = abs(fract(xx + .5) - .5) * lw; float ps = smoothstep(fw + .07, .07 - fw * .3, f); float e = step(xx, .4) + step(ln - .4, xx); ps *= max(min(e, 1.), step(fract(buv.y / 9.), .4)); bc = mix(bc, vec3(.55), ps * .85); bR = .88; }
if ((fg & 128) == 128 && uNight > 0. && kd != 9) { float up = .55 + .45 * clamp(-Nw.y + .4, 0., 1.); bE += bc * (kd == 4 ? vec3(.5, .62, .8) : vec3(1., .66, .34)) * uNight * .42 * up * (.6 + .4 * vno(vWP.xz * .12)); }
diffuseColor.rgb = clamp(bc, 0., .9);
`;function mT(e,t,n,r,i=.02){let a=function(e){let t=new J,n=(e,n,r,i)=>t.setAttribute(e,new Cs(n,r,i));return n(`position`,e.pos,4),t.attributes.position.itemSize=4,n(`normal`,e.nor,4,!0),n(`aUV`,e.uv,2),n(`aP`,e.p,4),n(`aC`,e.c,4),t.setIndex(new Cs(e.idx,1)),t}(e);{let e=a.attributes.position.array,t=new is,n=1e9,r=1e9,i=1e9,o=-1e9,s=-1e9,c=-1e9;for(let t=0;t<e.length;t+=4)n=Math.min(n,e[t]),o=Math.max(o,e[t]),r=Math.min(r,e[t+1]),s=Math.max(s,e[t+1]),i=Math.min(i,e[t+2]),c=Math.max(c,e[t+2]);t.min.set(n,r,i),t.max.set(o,s,c),a.boundingBox=t,a.boundingSphere=t.getBoundingSphere(new cc)}for(let e in a.attributes)a.attributes[e].onUpload(function(){this.array=null});a.index.onUpload(function(){this.array=null});let o=new gu(a,t);return o.scale.setScalar(i),o.position.set(n,0,r),o.castShadow=o.receiveShadow=!0,o.updateMatrixWorld(),o.matrixAutoUpdate=!1,o}var hT=class{constructor(e,t){this.w=[],this.q=[],this.id=0,this.cb=new Map;for(let n=0;n<e;n++){let e=new Worker(new URL(new URL(`worker-f_lptYH4.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.busy=0,e.onmessage=t=>{e.busy--;let n=this.cb.get(t.data.id);this.cb.delete(t.data.id),n(t.data.r),this.pump()},e.onerror=e=>console.error(`worker`,e.message,e.filename,e.lineno),e.postMessage(t),this.w.push(e)}}run(e,t=0){return new Promise(n=>{this.q.push({m:e,pri:t,res:n}),this.pump()})}pump(){this.q.sort((e,t)=>e.pri-t.pri);for(let e of this.w)for(;e.busy<1&&this.q.length;){let t=this.q.shift(),n=++this.id;this.cb.set(n,t.res),e.busy++,e.postMessage({...t.m,id:n})}}},gT=e=>{let t=Z.shops.t[e];if(!t)return null;let n=[];for(let e=0;e<t.length;e+=7)n.push({b:t[e],e:t[e+1],a:t[e+2]/20,w:t[e+3]/4,c:t[e+4],n:t[e+5]<0?``:Z.shops.n[t[e+5]],s:t[e+6]});return n},_T=new r_({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:x7.uNight},vertexShader:`varying vec2 vQ; attribute vec2 aQ; void main(){ vQ = aQ; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vQ; uniform float uNight; void main(){ float e = smoothstep(0., .22, vQ.x) * smoothstep(1., .78, vQ.x), f = 1. - vQ.y; gl_FragColor = vec4(vec3(1., .74, .44) * e * f * f * .30 * uNight, 1.); }`,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});function vT(e){let t=e.length/5,n=new Float32Array(t*3),r=new Float32Array(t*2),i=[];for(let i=0;i<t;i++)n.set(e.subarray(i*5,i*5+3),i*3),r[i*2]=e[i*5+3],r[i*2+1]=e[i*5+4];for(let e=0;e<t;e+=9)for(let t=0;t<2;t++)for(let n=0;n<2;n++){let r=e+t*3+n;i.push(r,r+1,r+3,r+1,r+4,r+3,r,r+3,r+1,r+1,r+3,r+4)}let a=new J;a.setAttribute(`position`,new Cs(n,3)),a.setAttribute(`aQ`,new Cs(r,2)),a.setIndex(i);let o=new gu(a,_T);return o.renderOrder=2,o}var yT=class{constructor(e,t,n){this.scene=e,this.pool=t,this.q=n,this.mat=function(){let e=new a_({side:2,roughness:1,metalness:1});return e.shadowSide=1,e9(e,{key:`bld`,vpars:`attribute vec2 aUV; attribute vec4 aP; attribute vec4 aC; varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;`,vmain:`vUvB = aUV * .02; vP = aP; vC = aC; vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`,pars:`attribute vec2 aUV; attribute vec4 aP; attribute vec4 aC; varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;`,vmain:`vUvB = aUV * .02; vP = aP; vC = aC; vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`,pars:fT+`varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;`,color:pT,rough:`roughnessFactor = clamp(bR - uWet * .25, .04, 1.);`,normal:`if (tn.z < .9999) normal = dNormal(normal, tuv, tn);`,emissive:`metalnessFactor = bM; totalEmissiveRadiance = bE;`})}(),this.t=new Map;let r=Z.meta;this.n=r.ntx*r.ntz,this.group=new ao,e.add(this.group),this.loaded=0}center(e){let t=Z.meta;return[Z.X0+(e%t.ntx+.5)*t.tile,Z.Z0+((e/t.ntx|0)+.5)*t.tile]}update(e){for(let t=0;t<this.n;t++){let[n,r]=this.center(t),i=Math.max(Math.abs(n-e.x),Math.abs(r-e.z))-200,a=this.t.get(t),o=this.q.bldDist,s=this.q.detDist;if(i<o)a||(this.t.set(t,a={base:null,det:null,s:1,ds:0}),this.pool.run({t:`bld`,i:t,detail:!1,shops:gT(t)},i).then(e=>{a.s=2,this.loaded++,e.sol&&iw(t,e.sol,null),e.idx.length&&(a.base=mT(e,this.mat,n,r),a.full=e.idx.length,a.split=e.split,this.group.add(a.base),this.onAdd&&this.onAdd())}));else if(a&&i>o+500&&a.s===2){a.base&&(this.group.remove(a.base),a.base.geometry.dispose()),a.det&&(this.group.remove(a.det),a.det.geometry.dispose()),this.t.delete(t),aw(t),aw(~t);continue}if(a){if(a.base){let e=i<this.q.midDist*1.4?a.full:a.split;a.base.geometry.drawRange.count!==e&&a.base.geometry.setDrawRange(0,e)}i<s&&!a.ds&&(a.ds=1,this.pool.run({t:`bld`,i:t,detail:!0,rd:T9(n-206,r-206,n+206,r+206),shops:gT(t)},i+150).then(e=>{a.ds===1&&(a.ds=2,e.sol&&iw(~t,e.sol,e.pf),e.idx.length&&(a.det=mT(e,this.mat,n,r),this.group.add(a.det),e.spill&&(a.sp=vT(e.spill),a.sp.position.set(n,0,r),this.group.add(a.sp))))})),a.sp&&(a.sp.visible=x7.uNight.value>.03,i>s+200&&(this.group.remove(a.sp),a.sp.geometry.dispose(),a.sp=null)),a.det&&i>s+200&&(this.group.remove(a.det),a.det.geometry.dispose(),a.det=null,a.ds=0,aw(~t))}}}},bT=`
float sdv = texture(uSdf, (vWP.xz - uBounds.xy) / uSdfR / uSdfS + .5 / uSdfS).r * 255. - 128.; if (sdv < -.4) discard;
vec2 P2 = vWP.xz; vec4 G = texture(tGnd, (P2 - uOrg.xy) / uOrg.z); float fw = max(length(dFdx(P2)), length(dFdy(P2))); float tx = uOrg.z / uOrg.w; float sh = clamp(.5 - fw / tx * .5, .02, .42); vec3 g = smoothstep(vec3(.5 - (.5 - sh)), vec3(.5 + (.5 - sh)), G.rgb); if (tx > 1.5) g = G.rgb;
vec3 q = 1. - g; float wY = q.r*q.g*q.b, wA = g.r*q.g*q.b, wS = q.r*g.g*q.b, wG = q.r*q.g*g.b, wW = g.r*g.g*q.b, wD = q.r*g.g*g.b, wC = g.r*q.g*g.b, wP = g.r*g.g*g.b;
float det = 1. - smoothstep(.05, .5, fw); float n1 = fbm(P2 * .06), n2 = fbm(P2 * .7 + 5.); vec3 c = vec3(0.); vec3 tn = vec3(0.); vec2 dx = dFdx(P2), dy = dFdy(P2); float gR = 0.;
vec3 sat = texture(tSat, (P2 - uBounds.xy) / uBounds.zw).rgb; float satL = dot(sat, vec3(.3333));
#define LY(l, s) (textureGrad(uLayers, vec3(P2 / s, float(l)), dx / s, dy / s).rgb / uMean[l])
#define LN2(l, s) (textureGrad(uLayersN, vec3(P2 / s, float(l)), dx / s, dy / s).xyz * 2. - 1.)
if (wY > .004) { vec3 a = vec3(.235, .22, .195) * mix(LY(1, 3.1), LY(0, 4.7), .5) * (.7 + .6 * n2); a = mix(a, vec3(.10, .115, .05) * LY(3, 2.3), smoothstep(.55, .75, n1 + n2 * .3 - .1) * .7); c += wY * a; tn += wY * LN2(1, 3.1); gR += wY * .95; }
if (wA > .004 || wP > .004) { vec3 a = vec3(.078, .078, .082) * mix(vec3(1.), LY(0, 3.3), .8) * (.8 + .45 * n2); a *= 1. + .16 * smoothstep(.5, .7, fbm(P2 * .21 + 11.)); c += wA * a + wP * mix(a, vec3(.62), .55 + .4 * n2); tn += (wA + wP) * LN2(0, 3.3); gR += wA * .88 + wP * .75; }
if (wS > .004) { c += wS * vec3(.155, .147, .138) * LY(2, 2.4) * (.75 + .5 * n2); tn += wS * LN2(2, 2.4); gR += wS * .8; }
if (wW > .004) { c += wW * vec3(.30, .28, .25) * mix(LY(9, 2.6), LY(1, 2.6), step(.5, fract(floor(n1 * 6.) * .5))) * (.75 + .45 * n2); tn += wW * LN2(9, 2.6); gR += wW * .85; }
if (wG > .004) { vec3 a = mix(vec3(.052, .085, .022), vec3(.12, .118, .045), smoothstep(.35, .75, n1)) * mix(LY(3, 2.2), LY(3, 7.3), .4); a *= .75 + .5 * n2; a = mix(a, sat * .55, .18); c += wG * a; tn += wG * LN2(3, 2.2); gR += wG * .97; }
if (wD > .004) { c += wD * vec3(.25, .21, .155) * LY(4, 3.7) * (.75 + .5 * n2); tn += wD * LN2(4, 3.7); gR += wD * .96; }
if (wC > .004) { c += wC * vec3(.035, .10, .06) * (.85 + .3 * n2) * LY(0, 2.); tn += wC * vec3(0, 0, 1); gR += wC * .9; }
c = mix(c, c * sat / max(satL, .04) * (.75 + satL), (wY + wW * .5) * .45); c *= mix(.34, 1., pow(G.a, .8)); tn = normalize(mix(vec3(0., 0., 1.), tn + vec3(0., 0., 1e-3), det));
c = mix(c, c * mix(vec3(1.), sat / max(satL, .04), .5) * (.7 + satL * .8), smoothstep(300., 1500., length(vWP - cameraPosition)) * .75);
if (uWet > 0.) { float pu = smoothstep(.52, .62, fbm(P2 * .35 + 3.)) * uWet * (1. - wG); c *= mix(1., .55, uWet * .8); gR = mix(gR, mix(.35, .04, pu), uWet); tn = normalize(mix(tn, vec3(0., 0., 1.), pu)); }
diffuseColor.rgb = c;
`,xT=class{constructor(e,t,n){this.scene=e,this.pool=t,this.q=n;let r=Z;this.group=new ao,e.add(this.group);let i=new nd(r.sdf,r.sw,r.sh,I);i.minFilter=i.magFilter=m,i.unpackAlignment=1,i.needsUpdate=!0,x7.uSdf.value=i,x7.uBounds.value.set(r.X0,r.Z0,r.X1-r.X0,r.Z1-r.Z0),this.sat=new r0().load(g7+`data/sat.webp`),this.sat.colorSpace=nn,this.sat.anisotropy=4,this.sat.flipY=!1;let a=new nd(new Uint8Array([0,0,0,255]),1,1);a.needsUpdate=!0,this.gTex={value:a},this.gOrg={value:new Ci(r.X0,r.Z0,9600,n.globalPx)},this.gMat=this.mat(this.gTex,this.gOrg),this.tiles=[];let o=r.meta,s=[];for(let e=0;e<2;e++)for(let t=0;t<2;t++)for(let n=e*20;n<e*20+20;n++)for(let e=t*20;e<t*20+20;e++){let t=n*41+e;s.push(t,t+40+1,t+1,t+1,t+40+1,t+40+2)}let c=new Cs(new Uint16Array(s),1),l=[],u=(e,t)=>t*41+e;for(let e=0;e<40;e+=4)for(let t=0;t<40;t+=4){let n=[],r=(e,t,r,i,a)=>{for(let o=0;o<4;o+=a?1:4)n.push(u(e+r*o,t+i*o))};if(r(t,e,0,1,t===0),r(t,e+4,1,0,e+4===40),r(t+4,e+4,0,-1,t+4===40),r(t+4,e,-1,0,e===0),n.length===4)l.push(n[0],n[1],n[3],n[3],n[1],n[2]);else{let r=u(t+2,e+2);n.forEach((e,t)=>l.push(r,e,n[(t+1)%n.length]))}}this.idx=c,this.lod=new Cs(new Uint16Array(l),1);for(let e=0;e<o.ntz;e++)for(let t=0;t<o.ntx;t++){let n=r.X0+t*400,i=r.Z0+e*400,a=!1,o=new Float32Array(5043),s=new Int8Array(6724),c=0;for(let l=0;l<=40;l++)for(let u=0;u<=40;u++,c++){let d=n+u*10,f=i+l*10,p=r.terrain[(e*40+l)*r.tw+t*40+u]/20;o[c*3]=u*10,o[c*3+1]=p,o[c*3+2]=l*10;let m=f7(d+10,f)-f7(d-10,f),h=f7(d,f+10)-f7(d,f-10),g=Math.hypot(m,20,h);s[c*4]=-m/g*127,s[c*4+1]=20/g*127,s[c*4+2]=-h/g*127,!a&&m7(d,f)>-12&&(a=!0)}if(!a){this.tiles.push(null);continue}let l=new J;l.setAttribute(`position`,new Cs(o,3)),l.setAttribute(`normal`,new Cs(s,4,!0)),l.setIndex(this.lod),l.computeBoundingSphere();let u=new gu(l,this.gMat);u.position.set(n,0,i),u.receiveShadow=!0,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,this.group.add(u),this.tiles.push({mesh:u,x0:n,z0:i,mid:null,near:[null,null,null,null],mats:null,mode:0})}this.quay(),this.outer()}mat(e,t){let n=new a_({roughness:1,metalness:0});return n.userData.u={tGnd:e,uOrg:t,tSat:{value:this.sat},uSdfR:{value:Z.sr},uSdfS:{value:new H(Z.sw,Z.sh)}},e9(n,{key:`ter`,vpars:`varying vec3 vWP;`,vmain:`vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`,pars:`varying vec3 vWP; uniform sampler2D tGnd, tSat, uSdf; uniform vec4 uOrg, uBounds; uniform float uSdfR; uniform vec2 uSdfS;`,color:bT,rough:`roughnessFactor = gR;`,normal:`if (tn.z < .9999) normal = normalize((viewMatrix * vec4(normalize(inverseTransformDirection(normal, viewMatrix) + vec3(tn.x, 0., -tn.y) * .9), 0.)).xyz);`})}async init(){let e=await this.pool.run({t:`gnd`,x:Z.X0,z:Z.Z0,size:9600,px:this.q.globalPx},-10);this.gTex.value=this.tex(e)}tex(e){let t=new nd(e.data,e.px,e.px,P);return t.generateMipmaps=!0,t.minFilter=_,t.magFilter=m,t.anisotropy=this.q.aniso,t.onUpdate=()=>{t.image.data=null,t.onUpdate=null},t.needsUpdate=!0,t}update(e){let t=this.q;for(let n of this.tiles){if(!n)continue;let r=Math.max(Math.abs(n.x0+200-e.x),Math.abs(n.z0+200-e.z))-200,i=Math.max(0,e.y-f7(e.x,e.z)-60);if(r+i<t.midDist&&!n.mid){n.mid={s:1,tex:{value:this.gTex.value},org:{value:this.gOrg.value.clone()}},n.mid.mat=this.mat(n.mid.tex,n.mid.org);let e=n.mid;this.pool.run({t:`gnd`,x:n.x0,z:n.z0,size:400,px:t.midPx},r+40).then(r=>{e.tex.value=this.tex(r),e.org.value.set(n.x0,n.z0,400,t.midPx),e.s=2})}n.mid&&n.mid.s===2&&r+i>t.midDist+400&&(n.mid.tex.value.dispose(),n.mid.mat.dispose(),n.mid=null,n.dirty=!0);let a=!1;if(r+i<t.nearDist+200)for(let r=0;r<4;r++){let a=n.x0+(r&1)*200,o=n.z0+(r>>1)*200,s=Math.max(Math.abs(a+100-e.x),Math.abs(o+100-e.z))-100+i,c=n.near[r];s<t.nearDist&&!c?(c=n.near[r]={s:1,tex:{value:null},org:{value:new Ci(a,o,200,t.nearPx)}},this.pool.run({t:`gnd`,x:a,z:o,size:200,px:t.nearPx},s).then(e=>{c.tex.value=this.tex(e),c.mat=this.mat(c.tex,c.org),c.s=2,n.dirty=!0})):c&&c.s===2&&s>t.nearDist+120&&(c.tex.value.dispose(),c.mat.dispose(),n.near[r]=null,n.dirty=!0)}else for(let e=0;e<4;e++){let t=n.near[e];t&&t.s===2&&(t.tex.value.dispose(),t.mat.dispose(),n.near[e]=null)}for(let e of n.near)e&&e.s===2&&(a=!0);let o=n.mid&&n.mid.s===2?n.mid.mat:this.gMat,s=n.mesh.geometry,c=r+i*.5>900&&!a?this.lod:this.idx;if(s.index!==c&&s.setIndex(c),a){if(!s.groups.length)for(let e=0;e<4;e++)s.addGroup(e*2400,2400,e);n.mesh.material=n.near.map(e=>e&&e.s===2?e.mat:o)}else s.groups.length&&s.clearGroups(),n.mesh.material=o}}quay(){let e=[],t=[],n=[],r=[];for(let i of Z.coast){let a=0;for(let o=0;o+3<i.length;o+=2){let s=i[o],c=i[o+1],l=i[o+2],u=i[o+3],d=Math.hypot(l-s,u-c);if(d<.05)continue;let f=(u-c)/d,p=-(l-s)/d;m7((s+l)/2+f*5,(c+u)/2+p*5)>m7((s+l)/2-f*5,(c+u)/2-p*5)&&(f=-f,p=-p);let m=Math.max(1,Math.ceil(d/12));for(let i=0;i<m;i++){let o=s+(l-s)*i/m,h=c+(u-c)*i/m,g=s+(l-s)*(i+1)/m,_=c+(u-c)*(i+1)/m,v=Math.max(1.72,f7(o,h)+.04),y=Math.max(1.72,f7(g,_)+.04),b=d/m,x=e.length/3,S=(r,i,a,o,s,c,l,u)=>{e.push(r,i,a),t.push(o,s,c),n.push(l,u)};S(o+f*.35,-3,h+p*.35,f,0,p,a,-3),S(g+f*.35,-3,_+p*.35,f,0,p,a+b,-3),S(g+f*.35,y,_+p*.35,f,0,p,a+b,y),S(o+f*.35,v,h+p*.35,f,0,p,a,v),S(o+f*.35,v,h+p*.35,0,1,0,a,0),S(g+f*.35,y,_+p*.35,0,1,0,a+b,0),S(g-f*1.3,y,_-p*1.3,0,1,0,a+b,1.3),S(o-f*1.3,v,h-p*1.3,0,1,0,a,1.3),r.push(x,x+1,x+2,x,x+2,x+3,x+4,x+5,x+6,x+4,x+6,x+7),a+=b}}}let i=new J;i.setAttribute(`position`,new q(e,3)),i.setAttribute(`normal`,new q(t,3)),i.setAttribute(`uv`,new q(n,2)),i.setIndex(r);let a=new gu(i,e9(new a_({roughness:1,side:2}),{key:`quay`,vpars:`varying vec2 vQ; varying float vYy;`,vmain:`vQ = uv; vYy = position.y;`,pars:`varying vec2 vQ; varying float vYy;`,color:`float wl = smoothstep(.9, .1, vYy); diffuseColor.rgb = vec3(.27, .25, .22) * lay(5, vQ / 3.) * (.7 + .5 * fbm(vQ * .6)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03, .045, .025), wl * .85); vec3 tn = layN(5, vQ / 3.);`,rough:`roughnessFactor = mix(.9, .35, wl);`,normal:`normal = dNormal(normal, vQ, tn);`}));a.receiveShadow=!0,this.group.add(a)}outer(){let e=new Float32Array(Z.outer,0,4),t=new Int16Array(Z.outer,16),[n,r,i,a]=e,o=new Float32Array(174243),s=new Float32Array(116162),c=[];for(let e=0;e<241;e++)for(let l=0;l<241;l++){let u=e*241+l,d=t[u]/10;o.set([n+(i-n)*l/240,d<1.2?-14:d-2,r+(a-r)*e/240],u*3),s.set([l/240,e/240],u*2),l<240&&e<240&&c.push(u,u+241,u+1,u+1,u+241,u+241+1)}let l=new J;l.setAttribute(`position`,new Cs(o,3)),l.setAttribute(`uv`,new Cs(s,2)),l.setIndex(c),l.computeVertexNormals();let u=new r0().load(g7+`data/outer.webp`);u.colorSpace=nn,u.flipY=!1,u.anisotropy=8;let d=new gu(l,e9(new a_({map:u,roughness:1}),{key:`outer`,vpars:`varying vec3 vWP;`,vmain:`vWP = transformed;`,pars:`varying vec3 vWP; uniform vec4 uBounds;`,color:`vec2 q2 = (vWP.xz - uBounds.xy) / uBounds.zw; if (q2.x > .0005 && q2.x < .9995 && q2.y > .0005 && q2.y < .9995) discard; diffuseColor.rgb *= .62 * (.8 + .4 * fbm(vWP.xz * .02));`,emissive:`totalEmissiveRadiance = vec3(1., .7, .4) * step(.985, h21(floor(vWP.xz / 26.))) * uNight * .5 * step(.09, diffuseColor.r);`}));d.frustumCulled=!1,this.group.add(d)}};function ST(e=256){let t=[],n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<46;e++){let e=1+Math.floor(r()**1.6*15),n=(r()-.5)*2.6+.6,i=Math.round(Math.cos(n)*e),a=Math.round(Math.sin(n)*e);if(!i&&!a)continue;let o=Math.hypot(i,a);t.push([i,a,r()*6.28,.9/o**1.05])}let i=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=0,o=0,s=0;for(let[i,c,l,u]of t){let t=(i*r+c*n)/e*6.28318+l,d=Math.cos(t);a+=i*u*d,o+=c*u*d,s+=u*Math.sin(t)}let c=(n*e+r)*4;i[c]=128+a*13,i[c+1]=128+o*13,i[c+2]=128+s*26,i[c+3]=255}let a=new nd(i,e,e);return a.wrapS=a.wrapT=o,a.minFilter=_,a.magFilter=m,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var CT=512,wT=new Ci,TT=class e extends gu{constructor(){let t=e.SkyShader,n=new r_({name:t.name,uniforms:e_.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new xp(1,1,1),n),function(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{_r(t),n=e}})}(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new Ti(CT,CT,{type:E,format:I,depthBuffer:!1,generateMipmaps:!0,minFilter:_,magFilter:m,wrapS:o,wrapT:o});let r=new J;r.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute(`uv`,new q([0,2,0,0,2,0],2)),this._noiseMesh=new gu(r,new r_({name:ET.name,vertexShader:ET.vertexShader,fragmentShader:ET.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new S0(-1,1,1,-1,0,1),a=this._noiseTarget,s=this._noiseMesh,c=!0;n.uniforms.noiseMap.value=a.texture,n.onBeforeRender=function(e,t,r){c===!0&&(c=!1,function(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),o=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.render(s,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,o);let u=t.viewport;u!==void 0&&e.state.viewport(u)}(e,r)),e.getCurrentViewport(wT),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*wT.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},ET={name:`SkyNoiseShader`,vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = 32.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};TT.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new K(.451084,.681483,1)},mieAlbedo:{value:new K(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new K(.3125,1,.04375)},sunPosition:{value:new U},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new U(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${CT}.0;
		const float NOISE_CELLS = 32.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var eE=new G,tE=new G,nE=new U,rE=new U,iE=new U,aE=[new U,new U,new U,new U],oE=[new U,new U,new U,new U],sE=[new U,new U,new U,new U,new U,new U,new U,new U],cE=2,lE=.1,uE=class extends l0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=cE,this._frameExtents.set(2,1);for(let e=0;e<cE;e++)this._cameras.push(new S0),this._matrices.push(new G),this._frustums.push(new vd),this._cascadeData.push(new Ci);for(;this._viewports.length<cE;)this._viewports.push(new Ci)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<cE;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<cE;e++){let t=e/cE,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[cE]=l,nE.setFromMatrixPosition(e.matrixWorld).negate().normalize(),rE.set(0,1,0),Math.abs(rE.dot(nE))>.99&&rE.set(0,0,1),eE.lookAt(iE.set(0,0,0),nE,rE),tE.copy(eE).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=aE[e].set(n,r,d).applyMatrix4(f),a=oE[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(tE),a.applyMatrix4(tE),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<cE;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-lE*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);iE.set(0,0,0);for(let e=0;e<4;e++)sE[e*2].lerpVectors(aE[e],oE[e],d),sE[e*2+1].lerpVectors(aE[e],oE[e],f),iE.add(sE[e*2]).add(sE[e*2+1]);iE.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,sE[e].distanceToSquared(iE)),g=Math.min(g,sE[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;iE.x=Math.round(iE.x/e)*e,iE.y=Math.round(iE.y/t)*t}iE.z=p+m,iE.applyMatrix4(eE);let v=this._cameras[e];v.position.copy(iE),v.quaternion.setFromRotationMatrix(eE),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},dE=class extends i0{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.shadow=new uE}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},fE=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=e[n],[a,o]=e[n+1],s=Math.min(Math.max((t-r)/(a-r),0),1);return i.map((e,t)=>e+(o[t]-e)*s)},pE=class{constructor(e,t,n){this.r=e,this.scene=t,this.sky=new TT,this.sky.scale.setScalar(45e3),t.add(this.sky),this.sun=new dE(0xffffff,3),t.add(this.sun),this.hemi=new a0(0xffffff,8943462,.3),t.add(this.hemi),t.fog=new mo(0xffffff,6e-5),n.shadow&&(this.sun.castShadow=!0,this.sun.shadow.mapSize.set(n.shadow,n.shadow),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.12,this.sun.shadow.camera.far=n.shadowDist),this.pm=new d6(e),this.es=new go,this.sky2=new TT,this.sky2.scale.setScalar(1e3),this.es.add(this.sky2);let r=new gu(new Cp(900,24).rotateX(-Math.PI/2),new Tl({color:6710886}));r.position.y=-12,this.gd=r,this.es.add(r);let i=new Float32Array(4200);for(let e=0;e<1400;e++){let t=Math.random()*6.283,n=Math.random()*.97+.03,r=Math.sqrt(1-n*n);i.set([Math.cos(t)*r*2e4,n*2e4,Math.sin(t)*r*2e4],e*3)}let a=new J;a.setAttribute(`position`,new Cs(i,3)),this.stars=new sp(a,new np({color:0xcfdcff,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars),this.dir=new U,this.rain=0,this.nb0=.12,this.oc={uA:{value:0},uC:{value:new K},uTm:{value:0}};let o=new r_({side:1,transparent:!0,depthWrite:!1,uniforms:this.oc,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uA, uTm; uniform vec3 uC; float h2(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); } void main(){ vec3 d = normalize(vD); vec2 q = d.xz / (max(d.y, 0.) + .16) * 1.1 + uTm * .004; float n = vn(q) * .5 + vn(q * 2.1 + 7.) * .3 + vn(q * 4.7) * .2; float h = smoothstep(0., .3, d.y); vec3 c = uC * mix(1., .72 + .62 * n, h); gl_FragColor = vec4(c, uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.over=new gu(new mg(19e3,24,12),o),this.over.frustumCulled=!1,this.over.renderOrder=-1,t.add(this.over);let s=new gu(new mg(950,24,12),o);s.renderOrder=-1,this.es.add(s);let c=new r_({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:x7.uNight},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uNight; void main(){ float h = max(normalize(vD).y, 0.); vec3 c = mix(vec3(.060, .050, .058), vec3(.011, .017, .040), 1. - exp(-h * 5.)) + vec3(.05, .026, .010) * exp(-h * 16.); gl_FragColor = vec4(c * uNight, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.glow=new gu(new mg(18e3,24,12),c),this.glow.frustumCulled=!1,t.add(this.glow),this.es.add(new gu(new mg(900,24,12),c))}set(e){this.hour=e;let t=41.015*Math.PI/180,n=20*Math.PI/180,r=(e-13.05)*15*Math.PI/180,i=Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r),a=Math.asin(i),o=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(t)-Math.tan(n)*Math.cos(t)),s=this.dir.set(-Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)),c=a*180/Math.PI,l=ii.smoothstep(c,-5,9),u=1-ii.smoothstep(c,-5.5,3.5);x7.uNight.value=u;let d=this.rain;x7.uWet.value=d,this.oc.uA.value=d*.97,this.oc.uC.value.setRGB(...[.4,.44,.48].map((e,t)=>e*(.04+.96*l)+u*[.035,.028,.026][t])),this.over.visible=d>0;let f=fE([[-3,[1,.3,.1]],[2,[1,.45,.2]],[8,[1,.66,.4]],[20,[1,.86,.69]],[45,[1,.95,.87]],[75,[1,.97,.92]]],c),p=fE([[-2,[0]],[1.5,[1.4]],[8,[4.2]],[25,[6.4]],[60,[7.4]]],c)[0]*(1-d*.94);c>-1.5?(this.sun.position.copy(s).setY(Math.max(s.y,.05)),this.sun.color.setRGB(...f),this.sun.intensity=p):(this.sun.position.set(-.45,.7,.35),this.sun.color.setRGB(.55,.68,1),this.sun.intensity=.42*u),this.sun.shadow&&(this.sun.shadow.normalBias=u>.5?this.nb0*2.5:this.nb0);for(let e of[this.sky,this.sky2]){let t=e.material.uniforms;t.rayleigh.value=fE([[0,[2.6]],[12,[1.7]],[40,[1.1]]],c)[0]*(1+d),t.mieCoefficient.value=fE([[0,[.006]],[20,[.0045]],[50,[.004]]],c)[0]*(1+d*6),t.mieDirectionalG.value=.8,t.sunPosition.value.copy(s),t.cloudCoverage.value=.36+d*.5,t.cloudDensity.value=.38+d*.4,t.cloudElevation.value=.5,t.cloudScale.value=16e-5}this.sky2.material.uniforms.showSunDisc.value=0,this.sky2.material.uniforms.rayleigh.value*=.62,this.gd.material.color.setRGB(...[.3,.29,.27].map(e=>e*(.03+l*.75))),this.env&&this.env.dispose(),this.env=this.pm.fromScene(this.es,0,1,5e3),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.28+.5*u,this.gd.visible=!1,this.envW&&this.envW.dispose(),this.envW=this.pm.fromScene(this.es,0,1,5e3),this.gd.visible=!0;for(let e of this.envMats||[])e.envMap=this.envW.texture,e.envMapIntensity=.8;this.hemi.color.setRGB(...fE([[-8,[.26,.32,.52]],[0,[.45,.42,.52]],[12,[.8,.82,.9]],[50,[.86,.9,.96]]],c)),this.hemi.groundColor.setRGB(.46*l+.06,.38*l+.05,.28*l+.05),this.hemi.intensity=.22+l*.42+u*.16;let m=fE([[-9,[.045,.043,.058]],[-3,[.13,.12,.19]],[1,[.5,.34,.3]],[6,[.62,.52,.47]],[16,[.5,.6,.72]],[45,[.44,.58,.76]]],c).map((e,t)=>e*(1-d)+d*this.oc.uC.value.toArray()[t]);this.scene.fog.color.setRGB(...m),this.scene.fog.density=fE([[-5,[6e-5]],[3,[8e-5]],[20,[42e-6]],[50,[32e-6]]],c)[0]*(1+d*5),this.r.toneMappingExposure=fE([[-10,[1.75]],[-3,[1.8]],[1,[1.7]],[6,[1.2]],[14,[.82]],[25,[.66]],[60,[.6]]],c)[0],this.stars.material.opacity=(1-ii.smoothstep(c,-9,-2))*(1-d)*.9}update(e,t){this.sky.position.copy(e.position),this.stars.position.copy(e.position),this.glow.position.copy(e.position),this.over.position.copy(e.position),this.oc.uTm.value=t,this.glow.visible=x7.uNight.value>0,this.sky.material.uniforms.time.value=t}},mE=class{constructor(e){let t=5200,n=new Float32Array(t*6);for(let e=0;e<t;e++){let t=Math.random()*40,r=Math.random()*24,i=Math.random()*40;n.set([t,r,i,t,r,i],e*6)}let r=new Float32Array(t*2);for(let e=0;e<t;e++)r[e*2+1]=1;let i=new J;i.setAttribute(`position`,new Cs(n,3)),i.setAttribute(`e`,new Cs(r,1)),this.u={uC:{value:new U},uT:{value:0},uL:{value:1}},this.m=new ep(i,new r_({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`attribute float e; uniform vec3 uC; uniform float uT; varying float vA; void main(){ vec3 p = position; p.y -= uT * 11.; p.x += uT * 1.6; p = mod(p - uC, vec3(40., 24., 40.)) + uC - vec3(20., 12., 20.); p += e * vec3(-.05, .38, 0.); vec4 v = viewMatrix * vec4(p, 1.); vA = smoothstep(20., 8., length(v.xyz)) * smoothstep(.6, 2., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying float vA; uniform float uL; void main(){ gl_FragColor = vec4(vec3(.62, .68, .74) * uL, vA * .3); }`})),this.m.frustumCulled=!1,this.m.visible=!1,e.add(this.m)}update(e,t,n){this.m.visible=n>0,n&&(this.u.uC.value.copy(e.position),this.u.uT.value+=t,this.u.uL.value=.15+.85*(1-x7.uNight.value))}},hE=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function gE(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=hE(e*77+13);n.fillStyle=[`rgba(62,84,34,.004)`,`rgba(38,58,34,.004)`,`rgba(52,80,40,.004)`][e],n.fillRect(0,0,512,512);let i=[120,420,620][e],a=[];for(let e=0;e<15;e++){let t=e/15*6.283+r()*.3;a.push([Math.cos(t),Math.sin(t),512*(.26+r()*.2)])}for(let t=0;t<i;t++){let i=r()*6.283,o=Math.sqrt(r())*512*.4,s=a[t%15],c=.12+r()*.88,l=26*(r()-.5),u=e?256+Math.cos(i)*o:256+s[0]*s[2]*c-s[1]*l,d=e?256+Math.sin(i)*o:256+s[1]*s[2]*c+s[0]*l,f=.55+r()*.6,p=e===0?[78*f+r()*22,104*f+r()*10,40*f]:e===1?[46*f,70*f,40*f]:[62*f,96*f,46*f];if(n.save(),n.translate(u,d),n.rotate(e===1?(r()-.5)*1.1:r()*6.283),n.fillStyle=`rgb(${p.map(e=>e|0)})`,n.strokeStyle=n.fillStyle,n.beginPath(),e===0){let e=17+r()*15;n.moveTo(0,-e),n.bezierCurveTo(e*.62,-e*.5,e*.5,e*.5,0,e),n.bezierCurveTo(-e*.5,e*.5,-e*.62,-e*.5,0,-e),n.fill(),n.strokeStyle=`rgba(190,205,130,.35)`,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,-e),n.lineTo(0,e),n.stroke()}else if(e===1)n.ellipse(0,0,5,26+r()*16,0,0,7),n.fill();else{n.lineWidth=3;for(let e=-2;e<=2;e++)n.moveTo(0,14),n.lineTo(e*6,-26-r()*10);n.stroke()}n.restore()}let o=new gp(t);return o.colorSpace=nn,o.anisotropy=4,o}var _E=`float ws = sin(uTime * 1.3 + dot(iw.xz, vec2(.21, .17))) * .5 + sin(uTime * 2.9 + iw.x + position.y) * .25; transformed.xz += ws * .012 * max(0., position.y - 1.5) * max(0., position.y - 1.5) * vec2(.4, 1.) * .25; transformed += normal * sin(uTime * 5. + position.x * 7. + position.z * 5. + iw.x) * .018;`,vE=[[0,1],[0,2],[0,3],[1,4],[2,5],[2,6]],yE=256,bE=vE.length,xE=[12,62],SE=[9.6,9.6,9.6,12.6,10.6,10.6],CE=class{constructor(e,t,n){this.q=n,this.near=n.treeNear;let r=[gE(0),gE(1),gE(2)];this.P=vE.map(([e,t])=>({k:e,...function(e,t){let n=hE(t*991+7),r={p:[],n:[],u:[],a:[],i:[]},i={p:[],n:[],u:[],i:[]},a=(e,t,n)=>new U(e,t,n),o=(e,t,n,r,o=7)=>{let s=t.clone().sub(e),c=s.length();s.normalize();let l=(Math.abs(s.y)>.9?a(1,0,0):a(0,1,0)).clone().cross(s).normalize(),u=s.clone().cross(l),d=i.p.length/3;for(let a=0;a<2;a++)for(let s=0;s<=o;s++){let d=s/o*6.2832,f=l.clone().multiplyScalar(Math.cos(d)).addScaledVector(u,Math.sin(d)),p=(a?t:e).clone().addScaledVector(f,a?r:n);i.p.push(p.x,p.y,p.z),i.n.push(f.x,f.y,f.z),i.u.push(s/o*2,a*c)}for(let e=0;e<o;e++){let t=d+e,n=o+1;i.i.push(t,t+1,t+n,t+1,t+n+1,t+n)}},s=(e,t,i,o,s)=>{let c=t.clone().add(a(n()-.5,n()-.5,n()-.5).multiplyScalar(1.5)).normalize(),l=a(n()-.5,n()-.5,n()-.5).cross(c).normalize(),u=c.clone().cross(l),d=r.p.length/3,f=i*(.8+n()*.5);for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=e.clone().addScaledVector(l,n*f).addScaledVector(u,i*f);r.p.push(c.x,c.y,c.z);let d=c.clone().sub(o).normalize().multiplyScalar(.75).addScaledVector(t,.5).add(a(0,.22,0)).normalize();r.n.push(d.x,d.y,d.z),r.u.push(n*.5+.5,i*.5+.5),r.a.push(s)}r.i.push(d,d+1,d+2,d,d+2,d+3)},c=()=>{let e;do e=a(n()*2-1,n()*2-1,n()*2-1);while(e.lengthSq()>1||e.lengthSq()<.05);return e.normalize()};if(e===0){let e=2.3+n()*.8,t=a((n()-.5)*.5,0,(n()-.5)*.5),r=a(t.x,e,t.z);o(a(0,-.6,0),a(t.x*.6,e*.55,t.z*.6),.27,.19),o(a(t.x*.6,e*.55,t.z*.6),r,.19,.17);let i=a(0,5.6,0),l=6+(n()*3|0),u=[[a((n()-.5)*.6,7.1,(n()-.5)*.6),1.85]];for(let e=0;e<l;e++){let t=e/l*6.283+n()*.5,r=1.75+n()*.75;u.push([a(Math.cos(t)*r,4.4+n()*1.9,Math.sin(t)*r),1.45+n()*.5])}for(let[e,t]of u){{let t=r.clone().lerp(e,.5).add(a((n()-.5)*.5,.25,(n()-.5)*.5));o(r,t,.095,.055,5),o(t,e,.055,.015,5)}for(let r=0;r<40;r++){let r=c();r.y<-.6&&n()<.7&&(r.y*=-.4);let a=e.clone().addScaledVector(r,t*(.7+n()*.32));s(a,r,.6,i,Math.min(1,.42+.2*a.distanceTo(i)/1.6+Math.max(0,a.y-4)*.1))}}}if(e===1){o(a(0,-.5,0),a(0,2,0),.2,.15);for(let e=0;e<210;e++){let e=n()**.85,t=.8+e*10.7,r=1.05*Math.sin(Math.min(1,e*1.02+.07)*Math.PI*.93+.1)**.62*(1-e*.45),i=n()*6.283,o=a(Math.cos(i),.15,Math.sin(i));s(a(o.x*r*.82,t,o.z*r*.82),o,.5,a(0,t-.6,0),.55+.45*n())}}if(e===2){let e=a((n()-.5)*1.2,7.4,(n()-.5)*1.2);o(a(0,-.5,0),e,.3,.18);let t=a(e.x,7.6,e.z);for(let r=0;r<9;r++){let i=r/9*6.283+n()*.3,l=r%3?2.9:1.2,u=a(e.x+Math.cos(i)*l,8.7+n()*.5-l*.12,e.z+Math.sin(i)*l);o(e,u,.11,.03,5);for(let e=0;e<24;e++){let e=c();e.y=Math.abs(e.y)*.8-.1,s(u.clone().add(a(e.x*1.55,e.y*.8,e.z*1.55)),e,.55,t,.5+Math.max(0,e.y)*.6)}}}let l=(e,t)=>{let n=new J;return n.setAttribute(`position`,new q(e.p,3)),n.setAttribute(`normal`,new q(e.n,3)),n.setAttribute(`uv`,new q(e.u,2)),t&&n.setAttribute(`aAo`,new q(e.a,1)),n.setIndex(e.i),n};return{leaf:l(r,1),bark:l(i)}}(e,t)})),this.uCam={value:new U},this.uNear={value:this.near},this.bake(e,r);let i=Z.trees;this.n=i.n,this.X=new Float32Array(i.n),this.Z=new Float32Array(i.n),this.Y=new Float32Array(i.n),this.V=new Uint8Array(i.n);let a=new Map;this.grid=new Map;for(let e=0;e<i.n;e++){let t=this.X[e]=i.x[e]*.2,n=this.Z[e]=i.z[e]*.2;this.Y[e]=f7(t,n);let r=e*0x9e3779b1>>>0;this.V[e]=i.k[e]===0?r%3:i.k[e]===1?3:4+r%2;let o=(Math.floor(t/1e3)+20)*100+Math.floor(n/1e3)+20;(a.get(o)||a.set(o,[]).get(o)).push(e);let s=(Math.floor(t/50)+200)*1e3+Math.floor(n/50)+200;(this.grid.get(s)||this.grid.set(s,[]).get(s)).push(e)}let o=this.farMat(),s=this.farMat(!0);this.far=[];for(let e of a.values()){let r=new av;r.setAttribute(`position`,new q([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setAttribute(`normal`,new q([0,0,1,0,0,1,0,0,1,0,0,1],3)),r.setIndex([0,1,2,0,2,3]);let a=new Float32Array(e.length*4),c=new Float32Array(e.length*2),l=new is;e.forEach((e,t)=>{a.set([this.X[e],this.Y[e],this.Z[e],i.s[e]/100],t*4),c.set([this.V[e],e*7919%256/255],t*2),l.expandByPoint(new U(this.X[e],this.Y[e]+6,this.Z[e]))}),r.setAttribute(`iw`,new od(a,4)),r.setAttribute(`iv`,new od(c,2)),r.instanceCount=e.length,r.boundingSphere=l.getBoundingSphere(new cc),r.boundingSphere.radius+=14;let u=new gu(r,o);u.customDepthMaterial=s,u.castShadow=!!n.shadow,u.receiveShadow=!0,t.add(u),u.userData.c=r.boundingSphere.center,this.far.push(u)}this.cap=420,this.meshes=this.P.map((e,i)=>{let a=new od(new Float32Array(this.cap*4),4);a.setUsage(hn),e.leaf.setAttribute(`iw`,a),e.bark.setAttribute(`iw`,a);let o=this.leafMat(r[e.k]),s=this.barkMat(),c=new md(e.leaf,o,this.cap),l=new md(e.bark,s,this.cap);l.instanceMatrix=c.instanceMatrix;for(let e of[c,l])e.count=0,e.frustumCulled=!1,e.castShadow=!!n.shadow,e.receiveShadow=!0,t.add(e);return c.customDepthMaterial=this.leafMat(r[e.k],!0),[c,l]}),this.last=new U(1e9,0,0)}leafMat(e,t){let n=t?new d_({map:e,side:2,alphaTest:.4}):new a_({map:e,side:2,roughness:1,alphaTest:.4});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,x7),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 iw; attribute float aAo; uniform float uTime; varying float vAo; varying float vHu;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${_E} vAo = aAo; vHu = iw.w;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vAo; varying float vHu;`),t||(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vAo * mix(vec3(.82, .92, .95), vec3(1.25, 1.1, .78), vHu);`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse *= vec3(1.25, 1.2, .62);
#if NUM_SUN_LIGHTS > 0
 reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.1, 1.25, .5) * sunLights[0].color * pow(max(dot(-geometryViewDir, sunLights[0].direction), 0.), 3.) * .10 * vAo;
#endif`))},n.customProgramCacheKey=()=>`leaf`+!!t,n}barkMat(){let e=new a_({color:5983294,roughness:1});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,x7),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 iw; uniform float uTime; varying vec2 vBu;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBu = uv; ${_E.split(`transformed +=`)[0]}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${E7}
varying vec2 vBu; void main() {`).replace(`#include <map_fragment>`,`diffuseColor.rgb *= .6 + .8 * fbm(vBu * vec2(7., 2.4));`)},e.customProgramCacheKey=()=>`bark`,e}bake(e,t){let n=()=>{let e=new Ti(yE*bE,yE*2,{samples:4,generateMipmaps:!0,minFilter:_,type:E});return e.texture.anisotropy=2,e};this.tA=n(),this.tN=n();let r=new go,i=new S0(-1,1,1,-1,.1,100),a=(e,t)=>new r_({side:2,uniforms:{map:{value:e}},vertexShader:`attribute float aAo; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ vU = uv; vN = normalMatrix * normal; vA = aAo; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ ${e?`vec4 t = texture2D(map, vU); if (t.a < .4) discard; vec3 c = t.rgb * vA;`:`vec3 c = vec3(.095, .072, .05);`} gl_FragColor = vec4(${t?`normalize(vN) * .5 + .5`:`c`}, 1.); }`}),o=e.getRenderTarget(),s=e.getClearColor(new K),c=e.getClearAlpha(),l=e.autoClear;e.setClearColor(0,0),e.autoClear=!1;for(let[n,o]of[[this.tA,0],[this.tN,1]])e.setRenderTarget(n),n.viewport.set(0,0,yE*bE,yE*2),e.clear(),this.P.forEach((s,c)=>xE.forEach((l,u)=>{let d=l*Math.PI/180,f=SE[c]/2;i.left=-f,i.right=f,i.top=f,i.bottom=-f,i.updateProjectionMatrix(),i.position.set(0,f+Math.sin(d)*40,Math.cos(d)*40),i.lookAt(0,f,0),r.clear(),r.add(new gu(s.leaf,a(t[s.k],o)),new gu(s.bark,a(null,o))),n.viewport.set(c*yE,u*yE,yE,yE),n.scissor.set(c*yE,u*yE,yE,yE),n.scissorTest=!0,e.setRenderTarget(n),e.render(r,i)})),n.scissorTest=!1;e.setRenderTarget(o),e.setClearColor(s,c),e.autoClear=l}farMat(e){let t=e?new d_({side:2}):new a_({roughness:1,side:2}),n={tA:{value:this.tA.texture},tN:{value:this.tN.texture},uCam:this.uCam,uNear:this.uNear};return t.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 iw; attribute vec2 iv; varying vec2 vI; varying float vE; varying float vH; uniform vec3 uCam; uniform float uNear; const float HH[6] = float[6](${SE.map(e=>e.toFixed(2)).join(`,`)});`).replace(`#include <begin_vertex>`,`
 vec3 R3 = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), U3 = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), F3 = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); float hh = HH[int(iv.x + .5)] * iw.w * .5; vec3 cc = iw.xyz + vec3(0., hh, 0.);
 #ifndef DEPTH_PASS
 vec3 toC = normalize(uCam - cc); F3 = toC; R3 = normalize(cross(vec3(0., 1., 0.), toC) + vec3(1e-4, 0., 0.)); U3 = cross(toC, R3);
 #endif
 vE = smoothstep(.35, .72, F3.y); vI = vec2(iv.x + position.x * .5 + .5, position.y); vH = iv.y; float kp = distance(uCam, iw.xyz) < uNear * (.96 + .08 * iv.y) ? 0. : 1.;
 vec3 transformed = cc + (R3 * position.x + U3 * (position.y * 2. - 1.)) * hh * kp;`),e&&(t.vertexShader=`#define DEPTH_PASS
`+t.vertexShader),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tA, tN; varying vec2 vI; varying float vE; varying float vH;`).replace(`#include <map_fragment>`,`vec2 iu = vec2(vI.x / ${bE}., vI.y * .5); vec4 A0 = texture2D(tA, iu), A1 = texture2D(tA, iu + vec2(0., .5)); vec4 A = mix(A0, A1, vE); if (A.a < .42) discard; ${e?``:`diffuseColor.rgb = A.rgb / A.a * mix(vec3(.82, .92, .95), vec3(1.25, 1.1, .78), vH);`}`),e||(t.fragmentShader=t.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse *= vec3(1.25, 1.2, .62);`).replace(`#include <normal_fragment_begin>`,`vec4 nn = mix(texture2D(tN, iu), texture2D(tN, iu + vec2(0., .5)), vE); vec3 normal = normalize(nn.xyz / max(nn.a, .01) * 2. - 1.); vec3 nonPerturbedNormal = normal;`))},t.customProgramCacheKey=()=>`imp`+!!e,t}update(e){if(this.uCam.value.copy(e),this.last.distanceToSquared(e)<36)return;this.last.copy(e);{let t=(this.q.treeFar||5500)+Math.max(0,e.y-f7(e.x,e.z))*6;for(let n of this.far)n.visible=Math.hypot(n.userData.c.x-e.x,n.userData.c.z-e.z)<t+700}let t=this.near+8,n=this.meshes.map(()=>0),r=new G,i=Z.trees.s,a=[];for(let n=Math.floor((e.x-t)/50);n<=Math.floor((e.x+t)/50);n++)for(let r=Math.floor((e.z-t)/50);r<=Math.floor((e.z+t)/50);r++)for(let i of this.grid.get((n+200)*1e3+r+200)||[]){let n=Math.hypot(this.X[i]-e.x,this.Z[i]-e.z,this.Y[i]-e.y);n<t&&a.push([n,i])}a.sort((e,t)=>e[0]-t[0]);let o=this.near;for(let[e,t]of a){let a=this.V[t];if(n[a]>=this.cap){o=Math.min(o,e-6);continue}let s=i[t]/100,c=t*2.399,l=this.meshes[a][0],u=Math.cos(c)*s,d=Math.sin(c)*s;r.set(u,0,d,this.X[t],0,s,0,this.Y[t],-d,0,u,this.Z[t],0,0,0,1),l.setMatrixAt(n[a],r),l.geometry.attributes.iw.setXYZW(n[a],this.X[t],this.Y[t],this.Z[t],t*7919%256/255),n[a]++}this.uNear.value=o,this.meshes.forEach(([e,t],r)=>{e.count=t.count=n[r],e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.iw.needsUpdate=!0})}},wE=new Map,TE=(e,t)=>Math.round(e*10)*131072+Math.round(t*10),EE={car:e=>e.c>=0&&e.c<=5,bus:e=>e.c>=1&&e.c<=3,foot:e=>e.c>=3&&e.c<=10&&!(e.f&1&&e.c<4),any:e=>e.c>=2},eD=(e,t)=>wE.get(TE(e,t))||[],tD=class{constructor(e){this.mode=e,this.x=this.z=this.h=0,this.off=0,this.v=0,this.y=0}spawn(e,t,n,r,i=Math.random){let a=EE[this.mode];for(let o=0;o<10;o++){let o=i()*6.283,s=n+(r-n)*i(),c=w9(e+Math.cos(o)*s,t+Math.sin(o)*s,20).filter(e=>a(e.r)&&e.L>2);if(!c.length)continue;let l=c[Math.floor(i()*c.length)];if(this.mode===`foot`){let e=e=>e.r.c===8?4:e.r.c===9||e.r.c===10?.6:1,t=c[Math.floor(i()*c.length)];e(t)*i()>e(l)*i()&&(l=t)}let u=Math.hypot(l.ax-e,l.az-t);if(u<n*.7||u>r*1.3)continue;this.r=l.r,this.i=l.i,this.dir=this.oneway(l.r)||i()<.5?1:-1,this.t=i()*l.L,this.setSeg(i);let d=this.target();return this.x=d[0],this.z=d[1],this.h=this.hd,this.y=lC(this.x,this.z,this.r.f&1?1e9:f7(this.x,this.z)),!0}return!1}oneway(e){return this.mode!==`foot`&&e.c<=3}setSeg(e=Math.random){let t=this.r.p,n=this.dir>0?this.i:this.i+2,r=this.dir>0?this.i+2:this.i;if(this.ax=t[n],this.az=t[n+1],this.bx=t[r],this.bz=t[r+1],this.L=Math.hypot(this.bx-this.ax,this.bz-this.az)||.01,this.ux=(this.bx-this.ax)/this.L,this.uz=(this.bz-this.az)/this.L,this.hd=Math.atan2(-this.uz,this.ux),this.lr!==this.r){this.lr=this.r;let t=this.r.w;if(this.mode===`foot`){let n=this.r.c<=5?t/2+1:(e()*.8+.1)*t*.42;this.off=(e()<.5?-1:1)*n}else this.off=this.oneway(this.r)?t>6?(Math.floor(e()*Math.min(3,Math.floor(t/3.2)))-(Math.min(3,Math.floor(t/3.2))-1)/2)*3.2:0:t>4.5?t*.24:0}if(this.mode===`foot`&&this.r.c<=5&&C9((this.ax+this.bx)/2-this.uz*this.off,(this.az+this.bz)/2+this.ux*this.off,.35)&&(this.off=Math.sign(this.off)*Math.max(.4,this.r.w/2-.5)),this.mode===`foot`){let e=e=>{let t=0;for(let n=Math.min(1,this.L/2),r=0;n<this.L&&r<14;n+=2.5,r++)bw(this.ax+this.ux*n-this.uz*e,this.az+this.uz*n+this.ux*e,.3)>.05&&t++;return t},t=e(this.off);if(t)for(let n of[-this.off,this.off*.75,-this.off*.75,this.off*.45,-this.off*.45,0]){let r=e(n);if(r<t&&(t=r,this.off=n,!r))break}}}target(e=0){let t=Math.min(this.L,this.t+e);return[this.ax+this.ux*t-this.uz*this.off,this.az+this.uz*t+this.ux*this.off]}step(e,t,n=Math.random){this.t+=e;let r=0;for(;this.t>this.L&&r++<5;){this.t-=this.L;let e=EE[this.mode],t=this.i+(this.dir>0?2:0),r=t+2*this.dir,i=[];r>=0&&r<this.r.p.length&&i.push([this.r,t,this.dir,3]);for(let[n,r]of eD(this.r.p[t],this.r.p[t+1]))n!==this.r&&e(n)&&(r+2<n.p.length&&i.push([n,r,1,n.c<=this.r.c?1.2:.7]),r>0&&!this.oneway(n)&&i.push([n,r,-1,n.c<=this.r.c?1.2:.7]));if(!i.length){if(this.oneway(this.r))return!1;this.dir=-this.dir,this.i=this.dir>0?t:t-2,this.setSeg(n);continue}let a=0;for(let e of i)a+=e[3];let o=n()*a,s=i[0];for(let e of i)if((o-=e[3])<=0){s=e;break}this.r=s[0],this.dir=s[2],this.i=s[2]>0?s[1]:s[1]-2,this.setSeg(n)}let i=this.target(this.mode===`foot`?0:1.5),a=1-Math.exp(-t*(this.mode===`foot`?4:5)),o=this.x,s=this.z,c=i[0]-this.x,l=i[1]-this.z,u=Math.hypot(c,l),d=Math.min(u,Math.max(e*1.6,u*a));if(u>.001){if(this.solo){let e=eT(this,c/u*d,l/u*d,.28,1.6);this.stk=e&&u>1.2?(this.stk||0)+t:0,this.stk>2.5&&(this.stk=0,this.off*=-.5)}else this.x+=c/u*d,this.z+=l/u*d}let f=this.x-o,p=this.z-s;return Math.hypot(f,p)>.002&&(this.h+=(e=>Math.atan2(Math.sin(e),Math.cos(e)))(Math.atan2(-p,f)-this.h)*Math.min(1,t*7)),!0}};function nD(e,t,n,r,i=9e3){let a=(e,t)=>{let n=null,r=1e9;for(let i of w9(e,t,80))if(EE.any(i.r))for(let a of[i.i,i.i+2]){let o=Math.hypot(i.r.p[a]-e,i.r.p[a+1]-t);o<r&&(r=o,n=[i.r.p[a],i.r.p[a+1]])}return n},o=a(e,t),s=a(n,r);if(!o||!s)return null;let c=TE(...s),l=new Map([[TE(...o),0]]),u=new Map,d=[[0,o[0],o[1]]],f=e=>{d.push(e);let t=d.length-1;for(;t;){let e=t-1>>1;if(d[e][0]<=d[t][0])break;[d[e],d[t]]=[d[t],d[e]],t=e}},p=()=>{let e=d[0],t=d.pop();if(d.length){d[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=d.length||(t+1<d.length&&d[t+1][0]<d[t][0]&&t++,d[e][0]<=d[t][0]))break;[d[e],d[t]]=[d[t],d[e]],e=t}}return e},m=0;for(;d.length&&m++<i;){let[,e,t]=p(),n=TE(e,t);if(n===c){let e=[s],t=n;for(;u.has(t);){let n=u.get(t);e.push(n),t=TE(...n)}return e.reverse()}let r=l.get(n);for(let[n,i]of eD(e,t))if(EE.any(n))for(let a of[i-2,i+2]){if(a<0||a>=n.p.length)continue;let i=n.p[a],o=n.p[a+1],c=TE(i,o),d=r+Math.hypot(i-e,o-t);d<(l.get(c)??1e9)&&(l.set(c,d),u.set(c,[e,t]),f([d+Math.hypot(i-s[0],o-s[1]),i,o]))}}return null}var rD=[[.62,.42,.3],[.7,.49,.36],[.5,.32,.22],[.76,.56,.43]],iD=[[.02,.015,.012],[.05,.03,.02],[.1,.06,.03],[.22,.2,.19],[.03,.02,.02]],aD=[[.05,.06,.08],[.55,.54,.5],[.08,.13,.26],[.3,.05,.05],[.12,.18,.13],[.34,.3,.24],[.62,.6,.56],[.1,.1,.11],[.42,.26,.1],[.2,.28,.38]],oD=[[.03,.04,.07],[.05,.05,.055],[.16,.14,.11],[.08,.12,.2],[.22,.19,.14]],sD=[[.55,.48,.4],[.3,.1,.14],[.12,.2,.3],[.62,.58,.52],[.05,.05,.06],[.42,.3,.38]],cD=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},lD=(e,t)=>{if(t<2)return e;let n=[];for(let r=0;r<e.length-1;r++){let i=e[r-1]||e[r],a=e[r],o=e[r+1],s=e[r+2]||o;for(let e=0;e<t;e++){let r=e/t;n.push(a.map((e,t)=>{let n=.5*(2*a[t]+(o[t]-i[t])*r+(2*i[t]-5*a[t]+4*o[t]-s[t])*r*r+(3*a[t]-i[t]-3*o[t]+s[t])*r*r*r);return t>2?Math.max(.002,n):n}))}}return n.push(e[e.length-1]),n};function uD(e=0,t=!1){let n=new l9,r=[],i=[],a=t?1:2,o=(e,t,a)=>{let o=n.p.length/3;a();for(let a=o;a<n.p.length/3;a++)r.push(e),i.push(t)},s=(e,r=18,i=.02,o=.02,s=null)=>{r=(e=>Math.max(6,Math.round(e*(t?.43:.84))))(r);let c=lD(e,a),l=(e,n,r)=>{let i=[],a=t?1:3;for(let o=1;o<=a;o++){let s=o/(a+ +!!t)*Math.PI/2,c=Math.max(.02,Math.cos(s));i.push([e[0],e[1]+r*n*Math.sin(s),e[2],e[3]*c,e[4]*c])}return i};i&&(c=[...l(c[0],i,-1).reverse(),...c]),o&&(c=[...c,...l(c[c.length-1],o,1)]);let u=[],d=[],f=c.length;for(let[e,t,n,i,a]of c)for(let o=0;o<r;o++){let c=o/r*6.2832,l=[e+Math.cos(c)*i,t,n+Math.sin(c)*a];s&&s(l,c),u.push(...l)}for(let e=0;e<f-1;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r;d.push(n,n+r,i,i,n+r,i+r)}for(let[e,t]of[[0,i],[f-1,o]])if(t){let t=u.length/3,n=c[e];u.push(n[0],n[1],n[2]);for(let n=0;n<r;n++){let i=e*r+n,a=e*r+(n+1)%r;e?d.push(t,a,i):d.push(t,i,a)}}let p=new J;p.setAttribute(`position`,new q(u,3)),p.setIndex(d),p.computeVertexNormals(),n.add(p)},c=(e,r,i,a,o,s,c=12)=>n.sph(e,r,i,1,a,o,s,t?6:Math.min(c,8));n.set(0xffffff,{rough:.85});let l=e>0,u=l?.176:.212,d=l?.168:.16,f=l?.128:.152,p=[[0,.93,0,.116,d*1.03],[0,1,0,.112,(d+f)/2],[.002,1.1,0,.103,f],[.008,1.21,0,l?.118:.112,u*.84],[.01,1.3,0,l?.124:.118,u*.95],[.004,1.375,0,.104,u*.97],[-.004,1.418,0,.086,u*.8],[-.008,1.452,0,.067,u*.52],[-.006,1.488,0,.056,.064]],m=lD(p,4),h=e=>{let t=0;for(;t<m.length-2&&m[t+1][1]<e;)t++;let n=Math.max(0,Math.min(1,(e-m[t][1])/(m[t+1][1]-m[t][1])));return m[t].map((e,r)=>e+(m[t+1][r]-e)*n)};e===2?(o(1,0,()=>s(p,24,0,.006)),o(1,5,()=>s([[0,.36,0,.176,.222],[0,.5,0,.168,.212],[0,.68,0,.152,.196],[0,.84,0,.132,.182],[0,.945,0,.1155,d*1.02]],24,.006,0)),o(1,0,()=>c(-.004,.93,0,.112,.1,d*.99,8))):(o(1,0,()=>s([[0,.868,0,.129,d*1.1],[0,.885,0,.131,d*1.105],...p.slice(1)],24,.006,.006)),o(2,0,()=>s([[-.006,.885,0,.1,d*.96],[-.004,.93,0,.11,+d]],20,.055,0))),e===0&&o(1,0,()=>s([[-.006,1.452,0,.07,.084],[-.004,1.474,0,.062,.07],[-.004,1.484,0,.056,.063]],18,.004,.002));let g=[[.03,1.535,0,.046,.04],[.024,1.555,0,.066,.055],[.016,1.59,0,.083,.0665],[.009,1.63,0,.0925,.0735],[.003,1.67,0,.097,.0775],[-.002,1.705,0,.0935,.0762],[-.005,1.735,0,.0805,.066],[-.006,1.756,0,.0605,.05],[-.006,1.769,0,.036,.03]];o(0,0,()=>{s([[-.006,1.44,0,.056,.06],[-.002,1.49,0,.05,.052],[0,1.56,0,.049,.05]],16,0,0),s(g,24,.012,.006,(e,t)=>{let n=Math.cos(t),r=Math.exp(-(((e[1]-1.655)/.016)**2))*cD(.55,.95,n);e[0]-=r*.005})}),o(0,0,()=>{if(s([[.103,1.598,0,.011,.0135],[.106,1.606,0,.0145,.0125],[.1,1.63,0,.01,.0085],[.092,1.66,0,.006,.007]],12,.005,.003),e<2)for(let e of[-1,1])c(0,1.628,e*.0765,.017,.026,.0085,10)});for(let e of[-1,1])t||o(6,0,()=>c(.0855,1.654,e*.031,.01,.0068,.0125,10)),o(5,0,()=>c(.0925,1.654,e*.031,.0052,.0058,.0058,8)),t||o(3,0,()=>c(.0885,1.6735,e*.032,.008,.0028,.0165,8));t||o(7,0,()=>{c(.0955,1.5725,0,.007,.0034,.0185,10),c(.0935,1.5665,0,.008,.004,.0155,10)});let _=(n,r=32)=>{s(t?g:lD(g.slice(e===2?0:1),2),r,0,.006,(e,t)=>{let r=Math.hypot(e[0],e[2])||1,i=n(e[1],Math.cos(t)),a=i*Math.min(1,r/.07);e[0]+=e[0]/r*a,e[2]+=e[2]/r*a,e[1]>1.7&&(e[1]+=Math.max(0,i)*cD(1.7,1.775,e[1])*1.15)})};o(3,0,()=>{if(e===2)_((e,t)=>-.012+.028*cD(.72,1.12,(Math.acos(Math.max(-1,Math.min(1,t)))/.92)**2+((e-1.618)/.094)**2),36),s([[-.004,1.395,0,.108,.128],[-.004,1.44,0,.1,.108],[-.008,1.49,0,.09,.086],[-.012,1.53,0,.087,.078],[-.014,1.565,0,.087,.076],[-.016,1.6,0,.084,.074]],22,.012,.02);else{let t=e===1;_((e,n)=>{let r=n>.35?1.712+(1-n)*-.03:n>-.25?1.65+(n+.25)/.6*.042:(t?1.52:1.566)+(n+1)/.75*.084;return-.01+(t?.026:.021)*cD(r-.016,r+.022,e)}),t&&s([[-.105,1.27,0,.022,.06],[-.108,1.34,0,.034,.078],[-.092,1.43,0,.044,.088],[-.066,1.52,0,.05,.088],[-.042,1.6,0,.062,.086],[-.03,1.67,0,.066,.08]],20,.02,.02)}}),e===0&&o(8,0,()=>{s([[-.165,1.045,0,.058,.118],[-.172,1.1,0,.071,.132],[-.172,1.22,0,.073,.134],[-.165,1.33,0,.064,.124],[-.156,1.395,0,.046,.096]],20,.024,.028),t||s([[-.236,1.075,0,.018,.082],[-.24,1.12,0,.021,.09],[-.238,1.18,0,.018,.086]],14,.012,.012);for(let e of[-1,1]){let t=[];for(let n=0;n<=7;n++){let r=1.055+n*.0545,i=e*(.118-.022*cD(1.2,1.42,r)+.034*cD(1.2,1.06,r)),a=h(r),o=Math.sqrt(Math.max(.02,1-(i/a[4])**2));t.push([a[0]+a[3]*o+.001,r,i,.0065,.017])}s(t,8,.004,.02)}});for(let t of[-1,1]){let n=t<0?1:2,r=t<0?3:4,i=u-.006,a=l?.92:1,c=e===2?.74:1;o(2,n,()=>s([[-.004,.085,t*.086,.049,.046],[-.004,.16,t*.086,.05,.047],[-.01,.3,t*.087,.058,.054],[-.004,.42,t*.087,.056,.053],[.002,.5,t*.087,.06,.057],[0,.62,t*.086,.07*c,.066],[-.002,.75,t*.084,.085*c,.077],[-.003,.84,t*.08,.094*c,.08]],18,.006,.055)),o(4,n,()=>s([[.044,.012,t*.09,.126,.044],[.044,.028,t*.09,.1315,.0475],[.041,.046,t*.09,.126,.047],[.026,.068,t*.089,.098,.044],[.006,.09,t*.087,.062,.0425],[-.004,.115,t*.086,.044,.042]],20,.01,0)),o(1,r,()=>s([[.016,.925,t*(i+.04),.0335,.0325],[.013,.96,t*(i+.04),.0365,.035],[.006,1.06,t*(i+.035),.0425,.04],[0,1.13,t*(i+.028),.0445,.042],[-.002,1.23,t*(i+.017),.0505,.047],[-.002,1.31,t*(i+.004),.0575*a,.052*a],[-.002,1.355,t*(i-.01),.059*a,.054*a]],18,.004,.05)),o(0,r,()=>{s([[.036,.782,t*(i+.043),.016,.0095],[.036,.815,t*(i+.046),.025,.0125],[.031,.86,t*(i+.046),.0305,.015],[.024,.9,t*(i+.043),.024,.0175],[.018,.945,t*(i+.04),.0235,.021]],14,.012,0),s([[.066,.835,t*(i+.036),.0075,.0075],[.057,.862,t*(i+.038),.0095,.009],[.043,.885,t*(i+.041),.011,.01]],8,.007,.006)})}let v=n.build();return v.setAttribute(`aZ`,new q(r,1)),v.setAttribute(`aL`,new q(i,1)),v}var dD=`attribute float aZ, aL; attribute vec4 iA; attribute vec3 iP, iH, iK; varying vec3 vPC;
void rotZ(inout vec3 p, inout vec3 n, vec2 o, float a){ float c = cos(a), s = sin(a); p.xy = o + mat2(c, s, -s, c) * (p.xy - o); n.xy = mat2(c, s, -s, c) * n.xy; }
void pose(inout vec3 p, inout vec3 n){ float ph = iA.x, am = iA.y, cr = clamp(iA.z, 0., 1.), sit = step(1.5, iA.z); if (sit > .5) cr = 0.; float sg = aL == 1. || aL == 4. ? 1. : -1.; float sw = sin(ph) * sg * am;
  if (aL == 5.) { float b = cr * 1.15 + sit * 1.45, k5 = cr * 1.7 + sit * 1.5; rotZ(p, n, vec2(0., .5), -k5 * smoothstep(.56, .44, p.y)); rotZ(p, n, vec2(0., .92), b * smoothstep(1.0, .78, p.y)); p.x += sign(p.x) * smoothstep(.0, .1, abs(p.x)) * abs(sw) * .46 * max(0., .92 - p.y); }
  if (aL == 1. || aL == 2.) { float kb = max(0., cos(ph) * sg) * am * 1.1 + cr * 2.0 + sit * 1.55; float hip = sw * .62 + cr * 1.25 + sit * 1.5; rotZ(p, n, vec2(0., .5), -kb * smoothstep(.58, .42, p.y)); rotZ(p, n, vec2(0., .92), hip); }
  if (aL == 3. || aL == 4.) { float el = .22 + am * .55 + cr * .8 + sit * .9 + iA.w * 1.2; rotZ(p, n, vec2(0., 1.13), el * smoothstep(1.20, 1.06, p.y)); rotZ(p, n, vec2(0., 1.38), sw * .6 + cr * .5 + sit * .35 + iA.w * 1.9); }
  if (aL == 0. || aL == 3. || aL == 4.) rotZ(p, n, vec2(0., .92), (-.05 * am - cr * .55) * smoothstep(.86, 1.02, p.y + step(2.5, aL))); p.y += abs(cos(ph)) * .035 * am - cr * .40 - sit * .42; }`,fD=()=>{let e=new d_;return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 iC;
${dD}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 nn = vec3(0., 1., 0.); pose(transformed, nn); }`)},e.customProgramCacheKey=()=>`ppld`,e},pD=class{constructor(e,t,n){let r=function(){let e=u9({key:`ppl`,vpars:dD,vert:`vec3 nn0 = normal; pose(transformed, nn0); vPC = aZ < .5 ? iK : aZ < 1.5 ? iC : aZ < 2.5 ? iP : aZ < 3.5 ? iH : aZ < 4.5 ? vec3(.035, .03, .028) : aZ < 5.5 ? vec3(.012, .009, .007) : aZ < 6.5 ? vec3(.62, .60, .57) : aZ < 7.5 ? iK * vec3(.74, .47, .44) : mix(iP, vec3(.05), .45);`}),t=e.onBeforeCompile;return e.onBeforeCompile=e=>{t(e),e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
{ vec3 pp = position; pose(pp, objectNormal); }`),e.fragmentShader=e.fragmentShader.replace(`varying vec3 vWK;`,`varying vec3 vWK; varying vec3 vPC;`).replace(`diffuseColor.rgb *= mix(vec3(1.), vIC, vG.y);`,`diffuseColor.rgb = vPC;`)},e}(),i=fD();this.sets=[0,1,2,3,4,5].map(a=>{let o=uD(a%3,a>2),s=new md(o,r,t);for(let[e,n]of[[`iC`,3],[`iP`,3],[`iH`,3],[`iK`,3],[`iA`,4]]){let r=new od(new Float32Array(t*n),n);r.setUsage(hn),o.setAttribute(e,r)}return s.instanceMatrix.setUsage(hn),s.count=0,s.cap=t,s.frustumCulled=!1,s.castShadow=n,s.receiveShadow=!0,s.customDepthMaterial=i,e.add(s),s})}begin(e,t=1e9){this.cam=e,this.r2=t*t;for(let e of this.sets)e.count=0}add(e,t,n,r,i,a,o,s=1){let c=this.cam,l=this.sets[c&&(c.x-t)**2+(c.y-n-1)**2+(c.z-r)**2>this.r2?e+3:e];if(l.count>=l.cap)return;let u=l.count++,d=l.geometry.attributes;p9(l,u,t,n,r,i,s),d.iC.setXYZ(u,...a.top),d.iP.setXYZ(u,...a.pant),d.iH.setXYZ(u,...a.hair),d.iK.setXYZ(u,...a.skin),d.iA.setXYZW(u,...o)}end(){for(let e of this.sets){e.instanceMatrix.needsUpdate=!0;let t=e.geometry.attributes;for(let e of[`iC`,`iP`,`iH`,`iK`,`iA`])t[e].needsUpdate=!0}}};function mD(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=e()<.52?0:e()<.62?1:2;return{kind:n,top:t(aD),pant:t(oD),hair:t(n===2?sD:iD),skin:t(rD),sc:(n?.93:1)*(.95+e()*.1)}}function hD(e){let t=new l9().set(0xffffff,{tint:1,rough:.95});if(e){t.sph(0,.13,0,.11,1.05,1.2,.85,10),t.sph(.05,.25,0,.075,1,1.25,.85,8),t.sph(.1,.385,0,.062,1.05,.95,1,10);for(let e of[-1,1])t.cyl(.085,.45,e*.035,.022,.003,.05,5),t.cyl(.1,.09,e*.035,.02,.018,.18,6);t.sph(-.12,.03,.07,.03,3,.9,1,6)}else{t.sph(0,.2,0,.085,2.1,1,.9,10),t.sph(.22,.285,0,.06,1.1,.95,1,10);for(let e of[-1,1]){t.cyl(.205,.35,e*.034,.022,.003,.05,5);for(let n of[-.12,.12])t.cyl(n,.08,e*.045,.016,.02,.17,6)}t.cyl(-.22,.31,0,.016,.012,.26,6,0,.5)}t.set(0xd8d060,{rough:.1,glow:.3});for(let n of[-1,1])t.sph(e?.158:.28,e?.395:.295,n*.024,.01,1,1,1,5);return t.build()}var gD=[[.55,.32,.12],[.1,.09,.08],[.7,.68,.64],[.32,.27,.21],[.2,.18,.16],[.6,.45,.28]],_D=class{constructor(e,t,n,r){this.q=t,this.street=n,this.n=t.crowd,this.set=new pD(e,Math.max(80,t.crowd+60),!!t.shadow),this.L=[],this.tm=0;let i=u9();this.cats=[hD(0),hD(1)].map(n=>{let r=new od(new Float32Array(180),3);n.setAttribute(`iC`,r);let a=new md(n,i,60);return a.count=0,a.frustumCulled=!1,a.castShadow=!!t.shadow,e.add(a),a}),this.catL=[];let a=r.galata;this.fish=[];for(let e=20;e<a.L-20;e+=5.2)for(let t of[-1,1]){let n=i9(e*13+t);if(n>.75)continue;let r=e+n*3,i=a.A[0]+a.d[0]*r+a.n[0]*t*20.2,o=a.A[1]+a.d[1]*r+a.n[1]*t*20.2;this.fish.push({x:i,z:o,y:a.Y(r),h:Math.atan2(-a.n[1]*t,a.n[0]*t),st:mD(vD(e*100+t))})}let o=new l9().set(1710620);o.cyl(1.35,1.95,0,.018,.005,3.4,5,0,-.95),o.set(0xd8d8d8);let s=o.build();this.rods=new md(s,i,this.fish.length),s.setAttribute(`iC`,new od(new Float32Array(this.fish.length*3).fill(1),3)),this.fish.forEach((e,t)=>p9(this.rods,t,e.x,e.y,e.z,e.h)),this.rods.instanceMatrix.needsUpdate=!0,e.add(this.rods)}update(e,t,n){let r=this.set;r.begin(e,this.q.low?15:28);let i=e.y-lC(e.x,e.z,e.y)<90;this.time=(this.time||0)+t;let a=this.L.length<this.n*.5?12:3;for(let t=this.L.length-1;t>=0;t--){let n=this.L[t];(Math.hypot(n.x-e.x,n.z-e.z)>182.25||m7(n.x,n.z)<-.5&&lC(n.x,n.z)<2.5)&&(this.L[t]=this.L[this.L.length-1],this.L.pop())}if(i)for(;this.L.length<this.n&&a-->0;){let t=new tD(`foot`);t.spawn(e.x,e.z,this.L.length<this.n*.4?6:60,135)&&(t.st=mD(),t.spd=.95+Math.random()*.6,t.ph=Math.random()*6,this.L.push(t))}for(let n of this.L){n.stop>0?n.stop-=t:(Math.random()<t*.012&&(n.stop=2+Math.random()*7),n.solo=+(Math.abs(n.x-e.x)<70&&Math.abs(n.z-e.z)<70),n.step(n.spd*t,t),n.ph+=n.spd*t*4.4);{let e=wC.player,r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i);if(a<6&&Math.abs(n.y-e.y)<1.5&&e.mode!==`fly`&&e.mode!==`ride`){let o=e.mode===`car`?1.9:.74;a<o&&a>.01&&(n.solo=1,eT(n,r/a*Math.min(o-a,t*3),i/a*Math.min(o-a,t*3),.24,1.6)),wC.dyn.push(nw(n.x,n.z,n.x,n.z,.2,n.y-.3,n.y+1.7))}}n.y=lC(n.x,n.z,n.y+1),r.add(n.st.kind,n.x,n.y,n.z,n.h,n.st,[n.ph,n.stop>0?0:.85,0,0],n.st.sc)}for(let t of this.fish)Math.abs(t.x-e.x)<170&&Math.abs(t.z-e.z)<170&&r.add(t.st.kind,t.x,t.y,t.z,t.h,t.st,[0,0,0,.28],t.st.sc);if(this.tm-=t,this.tm<=0){this.tm=.7,this.sit=[],this.catL=[];let e=this.street.T.table.L;for(let t=0;t<Math.min(e.length,46);t++){let n=e[t][1];for(let e=0;e<3;e++){if(i9(n[1]*3+n[3]*5+e)>.5)continue;let t=n[4]-[0,2.1,4.2][e];this.sit.push([n[1]+Math.cos(-t)*.72,n[2],n[3]+Math.sin(-t)*.72,t+Math.PI,mD(vD(Math.round(n[1]*10)+e*77))])}let r=i9(n[1]*11+n[3]);r<.3&&this.catL.push([n[1]+1.3*Math.cos(r*40),n[2],n[3]+1.3*Math.sin(r*40),r*50,r*20&1,gD[(r*1e3|0)%6]])}for(let e of[`bench`,`skip`,`cesme`])for(let[,t]of this.street.T[e].L.slice(0,26)){let e=i9(t[1]*17+t[3]);e<.34&&this.catL.push([t[1]+.9*Math.cos(e*60),t[2],t[3]+.9*Math.sin(e*60),e*90,1,gD[(e*1e3|0)%6]])}}for(let e of this.sit)r.add(e[4].kind,e[0],e[1],e[2],e[3],e[4],[0,0,2,0],e[4].sc);let o=[0,0];for(let e of this.catL){let t=this.cats[e[4]];o[e[4]]<60&&p9(t,o[e[4]]++,e[0],lC(e[0],e[2],e[1]+1),e[2],e[3]+(e[4]?Math.sin(this.time*.3+e[3])*.3:0),1,e[5])}if(this.cats.forEach((e,t)=>{e.count=o[t],e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.iC.needsUpdate=!0}),n)for(let e of n)r.add(e.st.kind,e.x,e.y,e.z,e.h,e.st,e.an,e.st.sc);r.end()}},vD=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},yD=e=>Math.atan2(Math.sin(e),Math.cos(e)),bD=Math.PI/2,xD=()=>{let e=new l9().set(0xffffff,{tint:1,rough:.32});e.rloft([[-5.98,1.25,.34,3.05,1.235],[5.98,1.25,.34,3.05,1.235]],{r:.3,rb:.12,e:[.22,.42]});let t=e=>1.25+(1.235-1.25)*Math.max(0,(e-1.02)/1.8)+.006;e.set(658704,{rough:.06});for(let n of[-1,1]){let r=n>0?[-.55,4.75]:[];for(let i=0;i<7;i++){let a=-4.85+i*1.5;r.some(e=>Math.abs(e-a)<1)||e.pane(a,1.92,n*t(1.92),1.42,1.22,.13,n>0?0:Math.PI)}for(let i of r)for(let r of[-.34,.34])e.pane(i+r,1.5,n*t(1.5),.63,2.02,.1,n>0?0:Math.PI)}e.rloft([[5.35,1.255,1.18,2.92,1.243],[6,1.255,1.18,2.92,1.243]],{r:.16,rb:.16,e:[0,.42]}),e.pane(-5.99,2.12,0,1.75,.95,.16,-bD),e.set(0xffb02a,{glow:3}),e.pane(6.008,2.6,0,1.25,.17,.05,bD),e.set(0xfff4dc,{glow:2.4,rough:.15});for(let t of[-1,1])e.sph(5.86,.8,t*.92,1,.13,.1,.2,12);e.set(0xb01410,{glow:1.5,rough:.2});for(let t of[-1,1])e.sph(-5.93,1.08,t*1.02,1,.06,.24,.09,10);e.set(1382170,{rough:.6}),e.rbox(5.92,.46,0,.2,.16,1.7,.06,2),e.rbox(-.6,3.1,0,3.2,.22,1.5,.1,2);for(let t of[-1,1])e.rbox(5.98,2.35,t*1.33,.13,.42,.2,.05,2);for(let t of[-3.4,3.3])for(let n of[-1,1])e.set(526602,{rough:.95}),e.add(new Cp(.6,22).rotateY(n>0?0:Math.PI).translate(t,.52,n*1.257)),_9(e,t,.48,n*1.13,.48,n,!1,0);return e.build()},SD=e=>{let t=new l9().set(0xe9ebec,{rough:.28}),n=1.24,r=e=>1.3+-.06000000000000005*Math.max(0,Math.min(1,(e-1.11)/1.95))+.012;e?t.rloft([[-3,1.3,.35,3.4,n],[1.3,1.3,.35,3.4,n],[1.9,1.285,.36,3.36,1.2],[2.45,1.22,.38,3.16,1.09],[2.9,1.11,.42,2.62,.97],[3.2,.98,.46,1.95,.86],[3.46,.84,.52,1.42,.76]],{r:.3,rb:.1,e:[0,.15]}):t.rloft([[-3,1.3,.35,3.4,n],[3,1.3,.35,3.4,n]],{r:.3,rb:.1}),t.set(658962,{rough:.07,glow:.25});for(let n of[-1,1]){let i=e?1.62:2.82,a=e?3:4,o=(i- -2.82)/a;for(let e=0;e<a;e++)t.pane(-2.82+(e+.5)*o,2.05,n*r(2.05),o-.05,1.36,.12,n>0?0:Math.PI)}e&&t.rloft([[2.3,1.262,1.42,3.235,1.137],[2.45,1.236,1.41,3.18,1.106],[2.9,1.126,1.39,2.64,.986],[3.2,.996,1.37,1.97,.876]],{r:.3,rb:.05}),t.set(1533864,{rough:.3});for(let n of[-1,1])t.pane(e?-.72:0,.78,n*1.308,e?4.4:5.9,.34,.06,n>0?0:Math.PI);if(t.set(2237994,{rough:.7}),t.rbox(-3.1,1.85,0,.5,2.8,2.2,.12,2),t.rbox(-.2,3.47,0,2.6,.28,1.6,.12,2),t.rbox(0,.28,0,4,.4,2,.08,1),e){t.set(0xfff4dc,{glow:3,rough:.15});for(let e of[-1,1])t.sph(3.32,.95,e*.66,1,.12,.085,.17,12);t.set(0xffb02a,{glow:3}),t.rbox(2.62,2.94,0,.14,.16,1,.05,1)}return t.build()},CD=()=>{let e=new l9().set(0xa01c18,{rough:.32});e.rloft([[-4.15,1.08,.5,1.66,1.08],[4.15,1.08,.5,1.66,1.08]],{r:.06,rb:.14,e:[.55,.55]}),e.set(0xe8dcc0,{rough:.5}),e.rloft([[-4,1.04,1.6,2.8,1.03],[4,1.04,1.6,2.8,1.03]],{r:.08,rb:.02,e:[.42,.42]}),e.set(856340,{rough:.08,glow:.6});for(let t=-3;t<=3;t++)for(let n of[-1,1])e.pane(t*1.02,2.15,n*1.047,.84,.86,.13,n>0?0:Math.PI);for(let t of[-1,1])for(let n of[-.42,.42])e.pane(t*4.012,2.13,n,.56,.76,.12,t*bD);e.set(9278102,{rough:.5}),e.rloft([[-4.35,1.1,2.76,2.96,1],[4.35,1.1,2.76,2.96,1]],{r:.08,rb:.04,e:[.6,.6]}),e.rloft([[-3.1,.56,2.92,3.2,.5],[3.1,.56,2.92,3.2,.5]],{r:.1,rb:.02,e:[.35,.35]}),e.set(0xfff0c8,{glow:4,rough:.15});for(let t of[-1,1])e.sph(t*4.14,1.25,0,1,.08,.15,.15,14);e.set(0xd8b04a,{rough:.3});for(let t of[-1,1])e.rbox(0,1.15,t*1.085,6,.05,.02,.01,1),e.rbox(0,1.52,t*1.085,6.6,.04,.02,.01,1);e.set(1315862,{rough:.8}),e.rbox(0,.4,0,3.4,.4,1.6,.08,1);for(let t of[-1,1])e.rbox(t*4.1,.46,0,.34,.12,1.3,.05,2);for(let t of[-1,1])for(let n of[-1,1])e.cyl(t,.33,n*.72,.33,.33,.1,20,bD);return e.cyl(.6,3.9,0,.02,.02,1.7,6,0,.4),e.build()},wD=()=>{let e=new l9;e.set(0xf0efea,{rough:.45});let t=(t,n,r,i,a,o)=>e.set(o,{rough:.45}).loft([[i,r*.3,t,n,r*.42],[i+4,r*.78,t,n,r*.86],[i+12,r,t,n,r],[a-16,r,t,n,r],[a-6,r*.7,t,n,r*.82],[a,r*.06,t+.3,n+.5,r*.16]]);t(-1.5,.7,6,-31,32,1911350),t(.7,3,6.1,-31.5,33,0xf0efea),e.set(0xf0efea),e.loft([[-26,5.4,3,5.6,5.3],[17,5.4,3,5.6,5.3],[21,4,3,5.5,3.8]]),e.loft([[-22,4.7,5.7,8.1,4.6],[10,4.7,5.7,8.1,4.6],[13,3.4,5.7,8,3.2]]),e.set(0xb98a54,{rough:.7}),e.box(-3,5.68,0,52,.14,11.6),e.box(-6,8.18,0,36,.14,10.4),e.set(791062,{rough:.08,glow:1.6});for(let t=0;t<17;t++)for(let n of[-1,1])e.box(-23.5+t*2.4,4.4,n*5.39,1.6,1.1,.06);for(let t=0;t<12;t++)for(let n of[-1,1])e.box(-19.5+t*2.5,7,n*4.68,1.7,1.1,.06);e.set(0xf0efea),e.loft([[6,3.2,8.2,10.6,3.1],[11.4,3,8.2,10.6,2.7]]),e.set(791062,{rough:.08,glow:.4}),e.loft([[6.4,3.25,9.3,10.2,3.2],[11.55,3.02,9.3,10.2,2.8]]),e.set(0xe8a81c,{rough:.4}),e.loft([[-9.2,1,8.2,13.6,.9],[-8,1.5,8.2,13.9,1.35],[-5,1.5,8.2,14.1,1.35],[-3.8,1,8.2,14.2,.9]]),e.set(1513755),e.loft([[-9.3,1.02,13.3,14.4,.92],[-3.7,1.02,13.3,14.6,.92]]),e.set(0xc21a22),e.cyl(-6.5,11.4,1.46,.8,.8,.1,16,Math.PI/2),e.cyl(-6.5,11.4,-1.46,.8,.8,.1,16,Math.PI/2),e.set(0xdcdcd8),e.cyl(12,12.5,0,.14,.08,8.4,6),e.cyl(-24,8.5,0,.1,.06,5.6,6),e.set(0xe06018);for(let t of[-16,-12,1])for(let n of[-1,1])e.box(t,8.7,n*4.4,2.4,.8,.9);e.set(0xdedede);for(let t of[-1,1]){e.box(-3,6.75,t*5.7,52,.05,.05),e.box(-3,6.3,t*5.7,52,.04,.04);for(let n=0;n<22;n++)e.box(-28+n*2.4,6.25,t*5.7,.05,1.1,.05)}return e.build()},TD=()=>{let e=new l9().set(0xffffff,{tint:1,rough:.4});return e.loft([[-3.6,1.1,-.3,.8,1.2],[0,1.3,-.3,.85,1.4],[2.4,.8,-.2,1.05,1.05],[3.9,.05,.3,1.35,.1]]),e.set(9067058),e.box(-.4,.72,0,5.4,.08,2.1),e.set(0xf4f2ec),e.box(.5,1.4,0,1.7,1.3,1.4),e.set(791062,{rough:.08}),e.box(.5,1.65,0,1.74,.55,1.42),e.set(2379886),e.box(-.1,2.1,0,3.2,.06,1.7),e.set(0xd8d8d4),e.cyl(1.6,2.4,0,.04,.02,2.6,5),e.build()},ED=()=>{let e=new l9().set(0xf2f2ee,{rough:.8});e.sph(0,0,0,.075,2.6,1,1,8),e.set(0xe0a020),e.cyl(.23,0,0,.014,.004,.07,5,0,-1.57);let t=new J,n=[],r=[],i=[[0,.1,-.09],[.28,.11,-.08],[.52,.05,-.1],[.74,-.1,-.14]];for(let e of[-1,1]){let t=n.length/3;for(let[t,r,a]of i)n.push(r,.02,t*e,a,.02,t*e);for(let e=0;e<3;e++){let n=t+e*2;r.push(n,n+1,n+2,n+1,n+3,n+2,n,n+2,n+1,n+1,n+2,n+3)}}return t.setAttribute(`position`,new q(n,3)),t.setAttribute(`normal`,new q(n.map((e,t)=>+(t%3==1)),3)),t.setIndex(r),e.set(0xb9bfc6,{rough:.9}).add(t),e.build()};function eO(e){let t=e.map(e=>{let t=[];for(let n=0;n<e.p.length;n+=2)t.push([e.p[n],e.p[n+1]]);return t}),n=[],r=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),i=(e,t,n)=>{let r=t[0]-e[0],i=t[1]-e[1],a=n[0]-t[0],o=n[1]-t[1];return(r*a+i*o)/(Math.hypot(r,i)*Math.hypot(a,o)||1)};for(;t.length;){let e=t.shift(),a=!0;for(;a;){a=!1;for(let n=0;n<t.length;n++){let o=t[n],s=e[e.length-1],c=e[0],l=t=>r(s,t[0])<2&&i(e[e.length-2],s,t[1])>.6,u=t=>r(c,t[t.length-1])<2&&i(t[t.length-2],c,e[1])>.6,d=o.slice().reverse();if(l(o))e=e.concat(o.slice(1));else if(l(d))e=e.concat(d.slice(1));else if(u(o))e=o.concat(e.slice(1));else if(u(d))e=d.concat(e.slice(1));else continue;t.splice(n,1),a=!0;break}}n.push(e)}return n.map(tO)}function tO(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return{c:e,s:t,L:t[t.length-1],at(n){n=Math.max(0,Math.min(this.L,n));let r=0,i=t.length-1;for(;i-r>1;){let e=r+i>>1;t[e]<=n?r=e:i=e}let a=(n-t[r])/(t[i]-t[r]||1);return[e[r][0]+(e[i][0]-e[r][0])*a,e[r][1]+(e[i][1]-e[r][1])*a,Math.atan2(-(e[i][1]-e[r][1]),e[i][0]-e[r][0])]}}}var nO=(e,t)=>e[0]>-4400+t&&e[0]<5200-t&&e[1]>-4400+t&&e[1]<4e3-t,rO=(e,t)=>{let n=[],r=[];for(let i of e.c)nO(i,t)?r.push(i):(r.length>1&&n.push(tO(r)),r=[]);return r.length>1&&n.push(tO(r)),n},iO=(e,t,n,r)=>{for(let i=0;i<e.L;i+=15){let a=e.at(i);if(Math.hypot(a[0]-t,a[1]-n)<r)return!0}return!1},aO=class{constructor(e,t){this.q=t;let n=u9(),r=!!t.shadow,i=(t,i)=>{let a=d9(t,n,i,r);return e.add(a),a},a=this.n=t.cars;this.M={car0:i(y9(0),a),car1:i(y9(1),a),taxi:i(y9(2),a),van:i(y9(3),a),car0L:i(y9(0,!0),a),car1L:i(y9(1,!0),a),taxiL:i(y9(2,!0),a),vanL:i(y9(3,!0),a),bus:i(xD(),30),tramE:i(SD(!0),40),tramM:i(SD(!1),60),nos:i(CD(),6),ferry:i(wD(),26),boat:i(TD(),70)},this.V=[];let o=Z.rails.filter(e=>e.c===0),s=new Map;for(let e of o){let t=Z.names[e.n]||`-`;(s.get(t)||s.set(t,[]).get(t)).push(e)}this.trams=[];for(let[e,t]of s)for(let n of eO(t).flatMap(e=>rO(e,40))){if(n.L<500)continue;let t=iO(n,-36,-2356,40)||n.c[0][0]>2e3,r=t?1:Math.max(1,Math.round(n.L/1500));for(let i=0;i<r;i++)this.trams.push({p:n,t:n.L*(i+.5)/r,dir:1,nos:t,v:0,stop:0,line:e})}this.ferries=[];let c=Z.ferries.map(e=>({n:e.n,p:tO(Array.from({length:e.p.length/2},(t,n)=>[e.p[n*2],e.p[n*2+1]]))})).filter(e=>e.p.L>700&&e.p.c.every(e=>nO(e,-150))).sort((e,t)=>t.p.L-e.p.L),l=Math.max(1,Math.min(2,Math.floor(24/(c.length||1))));c.forEach((e,t)=>{for(let n=0;n<l&&this.ferries.length<24;n++)this.ferries.push({p:e.p,n:e.n,t:e.p.L*((t*.37+n/l)%1),dir:(t+n)%2?1:-1,h:null,wait:0})});let u=7,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff;this.boats=[];for(let e=0;e<3e3&&this.boats.length<64;e++){let e=-4200+d()*9200,t=-4200+d()*8e3,n=m7(e,t);n<-7&&n>-60&&this.boats.push([e,t,d()*6.28,[[.8,.8,.78],[.05,.16,.3],[.35,.06,.05],[.75,.7,.55]][d()*4|0]])}this.gm=u9({key:`gull`,vert:`float fl = sin(uTime * (5. + iC.x * 3.) + iC.y * 40.) * (.25 + .75 * smoothstep(-.2, .6, sin(uTime * .35 + iC.y * 20.))); transformed.y += abs(position.z) * abs(position.z) * fl * 1.1;`}),this.gulls=d9(ED(),this.gm,90,!1),e.add(this.gulls),this.G=Array.from({length:90},(e,t)=>[d(),d(),d(),d()]),this.wake=new md(new dg(1,1).rotateX(-Math.PI/2).translate(-.5,0,0),new r_({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uL:{value:1}},vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU = vec2(-position.x, position.z * 2.); vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vU; varying vec3 vW; uniform float uTime, uL; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } void main(){ float w = .14 + vU.x * .86; float e = abs(vU.y) / w; float nz = n(vW.xz * 1.1) * .6 + n(vW.xz * 3.3) * .4; float a = smoothstep(1., .82, e) * (smoothstep(.55, .95, e) * .5 + smoothstep(.5, .0, e) * (1. - vU.x) * .9) * smoothstep(.35, .7, nz + (1. - vU.x) * .3) * (1. - vU.x) * smoothstep(0., .03, vU.x); gl_FragColor = vec4(vec3(uL), a * .75); }`}),26),this.wake.frustumCulled=!1,this.wake.renderOrder=2,e.add(this.wake),this.time=0}near(e,t,n){return this.V.filter(r=>Math.hypot(r.x-e,r.z-t)<n)}update(e,t,n,r){this.time+=t;let i=this.q.carR,a=this.V,o=e.y-f7(e.x,e.z)<420;for(let t=a.length-1;t>=0;t--)(a[t].dead||Math.hypot(a[t].x-e.x,a[t].z-e.z)>i*1.25)&&(a[t]=a[a.length-1],a.pop());let s=a.length<this.n*.5?10:2;if(o)for(;a.length<this.n&&s-->0;){let t=Math.random()<.06,n=new tD(t?`bus`:`car`);if(!n.spawn(e.x,e.z,a.length<this.n*.4?20:i*.5,i)||a.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<13))continue;let r=Math.random();n.k=t?`bus`:r<.3?`taxi`:r<.38?`van`:r<.72?`car0`:`car1`,n.col=t?[[.62,.05,.05],[.03,.28,.4],[.65,.5,.06]][Math.random()*3|0]:n.k===`taxi`?iS:n.k===`van`?Math.random()<.5?[.75,.62,.1]:[.8,.8,.78]:rS[Math.random()*rS.length|0],n.len=t?12:4.5,n.vmax=[22,18,12,10,8,6.5][n.r.c]||7,n.v=n.vmax*.6,a.push(n)}let c={};for(let e in this.M)c[e]=0;for(let n of a){let i=[21,17,11.5,9.5,7.5,5.8][n.r.c]||6,o=60,s=Math.cos(n.h),l=-Math.sin(n.h),u=(e,t,r)=>{let i=e-n.x,a=t-n.z,c=i*s+a*l;c>0&&c<26&&Math.abs(-i*l+a*s)<r&&(o=Math.min(o,c))};for(let e of a)e!==n&&Math.abs(e.x-n.x)<26&&Math.abs(e.z-n.z)<26&&(Math.cos(e.h-n.h)>.3||e.v>.4&&n.x*7+n.z<e.x*7+e.z)&&u(e.x,e.z,1.9);r&&u(r.x,r.z,1.7);let d=Math.abs(yD(n.hd-n.h)),f=Math.min(i*(d>.3?.5:1),Math.max(0,(o-n.len*.5-4)*.8));if(n.v+=Math.max(-9*t,Math.min(2.6*t,f-n.v)),n.v<.2?(n.stuck=(n.stuck||0)+t,n.stuck>14&&Math.hypot(n.x-e.x,n.z-e.z)>40&&(n.dead=1)):n.stuck=0,!n.step(n.v*t,t)){n.dead=1;continue}n.y=lC(n.x,n.z,n.y+2.5),r&&Math.abs(n.x-r.x)<22&&Math.abs(n.z-r.z)<22&&wC.dyn.push(tw(n.x,n.z,Math.cos(n.h),-Math.sin(n.h),n.len/2-.12,n.k===`bus`?1.2:.88,n.y-.5,n.y+(n.k===`bus`?3:1.45)));let p=n.k!==`bus`&&Math.hypot(n.x-e.x,n.z-e.z,n.y-e.y)>(this.q.low?24:48)?n.k+`L`:n.k,m=this.M[p];c[p]<m.cap&&this.lay(m,c[p]++,n.x,n.z,n.h,n.len*.3,n.col,n.y)}for(let n of this.trams){if(n.stop>0)n.stop-=t;else{let e=n.nos?3.6:8;n.v+=Math.max(-1.6*t,Math.min(1.1*t,e-n.v)),n.t+=n.v*t*n.dir;let r=n.nos?420:560;Math.floor(n.t/r)!==n.ls&&(n.ls!==void 0&&(n.stop=n.nos?8:14,n.v=0),n.ls=Math.floor(n.t/r)),(n.t>n.p.L-20||n.t<20)&&(n.nos?(n.dir=-n.dir,n.t=Math.max(21,Math.min(n.p.L-21,n.t))):n.t=24)}let r=n.p.at(n.t);if(n.x=r[0],n.z=r[1],!(Math.hypot(r[0]-e.x,r[1]-e.z)>1500)){if(n.nos)this.lay(this.M.nos,c.nos++,r[0],r[1],r[2],2.5,null,1e9);else for(let e=0;e<5;e++){let t=n.p.at(n.t+(2-e)*6.2),r=e===0||e===4,i=r?this.M.tramE:this.M.tramM,a=r?`tramE`:`tramM`;c[a]<i.cap&&this.lay(i,c[a]++,t[0],t[1],t[2]+(e===4?Math.PI:0),2.4,null,1e9)}}}let l=0,u=new G;for(let e of this.ferries){let n=Math.min(e.t,e.p.L-e.t);if(e.wait>0)e.wait-=t;else{let r=Math.min(7.5,1+n*.05);e.v=r,e.t+=r*t*e.dir,(e.t<=0||e.t>=e.p.L)&&(e.dir=-e.dir,e.t=Math.max(0,Math.min(e.p.L,e.t)),e.wait=20,e.v=0)}let r=e.p.at(e.t),i=r[2]+(e.dir<0?Math.PI:0);e.h=e.h===null?i:e.h+yD(i-e.h)*Math.min(1,t*.5),e.x=r[0],e.z=r[1],p9(this.M.ferry,c.ferry++,r[0],Math.sin(this.time*.5+e.t*.01)*.12+.2,r[1],e.h);let a=40+(e.v||0)*22;u.makeRotationY(e.h).setPosition(r[0]+Math.cos(e.h)*26,.12,r[1]-Math.sin(e.h)*26).scale(new U(a,1,15+a*.28)),e.wait>0&&u.scale(new U(.001,1,.001)),this.wake.setMatrixAt(l++,u)}this.wake.count=l,this.wake.instanceMatrix.needsUpdate=!0,this.wake.material.uniforms.uTime.value=this.time,this.wake.material.uniforms.uL.value=.05+n*.75;for(let e of this.boats)p9(this.M.boat,c.boat++,e[0]+Math.sin(this.time*.1+e[2])*1.5,Math.sin(this.time*.9+e[0])*.12,e[1],e[2]+Math.sin(this.time*.13+e[2])*.3,1,e[3]);for(let e in this.M)m9(this.M[e],c[e]);let d=0,f=Math.round(e.x/260)*260,p=Math.round(e.z/260)*260;n>.15&&m7(e.x,e.z)<420&&this.G.forEach((t,n)=>{let r=n<40?this.ferries[n%4+(e.x&3)]:null,i=r?r.x:f+(t[0]-.5)*520,a=r?r.z:p+(t[1]-.5)*520,o=r?8+t[2]*16:14+t[2]*40,s=(r?.5:.28)*(t[3]<.5?1:-1),c=this.time*s+t[3]*40,l=r?12+t[1]*12:lC(i,a)+16+t[1]*34;!r&&m7(i,a)>260||p9(this.gulls,d++,i+Math.cos(c)*o,l+Math.sin(this.time*.4+t[0]*30)*3,a+Math.sin(c)*o,-c-(s>0?Math.PI/2:-Math.PI/2),1.5,[t[0],t[1],0])}),m9(this.gulls,d)}lay(e,t,n,r,i,a,o,s){let c=Math.cos(i),l=-Math.sin(i),u=lC(n+c*a,r+l*a,s),d=lC(n-c*a,r-l*a,s),f=(u-d)/(2*a),p=1/Math.hypot(1,f);oO.set(c*p,-c*f*p,-l,n,f*p,p,0,(u+d)/2+.02,l*p,-l*f*p,c,r,0,0,0,1),e.setMatrixAt(t,oO),o&&e.geometry.attributes.iC.setXYZ(t,...o)}},oO=new G,sO={solo:1},cO=e=>Math.atan2(Math.sin(e),Math.cos(e)),lO=class{constructor(e,t,n,r){this.cam=e,this.street=n,this.st=r,this.x=this.z=this.y=0,this.h=0,this.yaw=0,this.pitch=-.08,this.vy=0,this.v=0,this.sta=1,this.ph=0,this.mode=`walk`,this.third=!0,this.keys=new Set,this.on=!1,this.dist=3.6,this.joy=[0,0],this.fly=new U,this.steps=0,this.boost=0,this.vx=this.vz=0,this.cd=3.6,addEventListener(`blur`,()=>this.keys.clear());let i=null,a=(e,t)=>{let n=this.cam.fov/62;this.yaw-=e*.0024*n,this.pitch=Math.max(-1.45,Math.min(1.3,this.pitch-t*.0022*n))};t.addEventListener(`pointerdown`,e=>{if(this.on){if(e.pointerType===`mouse`&&document.pointerLockElement!==t)try{let e=t.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}i=[e.pointerId,e.clientX,e.clientY]}}),addEventListener(`pointermove`,e=>{this.on&&(document.pointerLockElement===t?a(e.movementX,e.movementY):i&&i[0]===e.pointerId&&(a((e.clientX-i[1])*(e.pointerType===`mouse`?1:1.9),(e.clientY-i[2])*(e.pointerType===`mouse`?1:1.9)),i=[e.pointerId,e.clientX,e.clientY]))});let o=e=>{i&&i[0]===e.pointerId&&(i=null)};addEventListener(`pointerup`,o),addEventListener(`pointercancel`,o),t.addEventListener(`wheel`,e=>{this.on&&(this.dist=Math.max(1.6,Math.min(14,this.dist*Math.exp(e.deltaY*.001))))},{passive:!0})}place(e,t,n=0){[this.x,this.z]=tT(e,t,.4),this.y=lC(this.x,this.z),this.yaw=n,this.h=n,this.vy=this.v=this.vx=this.vz=0,this.mode=`walk`}drone(e){if(e){this.mode=`fly`,this.fly.copy(this.cam.position),this.fly.y+=6;for(let e=0;e<60&&bw(this.fly.x,this.fly.z,.5,this.fly.y-.4,.8,sO)>.01;e++)this.fly.y+=2}else this.mode=`walk`}update(e,t){let n=this.keys,r=(n.has(`KeyW`)||n.has(`ArrowUp`)?1:0)-(n.has(`KeyS`)||n.has(`ArrowDown`)?1:0)-this.joy[1],i=(n.has(`KeyD`)||n.has(`ArrowRight`)?1:0)-(n.has(`KeyA`)||n.has(`ArrowLeft`)?1:0)+this.joy[0],a=n.has(`ShiftLeft`)||n.has(`ShiftRight`)||Math.hypot(...this.joy)>.92,o=Math.min(1,Math.hypot(r,i)),s=Math.cos(this.yaw),c=Math.sin(this.yaw);if(!this.on)this.v=0;else if(this.mode===`fly`){let t=(a?120:34)*e,o=Math.cos(this.pitch),l=this.fly,u=l.x,d=l.y,f=l.z,p=(e,t,n)=>Math.max(t+20,Math.min(n-20,e)),m=p(u+(s*o*r+c*i)*t,Z.X0,Z.X1),h=p(f+(-c*o*r+s*i)*t,Z.Z0,Z.Z1);if(l.y+=(Math.sin(this.pitch)*r+(n.has(`Space`)||n.has(`KeyX`)?1:0)-+!!n.has(`KeyZ`))*t,l.y=Math.max(lC(u,f)+1.4,Math.min(1600,l.y)),l.y<d&&bw(u,f,.5,l.y-.4,.8,sO)>.01&&(l.y=d),l.y-lC(u,f)<160){let e={x:u,z:f,y:l.y-.4,air:1,solo:1};eT(e,m-u,h-f,.5,.8),l.x=e.x,l.z=e.z}else l.x=m,l.z=h;l.y=Math.max(lC(l.x,l.z)+1.4,l.y)}else if(this.mode===`ride`){let e=this.ride;this.x=e.x,this.z=e.z,this.y=e.y??lC(e.x,e.z),this.h=e.h??this.h}else if(this.mode===`car`){let t=r>0?9:r<0?-11:0;this.v+=t*e,this.v-=this.v*e*(n.has(`Space`)?3:.35)+Math.sign(this.v)*e*.8,Math.abs(this.v)<.05&&(this.v=0),this.v=Math.max(-7,Math.min(27,this.v));let a=this.h;this.str=(this.str||0)+(i-(this.str||0))*Math.min(1,e*6),this.bump=function(e,t,n){let r=e.v*t,i=Math.max(1,Math.ceil(Math.max(Math.abs(r)/.4,Math.abs(n)/.06))),a=0,o=(t,n,r)=>{let i=0;for(let a of[1.42,0,-1.42])i=Math.max(i,yw(t+Math.cos(r)*a,n-Math.sin(r)*a,.86,e.y,e.y+1.45,e));return i},s=o(e.x,e.z,e.h);for(let t=0;t<i;t++){let t=e.x,c=e.z,l=e.h;e.h+=n/i,e.x+=Math.cos(e.h)*r/i,e.z-=Math.sin(e.h)*r/i;let u=!1;for(let t=0;t<7;t++){let t=.003,n=null,r=0;for(let i of[1.42,0,-1.42]){let a=yw(e.x+Math.cos(e.h)*i,e.z-Math.sin(e.h)*i,.86,e.y,e.y+1.45,e);a>t&&(t=a,n=[fw,pw],r=i)}if(!n){u=!0;break}e.x+=n[0]*t,e.z+=n[1]*t;let i=n[0]*Math.cos(e.h)-n[1]*Math.sin(e.h),o=-n[0]*Math.sin(e.h)-n[1]*Math.cos(e.h);r&&(e.h+=Math.max(-.05,Math.min(.05,o*Math.sign(r)*t*.35))),a=Math.max(a,Math.abs(i))}let d=t=>[e.x+Math.cos(e.h)*t,e.z-Math.sin(e.h)*t];if((u&&a&&Cw(t,c,e.x,e.z,e.y,1.4)||u&&[1.9,-1.9].some(t=>{let[n,r]=d(t);return Tw(n,r,e.y)||Ew(n,r,e.y)})&&![1.9,-1.9].some(n=>Tw(t+Math.cos(l)*n,c-Math.sin(l)*n,e.y)))&&(u=!1),!u&&s>.03){let t=o(e.x,e.z,e.h);if(t<=s+.01){s=t;continue}}if(!u)return e.x=t,e.z=c,e.h=l,e.v*=-.2,1}return a&&(e.v*=Math.max(0,1-a*(.12+t*6))),a}(this,e,-this.str*e*Math.min(1.5,Math.abs(this.v)*.22)*Math.sign(this.v)),this.yaw+=cO(this.h-a),this.yaw+=cO(this.h-this.yaw)*Math.min(1,e*1.2)*Math.min(1,Math.abs(this.v)/6);let o=lC(this.x,this.z,this.y);this.y+=(o-this.y)*Math.min(1,e*14)}else{let t=this.mode===`bike`,l=0;o>.1&&(l=t?a&&this.sta>.02?9:6:a&&this.sta>.02?6.1:2.4),this.boost>0&&(this.boost-=e,l*=1.25),this.sta=a&&o>.1&&!(this.boost>0)?Math.max(0,this.sta-e/(t?22:13)):Math.min(1,this.sta+e/(o>.1?14:7));let u=(s*r+c*i)/(o>1?o:Math.max(1,Math.hypot(r,i)))*l,d=(-c*r+s*i)/Math.max(1,Math.hypot(r,i))*l,f=Math.min(1,e*(t?3.4:11));this.vx+=(u-this.vx)*f,this.vz+=(d-this.vz)*f,this.v=Math.hypot(this.vx,this.vz);{let n=this.x,r=this.z;if(eT(this,this.vx*e,this.vz*e,t?.42:.34,t?1.9:1.7)){let t=1/e,i=(this.x-n)*t,a=(this.z-r)*t;Math.hypot(i,a)<this.v&&(this.vx=i,this.vz=a,this.v=Math.hypot(i,a))}let i=Math.atan2(-this.vz,this.vx);this.v>.4&&(this.h+=cO(i-this.h)*Math.min(1,e*(t?6:12)))}let p=uw(this.x,this.z,this.y);(n.has(`Space`)||this.jp>0)&&this.y-p<.06&&!t&&(this.vy=4.4,this.jp=0),this.jp-=e,this.vy-=12*e,this.y+=this.vy*e,this.y<=p+(this.vy<=0&&this.y-p<.35?.35:0)&&(this.y=p>this.y+.06?Math.min(p,this.y+Math.max(.06,e*5)):p,this.vy=0);let m=this.ph;this.ph+=this.v*e*(this.v>4?2.7:3.9),!t&&Math.floor(m/Math.PI)!==Math.floor(this.ph/Math.PI)&&this.steps++}this.camera(e)}camera(e){let t=this.cam;if(this.mode===`fly`)t.position.copy(this.fly);else{let n=this.y+(this.mode===`car`?1.5:this.mode===`bike`?1.75:this.mode===`ride`?3.4+(this.ride.big||0):1.62),r=this.third||this.mode!==`walk`,i=Math.cos(this.pitch),a=Math.cos(this.yaw)*i,o=Math.sin(this.pitch),s=-Math.sin(this.yaw)*i;if(!r)t.position.set(this.x+a*.08,n+Math.sin(this.ph*2)*.018*Math.min(1,this.v),this.z+s*.08);else{let r=this.mode===`car`?6.5+this.dist*.3:this.mode===`ride`?this.ride.big?60:15:this.dist,i=this.mode===`walk`?.42:0,c=this.x+Math.sin(this.yaw)*i,l=this.z+Math.cos(this.yaw)*i,u=r,d=c,f=l;for(let e=.3;e<=r;e+=.3){let t=c-a*e,r=n+.1-o*e,i=l-s*e;if(r<lC(t,i,this.y+1)+.25){u=e-.3;break}if(Cw(d,f,t,i,r-.15,.3,!0)){u=e-.45;break}d=t,f=i}u=Math.max(.35,u),this.cd+=(u-this.cd)*(u<this.cd?1:Math.min(1,e*4)),t.position.set(c-a*this.cd,n+.1-o*this.cd,l-s*this.cd)}}t.rotation.set(this.pitch,this.yaw-Math.PI/2,0,`YXZ`)}},uO=class{constructor(){this.on=localStorage.getItem(`ct_mute`)!==`1`}init(){if(this.c){this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.m=t.createGain(),this.m.gain.value=this.on?.8:0;let n=t.createDynamicsCompressor();this.m.connect(n),n.connect(t.destination);let r=t.createBuffer(1,t.sampleRate*4,t.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++)a=a*.985+(Math.random()*2-1)*.15,i[e]=a;this.nb=r;let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;this.wb=o;let c=(e,n,r,i=.5)=>{let a=t.createBufferSource();a.buffer=e,a.loop=!0;let o=t.createBiquadFilter();o.type=n,o.frequency.value=r,o.Q.value=i;let s=t.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.m),a.start(0,Math.random()*2),[s,o,a]};this.city=c(r,`lowpass`,320),this.sea=c(o,`bandpass`,520,.4),this.rain=c(o,`highpass`,2600),this.eng=c(r,`lowpass`,160,3),this.tn=0}mute(){return this.on=!this.on,localStorage.setItem(`ct_mute`,this.on?`0`:`1`),this.m&&(this.m.gain.value=this.on?.8:0),this.on}tone(e,t,n=`sine`,r=.1,i=0,a=e){if(!this.c)return;let o=this.c,s=o.createOscillator(),c=o.createGain(),l=o.currentTime+i;s.type=n,s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(r,l+.012),c.gain.exponentialRampToValueAtTime(4e-4,l+t),s.connect(c).connect(this.m),s.start(l),s.stop(l+t+.02)}hit(e,t,n){if(!this.c)return;let r=this.c,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain();i.buffer=this.wb,a.type=`bandpass`,a.frequency.value=e,o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(4e-4,r.currentTime+t),i.connect(a).connect(o).connect(this.m),i.start(0,Math.random()),i.stop(r.currentTime+t)}step(e){this.hit(e?900+Math.random()*500:350,.07,.1)}click(){this.tone(700,.05,`triangle`,.05)}ping(){this.tone(880,.5,`sine`,.12,0,1320),this.tone(1320,.6,`sine`,.06,.18)}bad(){this.tone(220,.2,`square`,.05,0,150)}win(){[523,659,784,1047].forEach((e,t)=>this.tone(e,.35,`triangle`,.11,t*.09))}giggle(e=1){for(let t=0;t<5;t++)this.tone(620+Math.random()*240,.085,`triangle`,.07*e,t*.1,520)}gull(){let e=1500+Math.random()*500;for(let t=0;t<3+Math.random()*3;t++)this.tone(e,.22,`sawtooth`,.012,t*.26,e*.62)}horn(e=1){for(let t of[98,147,196])this.tone(t,1.9,`sawtooth`,.035*e,0,t*.99)}bell(e=1){for(let t=0;t<3;t++)this.tone(1850,.5,`sine`,.05*e,t*.22),this.tone(2790,.3,`sine`,.025*e,t*.22)}meow(){this.tone(520,.42,`triangle`,.05,0,760),this.tone(760,.3,`triangle`,.04,.3,430)}amb(e,{sea:t,rain:n,car:r,cityV:i}){if(!this.c)return;let a=(t,n)=>{t[0].gain.value+=(n-t[0].gain.value)*Math.min(1,e*2)};a(this.city,.16*i),a(this.sea,t*(.045+.02*Math.sin(this.c.currentTime*.8))),a(this.rain,n*.07),a(this.eng,r>0?.5:0),this.eng[1].frequency.value=90+r*14,this.tn-=e,this.tn<0&&(this.tn=3+Math.random()*9,t>.25&&Math.random()<.75&&this.gull(),t>.4&&Math.random()<.13&&this.horn(.6))}},dO=localStorage.getItem(`ct_lang`)||(/^zh/i.test(navigator.language)?`zh`:`en`),fO=e=>{dO=e,localStorage.setItem(`ct_lang`,e)},pO={title:[`城市猎手`,`City Hunter`],sub:[`伊斯坦布尔 · 真实尺度的捉迷藏`,`Istanbul · hide and seek at true scale`],loading:[`正在铺开这座城市`,`Laying out the city`],hunt:[`狩猎`,`Hunt`],party:[`好友热座`,`Pass & play`],free:[`自由漫游`,`Free roam`],hunt_p:[`电脑躲进真实街区，读线索、听动静，在时限内找齐。`,`Computer players hide in real streets. Read clues, listen, find them all in time.`],party_p:[`轮流飞到藏身处写下线索，再把键盘交给寻找者。`,`Take turns flying to a hiding place and writing a clue, then hand over the keyboard.`],free_p:[`没有时限。走路、骑车、开车、坐电车和渡轮，或放飞无人机。`,`No timer. Walk, cycle, drive, ride trams and ferries, or launch the drone.`],where:[`街区`,`District`],diff:[`难度`,`Difficulty`],easy:[`轻松`,`Easy`],normal:[`标准`,`Normal`],hard:[`老手`,`Hard`],time:[`时间`,`Time of day`],rain:[`下雨`,`Rain`],qual:[`画质`,`Graphics`],q_low:[`流畅`,`Smooth`],q_mid:[`均衡`,`Balanced`],q_high:[`精细`,`Detailed`],start:[`出发`,`Start`],hiders:[`躲藏者人数`,`Hiders`],career:[`生涯`,`Career`],career_l:(e,t,n)=>[`抓到 ${e} 人 · ${t} 局 · 最高 ${n}`,`${e} caught · ${t} rounds · best ${n}`],reload:[`换画质会重新加载`,`Changing graphics reloads the page`],help:[`操作`,`Controls`],k_move:[`移动`,`Move`],k_look:[`转视角（点击画面锁定鼠标）`,`Look (click to capture mouse)`],k_run:[`奔跑`,`Run`],k_jump:[`跳`,`Jump`],k_e:[`抓人 / 问路 / 上下车船`,`Catch / ask / board`],k_f:[`开走路边的车`,`Drive a parked car`],k_b:[`共享单车`,`Bike share`],k_m:[`地图与出租车`,`Map and taxi`],k_r:[`雷达`,`Radar`],k_h:[`买一条线索`,`Buy a clue`],k_v:[`第一/第三人称`,`First/third person`],k_l:[`手电`,`Torch`],k_t:[`按住望远`,`Hold to zoom`],k_g:[`无人机（自由漫游）`,`Drone (free roam)`],k_c:[`线索面板`,`Clue panel`],k_n:[`静音`,`Mute`],k_esc:[`暂停`,`Pause`],credits:[`里拉`,`lira`],left:[`剩余`,`left`],found:[`找到`,`found`],clues:[`线索`,`Clues`],bounty:[`悬赏`,`Bounty`],caught:[`已抓到`,`Caught`],resume:[`继续`,`Resume`],quit:[`回到主菜单`,`Back to menu`],again:[`再来一局`,`Play again`],paused:[`暂停`,`Paused`],go:e=>[`${e} 个人已经藏好，搜索圈画在地图上`,`${e} people are hidden. The search circle is on your map`],free_go:[`慢慢逛。M 看地图，G 放无人机`,`Take your time. M for the map, G for the drone`],poor:e=>[`钱不够，需要 ${e}`,`Not enough lira, you need ${e}`],cap:(e,t)=>[`抓到 ${e}，得 ${t}`,`Caught ${e}, +${t}`],flee:e=>[`${e} 被惊动，跑了！`,`${e} spotted you and ran!`],giggle:[`附近有人在偷笑`,`Someone nearby is giggling`],radar_n:e=>[`雷达扫到 ${e} 个信号`,`Radar found ${e} signal${e>1?`s`:``}`],radar_0:e=>[`附近没有信号，最近的在${e}`,`Nothing close. The nearest is to the ${e}`],hint_b:[`新线索已写进面板`,`A new clue was added to the panel`],hint_0:[`没有更多线索可买了`,`No more clues to buy`],out:[`你离开了搜索圈`,`You left the search circle`],t30:[`只剩 60 秒`,`60 seconds left`],bike_on:[`骑上单车`,`On the bike`],bike_off:[`还车`,`Bike returned`],car_no:[`附近没有能开的车`,`No car close enough`],taxi_t:(e,t)=>[`打车到这里 · ${t}`,`Taxi here · ${t}`],taxi_bad:[`车开不到这里`,`A taxi cannot reach that spot`],taxi_go:[`出租车到了`,`You have arrived`],ride_t:[`上电车了，E 下车`,`On the tram. E to get off`],ride_f:[`登船了，靠岸时按 E 下船`,`On board. Press E at the pier to get off`],ferry_no:[`靠岸才能下船`,`You can only get off at a pier`],p_catch:e=>[`<kbd>E</kbd> 抓住 ${e}`,`<kbd>E</kbd> Catch ${e}`],p_ask:[`<kbd>E</kbd> 问问路人`,`<kbd>E</kbd> Ask`],p_tram:[`<kbd>E</kbd> 上电车`,`<kbd>E</kbd> Board tram`],p_ferry:[`<kbd>E</kbd> 登上渡轮`,`<kbd>E</kbd> Board ferry`],p_car:[`<kbd>F</kbd> 开车`,`<kbd>F</kbd> Drive`],p_off:[`<kbd>E</kbd> 下车`,`<kbd>E</kbd> Get off`],p_hide:[`<kbd>E</kbd> 藏在这里`,`<kbd>E</kbd> Hide here`],p_cat:[`<kbd>E</kbd> 摸猫`,`<kbd>E</kbd> Pet the cat`],cat:[`喵。心情好了，体力回满`,`Meow. Your stamina is back`],ask_y:e=>[`“刚才有人鬼鬼祟祟往${e}去了。”`,`“Someone sneaky went ${e} just now.”`],ask_n:[[`“没注意，喝杯茶再找吧。”`,`“没看见，往人少的地方找找？”`,`“这一带巷子多，慢慢来。”`],[`“Didn’t notice. Have a tea first.”`,`“No. Try somewhere quieter?”`,`“Lots of alleys here. Take your time.”`]],loot_c:e=>[`捡到纳扎尔护身符，+${e}`,`Found a nazar charm, +${e}`],loot_e:[`一杯红茶，跑得更快了`,`A glass of tea. You run faster`],loot_r:[`下一次雷达免费`,`Your next radar is free`],end_w:[`全部找到`,`Everyone found`],end_l:[`时间到`,`Time’s up`],score:[`得分`,`Score`],tbonus:[`时间奖励`,`Time bonus`],th:[[`躲藏者`,`悬赏`,`结果`],[`Hider`,`Bounty`,`Result`]],safe:[`没被找到`,`Not found`],hide_t:e=>[`${e}：飞到藏身处按 E`,`${e}: fly to a hiding place, press E`],hide_s:[`其他人转过身去`,`Everyone else, look away`],hide_bad:[`这里藏不了：要在搜索圈内的地面上`,`You can’t hide here. Pick open ground inside the circle`],clue_h:[`写下线索`,`Write your clue`],clue_p:[`说说你听到、闻到、看到什么。不能写地名、方位和数字。`,`Say what you hear, smell or see. No place names, directions or numbers.`],clue_bad:[`线索里有地名、方位或数字，改一下`,`Your clue has a place name, direction or number. Please change it`],clue_short:[`再多写几个字`,`Write a little more`],done:[`藏好了`,`I’m hidden`],pass:[`把键盘交给寻找者`,`Hand the keyboard to the seeker`],player:e=>[`玩家${e}`,`Player ${e}`],back:[`重选`,`Pick again`],touch_e:[`互动`,`Act`],touch_r:[`雷达`,`Radar`],touch_m:[`地图`,`Map`],touch_b:[`单车`,`Bike`],touch_f:[`车`,`Car`],err:[`加载失败，请刷新重试`,`Loading failed. Please refresh`],webgl:[`这个浏览器不支持 WebGL2，换用新版 Chrome、Edge、Safari 或 Firefox`,`This browser has no WebGL2. Try a current Chrome, Edge, Safari or Firefox`],cred:[`署名与许可`,`Credits & licences`],data:[`地图数据：Overture Maps、OpenStreetMap、Copernicus DEM、Sentinel-2`,`Map data: Overture Maps, OpenStreetMap, Copernicus DEM, Sentinel-2`]},Q=(e,...t)=>{let n=pO[e];return typeof n==`function`&&(n=n(...t)),n?n[dO===`zh`?0:1]:e},mO=(e,t)=>{let n=Math.round(Math.atan2(e,-t)/(Math.PI/4)+8)%8;return(dO===`zh`?[`北边`,`东北边`,`东边`,`东南边`,`南边`,`西南边`,`西边`,`西北边`]:[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`])[n]},hO=[{id:`sultan`,n:[`苏丹艾哈迈德`,`Sultanahmet`],p:[28.97755,41.00705],to:[28.9797,41.0085],d:[`蓝色清真寺与圣索菲亚之间的老城心脏`,`The old city between the Blue Mosque and Hagia Sophia`]},{id:`galata`,n:[`加拉塔`,`Galata`],p:[28.97434,41.0272],to:[28.97416,41.02563],d:[`石塔脚下的陡坡、乐器行与台阶巷`,`Steep lanes, music shops and stairs under the tower`]},{id:`istiklal`,n:[`独立大街`,`İstiklal`],p:[28.98325,41.0359],to:[28.97877,41.0341],d:[`怀旧电车穿过的步行大街`,`The pedestrian avenue with the nostalgic tram`]},{id:`eminonu`,n:[`艾米诺努`,`Eminönü`],p:[28.9715,41.0172],to:[28.9725,41.02],d:[`码头、香料市场与钓鱼人的加拉塔桥`,`Piers, the spice market and the anglers of Galata Bridge`]},{id:`suley`,n:[`苏莱曼尼耶`,`Süleymaniye`],p:[28.966,41.0147],to:[28.964,41.016],d:[`山顶大清真寺与大巴扎周边的作坊街`,`Hilltop mosque and the workshop streets by the Grand Bazaar`]},{id:`balat`,n:[`巴拉特`,`Balat`],p:[28.94917,41.03111],to:[28.948,41.0322],d:[`金角湾边的彩色老屋`,`Coloured old houses by the Golden Horn`]},{id:`ortakoy`,n:[`奥塔科伊`,`Ortaköy`],p:[29.0262,41.0474],to:[29.0345,41.0452],d:[`大桥下的海边广场`,`The waterfront square below the bridge`]},{id:`uskudar`,n:[`于斯屈达尔`,`Üsküdar`],p:[29.0152,41.0264],to:[29.0041,41.0211],d:[`亚洲岸，隔海看少女塔`,`The Asian shore, facing the Maiden’s Tower`]},{id:`kadikoy`,n:[`卡德柯伊`,`Kadıköy`],p:[29.0253,40.9905],to:[29.028,40.9885],d:[`市场街、公牛像与唱片店`,`Market streets, the bull statue and record shops`]}],gO=e=>e[dO===`zh`?0:1],_O={sea:[148,178,184],land:[236,230,217],park:`#cbd5b0`,road:`#fffdf6`,main:`#f3d9a0`,walk:`#f7ece0`,rail:`#a8433a`,bld:`#d8cdb9`,mosque:`#c9a765`,ink:`#2b2a28`},vO,yO=4,bO=e=>{let t=0,n=0,r=[];for(let i=0;i<e.length;i+=2)t+=e[i],n+=e[i+1],r.push(t/10,n/10);return r},xO=[[`圣索菲亚`,`Hagia Sophia`,28.98,41.0085],[`蓝色清真寺`,`Blue Mosque`,28.9768,41.0054],[`托普卡帕宫`,`Topkapı Palace`,28.9839,41.0123],[`大巴扎`,`Grand Bazaar`,28.968,41.0106],[`加拉塔塔`,`Galata Tower`,28.9742,41.0256],[`加拉塔桥`,`Galata Bridge`,28.9732,41.0201],[`苏莱曼尼耶`,`Süleymaniye`,28.964,41.016],[`塔克西姆`,`Taksim`,28.985,41.037],[`少女塔`,`Maiden’s Tower`,29.0041,41.0211],[`多尔玛巴赫切宫`,`Dolmabahçe Palace`,29.0003,41.0391],[`海达尔帕夏车站`,`Haydarpaşa`,29.0188,40.9962],[`七月十五日大桥`,`15 July Bridge`,29.0341,41.0453],[`卡德柯伊`,`Kadıköy`,29.026,40.9905],[`于斯屈达尔`,`Üsküdar`,29.016,41.027],[`巴拉特`,`Balat`,28.948,41.031],[`耶尼卡皮`,`Yenikapı`,28.951,41.005],[`贝西克塔什`,`Beşiktaş`,29.0065,41.0425]];function SO(e,t,n,r,i,a,o){vO||function(){let e=Z,t=vO=document.createElement(`canvas`);t.width=e.sw,t.height=e.sh;let n=t.getContext(`2d`),r=n.createImageData(e.sw,e.sh);for(let t=0;t<e.sdf.length;t++){let n=e.sdf[t],i=Math.max(0,Math.min(1,(n-124)/8)),a=n<124?Math.max(0,1-(124-n)/70)*12:0;for(let e=0;e<3;e++)r.data[t*4+e]=(_O.sea[e]+a)*(1-i)+_O.land[e]*i;r.data[t*4+3]=255}n.putImageData(r,0,0),n.setTransform(1/yO,0,0,1/yO,-e.X0/yO,-e.Z0/yO);let i=e=>{for(let t=0;t<e.length;t+=2)t?n.lineTo(e[t],e[t+1]):n.moveTo(e[0],e[1])};n.fillStyle=_O.park;for(let t of e.groundRaw.areas)if(t[0]<=3){n.beginPath();for(let e of t.slice(1))i(bO(e));n.fill(`evenodd`)}n.lineCap=n.lineJoin=`round`;for(let[t,r,a]of[[e=>e.c>=4&&e.c<=8,_O.road,1],[e=>e.c===3,_O.road,1.3],[e=>e.c<=2,_O.main,1.3]]){n.strokeStyle=r;for(let r of e.roads)t(r)&&(n.lineWidth=Math.max(4,r.w*a),n.beginPath(),i(r.p),n.stroke())}n.strokeStyle=_O.rail,n.lineWidth=5;for(let t of e.rails)t.c===0&&(n.beginPath(),i(t.p),n.stroke())}();let s=Z;e.setTransform(1,0,0,1,0,0),e.fillStyle=`rgb(${_O.sea})`,e.fillRect(0,0,t,n);let c=e=>(e-r)*a+t/2,l=e=>(e-i)*a+n/2;e.imageSmoothingEnabled=!0,e.drawImage(vO,c(s.X0),l(s.Z0),vO.width*yO*a,vO.height*yO*a);let u=o.dpr||1;if(a>.38*u){let o=Math.hypot(t,n)/2/a;if(e.save(),e.setTransform(a,0,0,a,t/2-r*a,n/2-i*a),o<1900){e.lineCap=`round`;for(let t of[0,1])for(let n of w9(r,i,o)){let r=n.r.c;t===+(r<=3)&&(e.strokeStyle=r<=2?_O.main:r===8||r===9?_O.walk:_O.road,e.lineWidth=Math.max(1.2/a,r===9?1.5:r===10?2:n.r.w),e.setLineDash(r===10?[1,1]:[]),e.beginPath(),e.moveTo(n.ax,n.az),e.lineTo(n.bx,n.bz),e.stroke())}e.setLineDash([]);for(let t of b7(r,i,o)){e.fillStyle=t.cls===12?_O.mosque:_O.bld,e.beginPath();for(let n of t.r){for(let t=0;t<n.length;t+=2)t?e.lineTo(n[t],n[t+1]):e.moveTo(n[0],n[1]);e.closePath()}e.fill(`evenodd`)}e.strokeStyle=_O.rail,e.lineWidth=Math.max(1.2,1.4/a);for(let t of s.rails)if(t.c===0&&Math.abs(t.p[0]-r)<2500&&Math.abs(t.p[1]-i)<2500){e.beginPath();for(let n=0;n<t.p.length;n+=2)n?e.lineTo(t.p[n],t.p[n+1]):e.moveTo(t.p[0],t.p[1]);e.stroke()}}e.restore()}if(o.zone&&(e.beginPath(),e.rect(0,0,t,n),e.moveTo(c(o.zone.x)+o.zone.r*a,l(o.zone.z)),e.arc(c(o.zone.x),l(o.zone.z),o.zone.r*a,0,7,!0),e.fillStyle=`rgba(43,42,40,.20)`,e.fill(),e.beginPath(),e.arc(c(o.zone.x),l(o.zone.z),o.zone.r*a,0,7),e.strokeStyle=`#b3282d`,e.lineWidth=2*u,e.stroke()),o.labels){let d=[],f=(e,t,n,r,i)=>{let a=Math.max(1,Math.ceil(n/i/1.4)),o=[];for(let s=0;s<=a;s++)o.push([e+Math.cos(r)*n*(s/a-.5),t+Math.sin(r)*n*(s/a-.5),i*.8]);return o.some(e=>d.some(t=>Math.hypot(t[0]-e[0],t[1]-e[1])<t[2]+e[2]))?!0:(d.push(...o),!1)};e.textAlign=`center`,e.font=`600 ${12.5*u}px ${o.font}`;for(let r of xO){let[i,a]=h7(r[2],r[3]),o=c(i),s=l(a);if(o<0||s<0||o>t||s>n)continue;let d=dO===`zh`?r[0]:r[1];f(o,s-4*u,e.measureText(d).width,0,14*u)||(e.strokeStyle=`rgba(247,242,230,.92)`,e.lineWidth=3.5*u,e.lineJoin=`round`,e.strokeText(d,o,s),e.fillStyle=_O.ink,e.fillText(d,o,s))}if(a>.5*u){e.font=`${10.5*u}px ${o.font}`;let d=new Set;for(let o of w9(r,i,Math.min(1200,t/2/a)).sort((e,t)=>e.r.c-t.r.c||t.r.len-e.r.len)){let r=s.names[o.r.n];if(!r||d.has(r)||o.L<25||o.r.c>8)continue;let i=c((o.ax+o.bx)/2),a=l((o.az+o.bz)/2);if(i<20||a<20||i>t-20||a>n-20)continue;let p=Math.atan2(o.bz-o.az,o.bx-o.ax);Math.abs(p)>Math.PI/2&&(p+=Math.PI),f(i,a,e.measureText(r).width,p,12*u)||(d.add(r),e.save(),e.translate(i,a),e.rotate(p),e.strokeStyle=`rgba(255,253,246,.9)`,e.lineWidth=3*u,e.strokeText(r,0,3.5*u),e.fillStyle=`#6a6155`,e.fillText(r,0,3.5*u),e.restore())}}}for(let t of o.marks||[]){let n=c(t.x),r=l(t.z);e.beginPath(),e.arc(n,r,(t.r||4)*u,0,7),e.fillStyle=t.c,e.fill(),e.lineWidth=1.5*u,e.strokeStyle=`#fffaf0`,e.stroke(),t.ring&&(e.beginPath(),e.arc(n,r,t.ring*u,0,7),e.strokeStyle=t.c,e.stroke())}if(o.me){let t=c(o.me.x),n=l(o.me.z);e.save(),e.translate(t,n),e.rotate(-o.me.yaw);let r=e.createRadialGradient(0,0,0,0,0,46*u);r.addColorStop(0,`rgba(18,84,96,.42)`),r.addColorStop(1,`rgba(18,84,96,0)`),e.fillStyle=r,e.beginPath(),e.moveTo(0,0),e.arc(0,0,46*u,-.55,.55),e.fill(),e.fillStyle=`#125460`,e.strokeStyle=`#fffaf0`,e.lineWidth=2*u,e.beginPath(),e.moveTo(9*u,0),e.lineTo(-6*u,6*u),e.lineTo(-3*u,0),e.lineTo(-6*u,-6*u),e.closePath(),e.stroke(),e.fill(),e.restore()}}var $=e=>document.getElementById(e),CO=(e,t=Math.random)=>e[Math.floor(t()*e.length)],wO={easy:{r:240,n:3,cr:160,hint:4,time:480,sp:3.9,flee:.35},normal:{r:360,n:4,cr:110,hint:3,time:780,sp:4.5,flee:.7},hard:{r:520,n:5,cr:70,hint:2,time:1080,sp:5.1,flee:1}},TO={radar:12,bike:8,taxi:15,tram:6,ferry:8,hint:10,base:50},EO=[[`泽内普`,`Zeynep`],[`艾米尔`,`Emir`],[`德芙内`,`Defne`],[`凯雷姆`,`Kerem`],[`艾丽芙`,`Elif`],[`布拉克`,`Burak`],[`阿斯雅`,`Asya`],[`杰姆`,`Cem`],[`内赫尔`,`Nehir`],[`奥祖尔`,`Özgür`]],ek=[[.62,.04,.06],[.02,.36,.42],[.85,.5,.04],[.35,.1,.42],[.1,.42,.16]],tk=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t),a=Math.ceil(i/.6);for(let i=1;i<=a;i++)if(C9(e+(n-e)*i/a,t+(r-t)*i/a,0))return!1;return!0},nk=(e,t)=>{let n=0;for(let r=0;r<12;r++){let i=r/12*6.283;for(let r=1.5;r<=9;r+=1.5)if(C9(e+Math.cos(i)*r,t+Math.sin(i)*r,0)){n+=1-r/14;break}}return n/12};function rk(e,t,n,r,i,a=[],o=60){let s=[],c=w9(e,t,n).filter(e=>e.r.c>=3&&e.L>1.5&&!(e.r.f&1));if(!c.length)return[];for(let l=0;l<900&&s.length<r*9;l++){let r=CO(c,i),l=i(),u=r.ax+(r.bx-r.ax)*l,d=r.az+(r.bz-r.az)*l;if(Math.hypot(u-e,d-t)>n*.96)continue;let f=i()<.5?1:-1,p=r.r.w/2*(r.r.c>5?.8:1.2)+i()*i()*13,m=u-(r.bz-r.az)/r.L*f*p,h=d+(r.bx-r.ax)/r.L*f*p;if(Math.hypot(m-e,h-t)>n||m7(m,h)<2||C9(m,h,.55)||bw(m,h,.5)>.01||!rT(u,d,m,h)||a.some(e=>Math.hypot(e.x-m,e.z-h)<o))continue;let g=nk(m,h)+(p>r.r.w/2+2?.08:0);g<.16||s.push({x:m,z:h,ax:u,az:d,e:g,y:lC(m,h)})}s.sort((e,t)=>t.e-e.e);let l=[];for(let e of s){if(l.length>=r)break;wC.street.at(e.x,e.z),bw(e.x,e.z,.4)<.02&&l.every(t=>Math.hypot(t.x-e.x,t.z-e.z)>o)&&l.push(e)}return l}var ik=(e,t,n)=>{let r=1e9;for(let i=0;i<e.length;i+=2){let a=(i+2)%e.length,o=e[a]-e[i],s=e[a+1]-e[i+1],c=Math.max(0,Math.min(1,((t-e[i])*o+(n-e[i+1])*s)/(o*o+s*s||1)));r=Math.min(r,Math.hypot(t-e[i]-o*c,n-e[i+1]-s*c))}return r};function ak(e,t){let n=Z,r=[],i=(e,t,n)=>r.push([e,dO===`zh`?t:n]),a={},o=n.places;for(let n=0;n<o.n;n++){let r=o.x[n]*.2-e,i=o.z[n]*.2-t;r*r+i*i<2500&&(a[o.c[n]]=(a[o.c[n]]||0)+1)}let s={1:[`有人在烤肉，油滴在炭上滋滋响`,`Meat is grilling and fat hisses on the coals`],2:[`小茶匙一直在敲玻璃杯`,`Little spoons keep clinking in tea glasses`],3:[`空气里全是黄油和糖浆的味道`,`The air smells of butter and syrup`],4:[`隔壁有人在试音箱`,`Someone next door is testing speakers`],5:[`拖着行李箱的人不停经过`,`People keep rolling suitcases past`],6:[`我看得见细细的尖塔`,`I can see a slender minaret`],7:[`附近有十字架和老钟`,`There is a cross and an old bell nearby`],8:[`橱窗里站着一排假人`,`A row of mannequins stands in the window`],9:[`一柜子金子晃得我睁不开眼`,`A case full of gold is dazzling me`],10:[`有人在翻旧书，也有人在试琴`,`Someone leafs through old books, someone tries an instrument`],11:[`旁边的人都在看画、说话很轻`,`People here look at pictures and speak softly`],12:[`这里的石头比我爷爷的爷爷还老`,`The stones here are older than my great-great-grandfather`],13:[`铃一响，孩子们就吵起来`,`When a bell rings, children get loud`],14:[`有个绿色十字在闪`,`A green cross is blinking`],15:[`一桶桶鲜花摆在路边`,`Buckets of fresh flowers line the pavement`],16:[`老板在喊今天的番茄好`,`A grocer is praising the tomatoes`],17:[`剃刀和古龙水的味道飘出来`,`I smell razors and cologne`],18:[`满地是螺丝、铁管和火花`,`Screws, pipes and sparks everywhere`],19:[`能听见杠铃落地`,`I hear barbells dropping`],21:[`隔壁笼子里的鸟很吵`,`Caged birds next door are noisy`],22:[`我闻到刚剪过的草`,`I smell cut grass`]};for(let e in a)s[e]&&i(e==1||e==2||e==20?1+a[e]*.04:2.2+a[e]*.08,...s[e]);(a[1]||0)+(a[2]||0)>14&&i(2.6,`到处是吃饭喝茶的人，我快被香味淹没了`,`People eat and drink all around me, I am drowning in good smells`);let c=m7(e,t);c<40?i(3.2,`浪在拍石头，海鸥盯着我`,`Waves slap the stone and a gull is staring at me`):c<160?i(2,`风里有盐味，偶尔有汽笛`,`The wind tastes of salt, and sometimes a horn sounds`):c>700&&i(.8,`这里闻不到海`,`You cannot smell the sea from here`);let l=1e9;for(let r of n.rails)if(r.c===0&&!r.b)for(let n=0;n<r.p.length;n+=2)l=Math.min(l,Math.hypot(r.p[n]-e,r.p[n+1]-t));l<45&&i(3,`地面每隔一阵就轻轻震，还有叮当声`,`The ground trembles now and then, with a ding-ding`);let u=E9(e,t,40);if(u){let e=u.r.c;e<=2&&i(1.8,`车流一直没停过`,`Traffic never stops here`),e===8&&i(1.8,`脚步声很多，却没有汽车`,`Lots of footsteps but no cars`),e===10&&i(3,`旁边是一段台阶，上去要喘`,`There are steps beside me, and they are tiring`),u.r.f&2&&i(1.4,`脚下的石块硌脚`,`The stones under my feet are lumpy`),(e===5||e===7)&&i(1,`这是条安静的小路，没什么车`,`This is a quiet lane with hardly any cars`),u.r.w<4?i(1.3,`路窄得两个人并排都嫌挤`,`The way is so narrow that two people can barely walk side by side`):u.r.w>11&&i(1.3,`面前的路很宽`,`The street in front of me is wide`),u.d>9&&i(1.6,`我离路有一小段距离`,`I am a little way off the road`)}w9(e,t,26).some(n=>n.r.c===10&&Math.hypot(n.ax-e,n.az-t)<26)&&i(2.4,`拐角就有石阶`,`There are stone steps round the corner`);let d=Math.max(Math.abs(f7(e+12,t)-f7(e-12,t)),Math.abs(f7(e,t+12)-f7(e,t-12)));d>3.4?i(2.2,`这坡陡得站不稳`,`It is so steep I can hardly stand`):d<.4&&i(.9,`地面很平`,`The ground is flat`);let f=f7(e,t);f>55?i(1.5,`我在高处，风很大`,`I am up high and it is windy`):f<5&&i(1.3,`我几乎和水面一样低`,`I am almost level with the water`);let p=1e9;for(let r of n.mosques)p=Math.min(p,Math.hypot(r.x-e,r.z-t));p<90?i(2,`清真寺就在几步外`,`A mosque is only steps away`):p<220?i(1.1,`走两三分钟就有一座清真寺`,`A mosque is two or three minutes on foot`):i(1.2,`要走好一阵才有清真寺`,`The nearest mosque is quite a walk`);let m=0,h=n.trees;for(let n=0;n<h.n;n++){let r=h.x[n]*.2-e,i=h.z[n]*.2-t;r*r+i*i<200&&m++}m>5?i(2.2,`树影盖住了我`,`Tree shade covers me`):m&&i(1.2,`身边有一棵树`,`There is a tree next to me`);let g=0,_=0,v=null,y=5;for(let n of b7(e,t,14)){g+=n.fl,_++;let r=ik(n.r[0],e,t);r<y&&(y=r,v=n.wc)}if(_&&g/_>6?i(1.4,`两边的楼高得挡住天`,`The buildings are so tall they hide the sky`):_&&g/_<2.4&&i(1.4,`旁边的房子矮矮的`,`The houses beside me are low`),v){let[e,t,n]=v;e>t*1.35&&e>120?i(1.9,`我靠着一面红墙`,`I am leaning on a red wall`):n>e*1.06?i(1.9,`我靠着一面发蓝的墙`,`I am leaning on a bluish wall`):t>e*1.03?i(1.9,`我靠着一面发绿的墙`,`I am leaning on a greenish wall`):e>210&&n<e*.8&&i(1.5,`身后是一面黄墙`,`There is a yellow wall behind me`)}return r.sort((e,t)=>t[0]-e[0])}var ok=/[0-9０-９一二三四五六七八九十]号|\d|[东南西北]边|[东西南北][面侧]|\b(north|south|east|west)\b/i,sk=class{constructor(e){Object.assign(this,e),this.phase=`menu`,this.H=[],this.cfg={mode:`hunt`,dist:`sultan`,diff:`normal`,np:2,hour:+(localStorage.getItem(`ct_hour`)||17),rain:!1,...JSON.parse(localStorage.getItem(`ct_cfg`)||`{}`)},this.car=JSON.parse(localStorage.getItem(`ct_career2`)||`{"c":0,"g":0,"b":0}`),this.me=mD(vD(20261225)),this.me.kind=0,this.me.top=[.6,.1,.06],this.me.pant=[.03,.045,.09],this.me.hair=[.035,.022,.015],this.me.skin=[.62,.42,.3],this.credits=0,this.tm=0,this.mmT=0,this.ui();let t=new l9().set(733066,{rough:.15,glow:.5});t.cyl(0,0,0,.24,.24,.05,22,Math.PI/2),t.set(0xffffff,{rough:.2,glow:.5}),t.cyl(0,0,0,.15,.15,.062,20,Math.PI/2),t.set(3842268,{glow:.6}),t.cyl(0,0,0,.105,.105,.07,18,Math.PI/2),t.set(328965),t.cyl(0,0,0,.05,.05,.078,14,Math.PI/2);let n=u9();this.nazar=d9(t.build(),n,24),this.scene.add(this.nazar),this.loot=[];let r=new l9;r.set(657930,{rough:.9});for(let e of[-.52,.52])r.add(new gg(.33,.022,6,24).translate(e,.34,0));r.set(1740634,{rough:.3});let i=(e,t,n,i,a=.02)=>r.cyl((e+n)/2,(t+i)/2,0,a,a,Math.hypot(n-e,i-t),6,0,Math.atan2(-(n-e),i-t));i(-.52,.34,-.14,.36),i(-.14,.36,-.24,.84),i(-.14,.36,.38,.8),i(-.2,.72,.36,.84),i(-.52,.34,-.2,.74),i(.52,.34,.36,.98),r.set(1381653),r.box(-.25,.88,0,.24,.05,.12),r.box(.33,1,0,.04,.03,.52),r.box(.52,.74,0,.3,.2,.3),this.bikeM=d9(r.build(),n,1),this.carM=d9(y9(1),n,1),this.scene.add(this.bikeM,this.carM),this.torch=new y0(0xffe6bd,0,48,.42,.6,1.4),this.scene.add(this.torch,this.torch.target),this.ring=new gu(new fg(.5,.56,40).rotateX(-Math.PI/2),new Tl({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1})),this.scene.add(this.ring)}save(){let{mode:e,dist:t,diff:n,np:r,rain:i,hour:a}=this.cfg;localStorage.setItem(`ct_cfg`,JSON.stringify({mode:e,dist:t,diff:n,np:r,rain:i,hour:a}))}text(){document.documentElement.lang=dO,document.title=`${Q(`title`)} · ${dO===`zh`?`伊斯坦布尔`:`Istanbul`}`;for(let e of document.querySelectorAll(`[data-t]`))e.textContent=Q(e.dataset.t);this.menu()}radio(e,t,n,r){e.replaceChildren(...t.map(([e,t])=>{let i=document.createElement(`button`);return i.type=`button`,i.textContent=t,i.setAttribute(`role`,`radio`),i.setAttribute(`aria-checked`,e===n),i.onclick=()=>{this.snd.init(),this.snd.click(),r(e)},i}))}menu(){let e=this.cfg,t=t=>n=>{e[t]=n,this.save(),this.menu(),t===`dist`&&this.fly0()};this.radio($(`modes`),[`hunt`,`party`,`free`].map(e=>[e,Q(e)]),e.mode,t(`mode`)),$(`modeP`).textContent=Q(e.mode+`_p`),this.radio($(`dists`),hO.map(e=>[e.id,gO(e.n)]),e.dist,t(`dist`)),$(`distP`).textContent=gO(this.D().d),this.radio($(`diff`),[`easy`,`normal`,`hard`].map(e=>[e,Q(e)]),e.diff,t(`diff`)),this.radio($(`np`),[1,2,3,4].map(e=>[e,String(e)]),e.np,t(`np`)),this.radio($(`qual`),[`low`,`mid`,`high`].map(e=>[e,Q(`q_`+e)]),this.qual,e=>{localStorage.setItem(`ct_q`,e),location.reload()}),document.querySelector(`.hz`).hidden=e.mode===`free`,document.querySelector(`.pz`).hidden=e.mode!==`party`,$(`hour`).value=e.hour,$(`hourO`).textContent=this.hs(e.hour),$(`rain`).checked=e.rain,$(`lang`).textContent=dO===`zh`?`English`:`中文`,$(`career`).textContent=this.car.g?Q(`career_l`,this.car.c,this.car.g,this.car.b):``}hs(e){return e=(e+24)%24,`${String(Math.floor(e)).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`}D(){return hO.find(e=>e.id===this.cfg.dist)||hO[0]}ui(){let e;$(`hour`).oninput=t=>{this.cfg.hour=+t.target.value,$(`hourO`).textContent=this.hs(this.cfg.hour),clearTimeout(e),e=setTimeout(()=>{this.hour=this.cfg.hour,this.env.set(this.hour),this.save()},40)},$(`rain`).onchange=e=>{this.cfg.rain=e.target.checked,this.save(),this.env.rain=+!!this.cfg.rain,this.env.set(this.hour)},$(`lang`).onclick=()=>{fO(dO===`zh`?`en`:`zh`),this.text()},$(`helpB`).onclick=()=>this.help(),$(`go`).onclick=()=>{this.snd.init(),this.start()},$(`bmX`).onclick=()=>this.bigMap(!1),$(`clues`).querySelector(`h2`).onclick=()=>$(`clues`).classList.toggle(`min`),addEventListener(`keydown`,e=>{e.target.tagName!==`TEXTAREA`&&([`Space`,`ArrowUp`,`ArrowDown`,`Tab`].includes(e.code)&&this.phase!==`menu`&&e.preventDefault(),this.P.keys.add(e.code),e.repeat||this.key(e.code))}),addEventListener(`keyup`,e=>this.P.keys.delete(e.code)),document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&this.playing()&&!this.paused&&!this.mapOn&&$(`dlg`).hidden&&!this.noAutoPause&&this.pause(!0)});for(let e of document.querySelectorAll(`#tb button`))e.onclick=()=>this.key(e.dataset.k);let t=$(`joy`),n=t.firstElementChild,r=e=>{let r=t.getBoundingClientRect(),i=(e.clientX-r.left-r.width/2)/46,a=(e.clientY-r.top-r.height/2)/46,o=Math.max(1,Math.hypot(i,a));i/=o,a/=o,this.P.joy=[i,a],n.style.transform=`translate(${i*36}px,${a*36}px)`};t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),r(e)},t.onpointermove=e=>{t.hasPointerCapture(e.pointerId)&&r(e)},t.onpointerup=t.onpointercancel=()=>{this.P.joy=[0,0],n.style.transform=``};let i=$(`bm`),a=null;i.onpointerdown=e=>{i.setPointerCapture(e.pointerId),a=[e.clientX,e.clientY,0]},i.onpointermove=e=>{let t=this.bm;if(a){let n=e.clientX-a[0],r=e.clientY-a[1];a[2]+=Math.abs(n)+Math.abs(r),t.x-=n/t.s,t.z-=r/t.s,a[0]=e.clientX,a[1]=e.clientY,t.dirty=1}t&&(t.hx=e.clientX,t.hy=e.clientY,t.dirty=1)},i.onpointerup=e=>{a&&a[2]<6&&this.taxi(e.clientX,e.clientY),a=null},i.addEventListener(`wheel`,e=>{e.preventDefault();let t=this.bm,n=Math.exp(-e.deltaY*.0014),r=(e.clientX-innerWidth/2)/t.s+t.x,i=(e.clientY-innerHeight/2)/t.s+t.z;t.s=Math.max(.09,Math.min(3,t.s*n)),t.x=r-(e.clientX-innerWidth/2)/t.s,t.z=i-(e.clientY-innerHeight/2)/t.s,t.dirty=1},{passive:!1})}dlg(e,t=[]){document.exitPointerLock?.(),this.P.on=!1;let n=$(`dlgB`);n.innerHTML=e;let r=document.createElement(`div`);r.className=`acts`;for(let[e,n,i]of t){let t=document.createElement(`button`);t.className=i||`cta`,t.textContent=e,t.onclick=()=>{this.snd.click(),n()},r.append(t)}n.append(r),$(`dlg`).hidden=!1,r.querySelector(`button`)?.focus()}close(){$(`dlg`).hidden=!0}help(){this.dlg(`<h1>${Q(`help`)}</h1><dl>${[[`W A S D`,`k_move`],[`🖱`,`k_look`],[`Shift`,`k_run`],[`␣`,`k_jump`],[`E`,`k_e`],[`F`,`k_f`],[`B`,`k_b`],[`M`,`k_m`],[`R`,`k_r`],[`H`,`k_h`],[`V`,`k_v`],[`T`,`k_t`],[`L`,`k_l`],[`C`,`k_c`],[`G`,`k_g`],[`N`,`k_n`],[`Esc`,`k_esc`]].map(([e,t])=>`<dt><kbd>${e}</kbd></dt><dd>${Q(t)}</dd>`).join(``)}</dl>`,[[Q(`resume`),()=>{this.close(),this.playing()&&this.pause(!1)}]])}toast(e,t=``,n=3600){let r=document.createElement(`div`);for(r.className=t,r.textContent=e,$(`toasts`).append(r);$(`toasts`).children.length>3;)$(`toasts`).firstChild.remove();setTimeout(()=>{r.style.opacity=0,setTimeout(()=>r.remove(),400)},n)}playing(){return[`seek`,`free`,`hide`].includes(this.phase)}pause(e){this.paused=e,e?this.dlg(`<h1>${Q(`paused`)}</h1>`,[[Q(`resume`),()=>{this.close(),this.pause(!1)}],[Q(`quit`),()=>{this.close(),this.toMenu()},`sec`]]):(this.P.on=!0,this.close())}fly0(){let[e,t]=h7(...this.D().to);this.orb={x:e,z:t,a:this.orb?this.orb.a:2.4,y:f7(e,t)}}toMenu(){this.phase=`menu`,this.paused=!1,this.H=[],this.loot=[],this.P.on=!1,this.P.mode=`walk`,document.exitPointerLock?.(),$(`hud`).hidden=!0,$(`menu`).hidden=!1,this.zone=null,this.fly0(),this.menu()}start(){let e=this.cfg,t=this.D(),n=this.P;this.save(),this.hour=e.hour,this.env.rain=+!!e.rain,this.env.set(e.hour);let[r,i]=h7(...t.p),[a,o]=h7(...t.to);n.place(r,i,Math.atan2(-(o-i),a-r));{let e=C9(n.x,n.z,.4)&&E9(r,i,80,e=>e.c>=3);e&&n.place(e.x,e.z,n.yaw)}if(n.pitch=-.04,n.sta=1,n.boost=0,this.cat=0,$(`menu`).hidden=!0,$(`hud`).hidden=!1,this.H=[],this.loot=[],this.d=wO[e.diff],this.credits=e.mode===`free`?300:this.d.cr,this.earned=0,this.freeR=!1,this.asked=new Map,this.radarT=0,this.warn=!1,this.zone=null,this.rnd=Math.random,$(`clues`).hidden=e.mode===`free`,$(`sTime`).hidden=$(`sFound`).hidden=e.mode===`free`,e.mode===`free`)this.phase=`free`,n.on=!0,this.toast(Q(`free_go`),``,6e3);else if(this.zone={x:n.x,z:n.z,r:this.d.r},e.mode===`hunt`){let e=rk(n.x,n.z,this.d.r,this.d.n,Math.random,[{x:n.x,z:n.z}],62),t=EO.slice().sort(()=>Math.random()-.5);for(let t of e)t.hs=ak(t.x,t.z);for(let t of e)t.h2=t.hs.map(([n,r])=>[n-1.5*e.filter(e=>e!==t&&e.hs.some(e=>e[1]===r)).length,r]).sort((e,t)=>t[0]-e[0]);for(let t of e)t.hs=t.h2;e.forEach((e,n)=>this.addH(e,gO(t[n]))),this.seek()}else this.left=e.np,this.pi=1,this.hideTurn();let s=e.mode===`free`?0:12,c=rk(n.x,n.z,this.d.r,s,Math.random,[],24);this.loot=c.map((e,t)=>{let n=E9(e.x,e.z,30)||e;wC.street.at(n.x,n.z);let[r,i]=tT(n.x,n.z,.5),a={x:r,z:i,y:0};return a.y=lC(a.x,a.z),a.k=t%6==4?`e`:t%6==5?`r`:`c`,a.n=5+t%3*3,a})}addH(e,t,n){let r=(e.hs||ak(e.x,e.z)).map(e=>e[1]),i=Math.min(this.d.hint,r.length),a=mD();a.kind=this.H.length%2,a.hair=[.04,.03,.02],a.top=ek[this.H.length%5];let o={x:e.x,z:e.z,y:e.y??lC(e.x,e.z),h:Math.random()*6,st:a,name:t,human:!!n,clue:n?[n]:r.slice(0,i),more:r.slice(i),b:Math.round((20+e.e*60)/5)*5,an:[0,0,1,0],fled:0,gig:0,ph:0,home:e};return this.H.push(o),o}hideTurn(){let e=this.P;this.phase=`hide`,e.on=!0,e.drone(!0),e.fly.set(this.zone.x,f7(this.zone.x,this.zone.z)+45,this.zone.z),e.pitch=-.6,this.toast(Q(`hide_t`,Q(`player`,this.pi)),`good`,6e3),this.toast(Q(`hide_s`),``,6e3)}hideHere(){let e=this.cam,t=new U;e.getWorldDirection(t);let n=null;for(let r=1;r<400;r++){let i=e.position.x+t.x*r*.4,a=e.position.y+t.y*r*.4,o=e.position.z+t.z*r*.4;if(a<=lC(i,o,a+1)){n={x:i,z:o};break}}if(!n||Math.hypot(n.x-this.zone.x,n.z-this.zone.z)>this.zone.r||C9(n.x,n.z,.45)||bw(n.x,n.z,.4)>.02||Tw(n.x,n.z,0)||!nT(n.x,n.z))return this.toast(Q(`hide_bad`),`bad`);n.y=lC(n.x,n.z),n.e=nk(n.x,n.z);let r=ak(n.x,n.z).slice(0,4).map(e=>e[1]);this.dlg(`<h1>${Q(`clue_h`)}</h1><p>${Q(`clue_p`)}</p><textarea maxlength="120" id="ct"></textarea><p style="color:var(--mut)">${r.join(`<br>`)}</p><p class="er" id="ce"></p>`,[[Q(`done`),()=>{let e=$(`ct`).value.trim();if(e.length<4)return void($(`ce`).textContent=Q(`clue_short`));if(ok.test(e)||hO.some(t=>t.n.some(t=>e.toLowerCase().includes(t.toLowerCase())))||[...new Set(w9(n.x,n.z,90).map(e=>Z.names[e.r.n]).filter(Boolean))].some(t=>e.toLowerCase().includes(t.toLowerCase())))return void($(`ce`).textContent=Q(`clue_bad`));this.addH(n,Q(`player`,this.pi),e),this.close(),--this.left>0?(this.pi++,this.hideTurn()):(this.P.drone(!1),this.dlg(`<h1>${Q(`pass`)}</h1>`,[[Q(`start`),()=>{this.close(),this.P.place(this.zone.x,this.zone.z,this.P.yaw),this.P.on=!0,this.seek()}]]))}],[Q(`back`),()=>{this.close(),this.P.on=!0},`sec`]]),$(`ct`).focus()}seek(){this.phase=`seek`,this.time=this.d.time,this.P.on=!0,this.P.pitch=-.04,this.panel(),this.toast(Q(`go`,this.H.length),`good`,6e3)}panel(){$(`clueL`).replaceChildren(...this.H.map(e=>{let t=document.createElement(`div`);t.className=`cl`+(e.ok?` ok`:``);let n=document.createElement(`b`),r=document.createElement(`i`);n.textContent=e.name,r.textContent=e.ok?Q(`caught`):`${Q(`bounty`)} ${e.b}`,n.append(r);let i=document.createElement(`p`);return i.textContent=e.clue.join(dO===`zh`?`。`:`. `)+(dO===`zh`?`。`:`.`),t.append(n,i),t}))}end(e){this.phase=`end`,this.P.on=!1;let t=e?Math.round(this.time/6):0,n=this.earned+this.credits+t,r=this.car,i=this.H.filter(e=>e.ok).length;r.c+=i,r.g++,r.b=Math.max(r.b,n),localStorage.setItem(`ct_career2`,JSON.stringify(r)),e?this.snd.win():this.snd.bad(),this.dlg(`<h1>${Q(e?`end_w`:`end_l`)}</h1><div class="big">${n}</div><p>${Q(`score`)}${t?` · ${Q(`tbonus`)} +${t}`:``}</p><table><tr>${Q(`th`).map(e=>`<th>${e}</th>`).join(``)}</tr>${this.H.map(e=>`<tr><td>${e.name.replace(/[&<>]/g,e=>`&#${e.charCodeAt(0)};`)}</td><td>${e.b}</td><td>${e.ok?Q(`caught`):Q(`safe`)}</td></tr>`).join(``)}</table>`,[[Q(`again`),()=>{this.close(),this.start()}],[Q(`quit`),()=>{this.close(),this.toMenu()},`sec`]])}spend(e){return this.credits<e?(this.toast(Q(`poor`,e),`bad`),this.snd.bad(),!1):(this.credits-=e,!0)}key(e){if(e===`Escape`){if(this.mapOn)return this.bigMap(!1);this.playing()&&(this.paused?(this.close(),this.pause(!1)):this.pause(!0));return}if(e===`KeyN`)return void this.snd.mute();if(!this.playing()||this.paused||!$(`dlg`).hidden)return;if(e===`KeyM`)return this.phase!==`hide`&&this.bigMap(!this.mapOn);if(this.mapOn)return;let t=this.P;if(this.phase===`hide`)e===`KeyE`&&this.hideHere();else{if(e===`Space`&&(t.jp=.2),e===`KeyE`&&this.act(),e===`KeyV`&&(t.third=!t.third),e===`KeyC`&&$(`clues`).classList.toggle(`min`),e===`KeyL`&&(this.lt=!this.lt,this.snd.click()),e===`KeyG`&&this.phase===`free`&&t.drone(t.mode!==`fly`),e===`KeyB`&&(t.mode===`bike`?(t.mode=`walk`,this.toast(Q(`bike_off`))):t.mode===`walk`&&this.spend(TO.bike)&&(t.mode=`bike`,this.toast(Q(`bike_on`)))),e===`KeyF`){if(t.mode===`car`){let e=[[1.45,0],[-1.45,0],[1.45,-1.2],[-1.45,-1.2],[0,-3],[0,3]].map(([e,n])=>[t.x+Math.sin(t.h)*e+Math.cos(t.h)*n,t.z+Math.cos(t.h)*e-Math.sin(t.h)*n]).find(([e,n])=>bw(e,n,.36,t.y)<.01&&!Tw(e,n,t.y))||tT(t.x,t.z,.36,t.y,12);t.mode=`walk`,[t.x,t.z]=e,t.vx=t.vz=0}else if(t.mode===`walk`){let e=this.carNear();if(!e)return this.toast(Q(`car_no`));t.mode=`car`,t.car=e,t.x=e[1],t.z=e[3],t.h=t.yaw=e[4],t.v=0,this.carCol=e[6]||iS;let n=this.street.cells;for(let t of n.values()){let n=t.indexOf(e);if(n>=0){t.splice(n,1);break}}for(let t of e.hit||[])t.off=1;this.street.last.x=1e9}}if(e===`KeyR`&&this.phase===`seek`){if(this.freeR)this.freeR=!1;else if(!this.spend(TO.radar))return;this.snd.ping(),this.radarT=9;let e=this.H.filter(e=>!e.ok),n=e.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<130);if(n.length)this.toast(Q(`radar_n`,n.length),`good`);else{let n=e.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z))[0];n&&this.toast(Q(`radar_0`,mO(n.x-t.x,n.z-t.z)),`good`)}}if(e===`KeyH`&&this.phase===`seek`){let e=this.H.filter(e=>!e.ok&&e.more.length);if(!e.length)return this.toast(Q(`hint_0`));if(!this.spend(TO.hint))return;let t=e.sort((e,t)=>e.clue.length-t.clue.length)[0];t.clue.push(t.more.shift()),this.panel(),this.snd.ping(),this.toast(Q(`hint_b`),`good`)}}}carNear(){let e=this.P,t=null,n=4.2;for(let r of[`car0`,`car1`,`car3`])for(let[,i]of this.street.T[r].L.slice(0,20)){let r=Math.hypot(i[1]-e.x,i[3]-e.z);r<n&&(n=r,t=i)}return t}look(){let e=this.P;if(e.mode===`ride`)return{k:`off`};if(e.mode!==`walk`&&e.mode!==`bike`)return null;let t=t=>Math.hypot(t.x-e.x,t.z-e.z),n=this.H.filter(n=>!n.ok&&t(n)<2.5&&Math.abs(n.y-e.y)<3).sort((e,n)=>t(e)-t(n))[0];if(n)return{k:`catch`,o:n};for(let e of this.traffic.trams)if(e.v<2&&e.x!==void 0&&t(e)<(e.nos?6:15))return{k:`tram`,o:e};for(let e of this.traffic.ferries)if(e.wait>0&&e.x!==void 0&&t(e)<75)return{k:`ferry`,o:e};if(this.phase===`seek`){let e=this.crowd.L.find(e=>t(e)<2.4&&!(this.asked.get(e)>this.tm));if(e)return{k:`ask`,o:e}}return this.crowd.catL.find(t=>Math.hypot(t[0]-e.x,t[2]-e.z)<1.5)&&!(this.cat>this.tm)?{k:`cat`}:e.mode===`walk`&&this.carNear()?{k:`car`}:null}act(){let e=this.look(),t=this.P;if(e){if(e.k===`catch`){let t=e.o,n=TO.base+t.b;t.ok=!0,t.okT=3,this.credits+=n,this.earned+=n,this.snd.win(),this.toast(Q(`cap`,t.name,n),`good`),this.panel(),this.H.every(e=>e.ok)&&setTimeout(()=>this.phase===`seek`&&this.end(!0),1500)}if(e.k===`ask`){this.asked.set(e.o,this.tm+60),e.o.stop=4,e.o.h=Math.atan2(-(t.z-e.o.z),t.x-e.o.x);let n=this.H.filter(e=>!e.ok&&Math.hypot(e.x-t.x,e.z-t.z)<210).sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z))[0];this.toast(n&&Math.random()<.6?Q(`ask_y`,mO(n.x-t.x,n.z-t.z)):CO(Q(`ask_n`)),``,5e3)}if(e.k===`cat`&&(this.cat=this.tm+40,t.sta=1,this.snd.meow(),this.toast(Q(`cat`))),e.k===`tram`&&this.spend(TO.tram)&&(t.mode=`ride`,t.ride=e.o,e.o.big=0,e.o.stop=Math.min(e.o.stop,2),this.snd.bell(),this.toast(Q(`ride_t`))),e.k===`ferry`&&this.spend(TO.ferry)&&(t.mode=`ride`,t.ride=e.o,e.o.big=9,e.o.y=1,e.o.wait=Math.min(e.o.wait,3),this.snd.horn(),this.toast(Q(`ride_f`))),e.k===`off`){let e=t.ride;for(let n=e.big?6:3.2;n<(e.big?85:14);n+=e.big?4:1.2)for(let r=0;r<16;r++){let i=r/16*6.283,a=t.x+Math.cos(i)*n,o=t.z+Math.sin(i)*n,s=lC(a,o,e.big?1e9:t.y);if(m7(a,o)>1.5&&!C9(a,o,.5)&&bw(a,o,.4,s)<.01&&!Tw(a,o,s)){t.mode=`walk`,t.x=a,t.z=o,t.y=s,t.vx=t.vz=0;return}}if(!e.big){t.mode=`walk`,t.y=lC(t.x,t.z);return}this.toast(Q(`ferry_no`))}}}bigMap(e){this.mapOn=e,$(`big`).hidden=!e,this.P.on=!e,this.P.keys.clear(),e&&(this.noAutoPause=!0,document.exitPointerLock?.(),setTimeout(()=>this.noAutoPause=!1,300),this.bm={x:this.P.x,z:this.P.z,s:this.zone?Math.min(innerWidth,innerHeight)/(this.zone.r*2.5):.55,dirty:1})}mapXZ(e,t){let n=this.bm;return[(e-innerWidth/2)/n.s+n.x,(t-innerHeight/2)/n.s+n.z]}fare(e,t){return TO.taxi+Math.round(Math.hypot(e-this.P.x,t-this.P.z)/90)}taxi(e,t){let[n,r]=this.mapXZ(e,t),i=E9(n,r,90,e=>e.c<=8&&e.c>0);if(!i||m7(i.x,i.z)<.5)return this.toast(Q(`taxi_bad`),`bad`);this.spend(this.fare(n,r))&&(this.bigMap(!1),$(`fade`).classList.add(`on`),setTimeout(()=>{this.P.place(i.x,i.z,this.P.yaw)},320),setTimeout(()=>{$(`fade`).classList.remove(`on`),this.toast(Q(`taxi_go`),`good`)},1100))}marks(){let e=[];for(let t of this.H)t.ok?e.push({x:t.x,z:t.z,c:`#125460`,r:4}):this.radarT>0&&Math.hypot(t.x-this.P.x,t.z-this.P.z)<130&&e.push({x:t.x,z:t.z,c:`#b3282d`,r:5,ring:6+this.tm*14%14});for(let t of this.loot)Math.hypot(t.x-this.P.x,t.z-this.P.z)<90&&e.push({x:t.x,z:t.z,c:`#134a9c`,r:3});for(let t of this.traffic.trams)t.x!==void 0&&e.push({x:t.x,z:t.z,c:`#a8433a`,r:3});for(let t of this.traffic.ferries)t.x!==void 0&&e.push({x:t.x,z:t.z,c:`#e8a81c`,r:3});return e}maps(e){let t=Math.min(2,devicePixelRatio);if(this.mmT-=e,this.mapOn&&this.bm.dirty){this.bm.dirty=0;let e=$(`bm`),n=innerWidth*t|0,r=innerHeight*t|0;(e.width!==n||e.height!==r)&&(e.width=n,e.height=r);let i=e.getContext(`2d`);if(SO(i,n,r,this.bm.x,this.bm.z,this.bm.s*t,{dpr:t,zone:this.zone,labels:!0,font:`sans-serif`,me:this.P,marks:this.marks()}),this.bm.hx){let[e,n]=this.mapXZ(this.bm.hx,this.bm.hy),r=E9(e,n,70),a=Q(`taxi_t`,r&&Z.names[r.r.n]||``,this.fare(e,n));i.setTransform(t,0,0,t,0,0),i.font=`600 13px sans-serif`,i.textAlign=`left`;let o=i.measureText(a).width+20,s=Math.min(this.bm.hx+14,innerWidth-o-8);i.fillStyle=`#26241f`,i.fillRect(s,this.bm.hy+12,o,28),i.fillStyle=`#f7f2e6`,i.fillText(a,s+10,this.bm.hy+31)}}if(this.mmT<=0&&!this.mapOn){this.mmT=.12;let e=$(`mm`),n=(e.clientWidth||200)*t|0;e.width!==n&&(e.width=e.height=n);let r=this.P.mode===`fly`?{x:this.P.fly.x,z:this.P.fly.z,yaw:this.P.yaw}:this.P;SO(e.getContext(`2d`),n,n,r.x,r.z,n/(this.P.mode===`car`||this.P.mode===`ride`||this.P.mode===`fly`?520:250),{dpr:t,zone:this.zone,me:r,marks:this.marks()})}}hiders(e){let t=this.P,n=[];for(let r of this.H){if(r.ok){if(r.okT-=e,r.okT<0)continue;r.an=[0,0,0,1],n.push(r);continue}let i=Math.hypot(r.x-t.x,r.z-t.z);if(this.phase===`seek`&&!r.path&&!r.human&&i<13&&r.fled<2&&!this.fl(r)){if(r.al=(r.al||0)+e*(t.v>4||t.mode!==`walk`?1.7:.55),r.al>1.5){if(r.al=0,Math.random()<this.d.flee){let e=rk(this.zone.x,this.zone.z,this.zone.r,5,Math.random,[{x:t.x,z:t.z},r],55).sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z)),n=e.find(e=>{let n=Math.atan2(e.z-r.z,e.x-r.x),i=Math.atan2(t.z-r.z,t.x-r.x);return Math.cos(n-i)<.4})||e[0],i=n&&nD(r.x,r.z,n.x,n.z);i&&i.length<220&&(r.path=[...r.home.ax===void 0?[]:[[r.home.ax,r.home.az]],...i,[n.ax,n.az],[n.x,n.z]],r.home=n,r.pi=0,r.fled++,r.tl=26,this.toast(Q(`flee`,r.name),`bad`),this.snd.giggle(1.3))}else r.fled++}}else r.al=Math.max(0,(r.al||0)-e*.3);if(r.path){let t=r.path[r.pi],n=t[0]-r.x,i=t[1]-r.z,a=Math.hypot(n,i),o=this.d.sp*e;if(a<o+.2)r.pi++,r.pi>=r.path.length&&(r.path=null,r.x=t[0],r.z=t[1]);else{r.x+=n/a*o,r.z+=i/a*o;let t=Math.atan2(-i,n);r.h+=Math.atan2(Math.sin(t-r.h),Math.cos(t-r.h))*Math.min(1,e*9)}r.ph+=this.d.sp*e*2.7,r.an=[r.ph,1.15,0,0]}else{let n=i<22?.55+.35*Math.sin(this.tm*.9+r.x):1;if(r.an=[0,0,Math.max(.35,n),0],i<22){let n=Math.atan2(-(t.z-r.z),t.x-r.x);r.h+=Math.atan2(Math.sin(n-r.h),Math.cos(n-r.h))*Math.min(1,e*2)}r.gig-=e,this.phase===`seek`&&i<13&&r.gig<0&&(r.gig=7+Math.random()*5,this.snd.giggle(1.1-i/16),this.toast(Q(`giggle`)))}r.y=lC(r.x,r.z,r.y+1),i<160&&n.push(r)}return n}fl(e){return!tk(e.x,e.z,this.P.x,this.P.z)}update(e){this.tm+=e;let t=this.P,n=!this.paused&&!this.mapOn,r=[];if($(`load`),this.phase===`menu`){let t=this.orb;t.a+=e*.035;let n=this.cam;return n.position.set(t.x+Math.cos(t.a)*210,Math.max(t.y+78,f7(t.x+Math.cos(t.a)*210,t.z+Math.sin(t.a)*210)+42),t.z+Math.sin(t.a)*210),n.lookAt(t.x,t.y+16,t.z),n.setViewOffset(innerWidth,innerHeight,innerWidth>720?-215:0,0,innerWidth,innerHeight),r}if(this.cam.view&&this.cam.view.enabled&&this.cam.clearViewOffset(),n&&this.playing()){if(t.update(e,this),this.radarT-=e,this.phase===`seek`){if(this.time-=e,!this.warn&&this.time<60&&(this.warn=!0,this.toast(Q(`t30`),`bad`),this.snd.bad()),this.time<=0)return this.end(!1),r;let n=Math.hypot(t.x-this.zone.x,t.z-this.zone.z)>this.zone.r+12;n&&!this.outed&&this.toast(Q(`out`),`bad`),this.outed=n}if(this.steps!==t.steps){this.steps=t.steps;let e=E9(t.x,t.z,8);this.snd.step(!!e)}for(let e=this.loot.length-1;e>=0;e--){let n=this.loot[e];t.mode!==`fly`&&Math.hypot(n.x-t.x,n.z-t.z)<1.7&&(this.loot.splice(e,1),this.snd.ping(),n.k===`c`?(this.credits+=n.n,this.earned+=n.n,this.toast(Q(`loot_c`,n.n),`good`)):n.k===`e`?(t.sta=1,t.boost=14,this.toast(Q(`loot_e`),`good`)):(this.freeR=!0,this.toast(Q(`loot_r`),`good`)))}}this.phase===`end`&&t.camera(e),this.H.length&&this.phase!==`hide`&&(r=this.hiders(n?e:0));let i=this.cam,a=t.keys.has(`KeyT`)&&t.on?18:t.mode===`car`?62+Math.min(14,Math.abs(t.v)*.5):t.v>5?67:62;if(Math.abs(i.fov-a)>.05&&(i.fov+=(a-i.fov)*Math.min(1,e*9),i.updateProjectionMatrix()),t.mode!==`ride`&&t.mode!==`car`&&(t.mode===`fly`?this.phase===`free`:t.third&&t.cd>.7)){let e=t.mode===`bike`;r.push({x:t.x,y:t.y+(e?.42:0),z:t.z,h:t.h,st:this.me,an:e?[t.ph*.9,.35,2,0]:[t.ph,Math.min(1.2,t.v>4?1.15:t.v/2.4*.85),0,0]})}p9(this.bikeM,0,t.x,t.y,t.z,t.h),m9(this.bikeM,+(t.mode===`bike`)),p9(this.carM,0,t.x,t.y,t.z,t.h,1,this.carCol),m9(this.carM,+(t.mode===`car`)),this.loot.forEach((e,t)=>p9(this.nazar,t,e.x,e.y+1.1+Math.sin(this.tm*2+t)*.08,e.z,this.tm*1.6+t,1.5)),m9(this.nazar,this.loot.length),this.torch.intensity=this.lt?90:0,this.torch.position.set(t.x,t.y+1.5,t.z);let o=new U;return i.getWorldDirection(o),this.torch.target.position.copy(this.torch.position).addScaledVector(o,10),this.hud(e),this.maps(e),this.snd.amb(e,{sea:Math.max(0,1-Math.max(0,m7(t.x,t.z))/170),rain:this.env.rain,car:t.mode===`car`?Math.abs(t.v)+3:0,cityV:t.mode===`fly`?.3:1}),r}hud(e){if(this.hT=(this.hT||0)-e,this.hT>0)return;this.hT=.1;let t=this.P,n=E9(t.mode===`fly`?t.fly.x:t.x,t.mode===`fly`?t.fly.z:t.z,40,e=>e.n>=0&&Z.names[e.n]);$(`street`).textContent=n?Z.names[n.r.n]:``;let r=Math.max(0,Math.ceil(this.time||0));$(`sTime`).textContent=`${Q(`left`)} ${r/60|0}:${String(r%60).padStart(2,`0`)}`,$(`sTime`).classList.toggle(`low`,r<60),$(`sFound`).textContent=`${Q(`found`)} ${this.H.filter(e=>e.ok).length}/${this.H.length}`,$(`sCred`).textContent=`${this.credits} ${Q(`credits`)}`,$(`stats`).style.visibility=this.phase===`hide`?`hidden`:``,$(`sta`).firstElementChild.style.width=t.sta*100+`%`,$(`sta`).style.opacity=+(t.sta<.98),$(`cross`).hidden=t.third&&t.mode!==`fly`;let i=``;if(this.phase===`hide`)i=Q(`p_hide`);else if(t.on){let e=this.look();e&&(i={catch:()=>Q(`p_catch`,e.o.name),ask:()=>Q(`p_ask`),tram:()=>Q(`p_tram`),ferry:()=>Q(`p_ferry`),car:()=>Q(`p_car`),off:()=>Q(`p_off`),cat:()=>Q(`p_cat`)}[e.k]())}i!==this.ps&&(this.ps=i,$(`prompt`).innerHTML=i.replace(/<(?!\/?kbd>)/g,`&lt;`))}},ck=e=>document.getElementById(e),lk=new URLSearchParams(location.search);for(let e of document.querySelectorAll(`#load [data-t]`))e.textContent=Q(e.dataset.t);var uk=matchMedia(`(pointer: coarse)`).matches,dk=lk.get(`q`)||localStorage.getItem(`ct_q`)||(uk?`low`:`mid`),fk={low:{low:!0,pr:1,shadow:uk?0:1024,shadowDist:160,bldDist:1500,detDist:90,nearDist:90,midDist:450,nearPx:512,midPx:256,globalPx:2048,treeFar:1800,aniso:2,treeNear:45,crowd:36,cars:30,carR:200},mid:{pr:1.5,shadow:2048,shadowDist:420,bldDist:4500,detDist:220,nearDist:180,midDist:1e3,nearPx:1024,midPx:512,globalPx:3072,treeFar:4e3,aniso:4,treeNear:95,crowd:100,cars:80,carR:330},high:{pr:2,shadow:4096,shadowDist:800,bldDist:11e3,detDist:400,nearDist:300,midDist:1600,nearPx:1024,midPx:512,globalPx:4096,treeFar:6500,aniso:8,treeNear:160,crowd:170,cars:140,carR:460}}[dk];(async function(){let e;try{e=new i7({antialias:!0,powerPreference:`high-performance`})}catch{throw{gl:1}}let t=0,n=(e=1)=>{t+=e,ck(`bar`)&&(ck(`bar`).style.width=Math.min(100,t/17*100)+`%`)},r=()=>new Promise(e=>setTimeout(e,0)),i=Math.min(devicePixelRatio,fk.pr);e.setPixelRatio(i),e.setSize(innerWidth,innerHeight),e.toneMapping=5,e.shadowMap.enabled=!!fk.shadow,e.shadowMap.type=1,document.body.prepend(e.domElement);let a=new go,o=new _0(62,innerWidth/innerHeight,.12,4e4);await Promise.all([d7(()=>n()),T7(fk.low).then(()=>n(2))]),await r();let s=[[`galata`,28.97416,41.02563],[`maiden`,29.00411,41.02112],[`obelisk`,28.97543,41.00592],[`tower`,28.96489,41.01278,{tiers:[[5.5,18,8,3],[4.2,30,12,8],[5,7,8,3],[4,6,8,3],[3.2,5,8,3]],cap:[3.4,6]}],[`tower`,28.9948,41.03755,{tiers:[[4.4,8,4,3],[3.6,7,4,3],[3,6,4,3],[2.4,5,4,3]],cap:[1.6,3]}]].map(([e,t,n,r])=>{let[i,a]=h7(t,n);return{k:e,x:i,z:a,o:r}}),c=new hT(Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1)),{t:`init`,skip:o7,meta:Z.meta,terrain:Z.terrain,bld:Z.bld,mosques:Z.mosques,custom:s,ground:Z.groundRaw});n();let l=new pE(e,a,fk),u=new xT(a,c,fk),d=new yT(a,c,fk),f=function(e){let t=new dg(6e4,6e4,1,1);t.rotateX(-Math.PI/2);let n=new a_({roughness:.1,metalness:0});n.userData.u={tW:{value:ST()},uSdfR:{value:Z.sr},uSdfS:{value:new H(Z.sw,Z.sh)}},e9(n,{key:`water`,vpars:`varying vec3 vWP;`,vmain:`vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`,pars:`varying vec3 vWP; uniform sampler2D tW, uSdf; uniform vec4 uBounds; uniform float uSdfR; uniform vec2 uSdfS;`,color:`
vec2 q = vWP.xz; vec2 su = (q - uBounds.xy) / uBounds.zw; float s = 63.; if (su.x > 0. && su.x < 1. && su.y > 0. && su.y < 1.) { s = -(texture(uSdf, (q - uBounds.xy) / uSdfR / uSdfS + .5 / uSdfS).r * 255. - 128.) * .5; }
float ds = length(vWP - cameraPosition); float t = uTime; vec2 cur = vec2(.25, .97) * t;
vec2 qw = q + (vec2(vno(q / 61.), vno(q / 61. + 40.)) - .5) * 9.; const mat2 r1 = mat2(.8, .6, -.6, .8), r2 = mat2(.36, .93, -.93, .36), r3 = mat2(.94, -.34, .34, .94);
vec3 a = texture(tW, qw / 9.3 + cur * .11).xyz + texture(tW, r1 * qw / 5.9 - cur * .13).xyz * .7 - .85, b = texture(tW, r2 * qw / 23.7 - cur.yx * .035 + .3).xyz + texture(tW, r3 * qw / 37.1 + cur * .03).xyz - 1., c = texture(tW, r1 * qw / 113. + cur * .012).xyz + texture(tW, r2 * qw / 71. - cur * .016).xyz - 1., e = texture(tW, r3 * q / 710. + .7 + cur * .002).xyz - .5; b *= .7; c *= .7;
float gust = .45 + 1.1 * smoothstep(.25, .75, fbm(q / 260. + t * .004));
float f1 = 1. - smoothstep(30., 260., ds), f2 = 1. - smoothstep(150., 1100., ds), f3 = 1. - smoothstep(600., 3500., ds); vec2 wn = a.xy * .30 * f1 + b.xy * .30 * f2 + c.xy * .13 * f3 + e.xy * .035; float calm = mix(.45, 1., smoothstep(2., 60., s)); wn *= calm * gust;
float rgh = mix(.09, .36, smoothstep(40., 1600., ds)) * (.8 + .3 * gust); float depth = smoothstep(0., 55., s); vec3 col = mix(vec3(.030, .085, .080), vec3(.006, .026, .040), depth); col = mix(col, vec3(.010, .034, .036), step(vWP.x, 200.) * step(vWP.z, -200.) * .6);
float fo = smoothstep(2., 0., s + b.z * 2.) * smoothstep(.40, .66, fbm(q * 1.7 + t * .25)) * f2 * .6;
diffuseColor.rgb = mix(col, vec3(.5), fo); rgh = mix(rgh, .8, fo);`,rough:`roughnessFactor = rgh;`,normal:`vec3 wN = normalize(vec3(-wn.x, 1., -wn.y)), wV = normalize(vWP - cameraPosition), wR = reflect(wV, wN); if (wR.y < .04) { wR.y = .04 + (.04 - wR.y) * .3; wN = normalize(normalize(wR) - wV); } normal = normalize((viewMatrix * vec4(wN, 0.)).xyz);`});let r=new gu(t,n);return r.receiveShadow=!1,r.frustumCulled=!1,e.add(r),r}(a);l.envMats=[f.material],n(),await r();let p=new CE(e,a,fk);n(),await r(),function(){for(let e of Z.roads){let t=0;for(let n=0;n+3<e.p.length;n+=2){let r=e.p[n],i=e.p[n+1],a=e.p[n+2],o=e.p[n+3],s=Math.hypot(a-r,o-i),c={r:e,ax:r,az:i,bx:a,bz:o,L:s,u:t,i:n};t+=s;let[l,u]=S9(Math.min(r,a),Math.min(i,o)),[d,f]=S9(Math.max(r,a),Math.max(i,o));for(let e=l;e<=d;e++)for(let t=u;t<=f;t++){let n=x9(e,t);(b9.get(n)||b9.set(n,[]).get(n)).push(c)}}e.len=t}}(),function(){for(let e of Z.roads)for(let t=0;t<e.p.length;t+=2){let n=TE(e.p[t],e.p[t+1]);(wE.get(n)||wE.set(n,[]).get(n)).push([e,t])}}(),function(){let e=[],t=[];for(let n of Z.walls)for(let r=0;r+3<n.p.length;r+=2){let i=n.p[r],a=n.p[r+1],o=n.p[r+2],s=n.p[r+3],c=Math.hypot(o-i,s-a);if(c<.05)continue;let l=[],[u,d]=S9(Math.min(i,o)-6,Math.min(a,s)-6),[f,p]=S9(Math.max(i,o)+6,Math.max(a,s)+6);for(let e=u;e<=f;e++)for(let t=d;t<=p;t++)for(let r of b9.get(x9(e,t))||[]){if(r.L<.05||r.r===n.r)continue;let e=r.r.w/2,t=(r.bx-r.ax)/r.L,c=(r.bz-r.az)/r.L,u=-(i-r.ax)*c+(a-r.az)*t,d=-(o-r.ax)*c+(s-r.az)*t;if(Math.min(u,d)>e+.5||Math.max(u,d)<-e-.5)continue;let f=(i-r.ax)*t+(a-r.az)*c,p=(o-r.ax)*t+(s-r.az)*c,m=0,h=0;if(u*d<=0&&u!==d){let t=f+(p-f)*u/(u-d);t>-.7&&t<r.L+.7&&(m=e+.5,h=.7)}if(!m&&r.r.c<=8&&(m=e-.2),m<=0)continue;let g=0,_=1;for(let[e,t,n,i]of[[u,d,-m,m],[f,p,-h,r.L+h]]){let r=t-e;if(Math.abs(r)<1e-6){(e<n||e>i)&&(_=-1);continue}let a=(n-e)/r,o=(i-e)/r;g=Math.max(g,Math.min(a,o)),_=Math.min(_,Math.max(a,o))}_>g&&l.push([g,_])}l.sort((e,t)=>e[0]-t[0]);let m=0,h=(r,u)=>{((u-r)*c>.25||!l.length)&&(e.push(i+(o-i)*r,a+(s-a)*r,i+(o-i)*u,a+(s-a)*u),t.push(n.c))};for(let[e,t]of l)e>m&&h(m,e),m=Math.max(m,t);m<1&&h(m,1)}Z.wallS=new Float32Array(e),Z.wallC=Uint8Array.from(t),Z.wallT=[]}();let m=function(e,t,n){let r=[],i=(n,i,a)=>{let o=mT(n.out(),t,i,a,1/n.Q);return e.add(o),r.push([n,i,a]),o},a=(e,t,n,r,i,a,o)=>sC(e,t,n-.7)>n-.9||Math.abs(f7(e,t)-n)<1.4&&(pC(e,t)||r!==void 0&&dC(r,i,a,o)),o=(e,t,n,r,i,{road:o=!0,rail:s=[170,172,174],thick:c=1,pier:l=!0,walk:u=1.6}={})=>{let d=r.map(e=>[e[0]-t,e[1],e[2]-n]),f=Math.max(1.5,i-u*2);o?(e.set(t9.PLAIN,[176,172,164]),e.strip(d,i,t9.PLAIN,c),e.set(t9.ROAD,[90,90,92],1,0,0,f),e.strip(d.map(e=>[e[0],e[1]+.06,e[2]]),f,t9.ROAD)):(e.set(t9.FLAT,[176,172,164]),e.strip(d,i,t9.FLAT,c));for(let r=0;r<d.length-1;r++){let o=d[r],c=d[r+1],l=Math.hypot(c[0]-o[0],c[2]-o[2])||1,u=-(c[2]-o[2])/l,f=(c[0]-o[0])/l;for(let r of[-1,1]){let d=r*(i/2-.12),p=r*(i/2+.45),m=Math.max(1,Math.round(l/2.4)),h=e=>[o[0]+(c[0]-o[0])*e,o[1]+(c[1]-o[1])*e,o[2]+(c[2]-o[2])*e];e.set(t9.METAL,s,1,200);let g=-1;for(let r=0;r<=m;r++){let i=h((r+.5)/m),o=h(r/m),s=h((r+1)/m),c=r<m&&!a(i[0]+u*p+t,i[2]+f*p+n,i[1],o[0]+u*d+t,o[2]+f*d+n,s[0]+u*d+t,s[2]+f*d+n);if(c&&g<0&&(g=r),!c&&g>=0){let t=h(g/m),n=h(r/m);e.wall(t[0]+u*d,t[2]+f*d,n[0]+u*d,n[2]+f*d,t[1],t[1]+1.1,0,t[1],n[1]+1.1),g=-1}}}}if(l){let r=14;for(let a=0;a<d.length-1;a++){let o=d[a],s=Math.hypot(d[a+1][0]-o[0],d[a+1][2]-o[2]);if((r+=s)<28)continue;let l=o[0]+t,u=o[2]+n,f=Math.max(f7(l,u),-4);if(o[1]-f>3.4){r=0,e.set(t9.PLAIN,[168,164,156]);let t=(d[a+1][0]-o[0])/(s||1),n=(d[a+1][2]-o[2])/(s||1);e.box(o[0],o[2],.8,i*.3,f-3,o[1]-c,[t,n],!1),e.box(o[0],o[2],.95,i*.46,o[1]-c-1.2,o[1]-c+.05,[t,n])}}}},s=e=>[[e.p[0],e.p[1]],[e.p[e.p.length-2],e.p[e.p.length-1]]],c=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],l=e=>{let t=(e=>Z.roads.filter(t=>t.f&1&&Z.names[t.n]===e))(e).sort((e,t)=>iC(t.p)-iC(e.p)),[n,r]=s(t[0]),[i,a]=s(t[1]),o=Math.hypot(n[0]-i[0],n[1]-i[1])>Math.hypot(n[0]-a[0],n[1]-a[1]);return[c(n,o?a:i),c(r,o?i:a)]},u={};{let[e,t]=l(`Galata Köprüsü`),n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=[(t[0]-e[0])/n,(t[1]-e[1])/n],a=[-r[1],r[0]],o=(e[0]+t[0])/2,s=(e[1]+t[1])/2,c=(t,n=0)=>[e[0]+r[0]*t+a[0]*n-o,e[1]+r[1]*t+a[1]*n-s],d=f7(...e),f=f7(...t),p=e=>{let t=e/n,r=Math.min(1,Math.min(t,1-t)/.14);return d+(f-d)*t+(7.4-(d+(f-d)*t))*(r*r*(3-2*r))},m=new n9(3e4),h=[];for(let e=0;e<=n+.1;e+=n/46){let t=c(e);h.push([t[0],p(e),t[1]])}m.set(t9.FLAT,[170,166,158]),m.strip(h,42,t9.FLAT,1.1);for(let e of[-1,1]){let t=h.map(t=>[t[0]+a[0]*e*9.6,t[1]+.02,t[2]+a[1]*e*9.6]);m.set(t9.ROAD,[90,90,92],1,0,0,10.6),m.strip(t,10.6,t9.ROAD),m.set(t9.METAL,[120,122,126],1,0);for(let t of[1.1,2.55])m.strip(h.map(n=>[n[0]+a[0]*e*t,n[1]+.03,n[2]+a[1]*e*t]),.09,t9.METAL);for(let t=0;t<h.length-1;t++){let n=e*20.8,r=h[t],i=h[t+1];m.set(t9.METAL,[44,92,98],1,200),m.wall(r[0]+a[0]*n,r[2]+a[1]*n,i[0]+a[0]*n,i[2]+a[1]*n,r[1],r[1]+1.15,0,r[1],i[1]+1.15),m.set(t9.METAL,[44,92,98]),m.strip([[r[0]+a[0]*n,r[1]+1.16,r[2]+a[1]*n],[i[0]+a[0]*n,i[1]+1.16,i[2]+a[1]*n]],.14,t9.METAL)}}let g=n/2-42,_=n/2+42;for(let[e,t]of[[n*.13,g],[_,n*.87]]){let n=c((e+t)/2),i=(t-e)/2;m.set(t9.PLAIN,[172,168,160]),m.box(...n,i,21,1.1,1.75,r);let a=Math.round((t-e)/5);for(let n of[-1,1]){let i=c(e,n*14.5),o=c(t,n*14.5);m.set(t9.WALL,[150,70,54],2,21,6,t-e),n>0?m.wall(...o,...i,1.75,6.4):m.wall(...i,...o,1.75,6.4),m.set(t9.AWNING,n>0?[170,44,38]:[30,74,120],1,40);let s=c(e,n*14.7),l=c(t,n*14.7),u=c(t,n*18.5),d=c(e,n*18.5),f=[[s[0],5,s[1]],[d[0],4.3,d[1]],[u[0],4.3,u[1]],[l[0],5,l[1]]];m.poly(f,[r[0],0,r[1]]),m.poly(f.slice().reverse(),[r[0],0,r[1]]),m.set(t9.METAL,[44,92,98],1,200);for(let r=0;r<a;r++){let i=c(e+(t-e)*r/a,n*20.8),o=c(e+(t-e)*(r+1)/a,n*20.8);m.wall(...i,...o,1.75,2.8)}}for(let n=e+5;n<t;n+=22)for(let e of[-1,1])m.set(t9.PLAIN,[150,148,142]),m.lathe(...c(n,e*19),[[1,-6],[1,p(n)-.5]],10,!1)}for(let e of[g,_])for(let t of[-1,1]){let n=c(e,t*23.4);m.set(t9.PLAIN,[150,148,142]),m.box(...n,5,3.4,-6,7.4,r),m.set(t9.GLASS,[150,170,176],3,30,2,7),m.box(...n,3.2,2.8,7.4,16.4,r),m.set(t9.METAL,[44,92,98]),m.box(...n,3.7,3.3,16.4,17,r),m.poly([...[[-3.7,-3.3],[-3.7,3.3]].map(([e,t])=>{let i=[n[0]+r[0]*e+a[0]*t,n[1]+r[1]*e+a[1]*t];return[i[0],17,i[1]]}),[n[0],19.6,n[1]]].reverse()),m.lathe(...n,[[4.6,17],[.05,19.8]],4,!1)}i(m,o,s),oC(h.map(e=>[e[0]+o,e[1],e[2]+s]),42),u.galata={A:e,B:t,d:r,n:a,L:n,Y:p}}{let[e,t]=l(`Atatürk Köprüsü`),n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=f7(...e),a=f7(...t),s=(e[0]+t[0])/2,c=(e[1]+t[1])/2,d=[];for(let n=0;n<=40;n++){let i=n/40,o=Math.min(1,Math.min(i,1-i)/.12);d.push([e[0]+(t[0]-e[0])*i,(r+(a-r)*i)*(1-o)+6.2*o,e[1]+(t[1]-e[1])*i])}let f=new n9(12e3);o(f,s,c,d,25,{walk:3,pier:!1,thick:.9});let p=[(t[0]-e[0])/n,(t[1]-e[1])/n];for(let t=40;t<n-30;t+=24){f.set(t9.METAL,[70,74,78]),f.box(e[0]+p[0]*t-s,e[1]+p[1]*t-c,5,13,-1.5,1.6,p),f.set(t9.PLAIN,[130,130,128]);for(let n of[-8,0,8])f.box(e[0]+p[0]*t-p[1]*n-s,e[1]+p[1]*t+p[0]*n-c,.5,.5,1.6,5.4,p)}i(f,s,c),oC(d,25),u.ataturk={A:e,B:t}}{let[e,t]=l(`15 Temmuz Şehitler Köprüsü`),n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=[(t[0]-e[0])/n,(t[1]-e[1])/n],a=1e9,s=-1e9;for(let t=0;t<n;t+=5)e[1]+r[1]*t>Z.Z0+20&&m7(e[0]+r[0]*t,e[1]+r[1]*t)<-3&&(a=Math.min(a,t),s=Math.max(s,t));let c=s+8,d=c-1074,f=(d+c)/2,p=t=>[e[0]+r[0]*t,e[1]+r[1]*t],m=p(f)[0],h=p(f)[1],g=p(d),_=p(c),v=new n9(16e3,20);v.or=128,function(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1],o=Math.hypot(i,a),s=[i/o,a/o],c=[-s[1],s[0]],l=(e,n)=>[t[0]+s[0]*e+c[0]*n,t[1]+s[1]*e+c[1]*n],u=[168,176,182],d=e=>r.deck+2.5*(1-((e-o/2)/(o/2))**2)*(e>0&&e<o),f=[];for(let e=-r.ext[0];e<=o+r.ext[1];e+=20){let t=l(e,0);f.push([t[0],d(e),t[1]])}e.set(t9.FLAT,[92,94,98]),e.strip(f,r.w,t9.FLAT,3);for(let t of[-1,1])for(let n=-r.ext[0];n<o+r.ext[1]-1;n+=20){e.set(t9.METAL,[190,60,50]);let i=l(n,t*r.w*.49),a=l(n+20,t*r.w*.49);e.wall(...i,...a,d(n)+.1,d(n)+1.2)}for(let t of[0,o]){e.set(t9.METAL,u);for(let n of[-1,1]){let i=l(t,n*(r.w*.5+1.5));e.box(...i,2.6,2,-3,r.towerH,s)}for(let n of[r.deck-6,r.deck+(r.towerH-r.deck)*.5,r.towerH-6]){let i=l(t,0);e.box(...i,1.7,r.w*.5+1.5,n,n+4.5,s)}}e.set(t9.METAL,[206,210,212]);let p=(t,n,r)=>{n[0]-t[0],n[1]-t[1],n[2]-t[2];let i=[-s[1]*r,0,s[0]*r];e.poly([[t[0]-i[0],t[1],t[2]-i[2]],[n[0]-i[0],n[1],n[2]-i[2]],[n[0]+i[0],n[1],n[2]+i[2]],[t[0]+i[0],t[1],t[2]+i[2]]]),e.poly([[t[0],t[1]-r,t[2]],[n[0],n[1]-r,n[2]],[n[0],n[1]+r,n[2]],[t[0],t[1]+r,t[2]]]),e.poly([[t[0],t[1]+r,t[2]],[n[0],n[1]+r,n[2]],[n[0],n[1]-r,n[2]],[t[0],t[1]-r,t[2]]])},m=e=>e<0?r.towerH+(r.towerH-r.deck-2)*e/r.ext[0]:e>o?r.towerH-(r.towerH-r.deck-2)*(e-o)/r.ext[1]:r.deck+5+(r.towerH-r.deck-5)*((e-o/2)/(o/2))**2;for(let e of[-1,1]){let t=e*(r.w*.5+1.2),n=null;for(let e=-r.ext[0];e<=o+r.ext[1]+.1;e+=18){let r=l(e,t),i=[r[0],m(e),r[1]];n&&p(n,i,.42),e>4&&e<o-4&&p([r[0],d(e),r[1]],[r[0]+.01,m(e),r[1]],.09),n=i}}}(v,[g[0]-m,g[1]-h],[_[0]-m,_[1]-h],{deck:64,towerH:165,w:33,ext:[231,255]}),i(v,m,h),u.bosphorus={A:g,B:_,w0:a,w1:s,L:n};let y=[];for(let e=0;e<=n;e+=20){let t=p(e),n=64;e<d-231&&(n=Math.max(f7(...t)+.3,64-(d-231-e)*.05)),e>c+255?n=Math.max(f7(...t)+.3,64-(e-c-255)*.05):e>d&&e<c&&(n=64+2.5*(1-((e-d-537)/537)**2)),y.push([t[0],n,t[1]])}oC(y,33);let b=new n9(12e3,20);for(let e of[y.filter((e,t)=>t*20>=c+240),y.filter((e,t)=>t*20<=d-215)])e.length>1&&o(b,m,h,e,33,{thick:2});i(b,m,h)}{let[e,t]=(()=>{let e=Z.rails.filter(e=>e.c===3&&e.b&&iC(e.p)>600),[t,n]=s(e[0]);return[t,n]})(),n=(e[0]+t[0])/2,r=(e[1]+t[1])/2,a=Math.max(f7(...e),13),o=Math.max(f7(...t),13),c=new n9(9e3,30);(function(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1],o=Math.hypot(i,a),s=[i/o,a/o],c=[-s[1],s[0]],l=(e,n)=>[t[0]+s[0]*e+c[0]*n,t[1]+s[1]*e+c[1]*n],u=[];for(let e=0;e<=o+1;e+=o/24){let t=l(e,0);u.push([t[0],r.y[0]+(r.y[1]-r.y[0])*e/o,t[1]])}let d=e=>r.y[0]+(r.y[1]-r.y[0])*e/o;e.set(t9.FLAT,[196,198,200]),e.strip(u,13,t9.FLAT,2.2),e.set(t9.METAL,[226,228,230]);for(let t of r.t){let n=l(t,0);e.lathe(...n,[[2.1,-4],[1.7,d(t)],[1.1,r.h],[.1,r.h+1.5]],10,!1);for(let i of[-1,1])for(let a=1;a<=5;a++){let o=l(t+i*a*11,0),s=[n[0],r.h-4-(5-a)*3,n[1]],u=[o[0],d(t)+.3,o[1]];for(let t of[.12]){let n=[c[0]*t,0,c[1]*t];e.poly([[s[0]-n[0],s[1],s[2]-n[2]],[u[0]-n[0],u[1],u[2]-n[2]],[u[0]+n[0],u[1],u[2]+n[2]],[s[0]+n[0],s[1],s[2]+n[2]]]),e.poly([[s[0],s[1]-t,s[2]],[u[0],u[1]-t,u[2]],[u[0],u[1]+t,u[2]],[s[0],s[1]+t,s[2]]])}}}for(let t=o*.08;t<o;t+=o*.13)if(r.t.every(e=>Math.abs(t-e)>20)){let n=l(t,0);e.set(t9.PLAIN,[190,190,188]),e.lathe(...n,[[1.4,-4],[1.4,d(t)-1.5]],10,!1)}})(c,[e[0]-n,e[1]-r],[t[0]-n,t[1]-r],{y:[Math.min(a,17),Math.min(o,17)],h:65,t:[[-1479,-937],[-1586,-791]].map(n=>((n[0]-e[0])*(t[0]-e[0])+(n[1]-e[1])*(t[1]-e[1]))/Math.hypot(t[0]-e[0],t[1]-e[1]))}),i(c,n,r),u.metro={A:e,B:t,y:[Math.min(a,17),Math.min(o,17)]}}let d=new Set([`Galata Köprüsü`,`Atatürk Köprüsü`,`15 Temmuz Şehitler Köprüsü`]),f=[[u.galata.A,u.galata.B,23],[u.ataturk.A,u.ataturk.B,14.5],[u.bosphorus.A,u.bosphorus.B,18]].map(([e,t,n])=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]);return[e,(t[0]-e[0])/r,(t[1]-e[1])/r,r,n]}),p=e=>{let t=e.length>>2;return e.length>4?[e[t*2],e[t*2+1]]:[(e[0]+e[2])/2,(e[1]+e[3])/2]},m=e=>{let t=aC(e.p,12),n=0;for(let e of t)for(let[t,r,i,a,o]of f){let s=(e[0]-t[0])*r+(e[1]-t[1])*i;if(s>-4&&s<a+4&&Math.abs((e[1]-t[1])*r-(e[0]-t[0])*i)<o){n++;break}}return n>t.length*.6},h=[];for(let e of Z.roads)e.f&1&&!d.has(Z.names[e.n])&&(e.c!==10&&iC(e.p)>2||e.c===10&&m7(...p(e.p))<.5)&&!m(e)&&h.push([e.p,e.w+(e.c<=5?2.4:.6),e.c<=7]);for(let e of Z.rails)e.b&&e.c!==3&&iC(e.p)>7&&!(e.c===0&&Math.abs(e.p[0]+1e3)<180)&&h.push([e.p,4.4,!1]);let g=new Map;for(let e of h){let t=Math.floor(e[0][0]/800)*1e3+Math.floor(e[0][1]/800);(g.get(t)||g.set(t,[]).get(t)).push(e)}let _=[];for(let e of g.values()){let t=Math.floor(e[0][0][0]/800)*800+400,n=Math.floor(e[0][0][1]/800)*800+400,r=new n9(8e3,20);for(let[i,a,s]of e){let e=aC(i,9),c=e.length-1,l=f7(...e[0]),u=f7(...e[c]),d=!1;for(let t of e)m7(...t)<-4&&(d=!0);let f=iC(i),p=d?f>700?24:f>200?9:5:0,m=e.map((e,t)=>{let n=t/c,r=Math.min(1,Math.min(n,1-n)/.3),i=l+(u-l)*n;return[e[0],Math.max(i+.12,p*r*(2-r),d?0:Math.min(i+3,f7(...e)+.12)),e[1]]});oC(m,a),_.push(()=>o(r,t,n,m,a,{road:s,walk:a>8?1.2:.35,thick:a>6?1:.5}))}_.push(()=>{r.n&&i(r,t,n)})}for(let e of _)e();for(let[e,t,n]of r){a9(e,(e,t)=>f7(e,t),t,n,[[0,e.ni]],tC);let r=tC.length;a9(e,cC,t,n,[[0,e.ni]],tC);for(let e=r+5;e<tC.length;e+=6)tC[e]+=.9}{let e=0;for(let t=0;t<tC.length;t+=6){let n=(tC[t]+tC[t+2])/2,r=(tC[t+1]+tC[t+3])/2,i=f7(n,r);if(!(tC[t+5]-i<1.45&&tC[t+4]-i<1&&(pC(n,r)||dC(tC[t],tC[t+1],tC[t+2],tC[t+3])))){for(let n=0;n<6;n++)tC[e+n]=tC[t+n];e+=6}}tC.length=e}return u}(a,d.mat),h=new eC(a,fk,p),g=new _D(a,fk,h,m),_=new aO(a,fk);(function(e){let t=[],n=[];for(let e of Z.rails){if(e.b||e.c===3)continue;let r=e.p;e.c;for(let i of[-.72,.72])for(let a of[0]){let a=null;for(let o=0;o<r.length;o+=2){let s=Math.max(0,o-2),c=Math.min(r.length-2,o+2),l=r[c]-r[s],u=r[c+1]-r[s+1],d=Math.hypot(l,u)||1;l/=d,u/=d;let f=[r[o]-u*i,r[o+1]+l*i,-u,l];if(a){let r=Math.hypot(f[0]-a[0],f[1]-a[1]),i=Math.max(1,Math.ceil(r/8));for(let r=0;r<i;r++){let o=t.length/3;for(let n of[r/i,(r+1)/i])for(let r of[-.045,.045]){let i=a[0]+(f[0]-a[0])*n+a[2]*r,o=a[1]+(f[1]-a[1])*n+a[3]*r;t.push(i,lC(i,o)+(e.c===2?.14:.035),o)}n.push(o,o+1,o+2,o+1,o+3,o+2)}}a=f}}}let r=new J;r.setAttribute(`position`,new q(t,3)),r.setIndex(n),r.computeVertexNormals();let i=new gu(r,new a_({color:9277588,roughness:.35,metalness:.7,side:2}));i.receiveShadow=!0,e.add(i)})(a),function(e,t,n,r,i){let a=Z.wallS,o=Z.wallC,s=new Map;for(let e=0;e<o.length;e++){let t=Math.floor(a[e*4]/800)*1e3+Math.floor(a[e*4+1]/800);(s.get(t)||s.set(t,[]).get(t)).push(e)}let c=0;for(let l of s.values()){let s=Math.floor(a[l[0]*4]/800)*800+400,u=Math.floor(a[l[0]*4+1]/800)*800+400,d=new n(16e3,20);for(let e of l){let t=o[e],[n,i,l,f]=a.subarray(e*4,e*4+4),p=t===2,m=t===4,[h,g]=eS[t],_=Math.hypot(l-n,f-i),v=Math.max(1,Math.ceil(_/(p?3.2:12))),y=(l-n)/(_||1),b=(f-i)/(_||1);for(let e=0;e<v;e++){let a=(e+.5)/v,o=n+(l-n)*a,x=i+(f-i)*a;if(m7(o,x)<-1)continue;let S=f7(o,x),C=_/v/2;if(t===1)d.set(r.METAL,[52,56,54],1,200),d.wall(o-s-y*C,x-u-b*C,o-s+y*C,x-u+b*C,S,S+h);else if(d.set(p?r.BYZ:r.PLAIN,p?[168,152,128]:m?[58,78,36]:t===5?[196,194,188]:[184,176,162],1,7),d.box(o-s,x-u,C+.02,g,S-1.5,S+h,[y,b],!0,r.FLAT),p&&e&1&&d.box(o-s,x-u,.8,g,S+h,S+h+1.3,[y,b],!0,r.FLAT),c+=C*2,p&&c>48&&!E9(o,x,6.2,e=>e.c>0&&e.c<=10)){c=0,d.box(o-s,x-u,3.6,4,S-2,S+11,[y,b],!0,r.FLAT);let e=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[o+y*3.6*e-b*4*t,x+b*3.6*e+y*4*t]);e.forEach((t,n)=>Z.wallT.push([...t,...e[(n+1)%4],.05,S-2,S+11]))}}}d.n&&e.add(i(d.out(),t,s,u,1/d.Q))}}(a,d.mat,n9,t9,mT),function(){wC.deck=tC;let e=Z.wallS,t=Z.wallC;for(let n=0;n<t.length;n++){let[r,i]=eS[t[n]],a=n*4;EC(yC,bC,TC(e[a],e[a+1],e[a+2],e[a+3],i,0,0,r),hC)}for(let e of Z.wallT||[])EC(yC,bC,TC(...e),hC);for(let e=0;e<tC.length;e+=6)EC(yC,bC,TC(tC[e],tC[e+1],tC[e+2],tC[e+3],.05,tC[e+4],tC[e+5]),hC)}();let v=new mE(a);n(),await r();let y=new uO,b=new lO(o,e.domElement,h);wC.street=h,wC.player=b;let x=new sk({scene:a,cam:o,P:b,snd:y,env:l,street:h,crowd:g,traffic:_,qual:dk});x.hour=x.cfg.hour,l.rain=+!!x.cfg.rain,l.set(x.hour),x.text(),x.fly0();let S=u.init(),C=lk.get(`cam`),w=e=>{let t=e.split(`,`).map(Number),[n,r]=h7(t[0],t[1]),[i,a]=h7(t[3],t[4]);o.position.set(n,t[2]<60?f7(n,r)+t[2]:t[2],r),o.lookAt(i,t[5]<60?f7(i,a)+t[5]:t[5],a)};C&&(w(C),lk.get(`h`)&&l.set(+lk.get(`h`)),ck(`load`).remove()),addEventListener(`resize`,()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),x.bm&&(x.bm.dirty=1)});let T=performance.now(),E=0,D=0,O=0,k=T,A=t=>{let n=performance.now(),r=(n-T)/1e3,s=Math.min(.05,r);T=n,x7.uTime.value=(n-k)/1e3;let f=C?[]:x.update(s),m=o.position;if(!C&&x.phase!==`menu`&&!x.paused&&(x.hour=(x.hour+s/120)%24,Math.abs(x.hour-l.hour)>.06&&l.set(x.hour)),d.update(m),u.update(m),p.update(m),h.update(m),wC.dyn.length=0,g.update(m,s,f),_.update(m,s,1-x7.uNight.value,x.playing()&&b.mode!==`fly`?b:null),l.update(o,x7.uTime.value),v.update(o,s,l.rain),!window.__pause||window.__one){let t=performance.now();if(e.render(a,o),window.__one&&(e.getContext().finish(),window.__one=0,window.__rt=performance.now()-t),E++,D+=r,++O===45){let t=D/45*1e3;D=O=0;let n=Math.min(devicePixelRatio,fk.pr),r=i;t>27&&i>.6?r=Math.max(.6,i*.86):t<17.4&&i<n&&(r=Math.min(n,i*1.07)),r!==i&&!document.hidden&&!window.__fixed&&(i=r,e.setPixelRatio(i))}}window.__st={n:E,loaded:d.loaded,q:c.q.length,busy:c.w.reduce((e,t)=>e+t.busy,0),calls:e.info.render.calls,tris:e.info.render.triangles,pr:i},requestAnimationFrame(()=>A())};window.__dbg={scene:a,camera:o,renderer:e,env:l,world:Z,U:x7,THREE:c3,ll2xz:h7,terrainH:f7,bld:d,terrain:u,pool:c,water:f,trees:p,street:h,bridges:m,groundH:lC,crowd:g,traffic:_,game:x,P:b,near:b7,shore:m7,deckAt:sC,decks:()=>nC.flatMap(e=>e.pts.slice(1).map((t,n)=>[e.pts[n],t,e.w])),solid:(e,t,n=.4)=>!!C9(e,t,n),phys:wC,depth:bw,floorH:uw,freeAt:tT,reachable:nT,adj:eD,route:nD,move:eT},window.__view=w,A(),n(3),await S;let j=performance.now();for(;!C&&c.q.filter(e=>e.pri<500).length&&performance.now()-j<12e3;)await new Promise(e=>setTimeout(e,80));C||(ck(`menu`).hidden=!1,ck(`load`).classList.add(`off`),setTimeout(()=>ck(`load`)?.remove(),900)),window.__ready=1})().catch(e=>{console.error(e),ck(`load`)&&(ck(`load`).innerHTML=`<h1 class="ttl">${Q(`title`)}</h1><p>${Q(e&&e.gl?`webgl`:`err`)}</p>`)});