"use strict";(()=>{var Bp=0,Ih=1,kp=2;var mr=1,zp=2,fo=3,Hi=0,xn=1,Hn=2,gr=0,po=1,Ph=2,Lh=3,Nh=4,Hp=5;var xr=100,Gp=101,Vp=102,Wp=103,Xp=104,qp=200,Yp=201,Zp=202,$p=203,Dh=204,Fh=205,Kp=206,Jp=207,jp=208,Qp=209,em=210,tm=211,nm=212,im=213,sm=214,Ul=0,Ol=1,Bl=2,qr=3,kl=4,zl=5,Hl=6,Gl=7,pc=0,rm=1,om=2,Gi=0,Uh=1,Oh=2,Bh=3,Ta=4,kh=5,zh=6,Hh=7,ph="attached",am="detached",Gh=300,_r=301,mo=302,mc=303,gc=304,Ui=1e3,fi=1001,Yr=1002,Ut=1003,xc=1004;var yr=1005;var sn=1006,go=1007;var mi=1008;var Yn=1009,Vh=1010,Wh=1011,xo=1012,_c=1013,wi=1014,ii=1015,Ti=1016,yc=1017,vc=1018,vr=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,gi=1023,as=1026,xs=1027,Mc=1028,Sc=1029,Ds=1030,bc=1031;var wc=1033,Ea=33776,Aa=33777,Ra=33778,Ca=33779,Tc=35840,Ec=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Lc=37488,Nc=37489,Ia=37490,Dc=37491,Fc=37808,Uc=37809,Oc=37810,Bc=37811,kc=37812,zc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,$c=36492,Kc=36494,Jc=36495,jc=36283,Qc=36284,Pa=36285,eu=36286;var Qs=2300,er=2301,Dl=2302,mh=2303,gh=2400,xh=2401,_h=2402,lm=2500;var $h=0,La=1,_o=2,cm=3200;var Na=0,um=1,_s="",Ft="srgb",On="srgb-linear",Qo="linear",At="srgb";var Fl=7680;var hm=519,fm=512,dm=513,pm=514,Kh=515,mm=516,gm=517,Jh=518,jh=519,Qh=35044,Mr=35048;var ef="300 es",di=2e3,Zr=2001;function _g(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=$r("canvas");return i.style.display="block",i}var qd={},Kr=null;function ea(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function _m(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=_m(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=_m(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function js(...i){let e=i.join(" ");e in qd||(qd[e]=!0,Ke(...i))}function ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vm={[Ul]:Ul,[Bl]:Hl,[kl]:kl,[qr]:zl,[Ol]:Ol,[Hl]:Bl,[Gl]:Gl,[zl]:qr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,$o=Math.PI/180,tr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function tf(i,e){return(i%e+e)%e}function vg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ko(i,e,t){return(1-t)*i+t*e}function Sg(i,e,t,n){return Ko(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(tf(i,e*2)-e)}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Eg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ag(i,e){return i+Math.random()*(e-i)}function Rg(i){return i*(.5-Math.random())}function Cg(i){i!==void 0&&(Yd=i);let e=Yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ig(i){return i*$o}function Pg(i){return i*tr}function Lg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,e){if(e.constructor===Float32Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rf(i,e){if(e.constructor===Float32Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nu={DEG2RAD:$o,RAD2DEG:tr,generateUUID:Ei,clamp:gt,euclideanModulo:tf,mapLinear:vg,inverseLerp:Mg,lerp:Ko,damp:Sg,pingpong:bg,smoothstep:wg,smootherstep:Tg,randInt:Eg,randFloat:Ag,randFloatSpread:Rg,seededRandom:Cg,degToRad:Ig,radToDeg:Pg,isPowerOfTwo:Lg,ceilPowerOfTwo:Ng,floorPowerOfTwo:nf,setQuaternionFromProperEuler:Dg,normalize:rf,denormalize:sf},hf=class hf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hf.prototype.isVector2=!0;var Le=hf,dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);x=Math.sin(x*v)/b,a=Math.sin(a*v)/b,l=l*x+d*a,c=c*x+f*a,u=u*x+p*a,h=h*x+_*a}else{l=l*x+d*a,c=c*x+f*a,u=u*x+p*a,h=h*x+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ff=class ff{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ff.prototype.isVector3=!0;var V=ff,Hu=new V,Zd=new dn,df=class df{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],x=s[6],v=s[1],b=s[4],y=s[7],A=s[2],w=s[5],g=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*m+a*b+l*w,r[6]=o*x+a*y+l*g,r[1]=c*_+u*v+h*A,r[4]=c*m+u*b+h*w,r[7]=c*x+u*y+h*g,r[2]=d*_+f*v+p*A,r[5]=d*m+f*b+p*w,r[8]=d*x+f*y+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};df.prototype.isMatrix3=!0;var at=df,Gu=new at,$d=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Qo,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:At,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var mt=Fg();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=$r("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,Jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vu(s[o].image)):r.push(Vu(s[o]))}else r=Vu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Og=0,Wu=new V,rn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=sn,o=mi,a=gi,l=Yn,c=i.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ei(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Gh;rn.DEFAULT_ANISOTROPY=1;var pf=class pf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,A=(x+1)/2,w=(u+d)/4,g=(h+_)/4,S=(p+m)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=g/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pf.prototype.isVector4=!0;var Ct=pf,Wl=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dc=class dc{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ts.crossVectors(n,jn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ts.crossVectors(n,jn)),Ts.normalize(),al.crossVectors(jn,Ts),s[0]=Ts.x,s[4]=al.x,s[8]=jn.x,s[1]=Ts.y,s[5]=al.y,s[9]=jn.y,s[2]=Ts.z,s[6]=al.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],v=n[3],b=n[7],y=n[11],A=n[15],w=s[0],g=s[4],S=s[8],P=s[12],T=s[1],R=s[5],U=s[9],k=s[13],L=s[2],q=s[6],Z=s[10],I=s[14],z=s[3],B=s[7],H=s[11],Y=s[15];return r[0]=o*w+a*T+l*L+c*z,r[4]=o*g+a*R+l*q+c*B,r[8]=o*S+a*U+l*Z+c*H,r[12]=o*P+a*k+l*I+c*Y,r[1]=u*w+h*T+d*L+f*z,r[5]=u*g+h*R+d*q+f*B,r[9]=u*S+h*U+d*Z+f*H,r[13]=u*P+h*k+d*I+f*Y,r[2]=p*w+_*T+m*L+x*z,r[6]=p*g+_*R+m*q+x*B,r[10]=p*S+_*U+m*Z+x*H,r[14]=p*P+_*k+m*I+x*Y,r[3]=v*w+b*T+y*L+A*z,r[7]=v*g+b*R+y*q+A*B,r[11]=v*S+b*U+y*Z+A*H,r[15]=v*P+b*k+y*I+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],x=e[15],v=l*f-c*d,b=a*f-c*h,y=a*d-l*h,A=o*f-c*u,w=o*d-l*u,g=o*h-a*u;return t*(_*v-m*b+x*y)-n*(p*v-m*A+x*w)+s*(p*b-_*A+x*g)-r*(p*y-_*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],x=e[15],v=t*a-n*o,b=t*l-s*o,y=t*c-r*o,A=n*l-s*a,w=n*c-r*a,g=s*c-r*l,S=u*_-h*p,P=u*m-d*p,T=u*x-f*p,R=h*m-d*_,U=h*x-f*_,k=d*x-f*m,L=v*k-b*U+y*R+A*T-w*P+g*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/L;return e[0]=(a*k-l*U+c*R)*q,e[1]=(s*U-n*k-r*R)*q,e[2]=(_*g-m*w+x*A)*q,e[3]=(d*w-h*g-f*A)*q,e[4]=(l*T-o*k-c*P)*q,e[5]=(t*k-s*T+r*P)*q,e[6]=(m*y-p*g-x*b)*q,e[7]=(u*g-d*y+f*b)*q,e[8]=(o*U-a*T+c*S)*q,e[9]=(n*T-t*U-r*S)*q,e[10]=(p*w-_*y+x*v)*q,e[11]=(h*y-u*w-f*v)*q,e[12]=(a*P-o*R-l*S)*q,e[13]=(t*R-n*P+s*S)*q,e[14]=(_*b-p*A-m*v)*q,e[15]=(u*A-h*b+d*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,_=o*u,m=o*h,x=a*h,v=l*c,b=l*u,y=l*h,A=n.x,w=n.y,g=n.z;return s[0]=(1-(_+x))*A,s[1]=(f+y)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+x))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+b)*g,s[9]=(m-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Lr.set(s[0],s[1],s[2]).length(),a=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,u=1/a,h=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===di)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Zr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dc.prototype.isMatrix4=!0;var st=dc,Lr=new V,vi=new st,Bg=new V(0,0,0),kg=new V(1,1,1),Ts=new V,al=new V,jn=new V,Jd=new st,jd=new dn,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,Qd=new V,Nr=new dn,es=new st,ll=new V,ko=new V,Hg=new V,Gg=new dn,ep=new V(1,0,0),tp=new V(0,1,0),np=new V(0,0,1),ip={type:"added"},Vg={type:"removed"},Dr={type:"childadded",child:null},Xu={type:"childremoved",child:null},Ot=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new ti,n=new dn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new at}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ll.copy(e):ll.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ko,ll,this.up):es.lookAt(ll,ko,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(es),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new V(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},cl={h:0,s:0,l:0};function qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=tf(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qu(o,r,e+1/3),this.g=qu(o,r,e),this.b=qu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return mt.workingToColorSpace(En.copy(this),e),Math.round(gt(En.r*255,0,255))*65536+Math.round(gt(En.g*255,0,255))*256+Math.round(gt(En.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ft){mt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(cl);let n=Ko(Es.h,cl.h,t),s=Ko(Es.s,cl.s,t),r=Ko(Es.l,cl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Oe;Oe.NAMES=Mm;var ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new V,ts=new V,Yu=new V,ns=new V,Fr=new V,Ur=new V,sp=new V,Zu=new V,$u=new V,Ku=new V,Ju=new Ct,ju=new Ct,Qu=new Ct,Ps=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),ts.subVectors(n,t),Yu.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(ts),l=Mi.dot(Yu),c=ts.dot(ts),u=ts.dot(Yu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ju.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),ts.subVectors(e,t),Mi.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Mi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Ur.subVectors(r,n),Zu.subVectors(e,n);let l=Fr.dot(Zu),c=Ur.dot(Zu);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,s);let u=Fr.dot($u),h=Ur.dot($u);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Fr,o);Ku.subVectors(e,r);let f=Fr.dot(Ku),p=Ur.dot(Ku);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ur,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return sp.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(sp,a);let x=1/(m+_+d);return o=_*x,a=d*x,t.copy(n).addScaledVector(Fr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),hl.subVectors(this.max,zo),Or.subVectors(e.a,zo),Br.subVectors(e.b,zo),kr.subVectors(e.c,zo),As.subVectors(Br,Or),Rs.subVectors(kr,Br),Ys.subVectors(Or,kr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Ys.z,Ys.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Ys.z,0,-Ys.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Ys.y,Ys.x,0];return!eh(t,Or,Br,kr,hl)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Or,Br,kr,hl))?!1:(fl.crossVectors(As,Rs),t=[fl.x,fl.y,fl.z],eh(t,Or,Br,kr,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,ul=new Bn,Or=new V,Br=new V,kr=new V,As=new V,Rs=new V,Ys=new V,zo=new V,hl=new V,fl=new V,Zs=new V;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Kt=new V,dl=new Le,Xg=0,ut=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}};var ir=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=new Bn,Ho=new V,th=new V,Wn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(th)),this.expandByPoint(Ho.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yg=0,hi=new st,nh=new Ot,zr=new V,Qn=new Bn,Go=new Bn,fn=new V,Et=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_g(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Qn.min,Go.min),Qn.expandByPoint(fn),fn.addVectors(Qn.max,Go.max),Qn.expandByPoint(fn)):(Qn.expandByPoint(Go.min),Qn.expandByPoint(Go.max))}Qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(e,c),fn.add(zr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let u=new V,h=new V,d=new V,f=new Le,p=new Le,_=new Le,m=new V,x=new V;function v(P,T,R){c[P]=c[T]=c[R]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,R),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(U),a[P].add(m),a[T].add(m),a[R].add(m),l[P].add(x),l[T].add(x),l[R].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,T=b.length;P<T;++P){let R=b[P],U=R.start,k=R.count;for(let L=U,q=U+k;L<q;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new V,A=new V,w=new V,g=new V;function S(P){w.fromBufferAttribute(s,P),g.copy(w);let T=a[P];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),A.crossVectors(g,T);let U=A.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,T=n.count;P<T;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let x=0;x<u;x++)d[p++]=c[f++]}return new ut(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new V,eo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.data.array)}},ih=new V,Zg=new V,$g=new at,bi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$g.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kg=0,kn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=po,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Fh,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ss=new V,sh=new V,pl=new V,ml=new V,rr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sh).addScaledVector(pl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),A=Math.abs(c),w=Math.abs(u),g,S,P,T,R,U,k,L,q,Z,I,z;if(y>=A&&y>=w?(P=l,U=h,q=p,z=x,l>=0?(g=c,S=u,T=d,R=f,k=_,L=m,Z=v,I=b):(g=u,S=c,T=f,R=d,k=m,L=_,Z=b,I=v)):A>=w?(P=c,U=d,q=_,z=v,c>=0?(g=u,S=l,T=f,R=h,k=m,L=p,Z=b,I=x):(g=l,S=u,T=h,R=f,k=p,L=m,Z=x,I=b)):(P=u,U=f,q=m,z=b,u>=0?(g=l,S=c,T=h,R=d,k=p,L=_,Z=x,I=v):(g=c,S=l,T=d,R=h,k=_,L=p,Z=v,I=x)),P===0)return null;let B=g/P,H=S/P,Y=1/P,te=T-B*U,ae=R-H*U,W=k-B*q,fe=L-H*q,ye=Z-B*z,Ie=I-H*z,we=ye*fe-Ie*W,ke=te*Ie-ae*ye,dt=W*ae-fe*te;if(s){if(we<0||ke<0||dt<0)return null}else if((we<0||ke<0||dt<0)&&(we>0||ke>0||dt>0))return null;let de=we+ke+dt;if(de===0)return null;let ve=Y*(we*U+ke*q+dt*z);return(de>0?ve<0:ve>0)?null:this.at(ve/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},op=new st,$s=new rr,gl=new Wn,ap=new V,xl=new V,_l=new V,yl=new V,rh=new V,vl=new V,lp=new V,Ml=new V,et=class extends Ot{constructor(e=new Et,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){vl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(rh.fromBufferAttribute(h,e),o?vl.addScaledVector(rh,u):vl.addScaledVector(rh.sub(t),u))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(gl.containsPoint($s.origin)===!1&&($s.intersectSphere(gl,ap)===null||$s.origin.distanceToSquared(ap)>(e.far-e.near)**2))&&(op.copy(r).invert(),$s.copy(e.ray).applyMatrix4(op),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=b;y<A;y+=3){let w=a.getX(y),g=a.getX(y+1),S=a.getX(y+2);s=Sl(this,x,e,n,c,u,h,w,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Sl(this,o,e,n,c,u,h,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=b;y<A;y+=3){let w=y,g=y+1,S=y+2;s=Sl(this,x,e,n,c,u,h,w,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=m,b=m+1,y=m+2;s=Sl(this,o,e,n,c,u,h,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jg(i,e,t,n,s,r,o,a){let l;if(e.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:i}}function Sl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,xl),i.getVertexPosition(l,_l),i.getVertexPosition(c,yl);let u=Jg(i,e,t,n,xl,_l,yl,lp);if(u){let h=new V;Ps.getBarycoord(lp,xl,_l,yl,h),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,l,c,h,new Le)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,l,c,h,new Le)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Ps.getNormal(xl,_l,yl,d.normal),u.face=d,u.barycoord=h}return u}var Vo=new Ct,cp=new Ct,up=new Ct,jg=new Ct,hp=new st,bl=new V,oh=new Wn,fp=new st,ah=new rr,sa=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),e.ray.intersectsSphere(oh)!==!1&&(fp.copy(s).invert(),ah.copy(e.ray).applyMatrix4(fp),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;cp.fromBufferAttribute(s.attributes.skinIndex,e),up.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vo.copy(t),t.set(0,0,0,0)):(Vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=up.getComponent(r);if(o!==0){let a=cp.getComponent(r);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(jg.copy(Vo).applyMatrix4(hp),o)}}return t.isVector4&&(t.w=Vo.w),t.applyMatrix4(this.bindMatrixInverse)}},to=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},no=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,u=Ut,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new st,Qg=new st,ra=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Qg;dp.multiplyMatrices(a,t[r]),dp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new no(t,e,e,gi,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ls=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new st,pp=new st,wl=[],mp=new Bn,ex=new st,Wo=new et,Xo=new Wn,An=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),mp.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Xo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),pp.multiplyMatrices(n,Hr),Wo.matrixWorld=pp,Wo.raycast(e,wl);for(let o=0,a=wl.length;o<a;o++){let l=wl[o];l.instanceId=r,l.object=this,t.push(l)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,Mc,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Wn,tx=new Le(.5,.5),Tl=new V,Ls=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],v=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,x-p,A-v).normalize(),s[1].setComponents(c+o,f+u,x+p,A+v).normalize(),s[2].setComponents(c+a,f+h,x+_,A+b).normalize(),s[3].setComponents(c-a,f-h,x-_,A-b).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,x-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,x-m,A-y).normalize(),t===di)s[5].setComponents(c+l,f+d,x+m,A+y).normalize();else if(t===Zr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=tx.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gp=new st,ql=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(gp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var io=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yl=new V,Zl=new V,xp=new st,qo=new rr,El=new Wn,lh=new V,_p=new V,or=class extends Ot{constructor(e=new Et,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yl.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Zl);e.setAttribute("lineDistance",new wt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;xp.copy(s).invert(),qo.copy(e.ray).applyMatrix4(xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let x=u.getX(_),v=u.getX(_+1),b=Al(this,e,qo,l,x,v,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),x=Al(this,e,qo,l,_,m,p-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let x=Al(this,e,qo,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Al(this,e,qo,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Al(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Yl.fromBufferAttribute(a,s),Zl.fromBufferAttribute(a,r),t.distanceSqToSegment(Yl,Zl,lh,_p)>n)return;lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:_p.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yp=new V,vp=new V,ar=class extends or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)yp.fromBufferAttribute(t,s),vp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yp.distanceTo(vp);e.setAttribute("lineDistance",new wt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mp=new st,yh=new rr,Rl=new Wn,Cl=new V,cs=class extends Ot{constructor(e=new Et,t=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;Mp.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Cl.fromBufferAttribute(h,m),Sp(Cl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Cl.fromBufferAttribute(h,p),Sp(Cl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sp(i,e,t,n,s,r,o){let a=yh.distanceSqToPoint(i);if(a<t){let l=new V;yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends rn{constructor(e=[],t=_r,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends rn{constructor(e,t,n=wi,s,r,o,a=Ut,l=Ut,c,u=as,h=1){if(u!==as&&u!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends hs{constructor(e,t=wi,n=_r,s,r,o=Ut,a=Ut,l,c=as){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function p(_,m,x,v,b,y,A,w,g,S,P){let T=y/g,R=A/S,U=y/2,k=A/2,L=w/2,q=g+1,Z=S+1,I=0,z=0,B=new V;for(let H=0;H<Z;H++){let Y=H*R-k;for(let te=0;te<q;te++){let ae=te*T-U;B[_]=ae*v,B[m]=Y*b,B[x]=L,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[x]=w>0?1:-1,u.push(B.x,B.y,B.z),h.push(te/g),h.push(1-H/S),I+=1}}for(let H=0;H<S;H++)for(let Y=0;Y<g;Y++){let te=d+Y+q*H,ae=d+Y+q*(H+1),W=d+(Y+1)+q*(H+1),fe=d+(Y+1)+q*H;l.push(te,ae,fe),l.push(ae,W,fe),z+=6}a.addGroup(f,z,P),f+=z,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xn=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,_=[],m=n/2,x=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function v(){let y=new V,A=new V,w=0,g=(t-e)/n;for(let S=0;S<=r;S++){let P=[],T=S/r,R=T*(t-e)+e;for(let U=0;U<=s;U++){let k=U/s,L=k*l+a,q=Math.sin(L),Z=Math.cos(L);A.x=R*q,A.y=-T*n+m,A.z=R*Z,h.push(A.x,A.y,A.z),y.set(q,g,Z).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-T),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let T=_[P][S],R=_[P+1][S],U=_[P+1][S+1],k=_[P][S+1];(e>0||P!==0)&&(u.push(T,R,k),w+=3),(t>0||P!==r-1)&&(u.push(R,U,k),w+=3)}c.addGroup(x,w,0),x+=w}function b(y){let A=p,w=new Le,g=new V,S=0,P=y===!0?e:t,T=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let L=U/s*l+a,q=Math.cos(L),Z=Math.sin(L);g.x=P*Z,g.y=m*T,g.z=P*q,h.push(g.x,g.y,g.z),d.push(0,T,0),w.x=q*.5+.5,w.y=Z*.5*T+.5,f.push(w.x,w.y),p++}for(let U=0;U<s;U++){let k=A+U,L=R+U;y===!0?u.push(L,L+1,k):u.push(L+1,L,k),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class i extends Xn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$l=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new V,y=new V,A=new V;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],y),f(t[w+2],A),l(b,y,A,v)}function l(v,b,y,A){let w=A+1,g=[];for(let S=0;S<=w;S++){g[S]=[];let P=v.clone().lerp(y,S/w),T=b.clone().lerp(y,S/w),R=w-S;for(let U=0;U<=R;U++)U===0&&S===w?g[S][U]=P:g[S][U]=P.clone().lerp(T,U/R)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let T=Math.floor(P/2);P%2===0?(d(g[S][T+1]),d(g[S+1][T]),d(g[S][T])):(d(g[S][T+1]),d(g[S+1][T+1]),d(g[S+1][T]))}}function c(v){let b=new V;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let v=new V;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,A=x(v)/Math.PI+.5;o.push(y,1-A)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],A=o[v+4],w=Math.max(b,y,A),g=Math.min(b,y,A);w>.9&&g<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let v=new V,b=new V,y=new V,A=new V,w=new Le,g=new Le,S=new Le;for(let P=0,T=0;P<r.length;P+=9,T+=6){v.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),A.copy(v).add(b).add(y).divideScalar(3);let R=m(A);_(w,T+0,v,R),_(g,T+2,b,R),_(S,T+4,y,R)}}function _(v,b,y,A){A<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new st;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kl=class extends oo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var bp=new V,wp=new V,ch=new of,uh=new of,hh=new of,Jl=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(wp.subVectors(s[0],s[1]).add(s[0]),c=wp);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(bp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ch.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,m),uh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,m),hh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),uh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),hh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ch.calc(l),uh.calc(l),hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function nx(i,e){let t=1-i;return t*t*e}function ix(i,e){return 2*(1-i)*i*e}function sx(i,e){return i*i*e}function Jo(i,e,t,n){return nx(i,e)+ix(i,t)+sx(i,n)}function rx(i,e){let t=1-i;return t*t*t*e}function ox(i,e){let t=1-i;return 3*t*t*i*e}function ax(i,e){return 3*(1-i)*i*i*e}function lx(i,e){return i*i*i*e}function jo(i,e,t,n,s){return rx(i,e)+ox(i,t)+ax(i,n)+lx(i,s)}var ua=class extends ni{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends ni{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y),jo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends ni{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ni{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends ni{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends ni{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Tp(a,l.x,c.x,u.x,h.x),Tp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Jl,CubicBezierCurve:ua,CubicBezierCurve3:jl,EllipseCurve:oo,LineCurve:ha,LineCurve3:Ql,QuadraticBezierCurve:fa,QuadraticBezierCurve3:ec,SplineCurve:da}),tc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pa=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ha(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fa(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ua(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new oo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lr=class extends pa{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}};function cx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=px(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ma(r,o,t,a,l,c,0),o}function Sm(i,e,t,n,s){let r;if(s===Tx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ep(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ep(o/n|0,i[o],i[o+1],r);return r&&ao(r,r.next)&&(xa(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ao(t,t.next)||Ht(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,o){if(!i)return;!o&&r&&yx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hx(i,n,s,r):ux(i)){e.push(l.i,i.i,c.i),xa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fx(cr(i),e),ma(i,e,t,n,s,r,2)):o===2&&dx(i,e,t,n,s,r):ma(cr(i),e,t,n,s,r,1);break}}}function ux(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Yo(s,a,r,l,o,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),x=Mh(f,p,e,t,n),v=Mh(_,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=x&&y&&y.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Yo(a,u,l,h,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Yo(a,u,l,h,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Yo(a,u,l,h,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Yo(a,u,l,h,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ao(n,s)&&wm(n,t,t.next,s)&&ga(n,s)&&ga(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function dx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let l=Tm(o,a);o=cr(o,o.next),l=cr(l,l.next),ma(o,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function px(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Sm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mx(c))}s.sort(mx);for(let r=0;r<s.length;r++)t=gx(s[r],t);return t}function mx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gx(i,e){let t=xx(i,e);if(!t)return e;let n=Tm(t,i);return cr(n,n.next),cr(t,t.next)}function xx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ao(i,t))return t;do{if(ao(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ga(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&_x(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function _x(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function yx(i,e,t,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&bm(i,e,t,n,s,r,o,a)}function Sx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bx(i,e)&&(ga(i,e)&&ga(e,i)&&wx(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||ao(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ao(i,e){return i.x===e.x&&i.y===e.y}function wm(i,e,t,n){let s=Pl(Ht(i,e,t)),r=Pl(Ht(i,e,n)),o=Pl(Ht(t,n,i)),a=Pl(Ht(t,n,e));return!!(s!==r&&o!==a||s===0&&Il(i,t,e)||r===0&&Il(i,n,e)||o===0&&Il(t,i,n)||a===0&&Il(t,e,n))}function Il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pl(i){return i>0?1:i<0?-1:0}function bx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tm(i,e){let t=Sh(i.i,i.x,i.y),n=Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ep(i,e,t,n){let s=Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bh=class{static triangulate(e,t,n=2){return cx(e,t,n)}},Js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ap(e),Rp(n,e);let o=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Rp(n,t[l]);let a=bh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lo=class i extends Et{constructor(e=new lr([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ex,b,y=!1,A,w,g,S;if(x){b=x.getSpacedPoints(u),y=!0,d=!1;let ne=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,ne),w=new V,g=new V,S=new V}d||(m=0,f=0,p=0,_=0);let P=a.extractPoints(c),T=P.shape,R=P.holes;if(!Js.isClockWise(T)){T=T.reverse();for(let ne=0,ue=R.length;ne<ue;ne++){let _e=R[ne];Js.isClockWise(_e)&&(R[ne]=_e.reverse())}}function k(ne){let _e=10000000000000001e-36,Ce=ne[0];for(let Se=1;Se<=ne.length;Se++){let ze=Se%ne.length,Ue=ne[ze],je=Ue.x-Ce.x,Qe=Ue.y-Ce.y,it=je*je+Qe*Qe,G=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ce.x),Math.abs(Ce.y)),bt=_e*G*G;if(it<=bt){ne.splice(ze,1),Se--;continue}Ce=Ue}}k(T),R.forEach(k);let L=R.length,q=T;for(let ne=0;ne<L;ne++){let ue=R[ne];T=T.concat(ue)}function Z(ne,ue,_e){return ue||ot("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,_e)}let I=T.length;function z(ne,ue,_e){let Ce,Se,ze,Ue=ne.x-ue.x,je=ne.y-ue.y,Qe=_e.x-ne.x,it=_e.y-ne.y,G=Ue*Ue+je*je,bt=Ue*it-je*Qe;if(Math.abs(bt)>Number.EPSILON){let lt=Math.sqrt(G),ft=Math.sqrt(Qe*Qe+it*it),Pe=ue.x-je/lt,$=ue.y+Ue/lt,Q=_e.x-it/ft,me=_e.y+Qe/ft,E=((Q-Pe)*it-(me-$)*Qe)/(Ue*it-je*Qe);Ce=Pe+Ue*E-ne.x,Se=$+je*E-ne.y;let M=Ce*Ce+Se*Se;if(M<=2)return new Le(Ce,Se);ze=Math.sqrt(M/2)}else{let lt=!1;Ue>Number.EPSILON?Qe>Number.EPSILON&&(lt=!0):Ue<-Number.EPSILON?Qe<-Number.EPSILON&&(lt=!0):Math.sign(je)===Math.sign(it)&&(lt=!0),lt?(Ce=-je,Se=Ue,ze=Math.sqrt(G)):(Ce=Ue,Se=je,ze=Math.sqrt(G/2))}return new Le(Ce/ze,Se/ze)}let B=[];for(let ne=0,ue=q.length,_e=ue-1,Ce=ne+1;ne<ue;ne++,_e++,Ce++)_e===ue&&(_e=0),Ce===ue&&(Ce=0),B[ne]=z(q[ne],q[_e],q[Ce]);let H=[],Y,te=B.concat();for(let ne=0,ue=L;ne<ue;ne++){let _e=R[ne];Y=[];for(let Ce=0,Se=_e.length,ze=Se-1,Ue=Ce+1;Ce<Se;Ce++,ze++,Ue++)ze===Se&&(ze=0),Ue===Se&&(Ue=0),Y[Ce]=z(_e[Ce],_e[ze],_e[Ue]);H.push(Y),te=te.concat(Y)}let ae;if(m===0)ae=Js.triangulateShape(q,R);else{let ne=[],ue=[];for(let _e=0;_e<m;_e++){let Ce=_e/m,Se=f*Math.cos(Ce*Math.PI/2),ze=p*Math.sin(Ce*Math.PI/2)+_;for(let Ue=0,je=q.length;Ue<je;Ue++){let Qe=Z(q[Ue],B[Ue],ze);ke(Qe.x,Qe.y,-Se),Ce===0&&ne.push(Qe)}for(let Ue=0,je=L;Ue<je;Ue++){let Qe=R[Ue];Y=H[Ue];let it=[];for(let G=0,bt=Qe.length;G<bt;G++){let lt=Z(Qe[G],Y[G],ze);ke(lt.x,lt.y,-Se),Ce===0&&it.push(lt)}Ce===0&&ue.push(it)}}ae=Js.triangulateShape(ne,ue)}let W=ae.length,fe=p+_;for(let ne=0;ne<I;ne++){let ue=d?Z(T[ne],te[ne],fe):T[ne];y?(g.copy(A.normals[0]).multiplyScalar(ue.x),w.copy(A.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(g).add(w),ke(S.x,S.y,S.z)):ke(ue.x,ue.y,0)}for(let ne=1;ne<=u;ne++)for(let ue=0;ue<I;ue++){let _e=d?Z(T[ue],te[ue],fe):T[ue];y?(g.copy(A.normals[ne]).multiplyScalar(_e.x),w.copy(A.binormals[ne]).multiplyScalar(_e.y),S.copy(b[ne]).add(g).add(w),ke(S.x,S.y,S.z)):ke(_e.x,_e.y,h/u*ne)}for(let ne=m-1;ne>=0;ne--){let ue=ne/m,_e=f*Math.cos(ue*Math.PI/2),Ce=p*Math.sin(ue*Math.PI/2)+_;for(let Se=0,ze=q.length;Se<ze;Se++){let Ue=Z(q[Se],B[Se],Ce);ke(Ue.x,Ue.y,h+_e)}for(let Se=0,ze=R.length;Se<ze;Se++){let Ue=R[Se];Y=H[Se];for(let je=0,Qe=Ue.length;je<Qe;je++){let it=Z(Ue[je],Y[je],Ce);y?ke(it.x,it.y+b[u-1].y,b[u-1].x+_e):ke(it.x,it.y,h+_e)}}}ye(),Ie();function ye(){let ne=s.length/3;if(d){let ue=0,_e=I*ue;for(let Ce=0;Ce<W;Ce++){let Se=ae[Ce];dt(Se[2]+_e,Se[1]+_e,Se[0]+_e)}ue=u+m*2,_e=I*ue;for(let Ce=0;Ce<W;Ce++){let Se=ae[Ce];dt(Se[0]+_e,Se[1]+_e,Se[2]+_e)}}else{for(let ue=0;ue<W;ue++){let _e=ae[ue];dt(_e[2],_e[1],_e[0])}for(let ue=0;ue<W;ue++){let _e=ae[ue];dt(_e[0]+I*u,_e[1]+I*u,_e[2]+I*u)}}n.addGroup(ne,s.length/3-ne,0)}function Ie(){let ne=s.length/3,ue=0;we(q,ue),ue+=q.length;for(let _e=0,Ce=R.length;_e<Ce;_e++){let Se=R[_e];we(Se,ue),ue+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function we(ne,ue){let _e=ne.length;for(;--_e>=0;){let Ce=_e,Se=_e-1;Se<0&&(Se=ne.length-1);for(let ze=0,Ue=u+m*2;ze<Ue;ze++){let je=I*ze,Qe=I*(ze+1),it=ue+Ce+je,G=ue+Se+je,bt=ue+Se+Qe,lt=ue+Ce+Qe;de(it,G,bt,lt)}}}function ke(ne,ue,_e){l.push(ne),l.push(ue),l.push(_e)}function dt(ne,ue,_e){ve(ne),ve(ue),ve(_e);let Ce=s.length/3,Se=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);Te(Se[0]),Te(Se[1]),Te(Se[2])}function de(ne,ue,_e,Ce){ve(ne),ve(ue),ve(Ce),ve(ue),ve(_e),ve(Ce);let Se=s.length/3,ze=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Te(ze[0]),Te(ze[1]),Te(ze[3]),Te(ze[1]),Te(ze[2]),Te(ze[3])}function ve(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Te(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ax(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vh[s.type]().fromJSON(s)),new i(n,e.options)}},Ex={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Le(r,o),new Le(a,l),new Le(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Le(o,1-l),new Le(c,1-h),new Le(d,1-p),new Le(_,1-x)]:[new Le(a,1-l),new Le(u,1-h),new Le(f,1-p),new Le(m,1-x)]}};function Ax(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bi=class i extends $l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pi=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let v=x*d-o;for(let b=0;b<c;b++){let y=b*h-r;p.push(y,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let b=v+c*x,y=v+c*(x+1),A=v+1+c*(x+1),w=v+1+c*x;f.push(b,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _a=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let v=[],b=x/n,y=o+b*a,A=e*Math.cos(y),w=Math.sqrt(e*e-A*A),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let P=S/t,T=s+P*r;h.x=-w*Math.cos(T),h.y=A,h.z=w*Math.sin(T),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(P+g,1-b),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],y=u[x][v],A=u[x+1][v],w=u[x+1][v+1];(x!==0||o>0)&&f.push(b,y,w),(x!==n-1||l<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cp(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function Cp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function af(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var iu={clone:Sr,merge:Cn},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gn=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Px(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ip(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Lx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=e,a=2*t-n;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=e,l=2*n-t;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+v*o[c+A]+b*o[l+A]+y*o[h+A];return r}},oc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ac=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=f*d+p*2,v=h[x],b=h[x+1],y=e*d+p*2,A=u[y],w=u[y+1],g=Dx(n,t,v,A,s);r[p]=Em(g,_,b,w,m)}return r}};function Em(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Em(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Nx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zo(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zo(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zo(this.settings)&&(Lp(this.settings.inTangents,e),Lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=er;var fs=class extends qn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Qs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var ds=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var cc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ps=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends qn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Qs;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Ns.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],s=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ux(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Px(l);l=Ip(l,1,u),c=Ip(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return ya;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ux(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fx(i.type);if(i.times===void 0){let n=[],s=[];Lx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Zo(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Np(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Np(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Np(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new uc,zi=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},co=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=rs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,m=new ReadableStream({start(x){v();function v(){h.read().then(({done:b,value:y})=>{if(b)x.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let w=0,g=u.length;w<g;w++){let S=u[w];S.onProgress&&S.onProgress(A)}x.enqueue(y),v()}},b=>{x.error(b)})}}});return new Response(m)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Fi.add(`file:${e}`,c);let u=rs[e];delete rs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=new WeakMap,hc=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Gr.get(o);h===void 0&&(h=[],Gr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=$r("img");function l(){u(),t&&t(this);let h=Gr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Fi.remove(`image:${e}`);let d=Gr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ma=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new hc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ur=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sa=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new st,Dp=new V,Fp=new V,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dp),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new V,Nl=new dn,Di=new V,ba=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Nl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Nl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ll,Nl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Nl,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new V,Up=new Le,Op=new Le,nn=class extends ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Op),t.subVectors(Op,Up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends uo{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hr=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eh=class extends uo{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},fr=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends uo{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dh=new WeakMap,wa=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{dh.has(o)===!0?(s&&s(dh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),dh.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=-90,Wr=1,ho=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new nn(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new nn(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new nn(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let l=new nn(Vr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new nn(Vr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lf="\\[\\]\\.:\\/",Ox=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",Bx="[^"+lf.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",cf),zx=/(WCOD+)?/.source.replace("WCOD",Bx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Vx=new RegExp("^"+kx+zx+Hx+Gx+"$"),Wx=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Rh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qb=new Float32Array(1);var mf=class mf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};mf.prototype.isMatrix2=!0;var Ch=mf;function uf(i,e,t,n){let s=Xx(n);switch(t){case Yh:return i*e;case Mc:return i*e/s.components*s.byteLength;case Sc:return i*e/s.components*s.byteLength;case Ds:return i*e*2/s.components*s.byteLength;case bc:return i*e*2/s.components*s.byteLength;case Zh:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case wc:return i*e*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Cc:case Ic:case Lc:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Ia:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Kc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xx(i){switch(i){case Yn:case Vh:return{byteLength:1,components:1};case xo:case Wh:case Ti:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case wi:case _c:case ii:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $m(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e_=`#ifdef USE_AOMAP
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
#endif`,t_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n_=`#ifdef USE_BATCHING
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
#endif`,i_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,q_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,vv=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Zx,alphahash_pars_fragment:$x,alphamap_fragment:Kx,alphamap_pars_fragment:Jx,alphatest_fragment:jx,alphatest_pars_fragment:Qx,aomap_fragment:e_,aomap_pars_fragment:t_,batching_pars_vertex:n_,batching_vertex:i_,begin_vertex:s_,beginnormal_vertex:r_,bsdfs:o_,iridescence_fragment:a_,bumpmap_pars_fragment:l_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:f_,color_fragment:d_,color_pars_fragment:p_,color_pars_vertex:m_,color_vertex:g_,common:x_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:v_,emissivemap_fragment:M_,emissivemap_pars_fragment:S_,colorspace_fragment:b_,colorspace_pars_fragment:w_,envmap_fragment:T_,envmap_common_pars_fragment:E_,envmap_pars_fragment:A_,envmap_pars_vertex:R_,envmap_physical_pars_fragment:k_,envmap_vertex:C_,fog_vertex:I_,fog_pars_vertex:P_,fog_fragment:L_,fog_pars_fragment:N_,gradientmap_pars_fragment:D_,lightmap_pars_fragment:F_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:O_,lights_pars_begin:B_,lights_toon_fragment:z_,lights_toon_pars_fragment:H_,lights_phong_fragment:G_,lights_phong_pars_fragment:V_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:Q_,map_fragment:ey,map_pars_fragment:ty,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:uy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:dy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:yy,iridescence_pars_fragment:vy,opaque_fragment:My,packing:Sy,premultiplied_alpha_fragment:by,project_vertex:wy,dithering_fragment:Ty,dithering_pars_fragment:Ey,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Iy,shadowmap_vertex:Py,shadowmask_pars_fragment:Ly,skinbase_vertex:Ny,skinning_pars_vertex:Dy,skinning_vertex:Fy,skinnormal_vertex:Uy,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:ky,tonemapping_pars_fragment:zy,transmission_fragment:Hy,transmission_pars_fragment:Gy,uv_pars_fragment:Vy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:qy,background_vert:Yy,background_frag:Zy,backgroundCube_vert:$y,backgroundCube_frag:Ky,cube_vert:Jy,cube_frag:jy,depth_vert:Qy,depth_frag:ev,distance_vert:tv,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:uv,meshmatcap_vert:hv,meshmatcap_frag:fv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:_v,meshtoon_vert:yv,meshtoon_frag:vv,points_vert:Mv,points_frag:Sv,shadow_vert:bv,shadow_frag:wv,sprite_vert:Tv,sprite_frag:Ev},Be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Wi={basic:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Cn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Cn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Cn([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Cn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Cn([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Cn([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Cn([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Cn([Be.lights,Be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Wi.physical={uniforms:Cn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var su={r:0,b:0,g:0},Av=new st,Km=new at;Km.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function p(v){let b=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,b){let y=f(b);y&&y.isCubeTexture?(c===void 0&&(c=new et(new Gt(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Sr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Km),c.material.toneMapped=mt.getTransfer(y.colorSpace)!==At,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new et(new pi(2,2),new Rn({name:"BackgroundMaterial",uniforms:Sr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=mt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(su,af(i)),t.buffers.color.setClear(su.r,su.g,su.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:x}}function Cv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,U,k,L,q){let Z=!1,I=h(R,L,k,U);r!==I&&(r=I,c(r.object)),Z=f(R,L,k,q),Z&&p(R,L,k,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(R,U,k,L),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,U,k,L){let q=L.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let I=R.isInstancedMesh===!0?R.id:0,z=Z[I];z===void 0&&(z={},Z[I]=z);let B=z[k.id];B===void 0&&(B={},z[k.id]=B);let H=B[q];return H===void 0&&(H=d(l()),B[q]=H),H}function d(R){let U=[],k=[],L=[];for(let q=0;q<t;q++)U[q]=0,k[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,U,k,L){let q=r.attributes,Z=U.attributes,I=0,z=k.getAttributes();for(let B in z)if(z[B].location>=0){let Y=q[B],te=Z[B];if(te===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(te=R.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function p(R,U,k,L){let q={},Z=U.attributes,I=0,z=k.getAttributes();for(let B in z)if(z[B].location>=0){let Y=Z[B];Y===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),q[B]=te,I++}r.attributes=q,r.attributesNum=I,r.index=L}function _(){let R=r.newAttributes;for(let U=0,k=R.length;U<k;U++)R[U]=0}function m(R){x(R,0)}function x(R,U){let k=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;k[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),q[R]!==U&&(i.vertexAttribDivisor(R,U),q[R]=U)}function v(){let R=r.newAttributes,U=r.enabledAttributes;for(let k=0,L=U.length;k<L;k++)U[k]!==R[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function b(R,U,k,L,q,Z,I){I===!0?i.vertexAttribIPointer(R,U,k,q,Z):i.vertexAttribPointer(R,U,k,L,q,Z)}function y(R,U,k,L){_();let q=L.attributes,Z=k.getAttributes(),I=U.defaultAttributeValues;for(let z in Z){let B=Z[z];if(B.location>=0){let H=q[z];if(H===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let Y=H.normalized,te=H.itemSize,ae=e.get(H);if(ae===void 0)continue;let W=ae.buffer,fe=ae.type,ye=ae.bytesPerElement,Ie=fe===i.INT||fe===i.UNSIGNED_INT||H.gpuType===_c;if(H.isInterleavedBufferAttribute){let we=H.data,ke=we.isInterleavedBuffer===!0?we.stride:we.itemSize,dt=H.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let de=0;de<B.locationSize;de++)x(B.location+de,we.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let de=0;de<B.locationSize;de++)m(B.location+de);i.bindBuffer(i.ARRAY_BUFFER,W);for(let de=0;de<B.locationSize;de++)b(B.location+de,te/B.locationSize,fe,Y,ke*ye,(dt+te/B.locationSize*de)*ye,Ie)}else{if(H.isInstancedBufferAttribute){for(let we=0;we<B.locationSize;we++)x(B.location+we,H.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let we=0;we<B.locationSize;we++)m(B.location+we);i.bindBuffer(i.ARRAY_BUFFER,W);for(let we=0;we<B.locationSize;we++)b(B.location+we,te/B.locationSize,fe,Y,te*ye,te/B.locationSize*we*ye,Ie)}}else if(I!==void 0){let Y=I[z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(B.location,Y);break;case 3:i.vertexAttrib3fv(B.location,Y);break;case 4:i.vertexAttrib4fv(B.location,Y);break;default:i.vertexAttrib1fv(B.location,Y)}}}}v()}function A(){P();for(let R in n){let U=n[R];for(let k in U){let L=U[k];for(let q in L){let Z=L[q];for(let I in Z)u(Z[I].object),delete Z[I];delete L[q]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let k in U){let L=U[k];for(let q in L){let Z=L[q];for(let I in Z)u(Z[I].object),delete Z[I];delete L[q]}}delete n[R.id]}function g(R){for(let U in n){let k=n[U];for(let L in k){let q=k[L];if(q[R.id]===void 0)continue;let Z=q[R.id];for(let I in Z)u(Z[I].object),delete Z[I];delete q[R.id]}}}function S(R){for(let U in n){let k=n[U],L=R.isInstancedMesh===!0?R.id:0,q=k[L];if(q!==void 0){for(let Z in q){let I=q[Z];for(let z in I)u(I[z].object),delete I[z];delete q[Z]}delete k[L],Object.keys(k).length===0&&delete n[U]}}}function P(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Iv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Pv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==gi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Yn&&g!==ii&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:w}}function Lv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,b=v*4,y=x.clippingState||null;l.value=y,y=u(p,d,b,f);for(let A=0;A!==b;++A)y[A]=t[A];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ua=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:gr});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=sn),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rm=256,Nv=3,Dv=20,Jm=256,jm=16,Fv=3,Uv=new V,Ov=new Oe,vo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new et(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Uv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ov));let m=new ho(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rm,nf(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===mo?this._setSize(e.image.length===0?Rm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cm(e,!1,!1),n=Math.log2(e)-Nv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Im()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=kv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Jm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Cm(i,e,t){return new Ua(i,{minFilter:mi,generateMipmaps:e,type:Ti,colorSpace:On,depthBuffer:t})}function Oa(i,e,t){return new Rn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:xn,blending:gr,depthTest:!1,depthWrite:!1})}function Bv(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jm}u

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
	`)}function kv(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jm}},`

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
	`)}function zv(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function Im(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pm(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===mc||f===gc)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ua(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===mc||f===gc,_=f===_r||f===mo;if(p||_){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new vo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new vo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===mc?d.mapping=_r:f===gc&&(d.mapping=mo),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?sr:ir,y=new b(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let g=_.array;x=_.version;for(let S=0,P=0;S<v;S+=3){let T=g[S+0],R=g[S+1],U=g[S+2];A[P++]=T,A[P++]=R,A[P++]=R,A[P++]=U,A[P++]=U,A[P++]=T}}else{x=m.version;for(let g=0,S=0;g<v;g+=3){let P=g+0,T=g+1,R=g+2;A[S++]=P,A[S++]=T,A[S++]=T,A[S++]=R,A[S++]=R,A[S++]=P}}y.version=x;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Wv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*A*4*h),g=new ta(w,y,A,h);g.type=ii,g.needsUpdate=!0;let S=b*4;for(let T=0;T<h;T++){let R=m[T],U=x[T],k=v[T],L=y*A*4*T;for(let q=0;q<R.count;q++){let Z=q*S;f===!0&&(s.fromBufferAttribute(R,q),w[L+Z+0]=s.x,w[L+Z+1]=s.y,w[L+Z+2]=s.z,w[L+Z+3]=0),p===!0&&(s.fromBufferAttribute(U,q),w[L+Z+4]=s.x,w[L+Z+5]=s.y,w[L+Z+6]=s.z,w[L+Z+7]=0),_===!0&&(s.fromBufferAttribute(k,q),w[L+Z+8]=s.x,w[L+Z+9]=s.y,w[L+Z+10]=s.z,w[L+Z+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new Le(y,A)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Zv={[Uh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function $v(i,e,t,n,s,r){let o=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Et;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let h=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(u,h),f=new dr(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,v=null,b=[],y=!1;this.setSize=function(A,w){o.setSize(A,w),a!==null&&a.setSize(A,w),l!==null&&l.setSize(A,w);for(let g=0;g<b.length;g++){let S=b[g];S.setSize&&S.setSize(A,w)}},this.setEffects=function(A){b=A,y=b.length>0&&b[0].isRenderPass===!0;let w=o.width,g=o.height;b.length>0&&a===null&&(a=new ei(w,g,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ei(w,g,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new hs(w,g),r===!0&&(c.format=xs,c.type=vr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let T=b[P];T.setSize&&T.setSize(w,g),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(A,w){if(m||A.toneMapping===Gi&&b.length===0)return!1;if(v=w,w!==null){let g=w.width,S=w.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return y===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=Gi,!0},this.hasRenderPass=function(){return y},this.end=function(A,w){A.toneMapping=x,m=!0;let g=o,S=a;for(let P=0;P<b.length;P++){let T=b[P];T.enabled!==!1&&(T.render(A,S,g,w),T.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,h.defines={},mt.getTransfer(p)===At&&(h.defines.SRGB_TRANSFER="");let P=Zv[_];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(v),A.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Qm=new rn,e0=new hs(1,1),t0=new la(1),n0=new ta,i0=new Xl,s0=new aa,Lm=[],Nm=[],Dm=new Float32Array(16),Fm=new Float32Array(9),Um=new Float32Array(4);function Mo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Um.set(n),i.uniformMatrix2fv(this.addr,!1,Um),an(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Fm.set(n),i.uniformMatrix3fv(this.addr,!1,Fm),an(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Dm.set(n),i.uniformMatrix4fv(this.addr,!1,Dm),an(t,n)}}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function lu(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lu(e0):r=Qm,t.setTexture2D(e||r,s)}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||i0,s)}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lu(t0):r=s0,t.setTextureCube(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||n0,s)}function mM(i){switch(i){case 5126:return Kv;case 35664:return Jv;case 35665:return jv;case 35666:return Qv;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(i,e){i.uniform1fv(this.addr,e)}function xM(i,e){let t=Mo(e,this.size,2);i.uniform2fv(this.addr,t)}function _M(i,e){let t=Mo(e,this.size,3);i.uniform3fv(this.addr,t)}function yM(i,e){let t=Mo(e,this.size,4);i.uniform4fv(this.addr,t)}function vM(i,e){let t=Mo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function MM(i,e){let t=Mo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function SM(i,e){let t=Mo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bM(i,e){i.uniform1iv(this.addr,e)}function wM(i,e){i.uniform2iv(this.addr,e)}function TM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function AM(i,e){i.uniform1uiv(this.addr,e)}function RM(i,e){i.uniform2uiv(this.addr,e)}function CM(i,e){i.uniform3uiv(this.addr,e)}function IM(i,e){i.uniform4uiv(this.addr,e)}function PM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lu(e0):o=Qm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function LM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||i0,r[o])}function NM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lu(t0):o=s0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function DM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||n0,r[o])}function FM(i){switch(i){case 5126:return gM;case 35664:return xM;case 35665:return _M;case 35666:return yM;case 35674:return vM;case 35675:return MM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return DM}}var _f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gf=/(\w+)(\])?(\[|\.)?/g;function Om(i,e){i.seq.push(e),i.map[e.id]=e}function UM(i,e,t){let n=i.name,s=n.length;for(gf.lastIndex=0;;){let r=gf.exec(n),o=gf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Om(t,c===void 0?new _f(a,i,e):new yf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new vf(a),Om(t,h)),t=h}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);UM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var OM=37297,BM=0;function kM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var km=new at;function zM(i){mt._getMatrix(km,mt.workingColorSpace,i);let e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kM(i.getShaderSource(e),a)}else return r}function HM(i,e){let t=zM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GM={[Uh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[Ta]:"ACESFilmic",[zh]:"AgX",[Hh]:"Neutral",[kh]:"Custom"};function VM(i,e){let t=GM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new V;function WM(){mt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function qM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function YM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fa(i){return i!==""}function Hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(i){return i.replace(ZM,$M)}function $M(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mf(t)}var KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(i){return i.replace(KM,JM)}function JM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jM={[mr]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function QM(i){return jM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eS={[mo]:"ENVMAP_MODE_REFRACTION"};function tS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nS={[pc]:"ENVMAP_BLENDING_MULTIPLY",[rm]:"ENVMAP_BLENDING_MIX",[om]:"ENVMAP_BLENDING_ADD"};function iS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nS[i.combine]||"ENVMAP_BLENDING_NONE"}function sS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=QM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tS(t),h=iS(t),d=XM(t),f=qM(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(_=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?VM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),WM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Mf(o),o=Hm(o,t),o=Gm(o,t),a=Mf(a),a=Hm(a,t),a=Gm(a,t),o=Vm(o),a=Vm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+_+o,b=x+m+a,y=Bm(s,s.VERTEX_SHADER,v),A=Bm(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(A)||"",L=R.trim(),q=U.trim(),Z=k.trim(),I=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let B=zm(s,y,"vertex"),H=zm(s,A,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+B+`
`+H)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(q===""||Z==="")&&(z=!1);z&&(T.diagnostics={runnable:I,programLog:L,vertexShader:{log:q,prefix:_},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(y),s.deleteShader(A),g=new yo(s,p),S=YM(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,OM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var rS=0,Sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bf(e),t.set(e,n)),n}},bf=class{constructor(e){this.id=rS++,this.code=e,this.usedTimes=0}};function oS(i){return i===Ds||i===Ia||i===Pa}function aS(i,e,t,n,s,r){let o=new na,a=new Sf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,P,T,R,U){let k=T.fog,L=R.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=e.get(g.envMap||q,Z),z=d[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=H!==void 0?H.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let ae,W,fe,ye;if(z){let Ae=Wi[z];ae=Ae.vertexShader,W=Ae.fragmentShader}else{ae=g.vertexShader,W=g.fragmentShader;let Ae=a.getVertexShaderStage(g),nt=a.getFragmentShaderStage(g);a.update(g,Ae,nt),fe=Ae.id,ye=nt.id}let Ie=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ke=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,de=!!g.map,ve=!!g.matcap,Te=!!I,ne=Te&&I.isPMREMTexture===!0,ue=!!g.aoMap,_e=!!g.lightMap,Ce=!!g.bumpMap&&g.wireframe===!1,Se=!!g.normalMap,ze=!!g.displacementMap,Ue=!!g.emissiveMap,je=!!g.metalnessMap,Qe=!!g.roughnessMap,it=g.anisotropy>0,G=g.clearcoat>0,bt=g.diffuseRoughness>0,lt=g.dispersion>0,ft=g.retroreflectivity>0,Pe=g.iridescence>0,$=g.sheen>0,Q=g.transmission>0,me=it&&!!g.anisotropyMap,E=G&&!!g.clearcoatMap,M=G&&!!g.clearcoatNormalMap,F=G&&!!g.clearcoatRoughnessMap,O=bt&&!!g.diffuseRoughnessMap,D=Pe&&!!g.iridescenceMap,j=Pe&&!!g.iridescenceThicknessMap,ee=$&&!!g.sheenColorMap,X=$&&!!g.sheenRoughnessMap,J=!!g.specularMap,ce=!!g.specularColorMap,N=!!g.specularIntensityMap,re=Q&&!!g.transmissionMap,se=Q&&!!g.thicknessMap,ie=!!g.gradientMap,pe=!!g.alphaMap,ge=g.alphaTest>0,Ee=!!g.alphaHash,Xe=!!g.extensions,xe=Gi;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ge=ne?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ve={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:ae,fragmentShader:W,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:ke,instancingColor:ke&&R.instanceColor!==null,instancingMorph:ke&&R.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:ve,envMap:Te,envMapMode:Te&&I.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ge.length-1:null,envMapSize:ne?Ge[0].width:null,aoMap:ue,lightMap:_e,bumpMap:Ce,normalMap:Se,displacementMap:ze,emissiveMap:Ue,normalMapObjectSpace:Se&&g.normalMapType===um,normalMapTangentSpace:Se&&g.normalMapType===Na,packedNormalMap:Se&&g.normalMapType===Na&&oS(g.normalMap.format),metalnessMap:je,roughnessMap:Qe,anisotropy:it,anisotropyMap:me,clearcoat:G,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:bt,diffuseRoughnessMap:O,dispersion:lt,retroreflection:ft,iridescence:Pe,iridescenceMap:D,iridescenceThicknessMap:j,sheen:$,sheenColorMap:ee,sheenRoughnessMap:X,specularMap:J,specularColorMap:ce,specularIntensityMap:N,transmission:Q,transmissionMap:re,thicknessMap:se,gradientMap:ie,opaque:g.transparent===!1&&g.blending===po&&g.alphaToCoverage===!1,alphaMap:pe,alphaTest:ge,alphaHash:Ee,combine:g.combine,mapUv:de&&f(g.map.channel),aoMapUv:ue&&f(g.aoMap.channel),lightMapUv:_e&&f(g.lightMap.channel),bumpMapUv:Ce&&f(g.bumpMap.channel),normalMapUv:Se&&f(g.normalMap.channel),displacementMapUv:ze&&f(g.displacementMap.channel),emissiveMapUv:Ue&&f(g.emissiveMap.channel),metalnessMapUv:je&&f(g.metalnessMap.channel),roughnessMapUv:Qe&&f(g.roughnessMap.channel),anisotropyMapUv:me&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:D&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:j&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(g.sheenRoughnessMap.channel),specularMapUv:J&&f(g.specularMap.channel),specularColorMapUv:ce&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:re&&f(g.transmissionMap.channel),thicknessMapUv:se&&f(g.thicknessMap.channel),alphaMapUv:pe&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Se||it),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(de||pe),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&mt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:Ue&&g.emissiveMap.isVideoTexture===!0&&mt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Hn,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)S.push(P),S.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=d[g.type],P;if(S){let T=Wi[S];P=iu.clone(T.uniforms)}else P=g.uniforms;return P}function b(g,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new sS(i,S,g,s),c.push(P),u.set(S,P)),P}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:w}}function lS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=x),e++,v}function l(d,f,p,_,m,x,v){v.reversedDepth===!0&&(m=-m);let b=a(d,f,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,f,p,_,m,x){let v=a(d,f,p,_,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||cS),n.length>1&&n.sort(f||Xm),s.length>1&&s.sort(f||Xm)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function uS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qm,i.set(n,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Oe};break;case"SpotLight":t={position:new V,direction:new V,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function fS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dS=0;function pS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mS(i){let e=new hS,t=fS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new st,o=new st;function a(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,_=0,m=0,x=0,v=0,b=0,y=0,A=0,w=0,g=0,S=0,P=0,T=0;c.sort(pS);for(let U=0,k=c.length;U<k;U++){let L=c[U],q=L.color,Z=L.intensity,I=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ds?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=q.r*Z,h+=q.g*Z,d+=q.b*Z;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],Z);T++}else if(L.isSunLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=z;let te=H.getViewportCount();for(let ae=0;ae<te;ae++)n.sunShadowMatrix[_+ae]=H.getMatrix(ae),n.sunShadowCascade[_+ae]=H._cascadeData[ae];_+=te,p++}n.sun[f]=B,f++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=B,m++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(q).multiplyScalar(Z),B.distance=I,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[v]=B;let H=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=H.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=z,g++}v++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(q).multiplyScalar(Z),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=B,b++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let H=L.shadow,Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=L.shadow.matrix,w++}n.point[x]=B,x++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(Z),B.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[y]=B,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==g||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,R.sunLength=f,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=g,R.numSpotMaps=S,R.numLightProbes=T,n.version=dS++)}function l(c,u){let h=0,d=0,f=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),h++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Ym(i){let e=new mS(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ym(i),e.set(s,[a])):r>=o.length?(a=new Ym(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_S=`uniform sampler2D shadow_pass;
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
}`,yS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],vS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Zm=new st,Da=new V,xf=new V;function MS(i,e,t){let n=new Ls,s=new Le,r=new Le,o=new Ct,a=new ic,l=new sc,c={},u=t.maxTextureSize,h={[Hi]:xn,[xn]:Hi,[Hn]:Hn},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:xS,fragmentShader:_S}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let x=this.type;this.render=function(w,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zp&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(gr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=x!==this.type;k&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(q=>q.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,q=w.length;L<q;L++){let Z=w[L],I=Z.shadow;if(I===void 0){Ke("WebGLShadowMap:",Z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let z=I.getFrameExtents();s.multiply(z),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,I.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=B,I.map===null||k===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===fo){if(Z.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new ei(s.x,s.y,{format:Ds,type:Ti,minFilter:sn,magFilter:sn,generateMipmaps:!1}),I.map.texture.name=Z.name+".shadowMap",I.map.depthTexture=new hs(s.x,s.y,ii),I.map.depthTexture.name=Z.name+".shadowMapDepth",I.map.depthTexture.format=as,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ut,I.map.depthTexture.magFilter=Ut}else Z.isPointLight?(I.map=new Ua(s.x),I.map.depthTexture=new la(s.x,wi)):(I.map=new ei(s.x,s.y),I.map.depthTexture=new hs(s.x,s.y,wi)),I.map.depthTexture.name=Z.name+".shadowMap",I.map.depthTexture.format=as,this.type===mr?(I.map.depthTexture.compareFunction=B?Jh:Kh,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ut,I.map.depthTexture.magFilter=Ut);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let H=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Z.isPointLight!==!0&&I.updateMatrices(Z,S);let Y=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let te=0;te<H;te++){let ae=I.getCamera(te);if(Z.isPointLight){let W=I.camera,fe=I.matrix,ye=Z.distance||W.far;ye!==W.far&&(W.far=ye,W.updateProjectionMatrix()),Da.setFromMatrixPosition(Z.matrixWorld),W.position.copy(Da),xf.copy(W.position),xf.add(yS[te]),W.up.copy(vS[te]),W.lookAt(xf),W.updateMatrixWorld(),fe.makeTranslation(-Da.x,-Da.y,-Da.z),Zm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Zm,W.coordinateSystem,W.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,te),i.clear();else{te===0&&(i.setRenderTarget(I.map),i.clear());let W=I.getViewport(te);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(o)}n=I.getFrustum(te),y(g,S,ae,Z,Y,this.type)}I.isPointLightShadow!==!0&&this.type===fo&&v(I,S),I.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(P,T,R)};function v(w,g){let S=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(s.x,s.y,{format:Ds,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,S,f,_,null)}function b(w,g,S,P){let T=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=T.uuid,k=g.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let q=L[k];q===void 0&&(q=T.clone(),L[k]=q,g.addEventListener("dispose",A)),T=q}if(T.visible=g.visible,T.wireframe=g.wireframe,P===fo?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=S}return T}function y(w,g,S,P,T,R){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===fo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=e.update(w),q=w.material;if(Array.isArray(q)){let Z=L.groups;for(let I=0,z=Z.length;I<z;I++){let B=Z[I],H=q[B.materialIndex];if(H&&H.visible){let Y=b(w,H,P,R);w.onBeforeShadow(i,w,g,S,L,Y,B),i.renderBufferDirect(S,null,L,Y,w,B),w.onAfterShadow(i,w,g,S,L,Y,B)}}}else if(q.visible){let Z=b(w,q,P,R);w.onBeforeShadow(i,w,g,S,L,Z,null),i.renderBufferDirect(S,null,L,Z,w,null),w.onAfterShadow(i,w,g,S,L,Z,null)}}let k=w.children;for(let L=0,q=k.length;L<q;L++)y(k[L],g,S,P,T,R)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],T=w.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function SS(i,e){function t(){let N=!1,re=new Ct,se=null,ie=new Ct(0,0,0,0);return{setMask:function(pe){se!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),se=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ge,Ee,Xe,xe){xe===!0&&(pe*=Xe,ge*=Xe,Ee*=Xe),re.set(pe,ge,Ee,Xe),ie.equals(re)===!1&&(i.clearColor(pe,ge,Ee,Xe),ie.copy(re))},reset:function(){N=!1,se=null,ie.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,se=null,ie=null,pe=null;return{setReversed:function(ge){if(re!==ge){let Ee=e.get("EXT_clip_control");ge?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),re=ge;let Xe=pe;pe=null,this.setClear(Xe)}},getReversed:function(){return re},setTest:function(ge){ge?we(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ge){se!==ge&&!N&&(i.depthMask(ge),se=ge)},setFunc:function(ge){if(re&&(ge=vm[ge]),ie!==ge){switch(ge){case Ul:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=ge}},setLocked:function(ge){N=ge},setClear:function(ge){pe!==ge&&(pe=ge,re&&(ge=1-ge),i.clearDepth(ge))},reset:function(){N=!1,se=null,ie=null,pe=null,re=!1}}}function s(){let N=!1,re=null,se=null,ie=null,pe=null,ge=null,Ee=null,Xe=null,xe=null;return{setTest:function(Ge){N||(Ge?we(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ge){re!==Ge&&!N&&(i.stencilMask(Ge),re=Ge)},setFunc:function(Ge,Ve,Ae){(se!==Ge||ie!==Ve||pe!==Ae)&&(i.stencilFunc(Ge,Ve,Ae),se=Ge,ie=Ve,pe=Ae)},setOp:function(Ge,Ve,Ae){(ge!==Ge||Ee!==Ve||Xe!==Ae)&&(i.stencilOp(Ge,Ve,Ae),ge=Ge,Ee=Ve,Xe=Ae)},setLocked:function(Ge){N=Ge},setClear:function(Ge){xe!==Ge&&(i.clearStencil(Ge),xe=Ge)},reset:function(){N=!1,re=null,se=null,ie=null,pe=null,ge=null,Ee=null,Xe=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,b=null,y=null,A=null,w=null,g=null,S=new Oe(0,0,0),P=0,T=!1,R=null,U=null,k=null,L=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=z>=2);let H=null,Y={},te=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),W=new Ct().fromArray(te),fe=new Ct().fromArray(ae);function ye(N,re,se,ie){let pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<se;Ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(re+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}let Ie={};Ie[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(qr),Ce(!1),Se(Ih),we(i.CULL_FACE),ue(gr);function we(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function dt(N,re){return d[N]!==re?(i.bindFramebuffer(N,re),d[N]=re,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function de(N,re){let se=p,ie=!1;if(N){se=f.get(re),se===void 0&&(se=[],f.set(re,se));let pe=N.textures;if(se.length!==pe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ee=pe.length;ge<Ee;ge++)se[ge]=i.COLOR_ATTACHMENT0+ge;se.length=pe.length,ie=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ie=!0);ie&&i.drawBuffers(se)}function ve(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Te={[xr]:i.FUNC_ADD,[Gp]:i.FUNC_SUBTRACT,[Vp]:i.FUNC_REVERSE_SUBTRACT};Te[Wp]=i.MIN,Te[Xp]=i.MAX;let ne={[qp]:i.ZERO,[Yp]:i.ONE,[Zp]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[jp]:i.DST_COLOR,[Kp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(N,re,se,ie,pe,ge,Ee,Xe,xe,Ge){if(N===gr){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(we(i.BLEND),m=!0),N!==Hp){if(N!==x||Ge!==T){if((v!==xr||A!==xr)&&(i.blendEquation(i.FUNC_ADD),v=xr,A=xr),Ge)switch(N){case po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",N);break}else switch(N){case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,g=null,S.set(0,0,0),P=0,x=N,T=Ge}return}pe=pe||re,ge=ge||se,Ee=Ee||ie,(re!==v||pe!==A)&&(i.blendEquationSeparate(Te[re],Te[pe]),v=re,A=pe),(se!==b||ie!==y||ge!==w||Ee!==g)&&(i.blendFuncSeparate(ne[se],ne[ie],ne[ge],ne[Ee]),b=se,y=ie,w=ge,g=Ee),(Xe.equals(S)===!1||xe!==P)&&(i.blendColor(Xe.r,Xe.g,Xe.b,xe),S.copy(Xe),P=xe),x=N,T=!1}function _e(N,re){N.side===Hn?ke(i.CULL_FACE):we(i.CULL_FACE);let se=N.side===xn;re&&(se=!se),Ce(se),N.blending===po&&N.transparent===!1?ue(gr):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ie=N.stencilWrite;a.setTest(ie),ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Se(N){N!==Bp?(we(i.CULL_FACE),N!==U&&(N===Ih?i.cullFace(i.BACK):N===kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),U=N}function ze(N){N!==k&&(I&&i.lineWidth(N),k=N)}function Ue(N,re,se){N?(we(i.POLYGON_OFFSET_FILL),(L!==re||q!==se)&&(L=re,q=se,o.getReversed()&&(re=-re,se=-se),i.polygonOffset(re,se))):ke(i.POLYGON_OFFSET_FILL)}function je(N){N?we(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Qe(N){N===void 0&&(N=i.TEXTURE0+Z-1),H!==N&&(i.activeTexture(N),H=N)}function it(N,re,se){se===void 0&&(H===null?se=i.TEXTURE0+Z-1:se=H);let ie=Y[se];ie===void 0&&(ie={type:void 0,texture:void 0},Y[se]=ie),(ie.type!==N||ie.texture!==re)&&(H!==se&&(i.activeTexture(se),H=se),i.bindTexture(N,re||Ie[N]),ie.type=N,ie.texture=re)}function G(){let N=Y[H];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ft(){try{i.texSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function me(){try{i.texStorage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function F(){try{i.texImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function O(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function D(N,re){h[N]!==re&&(i.pixelStorei(N,re),h[N]=re)}function j(N){W.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function ee(N){fe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function X(N,re){let se=c.get(re);se===void 0&&(se=new WeakMap,c.set(re,se));let ie=se.get(N);ie===void 0&&(ie=i.getUniformBlockIndex(re,N.name),i.uniformBlockBinding(re,ie,ie),se.set(N,ie))}function J(N,re,se){let pe=c.get(re).get(N);l[pe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,se),l[pe]=se)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,Y={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,b=null,y=null,A=null,w=null,g=null,S=new Oe(0,0,0),P=0,T=!1,R=null,U=null,k=null,L=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:ke,bindFramebuffer:dt,drawBuffers:de,useProgram:ve,setBlending:ue,setMaterial:_e,setFlipSided:Ce,setCullFace:Se,setLineWidth:ze,setPolygonOffset:Ue,setScissorTest:je,activeTexture:Qe,bindTexture:it,unbindTexture:G,compressedTexImage2D:bt,compressedTexImage3D:lt,texImage2D:M,texImage3D:F,pixelStorei:D,getParameter:O,updateUBOMapping:X,uniformBlockBinding:J,texStorage2D:me,texStorage3D:E,texSubImage2D:ft,texSubImage3D:Pe,compressedTexSubImage2D:$,compressedTexSubImage3D:Q,scissor:j,viewport:ee,reset:ce}}function bS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return m?new OffscreenCanvas(E,M):$r("canvas")}function v(E,M,F){let O=1,D=me(E);if((D.width>F||D.height>F)&&(O=F/Math.max(D.width,D.height)),O<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(O*D.width),ee=Math.floor(O*D.height);d===void 0&&(d=x(j,ee));let X=M?x(j,ee):d;return X.width=j,X.height=ee,X.getContext("2d").drawImage(E,0,0,j,ee),Ke("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+j+"x"+ee+")."),X}else return"data"in E&&Ke("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),E;return E}function b(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,M,F,O,D,j=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee;O&&(ee=e.get("EXT_texture_norm16"),ee||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8),F===i.UNSIGNED_SHORT&&ee&&(X=ee.R16_EXT),F===i.SHORT&&ee&&(X=ee.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),M===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8),F===i.UNSIGNED_SHORT&&ee&&(X=ee.RG16_EXT),F===i.SHORT&&ee&&(X=ee.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&ee&&(X=ee.RGB16_EXT),F===i.SHORT&&ee&&(X=ee.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),M===i.RGBA){let J=j?Qo:mt.getTransfer(D);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=J===At?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ee&&(X=ee.RGBA16_EXT),F===i.SHORT&&ee&&(X=ee.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function g(E,M){let F;return E?M===null||M===wi||M===vr?F=i.DEPTH24_STENCIL8:M===ii?F=i.DEPTH32F_STENCIL8:M===xo&&(F=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===vr?F=i.DEPTH_COMPONENT24:M===ii?F=i.DEPTH_COMPONENT32F:M===xo&&(F=i.DEPTH_COMPONENT16),F}function S(E,M){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function P(E){let M=new WeakRef(E);n.get(E).__ref=M,p.add(M),_.register(E,M,M)}function T(E){let M=n.get(E).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function R(E){k(E.target)}function U(E){L(E.target)}function k(E){E.removeEventListener("dispose",R),T(E),Z(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function L(E){E.removeEventListener("dispose",U),T(E),z(E)}function q(){for(let E of p){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):k(M))}p.clear(),h.clear()}function Z(E){let M=n.get(E);if(M.__webglInit===void 0)return;let F=E.source,O=f.get(F);if(O){let D=O[M.__cacheKey];D.usedTimes--,D.usedTimes===0&&I(E),Object.keys(O).length===0&&f.delete(F)}n.remove(E)}function I(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let F=E.source,O=f.get(F);delete O[M.__cacheKey],o.memory.textures--}function z(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&k(F),E.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(M.__webglFramebuffer[D]))for(let j=0;j<M.__webglFramebuffer[D].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[D][j]);else i.deleteFramebuffer(M.__webglFramebuffer[D]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[D])}else{if(Array.isArray(M.__webglFramebuffer))for(let D=0;D<M.__webglFramebuffer.length;D++)i.deleteFramebuffer(M.__webglFramebuffer[D]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let D=0;D<M.__webglColorRenderbuffer.length;D++)M.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[D]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=E.textures;for(let D=0,j=O.length;D<j;D++){let ee=n.get(O[D]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(O[D])}n.remove(E)}let B=0;function H(){B=0}function Y(){return B}function te(E){B=E}function ae(){let E=B;return E>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function W(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function fe(E,M){let F=n.get(E);if(E.isVideoTexture&&$(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let O=E.image;if(O===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(F,E,M);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function ye(E,M){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){_e(F,E,M);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Ie(E,M){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){_e(F,E,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function we(E,M){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Ce(F,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let ke={[Ui]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},dt={[Ut]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},de={[fm]:i.NEVER,[jh]:i.ALWAYS,[dm]:i.LESS,[Kh]:i.LEQUAL,[pm]:i.EQUAL,[Jh]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function ve(E,M){if(M.type===ii&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===go||M.magFilter===yr||M.magFilter===mi||M.minFilter===sn||M.minFilter===go||M.minFilter===yr||M.minFilter===mi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ke[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,dt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ut||M.minFilter!==yr&&M.minFilter!==mi||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Te(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",R),P(M));let O=M.source,D=f.get(O);D===void 0&&(D={},f.set(O,D));let j=W(M);if(j!==E.__cacheKey){D[j]===void 0&&(D[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),D[j].usedTimes++;let ee=D[E.__cacheKey];ee!==void 0&&(D[E.__cacheKey].usedTimes--,ee.usedTimes===0&&I(M)),E.__cacheKey=j,E.__webglTexture=D[j].texture}return F}function ne(E,M,F){return Math.floor(Math.floor(E/F)/M)}function ue(E,M,F,O){let j=E.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,O,M.data);else{j.sort((N,re)=>N.start-re.start);let ee=0;for(let N=1;N<j.length;N++){let re=j[ee],se=j[N],ie=re.start+re.count,pe=ne(se.start,M.width,4),ge=ne(re.start,M.width,4);se.start<=ie+1&&pe===ge&&ne(se.start+se.count-1,M.width,4)===pe?re.count=Math.max(re.count,se.start+se.count-re.start):(++ee,j[ee]=se)}j.length=ee+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,re=j.length;N<re;N++){let se=j[N],ie=Math.floor(se.start/4),pe=Math.ceil(se.count/4),ge=ie%M.width,Ee=Math.floor(ie/M.width),Xe=pe,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,ge,Ee,Xe,xe,F,O,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function _e(E,M,F){let O=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(O=i.TEXTURE_3D);let D=Te(E,M),j=M.source;t.bindTexture(O,E.__webglTexture,i.TEXTURE0+F);let ee=n.get(j);if(j.version!==ee.__version||D===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let xe=mt.getPrimaries(mt.workingColorSpace),Ge=M.colorSpace===_s?null:mt.getPrimaries(M.colorSpace),Ve=M.colorSpace===_s||xe===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,s.maxTextureSize);J=Q(M,J);let ce=r.convert(M.format,M.colorSpace),N=r.convert(M.type),re=w(M.internalFormat,ce,N,M.normalized,M.colorSpace,M.isVideoTexture);ve(O,M);let se,ie=M.mipmaps,pe=M.isVideoTexture!==!0,ge=ee.__version===void 0||D===!0,Ee=j.dataReady,Xe=S(M,J);if(M.isDepthTexture)re=g(M.format===xs,M.type),ge&&(pe?t.texStorage2D(i.TEXTURE_2D,1,re,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,ce,N,null));else if(M.isDataTexture)if(ie.length>0){pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Xe,re,ie[0].width,ie[0].height);for(let xe=0,Ge=ie.length;xe<Ge;xe++)se=ie[xe],pe?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,se.width,se.height,ce,N,se.data):t.texImage2D(i.TEXTURE_2D,xe,re,se.width,se.height,0,ce,N,se.data);M.generateMipmaps=!1}else pe?(ge&&t.texStorage2D(i.TEXTURE_2D,Xe,re,J.width,J.height),Ee&&ue(M,J,ce,N)):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,ce,N,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,re,ie[0].width,ie[0].height,J.depth);for(let xe=0,Ge=ie.length;xe<Ge;xe++)if(se=ie[xe],M.format!==gi)if(ce!==null)if(pe){if(Ee)if(M.layerUpdates.size>0){let Ve=uf(se.width,se.height,M.format,M.type);for(let Ae of M.layerUpdates){let nt=se.data.subarray(Ae*Ve/se.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ae,se.width,se.height,1,ce,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,se.width,se.height,J.depth,ce,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,re,se.width,se.height,J.depth,0,se.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,se.width,se.height,J.depth,ce,N,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,re,se.width,se.height,J.depth,0,ce,N,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Xe,re,ie[0].width,ie[0].height);for(let xe=0,Ge=ie.length;xe<Ge;xe++)se=ie[xe],M.format!==gi?ce!==null?pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,se.width,se.height,ce,se.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,re,se.width,se.height,0,se.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,se.width,se.height,ce,N,se.data):t.texImage2D(i.TEXTURE_2D,xe,re,se.width,se.height,0,ce,N,se.data)}else if(M.isDataArrayTexture)if(pe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,re,J.width,J.height,J.depth),Ee)if(M.layerUpdates.size>0){let xe=uf(J.width,J.height,M.format,M.type);for(let Ge of M.layerUpdates){let Ve=J.data.subarray(Ge*xe/J.data.BYTES_PER_ELEMENT,(Ge+1)*xe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,J.width,J.height,1,ce,N,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,N,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,J.width,J.height,J.depth,0,ce,N,J.data);else if(M.isData3DTexture)pe?(ge&&t.texStorage3D(i.TEXTURE_3D,Xe,re,J.width,J.height,J.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,N,J.data)):t.texImage3D(i.TEXTURE_3D,0,re,J.width,J.height,J.depth,0,ce,N,J.data);else if(M.isFramebufferTexture){if(ge)if(pe)t.texStorage2D(i.TEXTURE_2D,Xe,re,J.width,J.height);else{let xe=J.width,Ge=J.height;for(let Ve=0;Ve<Xe;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,re,xe,Ge,0,ce,N,null),xe>>=1,Ge>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),J.parentNode!==xe){xe.appendChild(J),h.add(M),xe.onpaint=Ge=>{let Ve=Ge.changedElements;for(let Ae of h)Ve.includes(Ae.image)&&(Ae.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ve=i.RGBA,Ae=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,Ae,nt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(pe&&ge){let xe=me(ie[0]);t.texStorage2D(i.TEXTURE_2D,Xe,re,xe.width,xe.height)}for(let xe=0,Ge=ie.length;xe<Ge;xe++)se=ie[xe],pe?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce,N,se):t.texImage2D(i.TEXTURE_2D,xe,re,ce,N,se);M.generateMipmaps=!1}else if(pe){if(ge){let xe=me(J);t.texStorage2D(i.TEXTURE_2D,Xe,re,xe.width,xe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,N,J)}else t.texImage2D(i.TEXTURE_2D,0,re,ce,N,J);b(M)&&M.mipmapsAutoUpdate===!0&&y(O),ee.__version=j.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ce(E,M,F){if(M.image.length!==6)return;let O=Te(E,M),D=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let j=n.get(D);if(D.version!==j.__version||O===!0){t.activeTexture(i.TEXTURE0+F);let ee=mt.getPrimaries(mt.workingColorSpace),X=M.colorSpace===_s?null:mt.getPrimaries(M.colorSpace),J=M.colorSpace===_s||ee===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,re=[];for(let Ae=0;Ae<6;Ae++)!ce&&!N?re[Ae]=v(M.image[Ae],!0,s.maxCubemapSize):re[Ae]=N?M.image[Ae].image:M.image[Ae],re[Ae]=Q(M,re[Ae]);let se=re[0],ie=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),ge=w(M.internalFormat,ie,pe,M.normalized,M.colorSpace),Ee=M.isVideoTexture!==!0,Xe=j.__version===void 0||O===!0,xe=D.dataReady,Ge=S(M,se);ve(i.TEXTURE_CUBE_MAP,M);let Ve;if(M.isDepthTexture){if(ge=g(M.format===xs,M.type),Xe)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,se.width,se.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,se.width,se.height,0,ie,pe,null)}else if(ce){Ee&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ge,se.width,se.height);for(let Ae=0;Ae<6;Ae++){Ve=re[Ae].mipmaps;for(let nt=0;nt<Ve.length;nt++){let rt=Ve[nt];M.format!==gi?ie!==null?Ee?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,rt.width,rt.height,ie,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,ge,rt.width,rt.height,0,rt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,rt.width,rt.height,ie,pe,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,ge,rt.width,rt.height,0,ie,pe,rt.data)}}}else{if(Ve=M.mipmaps,Ee&&Xe){Ve.length>0&&Ge++;let Ae=me(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ge,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){Ee?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re[Ae].width,re[Ae].height,ie,pe,re[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,re[Ae].width,re[Ae].height,0,ie,pe,re[Ae].data);for(let nt=0;nt<Ve.length;nt++){let Bt=Ve[nt].image[Ae].image;Ee?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,Bt.width,Bt.height,ie,pe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,ge,Bt.width,Bt.height,0,ie,pe,Bt.data)}}else{Ee?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie,pe,re[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,ie,pe,re[Ae]);for(let nt=0;nt<Ve.length;nt++){let rt=Ve[nt];Ee?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,ie,pe,rt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,ge,ie,pe,rt.image[Ae])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),j.__version=D.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Se(E,M,F,O,D,j){let ee=r.convert(F.format,F.colorSpace),X=r.convert(F.type),J=w(F.internalFormat,ee,X,F.normalized,F.colorSpace),ce=n.get(M),N=n.get(F);if(N.__renderTarget=M,!ce.__hasExternalTextures){let re=Math.max(1,M.width>>j),se=Math.max(1,M.height>>j);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,j,J,re,se,M.depth,0,ee,X,null):t.texImage2D(D,j,J,re,se,0,ee,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,D,N.__webglTexture,0,ft(M)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,D,N.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let O=M.depthTexture,D=O&&O.isDepthTexture?O.type:null,j=g(M.stencilBuffer,D),ee=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),j,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,E)}else{let O=M.textures;for(let D=0;D<O.length;D++){let j=O[D],ee=r.convert(j.format,j.colorSpace),X=r.convert(j.type),J=w(j.internalFormat,ee,X,j.normalized,j.colorSpace);Pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),J,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(E,M,F){let O=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(M.depthTexture);D.__renderTarget=M;let j=O?M.depthTexture.image[0]:M.depthTexture.image;(!D.__webglTexture||j.width!==M.width||j.height!==M.height)&&(j.width=M.width,j.height=M.height,M.depthTexture.needsUpdate=!0),O?we(M.depthTexture,0):fe(M.depthTexture,0);let ee=D.__webglTexture,X=ft(M),J=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ce=M.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===as)Pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ee,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ee,0);else if(M.depthTexture.format===xs)Pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ee,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(E){let M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),O){let D=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,O.removeEventListener("dispose",D)};O.addEventListener("dispose",D),M.__depthDisposeCallback=D}M.__boundDepthTexture=O}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let O=0;O<6;O++)Ue(M.__webglFramebuffer[O],E,O);else E.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],E,0):Ue(M.__webglFramebuffer,E,0);else if(F){M.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[O]),M.__webglDepthbuffer[O]===void 0)M.__webglDepthbuffer[O]=i.createRenderbuffer(),ze(M.__webglDepthbuffer[O],E,!1);else{let D=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,j)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ze(M.__webglDepthbuffer,E,!1);else{let D=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(E,M,F){let O=n.get(E);M!==void 0&&Se(O.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&je(E)}function it(E){let M=E.texture,F=n.get(E),O=n.get(M);E.addEventListener("dispose",U),P(E);let D=E.textures,j=E.isWebGLCubeRenderTarget===!0,ee=D.length>1;if(ee||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=M.version,o.memory.textures++),j){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let J=0;J<M.mipmaps.length;J++)F.__webglFramebuffer[X][J]=i.createFramebuffer()}else F.__webglFramebuffer[X]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)F.__webglFramebuffer[X]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ee)for(let X=0,J=D.length;X<J;X++){let ce=n.get(D[X]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Pe(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<D.length;X++){let J=D[X];F.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let ce=r.convert(J.format,J.colorSpace),N=r.convert(J.type),re=w(J.internalFormat,ce,N,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),se=ft(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,F.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),ve(i.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Se(F.__webglFramebuffer[X][J],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else Se(F.__webglFramebuffer[X],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let X=0,J=D.length;X<J;X++){let ce=D[X],N=n.get(ce),re=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),ve(re,ce),Se(F.__webglFramebuffer,E,ce,i.COLOR_ATTACHMENT0+X,re,0),b(ce)&&y(re)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,O.__webglTexture),ve(X,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Se(F.__webglFramebuffer[J],E,M,i.COLOR_ATTACHMENT0,X,J);else Se(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,X,0);b(M)?y(X):M.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&je(E)}function G(E){let M=E.textures;for(let F=0,O=M.length;F<O;F++){let D=M[F];if(b(D)&&D.mipmapsAutoUpdate===!0){let j=A(E),ee=n.get(D).__webglTexture;t.bindTexture(j,ee),y(j),t.unbindTexture()}}}let bt=[];function lt(E){if(E.samples>0){if(Pe(E)===!1){let M=E.textures,F=E.width,O=E.height,D=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(E),X=M.length>1;if(X)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);let N=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,F,O,0,0,F,O,D,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&bt.push(j),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);let N=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ft(E){return Math.min(s.maxSamples,E.samples)}function Pe(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $(E){let M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function Q(E,M){let F=E.colorSpace,O=E.format,D=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==On&&F!==_s&&(mt.getTransfer(F)===At?(O!==gi||D!==Yn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",F)),M}function me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=te,this.setTexture2D=fe,this.setTexture2DArray=ye,this.setTexture3D=Ie,this.setTextureCube=we,this.rebindTextures=Qe,this.setupRenderTarget=it,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Pe,this.dispose=q}function wS(i,e){function t(n,s=_s){let r,o=mt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===gi)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ra||n===Ca)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Nc||n===Ia||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Uc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Kc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Pa||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:TS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new wf,x={},v=t.getContextAttributes(),b=null,y=null,A=[],w=[],g=new Le,S=null,P=null,T=new nn;T.viewport=new Ct;let R=new nn;R.viewport=new Ct;let U=[T,R],k=new fc,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let fe=A[W];return fe===void 0&&(fe=new jr,A[W]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(W){let fe=A[W];return fe===void 0&&(fe=new jr,A[W]=fe),fe.getGripSpace()},this.getHand=function(W){let fe=A[W];return fe===void 0&&(fe=new jr,A[W]=fe),fe.getHandSpace()};function Z(W){let fe=w.indexOf(W.inputSource);if(fe===-1)return;let ye=A[fe];ye!==void 0&&(ye.update(W.inputSource,W.frame,c||o),ye.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let W=0;W<A.length;W++){let fe=w[W];fe!==null&&(w[W]=null,A[W].disconnect(fe))}L=null,q=null,m.reset();for(let W in x)delete x[W];if(e.setRenderTarget(b),f=null,d=null,h=null,s=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ie=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?xs:as,Ie=v.stencil?vr:wi);let ke={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ei(d.textureWidth,d.textureHeight,{format:gi,type:Yn,depthTexture:new hs(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ei(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(W){for(let fe=0;fe<W.removed.length;fe++){let ye=W.removed[fe],Ie=w.indexOf(ye);Ie>=0&&(w[Ie]=null,A[Ie].disconnect(ye))}for(let fe=0;fe<W.added.length;fe++){let ye=W.added[fe],Ie=w.indexOf(ye);if(Ie===-1){for(let ke=0;ke<A.length;ke++)if(ke>=w.length){w.push(ye),Ie=ke;break}else if(w[ke]===null){w[ke]=ye,Ie=ke;break}if(Ie===-1)break}let we=A[Ie];we&&we.connect(ye)}}function B(W,fe){fe===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(fe.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let fe=W.near,ye=W.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),k.near=R.near=T.near=fe,k.far=R.far=T.far=ye,(L!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,q=k.far),k.layers.mask=W.layers.mask|6,T.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let Ie=W.parent,we=k.cameras;B(k,Ie);for(let ke=0;ke<we.length;ke++)B(we[ke],Ie);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),H(W,k,Ie)};function H(W,fe,ye){ye===null?W.matrix.copy(fe.matrixWorld):(W.matrix.copy(ye.matrixWorld),W.matrix.invert(),W.matrix.multiply(fe.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(fe.projectionMatrix),W.projectionMatrixInverse.copy(fe.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=tr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(W){return x[W]};let Y=null;function te(W,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ie=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Ie=!0);for(let de=0;de<ye.length;de++){let ve=ye[de],Te=null;if(f!==null)Te=f.getViewport(ve);else{let ue=h.getViewSubImage(d,ve);Te=ue.viewport,de===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let ne=U[de];ne===void 0&&(ne=new nn,ne.layers.enable(de),ne.viewport=new Ct,U[de]=ne),ne.matrix.fromArray(ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Te.x,Te.y,Te.width,Te.height),de===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ie===!0&&k.cameras.push(ne)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let de=h.getDepthInformation(ye[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let de=0;de<ye.length;de++){let ve=ye[de].camera;if(ve){let Te=x[ve];Te||(Te=new ca,x[ve]=Te);let ne=h.getCameraImage(ve);Te.sourceTexture=ne}}}}for(let ye=0;ye<A.length;ye++){let Ie=w[ye],we=A[ye];Ie!==null&&we!==void 0&&we.update(Ie,fe,c||o)}Y&&Y(W,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let ae=new $m;ae.setAnimationLoop(te),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},AS=new st,r0=new at;r0.set(-1,0,0,0,1,0,0,0,1);function RS(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,af(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,b,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===xn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===xn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(r0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CS(i,e,t,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let b=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,g=y.length;w<g;w++){let S=y[w];if(Array.isArray(S))for(let P=0,T=S.length;P<T;P++)u(S[P],w,P,A);else u(S,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,A){if(d(v,b,y,A)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let P=0;P<g.length;P++){let T=g[P],R=_(T,!0);h(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,A){let w=v.value,g=b+"_"+y;if(Array.isArray(w)){A[g]===void 0&&(A[g]=[]);let S=A[g],P=!1;for(let T=0;T<w.length;T++)f(w[T],S,T)===!0&&(P=!0);return P}return f(w,A,g)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let A=b[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let b=v.uniforms,y=0,A=16;for(let g=0,S=b.length;g<S;g++){let P=Array.isArray(b[g])?b[g]:[b[g]];for(let T=0,R=P.length;T<R;T++){let U=P[T],k=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(b[g])||Array.isArray(U.value),q=y;for(let I=0,z=k.length;I<z;I++){let B=k[I],H=_(B,L),Y=y%A,te=Y%H.boundary,ae=Y+te;y+=te,ae!==0&&A-ae<H.storage&&(y+=A-ae),I===0&&(q=y),y+=H.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((y-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let w=y%A;return w>0&&(y+=A-w),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var IS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function PS(){return Vi===null&&(Vi=new no(IS,16,16,Ds,Ti),Vi.name="DFG_LUT",Vi.minFilter=sn,Vi.magFilter=sn,Vi.wrapS=fi,Vi.wrapT=fi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var ou=class{constructor(e={}){let{canvas:t=xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([wc,bc,Sc]),x=new Set([Yn,wi,xo,vr,yc,vc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,w=null,g=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,U=null,k=null,L=null,q=null;this._outputColorSpace=Ft;let Z=0,I=0,z=null,B=-1,H=null,Y=new Ct,te=new Ct,ae=null,W=new Oe(0),fe=0,ye=t.width,Ie=t.height,we=1,ke=null,dt=null,de=new Ct(0,0,ye,Ie),ve=new Ct(0,0,ye,Ie),Te=!1,ne=new Ls,ue=new ql,_e=!1,Ce=!1,Se=new st,ze=new V,Ue=new Ct,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function it(){return z===null?we:1}let G=n;function bt(C,K){return t.getContext(C,K)}let lt,ft,Pe,$,Q,me,E,M,F,O,D,j,ee,X,J,ce,N,re,se,ie,pe,ge,Ee;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),G===null){let K="webgl2";if(G=bt(K,C),G===null)throw bt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(C){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ot("WebGLRenderer: "+C.message),C}function Xe(){lt=new Gv(G),lt.init(),pe=new wS(G,lt),ft=new Pv(G,lt,e,pe),Pe=new SS(G,lt),ft.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),k=G.createFramebuffer(),L=G.createFramebuffer(),q=G.createFramebuffer(),$=new Xv(G),Q=new lS,me=new bS(G,lt,Pe,Q,ft,pe,$),E=new Hv(T),M=new Yx(G),ge=new Cv(G,M),F=new Vv(G,M,$,ge),O=new Yv(G,F,M,ge,$),re=new qv(G,ft,me),J=new Lv(Q),D=new aS(T,E,lt,ft,ge,J),j=new RS(T,Q),ee=new uS,X=new gS(lt),N=new Rv(T,E,Pe,O,p,l),ce=new MS(T,O,ft),Ee=new CS(G,$,ft,Pe),se=new Iv(G,lt,$),ie=new Wv(G,lt,$),$.programs=D.programs,T.capabilities=ft,T.extensions=lt,T.properties=Q,T.renderLists=ee,T.shadowMap=ce,T.state=Pe,T.info=$}_!==Yn&&(P=new $v(_,t.width,t.height,a,s,r));let xe=new Tf(T,G);this.xr=xe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C!==void 0&&(we=C,this.setSize(ye,Ie,!1))},this.getSize=function(C){return C.set(ye,Ie)},this.setSize=function(C,K,he=!0){if(xe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=C,Ie=K,t.width=Math.floor(C*we),t.height=Math.floor(K*we),he===!0&&(t.style.width=C+"px",t.style.height=K+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(ye*we,Ie*we).floor()},this.setDrawingBufferSize=function(C,K,he){ye=C,Ie=K,we=he,t.width=Math.floor(C*he),t.height=Math.floor(K*he),this.setViewport(0,0,C,K)},this.setEffects=function(C){if(_===Yn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let K=0;K<C.length;K++)if(C[K].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Y)},this.getViewport=function(C){return C.copy(de)},this.setViewport=function(C,K,he,oe){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,K,he,oe),Pe.viewport(Y.copy(de).multiplyScalar(it()).round())},this.getScissor=function(C){return C.copy(ve)},this.setScissor=function(C,K,he,oe){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,K,he,oe),Pe.scissor(te.copy(ve).multiplyScalar(it()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(C){Pe.setScissorTest(Te=C)},this.setOpaqueSort=function(C){ke=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,he=!0){let oe=0;if(C){let le=!1;if(z!==null){let Fe=z.texture.format;le=m.has(Fe)}if(le){let Fe=z.texture.type,qe=x.has(Fe),De=N.getClearColor(),He=N.getClearAlpha(),$e=De.r,ct=De.g,_t=De.b;qe?(v[0]=$e,v[1]=ct,v[2]=_t,v[3]=He,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=$e,b[1]=ct,b[2]=_t,b[3]=He,G.clearBufferiv(G.COLOR,0,b))}else oe|=G.COLOR_BUFFER_BIT}K&&(oe|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(oe|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&G.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),ee.dispose(),X.dispose(),me.dispose(),Q.dispose(),E.dispose(),O.dispose(),F.dispose(),ge.dispose(),Ee.dispose(),D.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",tn),xe.removeEventListener("sessionend",Jn),kt.stop()};function Ge(C){C.preventDefault(),ea("WebGLRenderer: Context Lost."),R=!0}function Ve(){ea("WebGLRenderer: Context Restored."),R=!1;let C=$.autoReset,K=ce.enabled,he=ce.autoUpdate,oe=ce.needsUpdate,le=ce.type;Xe(),$.autoReset=C,ce.enabled=K,ce.autoUpdate=he,ce.needsUpdate=oe,ce.type=le}function Ae(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){let K=C.target;K.removeEventListener("dispose",nt),rt(K)}function rt(C){Bt(C),Q.remove(C)}function Bt(C){let K=Q.get(C).programs;K!==void 0&&(K.forEach(function(he){D.releaseProgram(he)}),C.isShaderMaterial&&D.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,he,oe,le,Fe){K===null&&(K=je);let qe=le.isMesh&&le.matrixWorld.determinantAffine()<0,De=mg(C,K,he,oe,le);Pe.setMaterial(oe,qe);let He=he.index,$e=1;if(oe.wireframe===!0){if(He=F.getWireframeAttribute(he),He===void 0)return;$e=2}let ct=he.drawRange,_t=he.attributes.position,Ye=ct.start*$e,yt=(ct.start+ct.count)*$e;Fe!==null&&(Ye=Math.max(Ye,Fe.start*$e),yt=Math.min(yt,(Fe.start+Fe.count)*$e)),He!==null?(Ye=Math.max(Ye,0),yt=Math.min(yt,He.count)):_t!=null&&(Ye=Math.max(Ye,0),yt=Math.min(yt,_t.count));let $t=yt-Ye;if($t<0||$t===1/0)return;ge.setup(le,oe,De,he,He);let Dt,Pt=se;if(He!==null&&(Dt=M.get(He),Pt=ie,Pt.setIndex(Dt)),le.isMesh)oe.wireframe===!0?(Pe.setLineWidth(oe.wireframeLinewidth*it()),Pt.setMode(G.LINES)):Pt.setMode(G.TRIANGLES);else if(le.isLine){let bn=oe.linewidth;bn===void 0&&(bn=1),Pe.setLineWidth(bn*it()),le.isLineSegments?Pt.setMode(G.LINES):le.isLineLoop?Pt.setMode(G.LINE_LOOP):Pt.setMode(G.LINE_STRIP)}else le.isPoints?Pt.setMode(G.POINTS):le.isSprite&&Pt.setMode(G.TRIANGLES);if(le.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let bn=le._multiDrawStarts,Ze=le._multiDrawCounts,Fn=le._multiDrawCount,Tt=He?M.get(He).bytesPerElement:1,Xs=Q.get(oe).currentProgram.getUniforms();for(let wn=0;wn<Fn;wn++)Xs.setValue(G,"_gl_DrawID",wn),Pt.render(bn[wn]/Tt,Ze[wn])}else if(le.isInstancedMesh)Pt.renderInstances(Ye,$t,le.count);else if(he.isInstancedBufferGeometry){let bn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Ze=Math.min(he.instanceCount,bn);Pt.renderInstances(Ye,$t,Ze)}else Pt.render(Ye,$t)};function en(C,K,he,oe){U!==null&&C.isNodeMaterial&&U.setObject(oe,C),_e===!0&&J.setState(C,he,!1),C.transparent===!0&&C.side===Hn&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,Vn(C,K,oe),C.side=Hi,C.needsUpdate=!0,Vn(C,K,oe),C.side=Hn):Vn(C,K,oe)}this.compile=function(C,K,he=null){he===null&&(he=C),U!==null&&U.renderStart(C,K,he),w=X.get(he),w.init(K),S.push(w),he.traverseVisible(function(le){le.isLight&&le.layers.test(K.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),C!==he&&C.traverseVisible(function(le){le.isLight&&le.layers.test(K.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,_e=J.init(this.clippingPlanes,Ce),_e===!0&&J.setGlobalState(this.clippingPlanes,K),U!==null&&ce.render(w.state.shadowsArray,he,K);let oe=new Set;return C.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let qe=0;qe<Fe.length;qe++){let De=Fe[qe];en(De,he,K,le),oe.add(De)}else en(Fe,he,K,le),oe.add(Fe)}),w=S.pop(),U!==null&&U.renderEnd(),oe},this.compileAsync=function(C,K,he=null){let oe=this.compile(C,K,he);return new Promise(le=>{function Fe(){if(oe.forEach(function(qe){let He=Q.get(qe).currentProgram;(He===void 0||He.isReady())&&oe.delete(qe)}),oe.size===0){le(C);return}setTimeout(Fe,10)}lt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ui=null;function Li(C){ui&&ui(C)}function tn(){kt.stop()}function Jn(){kt.start()}let kt=new $m;kt.setAnimationLoop(Li),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(C){ui=C,xe.setAnimationLoop(C),C===null?kt.stop():kt.start()},xe.addEventListener("sessionstart",tn),xe.addEventListener("sessionend",Jn),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(C,K);let he=xe.enabled===!0&&xe.isPresenting===!0,oe=P!==null&&(z===null||he)&&P.begin(T,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(K),K=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,K,z),w=X.get(C,S.length),w.init(K),w.state.textureUnits=me.getTextureUnits(),S.push(w),Se.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ue.setFromArrayCamera(K):ne.setFromProjectionMatrix(Se,di,K.reversedDepth),Ce=this.localClippingEnabled,_e=J.init(this.clippingPlanes,Ce),A=ee.get(C,g.length),A.init(),g.push(A),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let qe=T.xr.getDepthSensingMesh();qe!==null&&Ni(qe,K,-1/0,T.sortObjects)}Ni(C,K,0,T.sortObjects),A.finish(),U!==null&&U.updateLights(w.state.lightsArray),T.sortObjects===!0&&A.sort(ke,dt),Qe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Qe&&N.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&J.beginShadows();let le=w.state.shadowsArray;if(ce.render(le,C,K),_e===!0&&J.endShadows(),(oe&&P.hasRenderPass())===!1){let qe=A.opaque,De=A.transmissive;if(w.setupLights(),K.isArrayCamera){let He=K.cameras;if(De.length>0)for(let $e=0,ct=He.length;$e<ct;$e++){let _t=He[$e];Xt(qe,De,C,_t)}Qe&&N.render(C);for(let $e=0,ct=He.length;$e<ct;$e++){let _t=He[$e];Sn(A,C,_t,_t.viewport)}}else De.length>0&&Xt(qe,De,C,K),Qe&&N.render(C),Sn(A,C,K)}z!==null&&I===0&&(me.updateMultisampleRenderTarget(z),me.updateRenderTargetMipmap(z)),oe&&P.end(T),C.isScene===!0&&C.onAfterRender(T,C,K),ge.resetDefaultState(),B=-1,H=null,S.pop(),S.length>0?(w=S[S.length-1],me.setTextureUnits(w.state.textureUnits),_e===!0&&J.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,U!==null&&U.renderEnd()};function Ni(C,K,he,oe){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)he=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let qe=K.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){oe&&Ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Se);let De=O.update(C),He=C.material;He.visible&&A.push(C,De,He,he,Ue.z,null,K)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=K.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){let De=O.update(C),He=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ue.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ue.copy(De.boundingSphere.center)),Ue.applyMatrix4(C.matrixWorld).applyMatrix4(Se)),Array.isArray(He)){let $e=De.groups;for(let ct=0,_t=$e.length;ct<_t;ct++){let Ye=$e[ct],yt=He[Ye.materialIndex];yt&&yt.visible&&A.push(C,De,yt,he,Ue.z,Ye,K)}}else He.visible&&A.push(C,De,He,he,Ue.z,null,K)}}}let Fe=C.children;for(let qe=0,De=Fe.length;qe<De;qe++)Ni(Fe[qe],K,he,oe)}function Sn(C,K,he,oe){let{opaque:le,transmissive:Fe,transparent:qe}=C;w.setupLightsView(he),_e===!0&&J.setGlobalState(T.clippingPlanes,he),oe&&Pe.viewport(Y.copy(oe)),le.length>0&&Ws(le,K,he),Fe.length>0&&Ws(Fe,K,he),qe.length>0&&Ws(qe,K,he),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Xt(C,K,he,oe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[oe.id]===void 0){let Ye=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[oe.id]=new ei(1,1,{generateMipmaps:!0,type:Ye?Ti:Yn,minFilter:mi,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Fe=w.state.transmissionRenderTarget[oe.id],qe=oe.viewport||Y;Fe.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);let De=T.getRenderTarget(),He=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(W),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&N.render(he);let ct=T.toneMapping;T.toneMapping=Gi;let _t=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),w.setupLightsView(oe),_e===!0&&J.setGlobalState(T.clippingPlanes,oe),Ws(C,he,oe),me.updateMultisampleRenderTarget(Fe),me.updateRenderTargetMipmap(Fe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let yt=0,$t=K.length;yt<$t;yt++){let Dt=K[yt],{object:Pt,geometry:bn,material:Ze,group:Fn}=Dt;if(Ze.side===Hn&&Pt.layers.test(oe.layers)){let Tt=Ze.side;Ze.side=xn,Ze.needsUpdate=!0,rl(Pt,he,oe,bn,Ze,Fn),Ze.side=Tt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(me.updateMultisampleRenderTarget(Fe),me.updateRenderTargetMipmap(Fe))}T.setRenderTarget(De,He,$e),T.setClearColor(W,fe),_t!==void 0&&(oe.viewport=_t),T.toneMapping=ct}function Ws(C,K,he){let oe=K.isScene===!0?K.overrideMaterial:null;for(let le=0,Fe=C.length;le<Fe;le++){let qe=C[le],{object:De,geometry:He,group:$e}=qe,ct=qe.material;ct.allowOverride===!0&&oe!==null&&(ct=oe),De.layers.test(he.layers)&&rl(De,K,he,He,ct,$e)}}function rl(C,K,he,oe,le,Fe){U!==null&&le.isNodeMaterial&&U.setObject(C,le),C.onBeforeRender(T,K,he,oe,le,Fe),C.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(T,K,he,oe,C,Fe),le.transparent===!0&&le.side===Hn&&le.forceSinglePass===!1?(le.side=xn,le.needsUpdate=!0,T.renderBufferDirect(he,K,oe,le,C,Fe),le.side=Hi,le.needsUpdate=!0,T.renderBufferDirect(he,K,oe,le,C,Fe),le.side=Hn):T.renderBufferDirect(he,K,oe,le,C,Fe),C.onAfterRender(T,K,he,oe,le,Fe)}function Bo(C){let K=0;for(let he of C)he.texture!==null&&K++;return K}function Vn(C,K,he){K.isScene!==!0&&(K=je);let oe=Q.get(C),le=w.state.lights,Fe=w.state.shadowsArray,qe=le.state.version,De=D.getParameters(C,le.state,Fe,K,he,w.state.lightProbeGridArray),He=D.getProgramCacheKey(De),$e=oe.programs;oe.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?K.environment:null,oe.fog=K.fog;let ct=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;oe.envMap=E.get(C.envMap||oe.environment,ct),oe.envMapRotation=oe.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",nt),$e=new Map,oe.programs=$e,oe.programVariants=new Map);let _t=$e.get(He);if(_t!==void 0){if(oe.currentProgram===_t&&oe.lightsStateVersion===qe)return Vd(C,De),_t}else De.uniforms=D.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,he,De),C.onBeforeCompile(De,T),_t=D.acquireProgram(De,He),$e.set(He,_t),oe.uniforms=De.uniforms;let Ye=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=J.uniform),Vd(C,De),oe.needsLights=xg(C),oe.lightsStateVersion=qe,oe.needsLights&&(Ye.ambientLightColor.value=le.state.ambient,Ye.lightProbe.value=le.state.probe,Ye.sunLights.value=le.state.sun,Ye.sunLightShadows.value=le.state.sunShadow,Ye.directionalLights.value=le.state.directional,Ye.directionalLightShadows.value=le.state.directionalShadow,Ye.spotLights.value=le.state.spot,Ye.spotLightShadows.value=le.state.spotShadow,Ye.rectAreaLights.value=le.state.rectArea,Ye.ltc_1.value=le.state.rectAreaLTC1,Ye.ltc_2.value=le.state.rectAreaLTC2,Ye.pointLights.value=le.state.point,Ye.pointLightShadows.value=le.state.pointShadow,Ye.hemisphereLights.value=le.state.hemi,Ye.sunShadowMatrix.value=le.state.sunShadowMatrix,Ye.sunShadowCascade.value=le.state.sunShadowCascade,Ye.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ye.spotLightMatrix.value=le.state.spotLightMatrix,Ye.spotLightMap.value=le.state.spotLightMap,Ye.pointShadowMatrix.value=le.state.pointShadowMatrix),oe.numLightProbeGrids=Bo(w.state.lightProbeGridArray),oe.currentProgram=_t,oe.uniformsList=null,_t}function ji(C,K,he,oe,le){let Fe=Q.get(C),qe=Fe.currentProgram.id+","+oe+","+le,De=Fe.programVariants.get(qe);return De===void 0?(De=Vn(C,K,he),Fe.programVariants.set(qe,De)):(Fe.currentProgram=De,Fe.uniformsList=null,Fe.outputColorSpace=oe,Fe.toneMapping=le),De}function Gd(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=yo.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Vd(C,K){let he=Q.get(C);he.outputColorSpace=K.outputColorSpace,he.batching=K.batching,he.batchingColor=K.batchingColor,he.instancing=K.instancing,he.instancingColor=K.instancingColor,he.instancingMorph=K.instancingMorph,he.skinning=K.skinning,he.morphTargets=K.morphTargets,he.morphNormals=K.morphNormals,he.morphColors=K.morphColors,he.morphTargetsCount=K.morphTargetsCount,he.numClippingPlanes=K.numClippingPlanes,he.numIntersection=K.numClipIntersection,he.vertexAlphas=K.vertexAlphas,he.vertexTangents=K.vertexTangents,he.toneMapping=K.toneMapping}function mg(C,K,he,oe,le){K.isScene!==!0&&(K=je),me.resetTextureUnits();let Fe=K.fog,qe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?K.environment:null,De=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mt.workingColorSpace,He=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,$e=E.get(oe.envMap||qe,He),ct=oe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,_t=!!he.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ye=!!he.morphAttributes.position,yt=!!he.morphAttributes.normal,$t=!!he.morphAttributes.color,Dt=Gi;oe.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Dt=T.toneMapping);let Pt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,bn=Pt!==void 0?Pt.length:0,Ze=Q.get(oe),Fn=w.state.lights;if(_e===!0&&(Ce===!0||C!==H)){let zt=C===H&&oe.id===B;J.setState(oe,C,zt)}let Tt=!1,Xs=!1;oe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fn.state.version||le.isBatchedMesh&&Ze.batching===!1||!le.isBatchedMesh&&Ze.batching===!0||le.isBatchedMesh&&Ze.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ze.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ze.instancing===!1||!le.isInstancedMesh&&Ze.instancing===!0||le.isSkinnedMesh&&Ze.skinning===!1||!le.isSkinnedMesh&&Ze.skinning===!0||le.isInstancedMesh&&Ze.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ze.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ze.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ze.instancingMorph===!1&&le.morphTexture!==null||Ze.envMap!==$e||oe.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==J.numPlanes||Ze.numIntersection!==J.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==_t||Ze.morphTargets!==Ye||Ze.morphNormals!==yt||Ze.morphColors!==$t||Ze.morphTargetsCount!==bn||Ze.numLightProbeGrids!==Bo(w.state.lightProbeGridArray)?Tt=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Dt)&&(Xs=!0):(Tt=!0,Ze.__version=oe.version);let wn=Ze.currentProgram;(Tt===!0||Xs===!0)&&(wn=Xs===!0?ji(oe,K,le,De,Dt):Vn(oe,K,le),U&&oe.isNodeMaterial&&U.onUpdateProgram(oe,wn,Ze));let ol=!1,ws=!1,qs=!1,Mt=wn.getUniforms(),mn=Ze.uniforms;if(Pe.useProgram(wn.program)&&(ol=!0,ws=!0,qs=!0),oe.id!==B&&(B=oe.id,ws=!0),ol||H!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(G,"projectionMatrix",C.projectionMatrix),Mt.setValue(G,"viewMatrix",C.matrixWorldInverse);let hn=Mt.map.cameraPosition;hn!==void 0&&hn.setValue(G,ze.setFromMatrixPosition(C.matrixWorld)),ft.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,ws=!0,qs=!0)}if(Ze.needsLights&&(Fn.state.sunShadowMap.length>0&&Mt.setValue(G,"sunShadowMap",Fn.state.sunShadowMap,me),Fn.state.directionalShadowMap.length>0&&Mt.setValue(G,"directionalShadowMap",Fn.state.directionalShadowMap,me),Fn.state.spotShadowMap.length>0&&Mt.setValue(G,"spotShadowMap",Fn.state.spotShadowMap,me),Fn.state.pointShadowMap.length>0&&Mt.setValue(G,"pointShadowMap",Fn.state.pointShadowMap,me)),le.isSkinnedMesh){Mt.setOptional(G,le,"bindMatrix"),Mt.setOptional(G,le,"bindMatrixInverse");let zt=le.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Mt.setValue(G,"boneTexture",zt.boneTexture,me))}le.isBatchedMesh&&(Mt.setOptional(G,le,"batchingTexture"),Mt.setValue(G,"batchingTexture",le._matricesTexture,me),Mt.setOptional(G,le,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",le._indirectTexture,me),Mt.setOptional(G,le,"batchingColorTexture"),le._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",le._colorsTexture,me));let yi=he.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&re.update(le,he,wn),(ws||Ze.receiveShadow!==le.receiveShadow)&&(Ze.receiveShadow=le.receiveShadow,Mt.setValue(G,"receiveShadow",le.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&K.environment!==null&&(mn.envMapIntensity.value=K.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=PS()),ws){if(Mt.setValue(G,"toneMappingExposure",T.toneMappingExposure),Ze.needsLights&&gg(mn,qs),Fe&&oe.fog===!0&&j.refreshFogUniforms(mn,Fe),j.refreshMaterialUniforms(mn,oe,we,Ie,w.state.transmissionRenderTarget[C.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let zt=y,hn=0;for(let Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(zt.textures[hn]=Qi.texture,zt.min[hn]=Qi.boundingBox.min,zt.max[hn]=Qi.boundingBox.max,zt.resolution[hn]=Qi.resolution,hn++);for(let Qi in zt)zt[Qi].length=hn;mn.probesSH.value=zt.textures,mn.probesMin.value=zt.min,mn.probesMax.value=zt.max,mn.probesResolution.value=zt.resolution}yo.upload(G,Gd(Ze),mn,me)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(yo.upload(G,Gd(Ze),mn,me),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Mt.setValue(G,"center",le.center),Mt.setValue(G,"modelViewMatrix",le.modelViewMatrix),Mt.setValue(G,"normalMatrix",le.normalMatrix),Mt.setValue(G,"modelMatrix",le.matrixWorld),oe.uniformsGroups!==void 0){let zt=oe.uniformsGroups;for(let hn=0,Qi=zt.length;hn<Qi;hn++){let Xd=zt[hn];Ee.update(Xd,wn),Ee.bind(Xd,wn)}}return wn}function gg(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.sunLights.needsUpdate=K,C.sunLightShadows.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function xg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,K,he){let oe=Q.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Q.get(C.texture).__webglTexture=K,Q.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:he,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let he=Q.get(C);he.__webglFramebuffer=K,he.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,he=0){z=C,Z=K,I=he;let oe=null,le=!1,Fe=!1;if(C){let De=Q.get(C);if(De.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(G.FRAMEBUFFER,De.__webglFramebuffer),Y.copy(C.viewport),te.copy(C.scissor),ae=C.scissorTest,Pe.viewport(Y),Pe.scissor(te),Pe.setScissorTest(ae),B=-1;return}else if(De.__webglFramebuffer===void 0)me.setupRenderTarget(C);else if(De.__hasExternalTextures)me.rebindTextures(C,Q.get(C.texture).__webglTexture,Q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ct=C.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&Q.has(ct)&&(C.width!==ct.image.width||C.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let $e=Q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[K])?oe=$e[K][he]:oe=$e[K],le=!0):C.samples>0&&me.useMultisampledRTT(C)===!1?oe=Q.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?oe=$e[he]:oe=$e,Y.copy(C.viewport),te.copy(C.scissor),ae=C.scissorTest}else Y.copy(de).multiplyScalar(we).floor(),te.copy(ve).multiplyScalar(we).floor(),ae=Te;if(he!==0&&(oe=k),Pe.bindFramebuffer(G.FRAMEBUFFER,oe)&&Pe.drawBuffers(C,oe),Pe.viewport(Y),Pe.scissor(te),Pe.setScissorTest(ae),le){let De=Q.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,De.__webglTexture,he)}else if(Fe){let De=K;for(let He=0;He<C.textures.length;He++){let $e=Q.get(C.textures[He]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+He,$e.__webglTexture,he,De)}}else if(C!==null&&he!==0){let De=Q.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,De.__webglTexture,he)}B=-1};function Wd(C){let K=Q.get(C);return(K.__readFormat!==C.format||K.__readType!==C.type)&&(K.__readFormat=C.format,K.__readType=C.type,K.__formatReadable=ft.textureFormatReadable(C.format),K.__typeReadable=ft.textureTypeReadable(C.type)),K}this.readRenderTargetPixels=function(C,K,he,oe,le,Fe,qe,De=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He){Pe.bindFramebuffer(G.FRAMEBUFFER,He);try{let $e=C.textures[De],ct=$e.format,_t=$e.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);let Ye=Wd($e);if(Ye.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-oe&&he>=0&&he<=C.height-le&&G.readPixels(K,he,oe,le,pe.convert(ct),pe.convert(_t),Fe)}finally{let $e=z!==null?Q.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,K,he,oe,le,Fe,qe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He)if(K>=0&&K<=C.width-oe&&he>=0&&he<=C.height-le){Pe.bindFramebuffer(G.FRAMEBUFFER,He);let $e=C.textures[De],ct=$e.format,_t=$e.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);let Ye=Wd($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,yt),G.bufferData(G.PIXEL_PACK_BUFFER,Fe.byteLength,G.STREAM_READ),G.readPixels(K,he,oe,le,pe.convert(ct),pe.convert(_t),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let $t=z!==null?Q.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,$t);let Dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ym(G,Dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,yt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Fe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(yt),G.deleteSync(Dt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,he=0){let oe=Math.pow(2,-he),le=Math.floor(C.image.width*oe),Fe=Math.floor(C.image.height*oe),qe=K!==null?K.x:0,De=K!==null?K.y:0;me.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,he,0,0,qe,De,le,Fe),Pe.unbindTexture()},this.copyTextureToTexture=function(C,K,he=null,oe=null,le=0,Fe=0){let qe,De,He,$e,ct,_t,Ye,yt,$t,Dt=C.isCompressedTexture?C.mipmaps[Fe]:C.image;if(he!==null)qe=he.max.x-he.min.x,De=he.max.y-he.min.y,He=he.isBox3?he.max.z-he.min.z:1,$e=he.min.x,ct=he.min.y,_t=he.isBox3?he.min.z:0;else{let Mt=Math.pow(2,-le);qe=Math.floor(Dt.width*Mt),De=Math.floor(Dt.height*Mt),C.isDataArrayTexture?He=Dt.depth:C.isData3DTexture?He=Math.floor(Dt.depth*Mt):He=1,$e=0,ct=0,_t=0}oe!==null?(Ye=oe.x,yt=oe.y,$t=oe.z):(Ye=0,yt=0,$t=0);let Pt=pe.convert(K.format),bn=pe.convert(K.type),Ze;K.isData3DTexture?(me.setTexture3D(K,0),Ze=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(me.setTexture2DArray(K,0),Ze=G.TEXTURE_2D_ARRAY):(me.setTexture2D(K,0),Ze=G.TEXTURE_2D),Pe.activeTexture(G.TEXTURE0),Pe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),Pe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Pe.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let Fn=Pe.getParameter(G.UNPACK_ROW_LENGTH),Tt=Pe.getParameter(G.UNPACK_IMAGE_HEIGHT),Xs=Pe.getParameter(G.UNPACK_SKIP_PIXELS),wn=Pe.getParameter(G.UNPACK_SKIP_ROWS),ol=Pe.getParameter(G.UNPACK_SKIP_IMAGES);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,Dt.width),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt.height),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,ct),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,_t);let ws=C.isDataArrayTexture||C.isData3DTexture,qs=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let Mt=Q.get(C),mn=Q.get(K),yi=Q.get(Mt.__renderTarget),zt=Q.get(mn.__renderTarget);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,yi.__webglFramebuffer),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let hn=0;hn<He;hn++)ws&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Q.get(C).__webglTexture,le,_t+hn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Q.get(K).__webglTexture,Fe,$t+hn)),G.blitFramebuffer($e,ct,$e+qe,ct+De,Ye,yt,Ye+qe,yt+De,G.DEPTH_BUFFER_BIT,G.NEAREST);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(le!==0||C.isRenderTargetTexture||Q.has(C)){let Mt=Q.get(C),mn=Q.get(K);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,L),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,q);for(let yi=0;yi<He;yi++)ws?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.__webglTexture,le,_t+yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,le),qs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,Fe,$t+yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,Fe),le!==0?G.blitFramebuffer($e,ct,$e+qe,ct+De,Ye,yt,Ye+qe,yt+De,G.COLOR_BUFFER_BIT,G.NEAREST):qs?G.copyTexSubImage3D(Ze,Fe,Ye,yt,$t+yi,$e,ct,qe,De):G.copyTexSubImage2D(Ze,Fe,Ye,yt,$e,ct,qe,De);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else qs?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ze,Fe,Ye,yt,$t,qe,De,He,Pt,bn,Dt.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(Ze,Fe,Ye,yt,$t,qe,De,He,Pt,Dt.data):G.texSubImage3D(Ze,Fe,Ye,yt,$t,qe,De,He,Pt,bn,Dt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Fe,Ye,yt,qe,De,Pt,bn,Dt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Fe,Ye,yt,Dt.width,Dt.height,Pt,Dt.data):G.texSubImage2D(G.TEXTURE_2D,Fe,Ye,yt,qe,De,Pt,bn,Dt);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,Fn),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,Xs),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,wn),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,ol),Fe===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&G.generateMipmap(Ze),Pe.unbindTexture()},this.initRenderTarget=function(C){Q.get(C).__webglFramebuffer===void 0&&me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?me.setTextureCube(C,0):C.isData3DTexture?me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?me.setTexture2DArray(C,0):me.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){Z=0,I=0,z=null,Pe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var We=(i,e,t)=>i<e?e:i>t?t:i,ys=(i,e,t)=>i+(e-i)*t,Af=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));var So=Math.PI*2,o0=i=>Math.atan2(Math.sin(i),Math.cos(i));function LS(i,e=0,t=0,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)^Math.imul(n|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}var Ef=(i,e,t,n)=>LS(i,e,t,n)/4294967296;function cu(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function xi(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>n+Math.floor(t()*(s-n+1)),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function NS(i){let e=(t,n)=>Ef(t,n,i)*2-1;return(t,n)=>{let s=Math.floor(t),r=Math.floor(n),o=t-s,a=n-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=e(s,r),h=e(s+1,r),d=e(s,r+1),f=e(s+1,r+1);return u+(h-u)*l+(d-u)*c+(u-h-d+f)*l*c}}function Rf(i,e=4){let t=[];for(let n=0;n<e;n++)t.push(NS(i+n*101));return(n,s)=>{let r=0,o=1,a=1,l=0;for(let c=0;c<e;c++)r+=t[c](n*a,s*a)*o,l+=o,o*=.5,a*=2.03;return r/l}}function Cf(i){return e=>{let t=Math.floor(e),n=e-t,s=n*n*(3-2*n),r=Ef(t,i)*2-1,o=Ef(t+1,i)*2-1;return r+(o-r)*s}}function _n(i,e=2){if(!isFinite(i))return"--:--";let t=i<0;i=Math.abs(i);let n=Math.floor(i/60),r=(i-n*60).toFixed(e).padStart(e?3+e:2,"0");return(t?"-":"")+n+":"+r}function If(i){return(i<0?"\u2212":"+")+Math.abs(i).toFixed(2)}function Pf(i=new Date){return i.getFullYear()+"-"+String(i.getMonth()+1).padStart(2,"0")+"-"+String(i.getDate()).padStart(2,"0")}var Je=2,yn=0,qt=1,pn=2,si=3,Ai=4,Fs=5,Us=6,ka=[{key:"tarmac",name:"Tarmac",mu:1.16,peak:.13,fall:.8,rr:.013,drag:0},{key:"gravel",name:"Gravel",mu:.86,peak:.2,fall:.88,rr:.026,drag:0},{key:"snow",name:"Snow",mu:.64,peak:.24,fall:.9,rr:.035,drag:.1},{key:"mud",name:"Mud",mu:.66,peak:.22,fall:.86,rr:.06,drag:.6},{key:"water",name:"Water",mu:.74,peak:.16,fall:.8,rr:.05,drag:1.4},{key:"grass",name:"Grass",mu:.68,peak:.22,fall:.84,rr:.05,drag:.25},{key:"ice",name:"Ice",mu:.4,peak:.2,fall:.9,rr:.01,drag:0}],qi={clear:{name:"Clear dusk",grip:[1,1,1,1,1,1,1]},rain:{name:"Rain",grip:[.8,.93,.97,.92,1,.86,.95]},fog:{name:"Fog",grip:[.97,1,1,1,1,.98,1]},snow:{name:"Snowfall",grip:[.85,.94,.96,.95,1,.9,.95]},night:{name:"Night",grip:[1,1,1,1,1,1,1]}},LT=Object.keys(qi),ln=[0,1.1,2.7,6,12,22,38,60,90],Wt=ln.length,a0={flat:[0,-.06,-.38,.1,.5,1.2,2.2,3.2,4.2],bank:[0,-.05,-.25,1.4,3.8,7.5,12,15,17],wall:[0,-.05,-.12,3.8,11,20,30,37,41],drop:[0,-.08,-.55,-3.4,-10,-20,-34,-50,-64],sea:[0,-.08,-.7,-4.5,-11,-19,-26,-30,-32],snowbank:[0,.04,.95,1.3,2,3.4,5.5,7.5,8.5]},NT=Object.keys(a0),DS=[0,0,.04,.35,1.1,2.4,4,6,8],FS={flat:5.2,bank:4.2,wall:2.6,drop:1.75,sea:1.75,snowbank:1.7};var za=1,bo=2,Ba=3,Lf=4,Nf=5,US={flat:Ba,bank:Ba,wall:bo,drop:za,sea:Nf,snowbank:Lf},Os={mountain:{name:"Mountain",hw:4.1,verge:qt,rough:1.2,sides:{wall:.42,drop:.4,bank:.18},corners:[[.2,150,172,11,15],[.28,60,110,18,34],[.32,30,75,35,90],[.2,10,35,90,240]],straight:[15,95]},forest:{name:"Forest",hw:3.7,verge:Fs,rough:.6,sides:{flat:.45,bank:.43,wall:.12},corners:[[.04,140,165,13,17],[.12,82,96,12,18],[.22,55,100,20,38],[.36,25,70,38,100],[.26,10,32,100,260]],straight:[20,150]},coast:{name:"Coast",hw:4.3,verge:Fs,rough:.9,sides:{sea:.5,bank:.3,wall:.2},corners:[[.06,145,170,12,16],[.2,55,100,20,38],[.4,25,70,40,110],[.34,10,32,110,280]],straight:[30,160]},snow:{name:"Alpine snow",hw:4,verge:pn,rough:.8,sides:{snowbank:.45,flat:.2,wall:.2,drop:.15},corners:[[.1,145,170,12,16],[.25,55,100,20,38],[.35,25,70,38,100],[.3,10,32,100,260]],straight:[25,140]}},l0=Object.keys(Os),c0={mountain:[yn,qt],forest:[qt],coast:[yn,qt],snow:[pn]},Ri=[{id:"c-brume",name:"Brume Pass",biome:"mountain",surface:yn,weather:"clear",seed:1101,blurb:"Switchbacks up a misty pass. Brake early for the hairpins.",segs:[[70,0,0],[40,-30,110],[60,55,46],[28,-168,13],[70,22,130],[36,166,14],[50,-42,60],[26,-78,28],[80,18,160],[30,170,12],[60,-24,140],[22,-165,13],[55,48,52],[40,-32,95],[30,88,24],[70,-16,220],[24,-160,14],[46,40,70],[36,-58,40],[50,30,90],[90,0,0]]},{id:"c-larch",name:"Larchwood Dash",biome:"forest",surface:qt,weather:"clear",seed:2202,blurb:"Fast gravel through tall pines, with crests and a water splash.",segs:[[80,0,0],[60,24,170],[90,-38,90],[40,88,15],[70,-30,120],[110,20,220],[50,-62,40],[30,55,45],[90,-90,16],[60,28,150],[120,-18,260],[45,70,32],[35,-45,60],[80,34,110],[60,-88,14],[70,26,180],[50,-40,80],[100,0,0]]},{id:"c-salt",name:"Saltcliff Run",biome:"coast",surface:yn,weather:"clear",seed:3303,blurb:"Clifftop tarmac above the sea. Flowing, fast and unforgiving.",segs:[[70,0,0],[80,-26,180],[60,44,85],[90,-20,240],[50,74,34],[40,-58,46],[110,16,300],[60,-36,120],[40,152,15],[70,-30,100],[90,24,200],[50,-70,36],[60,40,90],[80,-18,260],[40,64,40],[100,0,0]]},{id:"c-frost",name:"Frostfall",biome:"snow",surface:pn,weather:"night",seed:4404,blurb:"Snow-packed lanes at night. Lights on, feather the throttle.",segs:[[70,0,0],[50,30,120],[60,-60,42],[40,90,22],[70,-24,160],[40,-150,14],[60,40,80],[80,-20,200],[40,76,30],[30,-48,55],[70,160,13],[60,-30,120],[50,50,60],[90,-16,220],[40,-84,24],[90,0,0]]},{id:"c-quarry",name:"Quarry Ring",biome:"forest",surface:qt,weather:"rain",seed:5505,loop:!0,laps:2,blurb:"A closed gravel loop around an old quarry. Two laps.",ring:[[0,280],[35,300],[62,165],[95,245],[130,300],[165,205],[198,135],[232,255],[268,300],[303,185],[333,245]]}];function uu(i){let e=cu("rally-sprint:"+i),t=xi(e),n=t.pick(l0),s=n==="snow"?t.pick(["clear","snow","night","fog"]):t.pick(["clear","clear","rain","fog","night"]);return{id:"d-"+i,name:"Daily "+i.slice(5).replace("-","/"),daily:i,seed:e%1e6,biome:n,surface:t.pick(c0[n]),weather:s,length:2600}}function Ha(i,e={}){let t=xi(i*7+3),n=e.biome||t.pick(l0),s=e.loop??t.chance(.2),r=e.weather||(n==="snow"?t.pick(["clear","snow","night","fog"]):t.pick(["clear","clear","rain","fog","night"]));return{id:"s-"+i+(e.biome?"-"+n:"")+(s?"-l":""),name:Os[n].name+" "+(s?"loop":"stage")+" "+i,seed:i,biome:n,surface:e.surface??t.pick(c0[n]),weather:r,loop:s,laps:s?2:1,length:s?t.range(1300,1800):t.range(2e3,2900)}}function Ga(i){return i==="snow"?["clear","snow","night","fog"]:["clear","rain","fog","night"]}function OS(i,e,t=0){let n=Os[i.biome],s=[],r=i.length||2400;if(t>=3){for(let u=0,h=1;u<r;h=-h)s.push([60,h*40,120]),u+=60+.7*120;return s.push([110,0,0]),s}let o=0,a=1,l=!1;s.push([70,0,0]),o+=70;let c=n.corners.reduce((u,h)=>u+h[0],0);for(;o<r-120;){let u=e.range(n.straight[0],n.straight[1]);e.chance(.25)&&(u*=.3);let h=e()*c,d=n.corners[0];for(let x of n.corners)if(h-=x[0],h<=0){d=x;break}t>=1&&d[1]>=140&&(d=n.corners[1]);let f=d[1]>=140,p=e.range(d[1],d[2])*(t>=2?.55:1),_=e.range(d[3],d[4]),m=e.sign();(f&&l||f&&e.chance(.6))&&(m=-a),s.push([u,m*p,_]),o+=u+p*Math.PI/180*_,a=m,l=f}return s.push([110,0,0]),s}function BS(i){let e=[];for(let[t,n,s]of i){for(let r=0;r<t;r+=Je)e.push(0);if(n){let r=Math.max(1,Math.round(Math.abs(n)*Math.PI/180*s/Je)),o=n*Math.PI/180/(r*Je);for(let a=0;a<r;a++)e.push(o)}}return e}function Xi(i,e,t,n=2){let s=i.length,r=Float64Array.from(i);for(let o=0;o<n;o++){let a=new Float64Array(s);for(let l=0;l<s;l++){let c=0,u=0;for(let h=-e;h<=e;h++){let d=l+h;if(t)d=(d%s+s)%s;else if(d<0||d>=s)continue;c+=r[d],u++}a[l]=c/u}r=a}return r}function kS(i,e=0,t=0,n=0){let s=i.length,r=new Float64Array(s),o=new Float64Array(s),a=new Float64Array(s),l=e,c=t,u=n;for(let h=0;h<s;h++){r[h]=l,o[h]=c,a[h]=u;let d=u+i[h]*Je*.5;l+=Math.sin(d)*Je,c-=Math.cos(d)*Je,u+=i[h]*Je}return{x:r,z:o,th:a}}function zS(i,e){let t=i.map(([h,d])=>{let f=h*Math.PI/180;return[Math.sin(f)*d,-Math.cos(f)*d]}),n=t.length,s=[];for(let h=0;h<n;h++){let d=t[(h-1+n)%n],f=t[h],p=t[(h+1)%n],_=t[(h+2)%n],m=(A,w)=>Math.pow(Math.hypot(w[0]-A[0],w[1]-A[1]),.5)||1e-4,x=0,v=x+m(d,f),b=v+m(f,p),y=b+m(p,_);for(let A=0;A<60;A++){let w=v+(b-v)*(A/60),g=(k,L,q,Z)=>[0,1].map(I=>((Z-w)*k[I]+(w-q)*L[I])/(Z-q)),S=g(d,f,x,v),P=g(f,p,v,b),T=g(p,_,b,y),R=g(S,P,x,b),U=g(P,T,v,y);s.push(g(R,U,v,b))}}let r=[0];for(let h=1;h<=s.length;h++){let d=s[h-1],f=s[h%s.length];r.push(r[h-1]+Math.hypot(f[0]-d[0],f[1]-d[1]))}let o=r[r.length-1],a=Math.round(o/Je),l=new Float64Array(a),c=new Float64Array(a),u=0;for(let h=0;h<a;h++){let d=h/a*o;for(;r[u+1]<d;)u++;let f=s[u],p=s[(u+1)%s.length],_=(d-r[u])/(r[u+1]-r[u]||1);l[h]=f[0]+(p[0]-f[0])*_,c[h]=f[1]+(p[1]-f[1])*_}return{x:l,z:c}}function u0(i,e,t){let n=i.length,s=new Map;for(let r=0;r<n;r++){let o=Math.floor(i[r]/t)*65536+Math.floor(e[r]/t),a=s.get(o);a||s.set(o,a=[]),a.push(r)}return{cell:t,map:s,near(r,o,a,l){let c=Math.floor((r-a)/t),u=Math.floor((r+a)/t),h=Math.floor((o-a)/t),d=Math.floor((o+a)/t);for(let f=c;f<=u;f++)for(let p=h;p<=d;p++){let _=s.get(f*65536+p);if(_)for(let m of _)l(m)}}}}function HS(i,e,t,n){let s=i.length,r=u0(i,e,40),o=1/0;for(let a=0;a<s;a+=2)r.near(i[a],e[a],90,l=>{let c=Math.abs(a-l);t&&(c=Math.min(c,s-c));let u=c*Je;if(u<50)return;let h=We(.2*(u-40),2*n+14,34),d=Math.hypot(i[a]-i[l],e[a]-e[l]);o=Math.min(o,d-h)});return o}function Va(i){let e=Os[i.biome],t=!!i.loop,n,s,r,o,a=0,l,c=0,u=i.hw||e.hw+(t?.7:0);for(;;){if(l=xi((i.seed>>>0)+a*7919),t){let z=i.ring;if(!z||a>0){let te=l.int(8,12),ae=(i.length||1500)/So*1.05;z=[];for(let W=0;W<te;W++)z.push([W/te*360+l.range(-9,9),ae*l.range(.62,1.22)])}({x:n,z:s}=zS(z,l));let B=n.length;o=new Float64Array(B);let H=new Float64Array(B);for(let te=0;te<B;te++){let ae=(te+1)%B;o[te]=Math.atan2(n[ae]-n[te],-(s[ae]-s[te]))}for(let te=0;te<B;te++)H[te]=o0(o[te]-o[(te-1+B)%B])/Je;if(r=Xi(H,3,!0,2),1/Math.max(...r.map(Math.abs))<11&&a<40){a++;continue}}else{let z=i.segs&&a===0?i.segs:OS(i,l,a<14?0:a<26?1:a<38?2:3);r=Xi(BS(z),5,!1,2),{x:n,z:s,th:o}=kS(r)}let I=HS(n,s,t,u+1.2);if(c=I,I>=0||a>=40)break;a++}let h=n.length,d=h*Je,f={spec:i,id:i.id,name:i.name,biome:i.biome,loop:t,laps:t?i.laps||2:1,N:h,L:d,attempts:a,clearance:c};f.x=Float32Array.from(n),f.z=Float32Array.from(s),f.tx=new Float32Array(h),f.tz=new Float32Array(h);for(let I=0;I<h;I++)f.tx[I]=Math.sin(o[I]),f.tz[I]=-Math.cos(o[I]);f.k=Float32Array.from(r);let p=Xi(r.map(Math.abs),4,t,1);f.ka=Float32Array.from(p);let _=xi(i.seed*31+7),m=Cf(i.seed+11),x=Cf(i.seed+23),v=new Float64Array(h);if(t){let I=[_()*So,_()*So,_()*So],z=i.biome==="mountain"?9:5;for(let B=0;B<h;B++){let H=B/h*So;v[B]=20+z*Math.sin(H+I[0])+z*.5*Math.sin(2*H+I[1])+z*.25*Math.sin(3*H+I[2])}}else{let I=i.biome==="mountain"?_.range(.035,.065):i.biome==="snow"?_.range(-.02,.035):_.range(-.015,.015),z=i.biome==="coast"?24:30;for(let B=0;B<h;B++){let H=B*Je,Y=I+m(H/260)*(i.biome==="coast"?.045:.055)+x(H/70)*.022;i.biome==="coast"&&(Y+=(26-z)*.0012),Y*=We(H/60,0,1)*We((d-H)/60,0,1)*.9+.1,v[B]=z,z+=We(Y,-.11,.11)*Je}if(i.surface===qt||i.biome==="forest"){let B=0;for(let H=0;H<60&&B<4;H++){let Y=_.int(60,h-80),te=!0;for(let fe=Y-25;fe<=Y+25;fe++)if(f.ka[fe]>1/260){te=!1;break}if(!te)continue;let ae=_.range(1,1.9),W=_.range(5,8)/Je;for(let fe=Math.max(0,Y-30);fe<Math.min(h,Y+30);fe++)v[fe]+=ae*Math.exp(-((fe-Y)**2)/(2*W*W));B++}}}f.y=Float32Array.from(Xi(v,3,t,2)),f.bank=Float32Array.from(Xi(Array.from(r,I=>We(-I*5.5,-.075,.075)),6,t,2)),f.hw=Float32Array.from(Xi(Array.from(f.ka,I=>u+We(I*15-.15,0,1.3)),6,t,1));let b=xi(i.seed*13+5),y=I=>{let z=new Array(h),B=0,H=Object.entries(e.sides),Y=H.reduce((te,ae)=>te+ae[1],0);for(;B<h;){let te=b()*Y,ae=H[0][0];for(let[fe,ye]of H)if(te-=ye,te<=0){ae=fe;break}let W=Math.round(b.range(120,320)/Je);for(let fe=0;fe<W&&B<h;fe++,B++)z[B]=ae}return z},A=y(0),w=y(1);if(i.biome==="mountain"||i.biome==="coast")for(let I=0;I<h;I++)A[I]==="wall"&&w[I]==="wall"&&(w[I]=i.biome==="coast"?"sea":"drop"),A[I]==="drop"&&w[I]==="drop"&&(A[I]="wall"),A[I]==="sea"&&w[I]==="sea"&&(A[I]="bank");if(i.biome==="coast"){let I=b.chance(.5)?A:w,z=I===A?w:A;for(let B=0;B<h;B++)z[B]==="sea"&&(z[B]="bank")}for(let I=0;I<h;I++){let z=I*Je;!t&&(z<70||z>d-90)&&((A[I]==="drop"||A[I]==="sea"||A[I]==="wall")&&(A[I]="flat"),(w[I]==="drop"||w[I]==="sea"||w[I]==="wall")&&(w[I]="flat"))}f.ptype=[A,w],f.rel=new Float32Array(h*2*Wt),f.amp=new Float32Array(h*2*Wt);let g=[new Float64Array(h),new Float64Array(h)];f.btype=new Uint8Array(h*2);for(let I=0;I<2;I++){let z=I?w:A;for(let Y=1;Y<Wt;Y++){let te=Array.from(z,W=>a0[W][Y]),ae=Xi(te,10,t,2);for(let W=0;W<h;W++)f.rel[(W*2+I)*Wt+Y]=ae[W],f.amp[(W*2+I)*Wt+Y]=DS[Y]*e.rough*(z[W]==="wall"?1.4:z[W]==="drop"||z[W]==="sea"?.8:1)}let B=new Float64Array(h);for(let Y=0;Y<h;Y++){let te=1/0;for(let ae=-14;ae<=14;ae++){let W=Y+ae;if(t)W=(W+h)%h;else if(W<0||W>=h)continue;te=Math.min(te,FS[z[W]])}B[Y]=te}let H=Xi(B,5,t,2);for(let Y=0;Y<h;Y++)g[I][Y]=H[Y],f.btype[Y*2+I]=US[z[Y]]}f.lim=new Float32Array(h*2);let S=u0(f.x,f.z,24);f.grid=S;for(let I=0;I<h;I++)for(let z=0;z<2;z++){let B=z?1:-1,H=-f.tz[I]*B,Y=f.tx[I]*B,te=f.hw[I]+g[z][I];for(let ae=0;ae<30;ae++){let W=f.x[I]+H*te,fe=f.z[I]+Y*te,ye=1/0;if(S.near(W,fe,te+14,Ie=>{let we=Math.abs(I-Ie);t&&(we=Math.min(we,h-we)),!(we*Je<te*1.6+10)&&(ye=Math.min(ye,Math.hypot(W-f.x[Ie],fe-f.z[Ie])-f.hw[Ie]-2.2))}),ye>=0||te<=f.hw[I]+.9)break;te=Math.max(f.hw[I]+.9,te+Math.min(-.25,ye*.6)),(f.btype[I*2+z]===Ba||f.btype[I*2+z]===bo)&&(f.btype[I*2+z]=za)}f.lim[I*2+z]=te}for(let I=0;I<2;I++){let z=new Float64Array(h);for(let H=0;H<h;H++){let Y=1/0;for(let te=-6;te<=6;te++){let ae=H+te;if(t)ae=(ae+h)%h;else if(ae<0||ae>=h)continue;Y=Math.min(Y,f.lim[ae*2+I])}z[H]=Y}let B=Xi(z,3,t,1);for(let H=0;H<h;H++)f.lim[H*2+I]=Math.min(f.lim[H*2+I],B[H]+.15)}f.surf0=i.surface??yn,f.verge=e.verge,f.patches=[];let P=xi(i.seed*17+9),T=(I,z,B,H,Y)=>{for(let te=0,ae=0;te<z&&ae<80;ae++){let W=P.range(120,d-160),fe=P.range(B,H);if(f.patches.some(dt=>Math.abs(dt.s0-W)<60))continue;let ye=Math.floor(W/Je),Ie=f.hw[ye],we=Y?-Ie-.5:P.range(-Ie,Ie*.2),ke=Y?Ie+.5:we+P.range(1.8,Ie);f.patches.push({s0:W,s1:W+fe,d0:we,d1:ke,surf:I,rain:I===Ai&&!Y}),te++}};if(f.surf0===qt&&(T(si,3,14,26,!1),i.biome==="forest"&&!t&&T(Ai,1,12,15,!0)),f.surf0===yn&&T(Ai,5,6,14,!1),f.surf0===pn&&T(Us,3,18,34,!1),f.patches.sort((I,z)=>I.s0-z.s0),f.mixed=null,i.mixed&&(f.mixed=i.mixed),t)f.startS=0,f.finishS=f.L*f.laps,f.splits=[.5,1,1.5].slice(0,f.laps*2-1).map(I=>I*f.L);else{f.startS=40,f.finishS=d-70;let I=f.finishS-f.startS;f.splits=[f.startS+I/3,f.startS+2*I/3]}f.raceLen=f.finishS-f.startS,f.notes=XS(f);let R=1/0,U=-1/0,k=1/0,L=-1/0,q=1/0,Z=-1/0;for(let I=0;I<h;I++)R=Math.min(R,f.x[I]),U=Math.max(U,f.x[I]),k=Math.min(k,f.z[I]),L=Math.max(L,f.z[I]),q=Math.min(q,f.y[I]),Z=Math.max(Z,f.y[I]);return f.bounds={x0:R,x1:U,z0:k,z1:L,y0:q,y1:Z,cx:(R+U)/2,cz:(k+L)/2,r:Math.hypot(U-R,L-k)/2},f.baseY=i.biome==="coast"?-3:q-(i.biome==="mountain"?70:30),f.query=(I,z,B,H)=>Zn(f,I,z,B,H),f}var GS=(i,e)=>i.loop?(e%i.N+i.N)%i.N:We(e,0,i.N-1);function Yi(i,e,t={}){let n=e/Je;i.loop?n=(n%i.N+i.N)%i.N:n=We(n,0,i.N-1.001);let s=Math.floor(n),r=GS(i,s+1),o=n-s;t.i=s,t.t=o,t.x=ys(i.x[s],i.x[r],o),t.z=ys(i.z[s],i.z[r],o),t.y=ys(i.y[s],i.y[r],o);let a=ys(i.tx[s],i.tx[r],o),l=ys(i.tz[s],i.tz[r],o),c=Math.hypot(a,l)||1;return t.tx=a/c,t.tz=l/c,t.hw=ys(i.hw[s],i.hw[r],o),t.bank=ys(i.bank[s],i.bank[r],o),t}function VS(i,e,t,n){if(i.mixed){for(let s of i.mixed)if(e>=s[0]&&e<s[1])return s[2]}for(let s of i.patches){if(s.s0>e)break;if(e<s.s1&&t>=s.d0&&t<=s.d1&&(!s.rain||i.wet))return s.surf}return i.surf0}function Zn(i,e,t,n,s){let r=i.N,o=9,a=1/0,l=0,c=0;for(let B=-o;B<=o;B++){let H=n+B;if(i.loop)H=(H%r+r)%r;else if(H<0||H>=r-1)continue;let Y=i.loop?(H+1)%r:H+1,te=i.x[H],ae=i.z[H],W=i.x[Y]-te,fe=i.z[Y]-ae,ye=((e-te)*W+(t-ae)*fe)/(W*W+fe*fe);ye=ye<0?0:ye>1?1:ye;let Ie=e-te-W*ye,we=t-ae-fe*ye,ke=Ie*Ie+we*we;ke<a&&(a=ke,l=H,c=ye)}let u=l,h=i.loop?(u+1)%r:Math.min(r-1,u+1),d=c,f=i.x[h]-i.x[u],p=i.z[h]-i.z[u],_=Math.hypot(f,p)||1,m=f/_,x=p/_,v=-x,b=m,y=i.x[u]+f*d,A=i.z[u]+p*d,w=(e-y)*v+(t-A)*b,g=i.y[u]+(i.y[h]-i.y[u])*d,S=i.bank[u]+(i.bank[h]-i.bank[u])*d,P=i.hw[u]+(i.hw[h]-i.hw[u])*d,T=(u+d)*Je,R,U,k;if(w<=P&&w>=-P)R=g+S*w,U=S,k=VS(i,T,w,u);else{let B=w>0?1:0,H=(w>0?w:-w)-P,Y=(u*2+B)*Wt,te=(h*2+B)*Wt,ae=1;for(;ae<Wt-1&&ln[ae]<H;)ae++;let W=ae-1,fe=We((H-ln[W])/(ln[ae]-ln[W]),0,1),ye=i.rel[Y+W]+(i.rel[te+W]-i.rel[Y+W])*d,Ie=i.rel[Y+ae]+(i.rel[te+ae]-i.rel[Y+ae])*d;R=g+S*(w>0?P:-P)+ye+(Ie-ye)*fe;let ke=(Ie-ye)/(ln[ae]-ln[W]);U=w>0?ke:-ke,k=H<.6?i.surf0===pn?pn:i.surf0===yn?qt:i.surf0:i.verge}let L=(i.y[h]-i.y[u])/Je+w*(i.bank[h]-i.bank[u])/Je,q=-L*m-U*v,Z=1,I=-L*x-U*b,z=Math.hypot(q,Z,I);return q/=z,Z/=z,I/=z,s.h=R,s.nx=q,s.ny=Z,s.nz=I,s.surf=k,s.d=w,s.s=T,s.i=u,s.t=d,s.hw=P,s.tx=m,s.tz=x,s.yc=g,s.lim=w>0?i.lim[u*2+1]+(i.lim[h*2+1]-i.lim[u*2+1])*d:i.lim[u*2]+(i.lim[h*2]-i.lim[u*2])*d,s}function h0(i,e,t){let n=1/0,s=0;if(i.grid.near(e,t,60,r=>{let o=(i.x[r]-e)**2+(i.z[r]-t)**2;o<n&&(n=o,s=r)}),n===1/0)for(let r=0;r<i.N;r++){let o=(i.x[r]-e)**2+(i.z[r]-t)**2;o<n&&(n=o,s=r)}return s}var WS=[[16,"hairpin"],[24,1],[36,2],[55,3],[85,4],[130,5],[220,6]];function XS(i){let e=i.N,t=Xi(i.k,3,i.loop,1),n=1/230,s=[],r=i.loop?e:e-1,o=0,a=0;if(i.loop){for(let u=0;u<e;u++)if(Math.abs(t[u])<n*.5){a=u;break}}let l=u=>t[(u+a)%e];for(;o<r;){if(Math.abs(l(o))<n){o++;continue}let u=Math.sign(l(o)),h=o,d=1/0,f=o,p=0;for(;h<r&&Math.sign(l(h))===u&&Math.abs(l(h))>=n*.6;){let g=1/Math.abs(l(h));g<d&&(d=g,f=h),p+=l(h)*Je,h++}let _=(h-o)*Je;if(Math.abs(p)<.12&&d>160){o=h;continue}let m=6;for(let[g,S]of WS)if(d<g){m=S;break}let x=Math.abs(p)>1.25&&Math.abs(p)<1.85&&d<26&&_<45,v=[],b=(f-o)/Math.max(1,h-o),y=1/Math.max(1e-4,Math.abs(l(o+Math.min(3,h-o-1)))),A=1/Math.max(1e-4,Math.abs(l(Math.max(o,h-4))));m!=="hairpin"&&!x&&(b>.62&&y>d*1.5?v.push("tightens"):b<.38&&A>d*1.5&&v.push("opens"),(_>110||Math.abs(p)>2.1)&&v.push("long"));let w=(o+a)%e*Je;s.push({s:w,s1:w+_,dir:u>0?"right":"left",sev:x?"square":m,minR:d,ang:p,mods:v,len:_}),o=h}let c=i.y;for(let u=8;u<e-8;u+=1){let h=4*Je,d=(c[u-4]+c[u+4]-2*c[u])/(h*h);if(d<-.009&&c[u]>=c[u-1]&&c[u]>=c[u+1]){let f=u*Je;if(s.some(p=>p.crest&&Math.abs(p.s-f)<40))continue;s.push({s:f-10,s1:f+10,crest:!0,jump:d<-.02,dir:"",sev:0,mods:[],len:20})}}s.sort((u,h)=>u.s-h.s);for(let u=0;u<s.length;u++){let h=s[u],d=s[u+1];d&&!h.crest&&!d.crest&&d.s-h.s1<26&&(h.into=!0),d&&(h.gap=d.s-h.s1),!h.crest&&typeof h.sev=="number"&&h.sev<=2&&u>0&&s[u-1].gap>140&&h.mods.push("caution"),h.text=qS(h)}return s}function qS(i){if(i.crest)return i.jump?"Jump":"Crest";let e=i.dir==="left"?"Left":"Right",t=i.sev==="hairpin"?`${e} hairpin`:i.sev==="square"?`Square ${e.toLowerCase()}`:`${e} ${i.sev}`;for(let n of i.mods)t+=" "+n;return i.into&&(t+=", into"),t}function Df(i,e,t,n=.9){let s=i.N,r=new Float32Array(s),o=9.81,a=qi[t]||qi.clear,l=e.vmax||55;for(let h=0;h<s;h++){let d=i.surf0;if(i.mixed)for(let _ of i.mixed)h*Je>=_[0]&&h*Je<_[1]&&(d=_[2]);let f=ka[d].mu*a.grip[d]*(e.grip||1)*(e.surf&&e.surf[d]||1)*n,p=Math.max(i.ka[h],1e-4);r[h]=Math.min(l,Math.sqrt(f*o/p))}for(let h of i.notes)if(h.crest){let d=Math.floor(h.s/Je);for(let f=d;f<d+12&&f<s;f++)r[f]=Math.min(r[f],h.jump?30:38)}for(let h of i.patches)if(h.surf===Ai&&h.d1-h.d0>6){let d=Math.floor(h.s0/Je)-3;for(let f=d;f<d+12&&f<s;f++)f>=0&&(r[f]=Math.min(r[f],19))}let c=(i.surf0===pn?4.3:i.surf0===qt?6:7.6)*(a.grip[i.surf0]||1)*n,u=i.loop?2:1;for(let h=0;h<u;h++)for(let d=s-2+(i.loop?1:0);d>=0;d--){let f=i.loop?(d+1)%s:d+1;r[d]=Math.min(r[d],Math.sqrt(r[f]*r[f]+2*c*Je))}return r}function Ff(i,e,t){let n=Df(i,e,t,.97),s=i.N,r=h=>(h<12?6.2:h<25?4.4:h<35?2.8:1.6)*(i.surf0===pn?.7:i.surf0===qt?.9:1),o=0,a=0,l=i.laps,c=Math.floor(i.startS/Je),u=Math.round(i.raceLen/Je);for(let h=0;h<u;h++){let d=i.loop?(c+h)%s:Math.min(s-1,c+h),f=Math.min(n[d],Math.sqrt(a*a+2*r(a)*Je));o+=Je/Math.max(1,(a+f)/2),a=f}return o}var vn=1/120,Of=9.81,wr=[{id:"wren",name:"Wren S1",maker:"Halden",unlock:0,kind:"hatch",blurb:"A light front-drive hatchback. Nimble, forgiving and happy to be thrown about.",mass:1e3,len:3.9,wid:1.72,hgt:1.38,wb:2.42,front:.61,cgH:.5,track:1.48,wr:.31,travel:.18,stiff:1,damp:1,arbF:9e3,arbR:4500,drive:"fwd",split:1,torque:205,idle:900,red:7600,gears:[3.35,2.1,1.52,1.2,.98,.83],final:4.05,turbo:!1,brake:10500,bias:.64,steer:.62,grip:1,cdA:.72,yaw:1,surf:[1,1,1,1,1,1,1],vmax:52,stats:{speed:2,accel:2,grip:3,drift:2}},{id:"tarn",name:"Tarn 9 Turbo",maker:"Ostra",unlock:3,kind:"sedan",blurb:"A boxy nineties four-wheel-drive sedan with a big turbo. Planted, fast and loud.",mass:1250,len:4.35,wid:1.76,hgt:1.42,wb:2.56,front:.58,cgH:.52,track:1.52,wr:.32,travel:.19,stiff:1.05,damp:1,arbF:8e3,arbR:7e3,drive:"awd",split:.42,torque:370,idle:950,red:7e3,gears:[3.2,2.05,1.5,1.18,.96,.8],final:4.1,turbo:!0,brake:13500,bias:.6,steer:.6,grip:1.03,cdA:.78,yaw:1.05,surf:[1,1.04,1.05,1.03,1,1,1.02],vmax:60,stats:{speed:4,accel:4,grip:4,drift:3}},{id:"corvid",name:"Corvid RS",maker:"Vire",unlock:8,kind:"coupe",blurb:"A rear-drive coupe with a big six. Slides at a twitch of the throttle; catch it early.",mass:1180,len:4.25,wid:1.78,hgt:1.3,wb:2.5,front:.53,cgH:.47,track:1.54,wr:.32,travel:.17,stiff:1.1,damp:1.05,arbF:9500,arbR:8500,drive:"rwd",split:0,torque:400,idle:900,red:7800,gears:[3.1,2,1.48,1.17,.96,.8],final:3.9,turbo:!1,brake:13e3,bias:.62,steer:.66,grip:1,cdA:.7,yaw:.95,surf:[1.03,.96,.96,.95,1,.97,1],vmax:64,stats:{speed:5,accel:4,grip:3,drift:5}},{id:"mako",name:"Mako 4x4",maker:"Mott",unlock:15,kind:"buggy",blurb:"A long-travel four-wheel-drive buggy. Floats over gravel, mud and snow.",mass:960,len:3.7,wid:1.84,hgt:1.5,wb:2.5,front:.5,cgH:.58,track:1.62,wr:.36,travel:.3,stiff:.8,damp:1.1,arbF:6500,arbR:5500,drive:"awd",split:.5,torque:300,idle:900,red:7200,gears:[3.4,2.2,1.6,1.25,1.02],final:4.2,turbo:!1,brake:11e3,bias:.56,steer:.64,grip:.98,cdA:.9,yaw:1,surf:[.94,1.12,1.14,1.16,1.05,1.1,1.05],vmax:52,stats:{speed:3,accel:4,grip:4,drift:4}}],vs=i=>wr.find(e=>e.id===i)||wr[0];function Bf(i,e){let[t,n,s,r]=i,o=t*t,a=n*n,l=s*s,c=t*n,u=t*s,h=n*s,d=r*t,f=r*n,p=r*s;e[0]=1-2*(a+l),e[1]=2*(c-p),e[2]=2*(u+f),e[3]=2*(c+p),e[4]=1-2*(o+l),e[5]=2*(h-d),e[6]=2*(u-f),e[7]=2*(h+d),e[8]=1-2*(o+a)}function YS(i,e=0,t=0){let n=Math.cos(i/2),s=Math.sin(i/2),r=Math.cos(e/2),o=Math.sin(e/2),a=Math.cos(t/2),l=Math.sin(t/2),c=[0,s,0,n],u=[o,0,0,r],h=[0,0,l,a];return f0(f0(c,u),h)}function f0(i,e){return[i[3]*e[0]+i[0]*e[3]+i[1]*e[2]-i[2]*e[1],i[3]*e[1]-i[0]*e[2]+i[1]*e[3]+i[2]*e[0],i[3]*e[2]+i[0]*e[1]-i[1]*e[0]+i[2]*e[3],i[3]*e[3]-i[0]*e[0]-i[1]*e[1]-i[2]*e[2]]}function hu(i){let e=[],t=i.wb*(1-i.front),n=i.wb*i.front;for(let o=0;o<4;o++){let a=o<2,l=o%2===0,c=(a?i.front:1-i.front)/2,u=i.mass*Of*c,h=u/(.45*i.travel)*i.stiff,d=2*.42*Math.sqrt(h*i.mass*c)*i.damp,f=u/h,p=i.wr-i.cgH+(i.travel-f);e.push({front:a,left:l,lx:(l?-1:1)*i.track/2,ly:p,lz:a?-t:n,k:h,c:d,Wst:u,driven:i.drive==="awd"||(i.drive==="fwd"?a:!a),comp:0,compPrev:0,load:0,contact:!1,surf:0,cx:0,cy:0,cz:0,nx:0,ny:1,nz:0,susLen:i.travel,slip:0,slide:0,spin:0,lock:0,rot:0,omega:0,vl:0,vs:0,hit:0})}let s=[i.mass/12*(i.hgt*i.hgt+i.len*i.len)*.85,i.mass/12*(i.wid*i.wid+i.len*i.len)*i.yaw,i.mass/12*(i.wid*i.wid+i.hgt*i.hgt)*1.1],r={def:i,wheels:e,I:s,m:new Float64Array(9),p:[0,0,0],v:[0,0,0],w:[0,0,0],q:[0,0,0,1],steer:0,gear:1,rpm:i.idle,boost:0,shiftT:0,revT:0,throttle:0,brake:0,hb:0,si:0,s:0,lap:0,dist:0,d:0,speed:0,fwdSpeed:0,air:0,upT:0,hit:0,hitT:0,nan:0,onGround:0,slipAngle:0,gripMul:[1,1,1,1,1,1,1],assist:.5,lastSurf:0,nDriven:e.filter(o=>o.driven).length};return Bf(r.q,r.m),r}function wo(i,e,t,n=0){let s=Yi(e,t),r=Math.atan2(-s.tx,-s.tz),o=-s.tz,a=s.tx,l=Math.atan2(e.y[Math.min(e.N-1,s.i+2)]-e.y[Math.max(0,s.i-2)],4*Je);i.q=YS(r,l,0),Bf(i.q,i.m),i.p=[s.x+o*n,s.y+s.bank*n+i.def.cgH+.02,s.z+a*n],i.v=[0,0,0],i.w=[0,0,0],i.steer=0,i.gear=1,i.rpm=i.def.idle,i.shiftT=0,i.boost=0,i.upT=0,i.air=0,i.revT=0,i.si=s.i,i.s=t,i.lap=e.loop?Math.floor(t/e.L):0;for(let c of i.wheels)c.comp=c.compPrev=c.Wst/c.k,c.load=c.Wst,c.contact=!0,c.slip=c.slide=c.spin=c.lock=0}function To(i,e,t){let n=qi[e]||qi.clear;for(let s=0;s<7;s++)i.gripMul[s]=n.grip[s]*i.def.grip*i.def.surf[s];i.assist=t}function ZS(i,e){let t=We((e-i.idle)/(i.red-i.idle),0,1);return i.torque*(.58+.42*Math.sin(Math.min(Math.PI,t*Math.PI*.92+.35)))}var Rt={},Wa={},$S={f:[0,0,0]};function Bs(i,e,t,n=vn){let s=i.def,r=i.m,o=s.mass,a=i.wheels,l=i.p,c=i.v,u=i.w,h=r[0],d=r[3],f=r[6],p=r[1],_=r[4],m=r[7],x=-r[2],v=-r[5],b=-r[8],y=c[0]*x+c[1]*v+c[2]*b,A=c[0]*h+c[1]*d+c[2]*f,w=Math.hypot(c[0],c[1],c[2]);i.speed=w,i.fwdSpeed=y;let g=We(t.throttle||0,0,1),S=We(t.brake||0,0,1),P=t.hb?1:0,T=w>1.5?Math.atan2(A,Math.max(Math.abs(y),1))*Math.sign(y||1):0;i.slipAngle=T;let R=s.steer*We(1.3/(1+Math.abs(y)/22),.3,1),U=We(t.steer||0,-1,1)*R;y>3&&(U+=We(T,-.6,.6)*i.assist*We((y-3)/6,0,1)),U=We(U,-s.steer,s.steer);let k=4.2*n;if(i.steer+=We(U-i.steer,-k,k),t.hold)i.revT=0;else if(i.gear>0)S>.5&&g<.1&&y<.8?(i.revT+=n,i.revT>.35&&(i.gear=-1,i.revT=0)):i.revT=0;else{g>.5&&S<.1&&y>-.8?(i.revT+=n,i.revT>.2&&(i.gear=1,i.revT=0)):i.revT=0;let O=g;g=S,S=O}i.throttle=g,i.brake=S,i.hb=P;let L=s.gears,q=i.gear<0?-3.3:L[i.gear-1],Z=0,I=0;for(let O of a)O.driven&&(Z+=O.vl,I++);Z/=I||1;let z=0;for(let O of a)O.driven&&(z=Math.max(z,O.spin));let B=Math.abs(Z)/s.wr*Math.abs(q)*s.final*9.549,H=Math.max(s.idle+g*(i.gear===1||i.gear<0?2600:600)*We(1-B/3500,0,1),B)+z*1600*g;(i.air>.15||t.hold)&&(H=s.idle+g*(s.red-s.idle)*.85),i.rpm+=(Math.min(s.red+150,H)-i.rpm)*Math.min(1,n*18),i.shiftT>0?i.shiftT-=n:i.gear>0&&(i.rpm>s.red*.95&&i.gear<L.length&&g>.2?(i.gear++,i.shiftT=.17):i.gear>1&&i.rpm*L[i.gear-2]/L[i.gear-1]<s.red*.8&&(i.rpm<s.red*.5||S>.3&&i.rpm<s.red*.66)&&(i.gear--,i.shiftT=.12));let Y=0;if(i.shiftT<=0&&g>0&&!t.hold){let O=ZS(s,i.rpm);s.turbo&&(i.boost+=((i.rpm>3200?g:0)-i.boost)*Math.min(1,n*2.5),O*=.72+.4*i.boost),i.rpm>=s.red&&(O*=.1),Y=O*q*s.final*.9/s.wr*g}else s.turbo&&(i.boost*=1-Math.min(1,n*4));let te=i.gear>0&&g<.05?-Math.sign(Z)*We(Math.abs(Z)/2,0,1)*380*(i.rpm/s.red)*Math.abs(q):0,ae=0,W=-o*Of,fe=0,ye=0,Ie=0,we=0,ke=(O,D,j,ee,X,J)=>{ae+=O,W+=D,fe+=j;let ce=ee-l[0],N=X-l[1],re=J-l[2];ye+=N*j-re*D,Ie+=re*O-ce*j,we+=ce*D-N*O},dt=0;for(let O of a){let D=l[0]+r[0]*O.lx+r[1]*O.ly+r[2]*O.lz,j=l[1]+r[3]*O.lx+r[4]*O.ly+r[5]*O.lz,ee=l[2]+r[6]*O.lx+r[7]*O.ly+r[8]*O.lz;Zn(e,D,ee,i.si,Rt);let X=p*Rt.nx+_*Rt.ny+m*Rt.nz,J=X>.2?(j-Rt.h)*Rt.ny/X:99;J<2&&(Zn(e,D-p*J,ee-m*J,i.si,Rt),X=p*Rt.nx+_*Rt.ny+m*Rt.nz,J=X>.2?((D-(D-p*J))*Rt.nx+(j-Rt.h)*Rt.ny+(ee-(ee-m*J))*Rt.nz)/X:99);let ce=s.travel+s.wr;O.compPrev=O.comp,J<ce?(O.contact=!0,dt++,O.comp=ce-J,O.susLen=Math.max(0,J-s.wr),O.cx=D-p*J,O.cy=j-_*J,O.cz=ee-m*J,O.nx=Rt.nx,O.ny=Rt.ny,O.nz=Rt.nz,O.surf=Rt.surf):(O.contact=!1,O.comp=0,O.susLen=s.travel,O.load=0)}for(let O=0;O<2;O++){let D=a[O*2],j=a[O*2+1],ee=O?s.arbR:s.arbF;for(let X of[D,j]){if(!X.contact)continue;let J=X.k*X.comp+X.c*(X.comp-X.compPrev)/n;X.comp>s.travel&&(J+=X.k*9*(X.comp-s.travel)),X.load=J}if(D.contact&&j.contact){let X=ee*(D.comp-j.comp);D.load+=X,j.load-=X}else D.contact?D.load+=ee*D.comp*.5:j.contact&&(j.load+=ee*j.comp*.5)}let de=s.brake*S,ve=i.nDriven;for(let O=0;O<4;O++){let D=a[O];if(D.slip=0,D.slide=0,D.spin=0,D.lock=0,!D.contact){D.omega+=((D.driven?Y*.004:0)-D.omega*.6)*n;continue}let j=Math.max(0,Math.min(D.load,o*Of*2.2));D.load=j,ke(p*j,_*j,m*j,D.cx,D.cy,D.cz);let ee=D.front?i.steer:0,X=Math.cos(ee),J=Math.sin(ee),ce=x*X+h*J,N=v*X+d*J,re=b*X+f*J,se=ce*D.nx+N*D.ny+re*D.nz;ce-=D.nx*se,N-=D.ny*se,re-=D.nz*se;let ie=Math.hypot(ce,N,re)||1;ce/=ie,N/=ie,re/=ie;let pe=N*D.nz-re*D.ny,ge=re*D.nx-ce*D.nz,Ee=ce*D.ny-N*D.nx,Xe=D.cx-l[0],xe=D.cy-l[1],Ge=D.cz-l[2],Ve=c[0]+u[1]*Ge-u[2]*xe,Ae=c[1]+u[2]*Xe-u[0]*Ge,nt=c[2]+u[0]*xe-u[1]*Xe,rt=Ve*ce+Ae*N+nt*re,Bt=Ve*pe+Ae*ge+nt*Ee;D.vl=rt,D.vs=Bt;let en=ka[D.surf],ui=We(1-.1*(j/D.Wst-1),.82,1.08),Li=en.mu*i.gripMul[D.surf]*ui,tn=Li*j,Jn=Math.atan2(Bt,Math.max(Math.abs(rt),2.5)),kt=Math.abs(Jn)/en.peak,Ni=kt<1?Math.sin(kt*Math.PI/2):Math.max(en.fall,1-(1-en.fall)*(kt-1)/1.3),Sn=-Math.sign(Jn)*tn*Ni,Xt=0;D.driven&&(Xt+=Y/ve+te/ve);let Ws=de*(D.front?s.bias:1-s.bias)/2,rl=We(rt/.4,-1,1);Xt-=Ws*rl,Xt-=en.rr*j*We(rt/.5,-1,1),Xt-=en.drag*40*rt;let Bo=!1;if(P&&!D.front){let Vn=Math.hypot(rt,Bt),ji=tn*.78;Vn>.6?(Xt=-ji*rt/Vn,Sn=-ji*Bt/Vn):(Xt=-ji*rt/.6,Sn=-ji*Bt/.6),D.lock=1,Bo=Vn>1}else{if(D.driven&&Math.abs(Y/ve)>tn*.95){let ji=Math.abs(Y/ve)/tn-.95;D.spin=Math.min(2,ji*1.6),Xt=Math.sign(Xt)*tn*.9,Sn*=We(1-ji*.9,.3,1)}Ws>tn*1.05&&Math.abs(rt)>1.5&&(D.lock=1,Xt=-Math.sign(rt)*tn*.88,Sn*=.45);let Vn=Math.hypot(Xt,Sn);Vn>tn&&(Xt*=tn/Vn,Sn*=tn/Vn)}D.slip=Math.max(0,kt-.85)+D.spin+D.lock*(Math.abs(rt)>1?1:0),D.slide=Bo?Math.hypot(rt,Bt):Math.abs(Bt)*We(kt-.7,0,1)+(D.spin>0?D.spin*6:0)+(D.lock?Math.abs(rt):0),ke(ce*Xt+pe*Sn,N*Xt+ge*Sn,re*Xt+Ee*Sn,D.cx,D.cy,D.cz),D.omega=D.lock?0:rt/s.wr*(1+D.spin*.8)}for(let O of a)O.rot+=O.omega*n;i.onGround=dt,i.air=dt?0:i.air+n;let Te=.6*s.cdA*w;ae-=Te*c[0],W-=Te*c[1],fe-=Te*c[2];let ne=.18*w*w;if(ae-=p*ne,W-=_*ne,fe-=m*ne,dt>=2&&i.assist>0&&Math.abs(T)>.2&&y>4){let O=u[0]*p+u[1]*_+u[2]*m,D=y*Math.tan(We(t.steer||0,-1,1)*R)/s.wb,j=-(O- -D)*i.I[1]*3.2*i.assist*We((Math.abs(T)-.2)*3.3,0,1);ye+=p*j,Ie+=_*j,we+=m*j}c[0]+=ae/o*n,c[1]+=W/o*n,c[2]+=fe/o*n;let ue=r[0]*ye+r[3]*Ie+r[6]*we,_e=r[1]*ye+r[4]*Ie+r[7]*we,Ce=r[2]*ye+r[5]*Ie+r[8]*we,Se=ue/i.I[0]*n,ze=_e/i.I[1]*n,Ue=Ce/i.I[2]*n;u[0]+=r[0]*Se+r[1]*ze+r[2]*Ue,u[1]+=r[3]*Se+r[4]*ze+r[5]*Ue,u[2]+=r[6]*Se+r[7]*ze+r[8]*Ue;let je=1-n*(dt?.15:.6);u[0]*=je,u[1]*=je,u[2]*=je;let Qe=Math.hypot(u[0],u[1],u[2]);Qe>14&&(u[0]*=14/Qe,u[1]*=14/Qe,u[2]*=14/Qe);let it=Math.hypot(c[0],c[1],c[2]);it>95&&(c[0]*=95/it,c[1]*=95/it,c[2]*=95/it),l[0]+=c[0]*n,l[1]+=c[1]*n,l[2]+=c[2]*n;let G=i.q,bt=u[0]*n*.5,lt=u[1]*n*.5,ft=u[2]*n*.5,Pe=G[0]+(bt*G[3]+lt*G[2]-ft*G[1]),$=G[1]+(lt*G[3]+ft*G[0]-bt*G[2]),Q=G[2]+(ft*G[3]+bt*G[1]-lt*G[0]),me=G[3]-(bt*G[0]+lt*G[1]+ft*G[2]),E=Math.hypot(Pe,$,Q,me)||1;G[0]=Pe/E,G[1]=$/E,G[2]=Q/E,G[3]=me/E,Bf(G,r),i.hit=0,KS(i,e),Zn(e,l[0],l[2],i.si,Wa);let M=i.s,F=Wa.s;if(e.loop){let D=i.lap*e.L+F;D-M<-e.L/2?(i.lap++,D+=e.L):D-M>e.L/2&&(i.lap--,D-=e.L),F=D}i.si=Wa.i,i.s=F,i.d=Wa.d,i.lastSurf=a[2].contact?a[2].surf:Wa.surf,i.upT=r[4]<.25?i.upT+n:0,isFinite(l[0])&&isFinite(l[1])&&isFinite(l[2])&&isFinite(c[0])&&isFinite(u[0])&&isFinite(G[0])||(i.nan++,JS(i,e,M))}var Uf=[];function KS(i,e){let t=i.def,n=i.m,s=i.p;if(!Uf.length)for(let d of[-.5,0,.5])for(let f of[-.5,.5])for(let p of[0,1])d===0&&p===1||Uf.push([f,p,d]);let r=t.len/2*.96,o=t.wid/2*.95,a=-t.cgH+.17,l=t.hgt-t.cgH-.05,c=0,u=0,h=0;for(let d of Uf){let f=d[0]*2*o,p=d[1]?l:a,_=d[2]*2*r*(d[1]?.7:1),m=s[0]+n[0]*f+n[1]*p+n[2]*_,x=s[1]+n[3]*f+n[4]*p+n[5]*_,v=s[2]+n[6]*f+n[7]*p+n[8]*_;Zn(e,m,v,i.si,Rt);let b=Math.abs(Rt.d);if(b>Rt.lim){let y=Rt.d>0?-1:1,A=-Rt.tz*y,w=Rt.tx*y,g=b-Rt.lim;d0(i,m,s[1],v,A,0,w,0,.22,.25),g>c&&(c=g,u=A,h=w)}x<Rt.h&&d0(i,m,x,v,Rt.nx,Rt.ny,Rt.nz,Rt.h-x,.05,.45)}if(c>0){let d=Math.min(c,.5);s[0]+=u*d,s[2]+=h*d}}function d0(i,e,t,n,s,r,o,a,l,c){let u=i.p,h=i.v,d=i.w,f=i.m,p=i.def.mass,_=e-u[0],m=t-u[1],x=n-u[2],v=h[0]+d[1]*x-d[2]*m,b=h[1]+d[2]*_-d[0]*x,y=h[2]+d[0]*m-d[1]*_,A=v*s+b*r+y*o,w=(H,Y,te,ae)=>{let W=(f[0]*H+f[3]*Y+f[6]*te)/i.I[0],fe=(f[1]*H+f[4]*Y+f[7]*te)/i.I[1],ye=(f[2]*H+f[5]*Y+f[8]*te)/i.I[2];return ae[0]=f[0]*W+f[1]*fe+f[2]*ye,ae[1]=f[3]*W+f[4]*fe+f[5]*ye,ae[2]=f[6]*W+f[7]*fe+f[8]*ye,ae},g=$S.f,S=(H,Y,te)=>{let ae=m*te-x*Y,W=x*H-_*te,fe=_*Y-m*H;w(ae,W,fe,g);let ye=g[1]*x-g[2]*m,Ie=g[2]*_-g[0]*x,we=g[0]*m-g[1]*_;return 1/p+ye*H+Ie*Y+we*te};if(a>0){let H=Math.min(a,.3)*.7;u[0]+=s*H,u[1]+=r*H,u[2]+=o*H}if(A>=0)return;let P=-(1+l)*A/S(s,r,o),T=s*P,R=r*P,U=o*P,k=v-s*A,L=b-r*A,q=y-o*A,Z=Math.hypot(k,L,q);if(Z>1e-4){let H=k/Z,Y=L/Z,te=q/Z,ae=Math.min(c*P,Z/S(H,Y,te));T-=H*ae,R-=Y*ae,U-=te*ae}h[0]+=T/p,h[1]+=R/p,h[2]+=U/p;let I=m*U-x*R,z=x*T-_*U,B=_*R-m*T;w(I,z,B,g),d[0]+=g[0],d[1]+=g[1],d[2]+=g[2],i.hit=Math.max(i.hit,P/p)}function JS(i,e,t){wo(i,e,Math.max(e.loop?0:2,(isFinite(t)?t:0)%(e.loop?e.L*99:1e9)))}function Xa(i,e){e.loop?(wo(i,e,e.L-4),i.lap=-1,i.s=-4):wo(i,e,e.startS-3);let t=i.lap,n=i.s;for(let s=0;s<90;s++)Bs(i,e,{steer:0,throttle:0,brake:1,hb:1,hold:1});i.v[0]=i.v[1]=i.v[2]=0,i.w[0]=i.w[1]=i.w[2]=0,i.rpm=i.def.idle,i.gear=1,i.revT=0,i.shiftT=0,i.boost=0,i.steer=0,e.loop&&(i.lap=t,i.s=n)}function fu(i,e){let t=h0(e,i.p[0],i.p[2]),n=i.s;isFinite(n)||(n=t*Je);let s=Math.max(e.loop?-1e9:4,n-6),r=i.lap;wo(i,e,e.loop?(s%e.L+e.L)%e.L:s),e.loop&&(i.lap=r,i.s=r*e.L+(s%e.L+e.L)%e.L,i.s>n&&(i.lap--,i.s-=e.L))}function du(i){return[i.p[0],i.p[1],i.p[2],i.q[0],i.q[1],i.q[2],i.q[3],i.steer,i.fwdSpeed]}function pu(i,e,t,n={}){let s=Df(i,e.def,t,n.margin??.88),r={},o={prof:s,stuckT:0,wrongT:0,resets:0,hbT:0,line:n.line??.35,pace:n.pace??1};return o.input=a=>{let l=a.m,c=-l[2],u=-l[8],h=l[0],d=l[6],f=a.fwdSpeed,p=a.def,_=We(5+.5*Math.abs(f),7,28);Yi(i,a.s+_,r);let m=i.k[r.i],x=We(-Math.sign(m)*Math.min(1,Math.abs(m)*60)*r.hw*o.line,-r.hw*.6,r.hw*.6),v=r.x+-r.tz*x-a.p[0],b=r.z+r.tx*x-a.p[2],y=c,A=u,w=0,g=Math.hypot(a.v[0],a.v[2]);g>3&&f>0&&(y=a.v[0]/g,A=a.v[2]/g,w=a.slipAngle);let S=v*-A+b*y,P=v*y+b*A,T=Math.atan2(S,Math.max(.1,P)),R=w+Math.atan(2*p.wb*Math.sin(T)/_),U=p.steer*We(1.3/(1+Math.abs(f)/22),.3,1),k=f>3?We(a.slipAngle,-.6,.6)*a.assist*We((f-3)/6,0,1):0,L=We((R-k)/U,-1,1),q=Math.floor((a.s+3+Math.max(0,f)*.12)/Je),Z=i.N,I=i.loop?(q%Z+Z)%Z:Math.min(Z-1,Math.max(0,q)),z=s[I]*o.pace,B=f<z-.6?1:f<z+.4?.35:0,H=f>z+1.2?We((f-z)/4,.25,1):0,Y=0;for(let W of a.wheels)W.driven&&(Y=Math.max(Y,W.spin));Y>.3&&(B*=.55),Math.abs(a.slipAngle)>.35&&f>8&&(B*=.5);let te=0;z<12.5&&Math.abs(L)>.85&&f>9&&f<z+7&&o.hbT<.35?(te=1,o.hbT+=vn):te||(o.hbT=Math.max(0,o.hbT-vn*.5));let ae=c*r.tx+u*r.tz;return o.wrongT=ae<-.3?o.wrongT+vn:0,o.stuckT=Math.abs(f)<1.2?o.stuckT+vn:0,(a.upT>1.2||o.stuckT>2.5||o.wrongT>1.5)&&(o.log&&o.log.push({s:Math.round(a.s),why:a.upT>1.2?"up":o.stuckT>2.5?"stuck":"wrong",d:+a.d.toFixed(1)}),fu(a,i),o.resets++,o.stuckT=0,o.wrongT=0,L=0,B=0,H=0),{steer:L,throttle:B,brake:H,hb:te}},o}function kf(i,e,t,n={}){let s=hu(e);To(s,t,n.assist??.5),i.wet=t==="rain",n.laps&&i.loop&&(i.laps=n.laps,i.finishS=i.L*i.laps,i.raceLen=i.finishS-i.startS),Xa(s,i);let r=pu(i,s,t,n);r.log=n.log||null;let o=0,a=0,l=0,c=0,u=0,h=0,d=0,f=!1,p={},_=n.limit??600,m=n.rec,x=n.inputs,v=n.fuzz?jS(n.fuzz):null,b={steer:0,throttle:1,brake:0,hb:0},y=0,A=Math.round(_/vn);for(let w=0;w<A;w++){let g;if(x){let T=x[w];if(!T)break;g=T}else v?((y-=vn)<=0&&(y=.2+v()*1.5,b={steer:v()*2-1,throttle:v()<.7?v():0,brake:v()<.25?v():0,hb:v()<.15?1:0}),g=r.input(s),g={steer:v()<.5?b.steer:g.steer,throttle:b.throttle,brake:b.brake,hb:b.hb}):g=r.input(s);m&&m.push({steer:g.steer,throttle:g.throttle,brake:g.brake,hb:g.hb});let S=s.s;Bs(s,i,g),o=(w+1)*vn;let P=Math.max(i.lim[s.si*2],i.lim[s.si*2+1]);h=Math.max(h,Math.abs(s.d)-P),a=Math.max(a,Math.abs(s.d)),l+=s.speed,c++,u=Math.max(u,s.air),p[s.lastSurf]=(p[s.lastSurf]||0)+1;for(let T of s.wheels)T.contact&&(p[T.surf]=(p[T.surf]||0)+.25);if(s.s>=i.finishS&&S<i.finishS&&!n.noFinish){d=o-vn*(s.s-i.finishS)/Math.max(1e-6,s.s-S),f=!0;break}n.onStep&&n.onStep(s,o)}return{t:f?d:o,finished:f,resets:r.resets,nan:s.nan,maxD:a,maxOut:h,avgV:l/Math.max(1,c),maxAir:u,surfaces:p,car:s,steps:c}}function jS(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var In=new Oe,ri=null;function m0(i){ri=i}var Ms=i=>new Oe(i),p0={mountain:{grass:7109180,grass2:9144908,rock:8222060,rock2:6051150,shoulder:9208692,high:14673388,base:5200436},forest:{grass:4020776,grass2:5926190,rock:7038558,rock2:5196355,shoulder:7825487,high:4020776,base:2966560},coast:{grass:8949834,grass2:10722396,rock:9274230,rock2:7103320,shoulder:10195325,high:8949834,base:7174728,sand:13811602},snow:{grass:15660024,grass2:14542575,rock:5790563,rock2:4540238,shoulder:13884390,high:16054267,base:15134196}};function mu(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new us(s);return o.colorSpace=Ft,n&&(o.wrapS=o.wrapT=Ui),o.anisotropy=8,o}function qa(i,e,t,n,s,r,o,a){for(let l=0;l<n;l++){i.fillStyle=s[a()*s.length|0];let c=r+a()*(o-r);i.fillRect(a()*e,a()*t,c,c)}}function QS(i,e){let t=xi(e);return mu(128,512,(n,s,r)=>{if(i===yn){n.fillStyle="#45464b",n.fillRect(0,0,s,r),qa(n,s,r,5e3,["#3a3b40","#505157","#5b5c61","#36373b","#4a4a4f"],1,2.5,t),n.globalAlpha=.18,n.fillStyle="#2c2d31",n.fillRect(s*.18,0,s*.2,r),n.fillRect(s*.62,0,s*.2,r),n.globalAlpha=.35,n.fillStyle="#34353a";for(let o=0;o<3;o++)n.fillRect(t()*s*.7,t()*r,s*(.15+t()*.25),30+t()*80);n.globalAlpha=.92,n.fillStyle="#e9e6dc",n.fillRect(s*.035,0,s*.035,r),n.fillRect(s*.93,0,s*.035,r),n.fillStyle="#e8c547";for(let o=0;o<r;o+=r/2)n.fillRect(s*.49,o,s*.025,r*.19);n.globalAlpha=1}else if(i===qt)n.fillStyle="#8b7b63",n.fillRect(0,0,s,r),qa(n,s,r,6e3,["#7a6b55","#9a8a70","#a89a80","#6c5e4b","#857560","#b5a68a"],1,3,t),n.globalAlpha=.28,n.fillStyle="#5f523f",n.fillRect(s*.18,0,s*.2,r),n.fillRect(s*.62,0,s*.2,r),n.globalAlpha=.25,n.fillStyle="#b8aa8e",n.fillRect(s*.43,0,s*.14,r),n.fillRect(0,0,s*.1,r),n.fillRect(s*.9,0,s*.1,r),n.globalAlpha=1,qa(n,s,r,500,["#4e4538","#c9bea6","#625646"],2,4.5,t);else{n.fillStyle="#e4eaf1",n.fillRect(0,0,s,r),qa(n,s,r,3e3,["#f4f7fb","#d5dde8","#cbd5e2","#ffffff"],1,3,t),n.globalAlpha=.45,n.fillStyle="#b4c0d0",n.fillRect(s*.2,0,s*.17,r),n.fillRect(s*.63,0,s*.17,r),n.globalAlpha=.3,n.fillStyle="#a2afc2";for(let o=0;o<r;o+=6)n.fillRect(s*.22+(t()-.5)*3,o,s*.13,2),n.fillRect(s*.65+(t()-.5)*3,o,s*.13,2);n.globalAlpha=1}})}function eb(i){let e=xi(i);return mu(128,128,(t,n,s)=>{t.fillStyle="#c8c8c8",t.fillRect(0,0,n,s),qa(t,n,s,2600,["#b0b0b0","#d8d8d8","#bcbcbc","#e6e6e6","#a4a4a4"],1,3,e)})}function tb(i,e="#16243a",t="#ffffff",n=!1){return mu(512,96,(s,r,o)=>{if(s.fillStyle=e,s.fillRect(0,0,r,o),n)for(let a=0;a<r;a+=16)for(let l=0;l<32;l+=16)s.fillStyle=(a+l)/16%2?"#fff":"#111",s.fillRect(a,l,16,16),s.fillRect(a,o-32+l,16,16);else s.fillStyle="#f0a030",s.fillRect(0,0,r,8),s.fillRect(0,o-8,r,8);s.fillStyle=t,s.font="italic 900 52px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,r/2,o/2+2)},!1)}function nb(){return mu(128,64,(i,e,t)=>{i.fillStyle="#d42a2a",i.fillRect(0,0,e,t),i.fillStyle="#ffffff";for(let n=0;n<2;n++){let s=18+n*50;i.beginPath(),i.moveTo(s,8),i.lineTo(s+28,32),i.lineTo(s,56),i.lineTo(s+14,56),i.lineTo(s+42,32),i.lineTo(s+14,8),i.closePath(),i.fill()}},!1)}function Pn(i,e,t,n){i=i.index?i.toNonIndexed():i;let s=i.attributes.position,r=s.count,o=new Float32Array(r*3),a=Ms(e),l=Ms(t??e),c=1/0,u=-1/0;for(let h=0;h<r;h++)c=Math.min(c,s.getY(h)),u=Math.max(u,s.getY(h));for(let h=0;h<r;h++){let d=(s.getY(h)-c)/(u-c||1);In.copy(a).lerp(l,Math.pow(d,n??1)),o[h*3]=In.r,o[h*3+1]=In.g,o[h*3+2]=In.b}return i.setAttribute("color",new ut(o,3)),i.computeVertexNormals(),i}function Eo(i){let e=0;for(let a of i)e+=a.attributes.position.count;let t=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*3),r=0;for(let a of i)t.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),s.set(a.attributes.color.array,r*3),r+=a.attributes.position.count,a.dispose();let o=new Et;return o.setAttribute("position",new ut(t,3)),o.setAttribute("normal",new ut(n,3)),o.setAttribute("color",new ut(s,3)),o.computeBoundingSphere(),o}function Tr(i,e,t){let n=xi(t),s=i.attributes.position,r=new Map;for(let o=0;o<s.count;o++){let a=`${s.getX(o).toFixed(3)},${s.getY(o).toFixed(3)},${s.getZ(o).toFixed(3)}`,l=r.get(a);l||r.set(a,l=[(n()-.5)*e,(n()-.5)*e,(n()-.5)*e]),s.setXYZ(o,s.getX(o)+l[0],s.getY(o)+l[1],s.getZ(o)+l[2])}return i}function ib(i){let e=(c,u,h=5914672)=>Pn(new Xn(u*.7,u,c,5).translate(0,c/2,0),h,7031864),t=i==="snow",n=()=>{let c=[e(1.4,.18)],u=t?[2837044,15265525]:i==="mountain"?[2506534,4086834]:[2046498,3496492];return[[1.75,2.4,.9],[1.3,2.1,2.3],[.8,1.9,3.6]].forEach(([h,d,f],p)=>c.push(Pn(Tr(new ro(h,d,7,1).translate(0,f+d/2,0),.12,31+p),u[0],t&&p>0?14674162:u[1],t?2.5:1))),Eo(c)},s=()=>{let c=[e(2.4,.2)];return c.push(Pn(Tr(new Bi(1.9,0).scale(1,.85,1).translate(0,3.6,0),.5,41),3889702,6258482)),c.push(Pn(Tr(new Bi(1.2,0).translate(.9,4.4,.4),.3,42),4549162,7113272)),Eo(c)},r=()=>{let c=[e(5.2,.17,7031348)];return c.push(Pn(Tr(new Bi(1.5,0).scale(1.3,.55,1.3).translate(0,5.6,0),.35,51),2771498,4153907)),c.push(Pn(Tr(new Bi(1.1,0).scale(1.2,.5,1.2).translate(.5,6.3,-.3),.3,52),3100974,4616248)),Eo(c)},o=()=>Eo([e(.8,.15),Pn(Tr(new ro(.85,6.5,6,2).translate(0,.6+3.25,0),.15,61),2375722,3824692)]),a=()=>Pn(Tr(new Bi(1,0),.45,71),7235680,9209211);return{trees:i==="forest"?[n(),s(),r()]:i==="coast"?[o(),r(),s()]:i==="snow"?[n(),n()]:[n(),r()],rock:a()}}function sb(){let i=Pn(new Xn(.17,.22,.75,6).translate(0,1.12,0),16777215),e=Pn(new Gt(.3,.78,.18).translate(0,.39,0),2764088),t=Pn(new Bi(.13,1).translate(0,1.66,0),14725264),n=Pn(new Gt(.1,.5,.1).translate(0,.25,0).rotateZ(.5).translate(-.18,1.38,0),16777215),s=Pn(new Gt(.1,.5,.1).translate(0,.25,0).rotateZ(-.5).translate(.18,1.38,0),16777215);return Eo([i,e,t,n,s])}function g0(i,e){let t=new Nt,n=i.N,s=i.loop,r=p0[i.biome]||p0.mountain,o=[],a=$=>(o.push($),$),l=Rf((i.spec.seed>>>0)*3+1,4),c=xi((i.spec.seed>>>0)+991),u=$=>-i.tz[$],h=$=>i.tx[$],d=$=>s?($%n+n)%n:Math.min(n-1,Math.max(0,$)),f=s?n:n-1,p={},_=($,Q)=>i.y[$]+i.bank[$]*(Q?i.hw[$]:-i.hw[$]),m=($,Q,me)=>{let E=($*2+Q)*Wt,M=1;for(;M<Wt-1&&ln[M]<me;)M++;let F=M-1,O=We((me-ln[F])/(ln[M]-ln[F]),0,1);return{rel:i.rel[E+F]+(i.rel[E+M]-i.rel[E+F])*O,amp:i.amp[E+F]+(i.amp[E+M]-i.amp[E+F])*O}};function x($,Q,me){let E=Q?1:-1,M=i.hw[$]+me,F=i.x[$]+u($)*E*M,O=i.z[$]+h($)*E*M,D=!0,j=-1,ee=1/0,X=M*1.2/Je+3,J=Math.min(2.2*M+6,130);return i.grid.near(F,O,J,ce=>{if(!D)return;let N=Math.hypot(F-i.x[ce],O-i.z[ce]);if(N<M-3){D=!1;return}let re=Math.abs($-ce);s&&(re=Math.min(re,n-re)),re>X&&N<ee&&(ee=N,j=ce)}),{owned:D,px:F,pz:O,jo:j,dmin:ee,D:M}}function v($,Q,me,E){let{rel:M,amp:F}=m($,Q,me),O=_($,Q)+M,D=l(E.px*.018,E.pz*.018)*F*2.2+l(E.px*.07+9,E.pz*.07)*F*.5;if(E.jo>=0){Zn(i,E.px,E.pz,E.jo,p);let j=p.h,ee=Math.max(1,Math.abs(p.d)-p.hw),J=1/Math.max(1,me)**4,ce=1/ee**4;O=(O*J+j*ce)/(J+ce)}return O+D}let b=[-1,-.5,0,.5,1];{let $=(f+1)*b.length,Q=new Float32Array($*3),me=new Float32Array($*2),E=new Float32Array($*3);for(let D=0;D<=f;D++){let j=d(D),ee=(i.y[d(D+1)]-i.y[d(D-1)])/(2*Je);for(let X=0;X<b.length;X++){let J=b[X]*i.hw[j],ce=D*b.length+X;Q[ce*3]=i.x[j]+u(j)*J,Q[ce*3+1]=i.y[j]+i.bank[j]*J+.004,Q[ce*3+2]=i.z[j]+h(j)*J,me[ce*2]=(b[X]+1)/2,me[ce*2+1]=D*Je/8;let N=-ee*i.tx[j]-i.bank[j]*u(j),re=1,se=-ee*i.tz[j]-i.bank[j]*h(j),ie=Math.hypot(N,re,se);E[ce*3]=N/ie,E[ce*3+1]=re/ie,E[ce*3+2]=se/ie}}let M=a(QS(i.surf0,i.spec.seed)),F=e.weather==="rain",O=a(new It({map:M,roughness:F?.32:i.surf0===pn?.7:.92,metalness:0,envMap:e.envMap||null,envMapIntensity:F?1.1:.3,color:F?10132642:16777215}));S(Q,E,me,null,b.length,O,!0,"road")}let y=[new Float32Array(n),new Float32Array(n)],A=[new Float32Array(n*Wt),new Float32Array(n*Wt)],w=a(eb(i.spec.seed+5)),g=a(new gn({vertexColors:!0,map:w}));for(let $=0;$<2;$++){let Q=Wt+1,me=(f+1)*Q,E=new Float32Array(me*3),M=new Float32Array(me*3),F=new Float32Array(me*2),O=new Float32Array(me*3),D=$?1:-1;for(let ie=0;ie<n;ie++){let pe=!1,ge=0,Ee=0,Xe=0;for(let Ae=0;Ae<Wt;Ae++){let nt=ln[Ae],rt;if(pe)nt=ge,rt=Xe;else if(Ae<=2)rt=_(ie,$)+m(ie,$,nt).rel;else{let ui=x(ie,$,nt);if(!ui.owned){let Li=Ee,tn=nt;for(let Jn=0;Jn<4;Jn++){let kt=(Li+tn)/2;x(ie,$,kt).owned?Li=kt:tn=kt}nt=Li,ui=x(ie,$,nt),pe=!0}rt=v(ie,$,nt,ui)}ge=nt,Xe=rt,pe||(Ee=nt);let Bt=i.hw[ie]+nt,en=ie*Q+Ae;E[en*3]=i.x[ie]+u(ie)*D*Bt,E[en*3+1]=rt,E[en*3+2]=i.z[ie]+h(ie)*D*Bt,A[$][ie*Wt+Ae]=rt}y[$][ie]=ge;let xe=ie*Q+Wt,Ge=ie*Q+Wt-1,Ve=i.hw[ie]+ge+45;E[xe*3]=i.x[ie]+u(ie)*D*Ve,E[xe*3+1]=Math.min(E[Ge*3+1],i.y[ie])-40,E[xe*3+2]=i.z[ie]+h(ie)*D*Ve}if(s)for(let ie=0;ie<Q;ie++){let pe=(n*Q+ie)*3,ge=ie*3;E[pe]=E[ge],E[pe+1]=E[ge+1],E[pe+2]=E[ge+2]}else for(let ie=0;ie<Q;ie++){let pe=(n*Q+ie)*3;if(pe+2<E.length){let ge=((n-1)*Q+ie)*3;E[pe]=E[ge],E[pe+1]=E[ge+1],E[pe+2]=E[ge+2]}}let j=(ie,pe)=>{ie=s?(ie%n+n)%n:We(ie,0,n-1),pe=We(pe,0,Wt-1);let ge=(ie*Q+pe)*3;return[E[ge],E[ge+1],E[ge+2]]};for(let ie=0;ie<=f;ie++){let pe=d(ie);for(let ge=0;ge<Q;ge++){let Ee=Math.min(ge,Wt-1),Xe=j(pe+1,Ee),xe=j(pe-1,Ee),Ge=Ee+1,Ve=Ee-1,Ae=j(pe,Ge),nt=j(pe,Ve),rt=Ae[0]-nt[0],Bt=Ae[1]-nt[1],en=Ae[2]-nt[2];rt*rt+en*en<.01&&(rt=u(pe)*D,Bt=0,en=h(pe)*D);let ui=Xe[0]-xe[0],Li=Xe[1]-xe[1],tn=Xe[2]-xe[2],Jn=Bt*tn-en*Li,kt=en*ui-rt*tn,Ni=rt*Li-Bt*ui;kt<0&&(Jn=-Jn,kt=-kt,Ni=-Ni);let Sn=Math.hypot(Jn,kt,Ni)||1,Xt=(ie*Q+ge)*3;O[Xt]=Jn/Sn,O[Xt+1]=kt/Sn,O[Xt+2]=Ni/Sn}}let ee=Ms(r.grass),X=Ms(r.grass2),J=Ms(r.rock),ce=Ms(r.rock2),N=Ms(r.shoulder),re=Ms(r.high),se=r.sand?Ms(r.sand):null;for(let ie=0;ie<=f;ie++){let pe=d(ie);for(let ge=0;ge<Q;ge++){let Ee=ie*Q+ge,Xe=E[Ee*3],xe=E[Ee*3+1],Ge=E[Ee*3+2],Ve=O[Ee*3+1],Ae=l(Xe*.05,Ge*.05)*.5+.5,nt=l(Xe*.3+5,Ge*.3)*.5+.5;In.copy(ee).lerp(X,We(Ae*1.3-.15,0,1));let rt=We((.86-Ve)*4,0,1);In.lerp(nt>.5?J:ce,rt),i.biome==="mountain"&&xe>i.y[pe]+26&&In.lerp(re,We((xe-i.y[pe]-26)/12,0,1)*We(Ve*1.4-.4,0,1)),se&&xe<2.2&&In.lerp(se,We((2.2-xe)/1.6,0,1)),ge<=1?In.copy(N).multiplyScalar(.9+nt*.2):ge===2&&In.lerp(N,.35),e.weather==="rain"&&In.multiplyScalar(.8),M[Ee*3]=In.r,M[Ee*3+1]=In.g,M[Ee*3+2]=In.b,F[Ee*2]=Xe/7,F[Ee*2+1]=Ge/7+(ge===Q-1?(E[(Ee-1)*3+1]-xe)/7:0)}}S(E,O,F,M,Q,g,$===1,"terrain")}function S($,Q,me,E,M,F,O,D){for(let ee=0;ee<f;ee+=64){let X=Math.min(f,ee+64),J=X-ee+1,ce=J*M,N=new Et;N.setAttribute("position",new ut($.slice(ee*M*3,(X+1)*M*3),3)),N.setAttribute("normal",new ut(Q.slice(ee*M*3,(X+1)*M*3),3)),N.setAttribute("uv",new ut(me.slice(ee*M*2,(X+1)*M*2),2)),E&&N.setAttribute("color",new ut(E.slice(ee*M*3,(X+1)*M*3),3));let re=[];for(let ie=0;ie<J-1;ie++)for(let pe=0;pe<M-1;pe++){let ge=ie*M+pe,Ee=(ie+1)*M+pe,Xe=ie*M+pe+1,xe=(ie+1)*M+pe+1;O?re.push(ge,Xe,Ee,Ee,Xe,xe):re.push(ge,Ee,Xe,Ee,xe,Xe)}N.setIndex(ce>65535?new sr(re,1):new ir(re,1)),N.computeBoundingSphere();let se=new et(N,F);se.receiveShadow=!0,se.name=D,a(N),t.add(se)}}function P($,Q,me){let E=A[Q],M=$*Wt,F=1;for(;F<Wt-1&&ln[F]<me;)F++;let O=We((me-ln[F-1])/(ln[F]-ln[F-1]),0,1),D=E[M+F-1]+(E[M+F]-E[M+F-1])*O,j=Math.abs(E[M+F]-E[M+F-1])/(ln[F]-ln[F-1]);return{h:D,slope:j}}let T=($,Q,me)=>{let E=Q?1:-1,M=i.hw[$]+me;return[i.x[$]+u($)*E*M,i.z[$]+h($)*E*M]},R=i.bounds,U=R.r*2+2400;if(i.biome==="coast"){let $=new et(a(new pi(U*2,U*2).rotateX(-Math.PI/2)),a(new It({color:e.night?858660:1919580,roughness:.18,metalness:.1,envMap:e.envMap||null,envMapIntensity:.9})));$.position.set(R.cx,0,R.cz),$.receiveShadow=!1,t.add($);let Q=new et(a(new pi(U*2,U*2).rotateX(-Math.PI/2)),a(new gn({color:3824210})));Q.position.set(R.cx,-6,R.cz),t.add(Q)}else{let $=a(new pi(U*2,U*2,40,40).rotateX(-Math.PI/2)),Q=$.attributes.position;for(let E=0;E<Q.count;E++)Q.setY(E,l(Q.getX(E)*.004,Q.getZ(E)*.004)*30-18);$.computeVertexNormals();let me=new et($,a(new gn({color:r.base})));me.position.set(R.cx,i.baseY,R.cz),me.receiveShadow=!0,t.add(me)}let k=e.density,{trees:L,rock:q}=ri?ri.treeGeos(i.biome):ib(i.biome);ri||(a(q),L.forEach(a));let Z=ri?ri.propMat:a(new gn({vertexColors:!0})),I=new st,z=new dn,B=new V,H=new V,Y=new V(0,1,0),te=$=>Math.floor($/96),ae=te(n-1)+1,W=[],fe=($,Q,me,E,M,F,O,D=1,j=null)=>{let ee=W[$]||(W[$]=[]);(ee[Q]||(ee[Q]=[])).push([me,E,M,F,O,D,j])},ye={forest:1.05,mountain:.5,coast:.3,snow:.8}[i.biome]*k,Ie={forest:.08,mountain:.32,coast:.22,snow:.18}[i.biome]*k,we=i.biome==="forest"?[16777215,15925224,15135960,16773320,16767136]:[16777215,15660782,14871775];for(let $=0;$<n;$++)for(let Q=0;Q<2;Q++){let me=i.lim[$*2+Q]-i.hw[$],E=y[Q][$],M=i.btype[$*2+Q]===Ba,F=0,O=ye*(M?1.3:1);for(;c()<O-F;)F++;for(let D=0;D<F;D++){let j=me+1.4,ee=Math.min(E-2,85);if(ee<=j)break;let X=j+(ee-j)*Math.pow(c(),1.7),J=P($,Q,X);if(J.slope>.75){if(c()<.5){let[ge,Ee]=T($,Q,X);fe("rock",te($),ge,J.h-.3,Ee,.6+c()*1.4,c()*6.3,.7)}continue}let[ce,N]=T($,Q,X),re=(c()-.5)*Je,se=ce+i.tx[$]*re,ie=N+i.tz[$]*re,pe=Math.floor(c()*L.length);fe("t"+pe,te($),se,J.h-.15,ie,.75+c()*.7,c()*6.3,.85+c()*.4,we[Math.floor(c()*we.length)])}if(c()<Ie*(i.btype[$*2+Q]===bo?2.5:1)){let D=i.btype[$*2+Q]===bo?me+.6+c()*2:me+1+c()*Math.max(1,Math.min(E,40)-me),j=P($,Q,D),[ee,X]=T($,Q,D);fe("rock",te($),ee,j.h-.25,X,.4+c()*(i.btype[$*2+Q]===bo?1.6:1),c()*6.3,.75)}}let ke=[];for(let[$,Q]of Object.entries(W)){let me=$==="rock"?q:L[+$.slice(1)];for(let E=0;E<ae;E++){let M=Q[E];if(!M||!M.length)continue;for(let O=M.length-1;O>0;O--){let D=Math.floor(c()*(O+1));[M[O],M[D]]=[M[D],M[O]]}let F=new An(me,Z,M.length);M.forEach(([O,D,j,ee,X,J,ce],N)=>{z.setFromAxisAngle(Y,X),H.set(ee,ee*J,ee),B.set(O,D,j),$==="rock"&&(ri?(z.setFromEuler(new ti(X%1*.3-.15,X,0)),H.set(ee,ee*(.8+X%1*.6),ee),B.y+=.15*ee):z.setFromEuler(new ti(X*.7,X,X*1.3))),I.compose(B,z,H),F.setMatrixAt(N,I),F.setColorAt(N,In.set(ce??16777215))}),F.computeBoundingSphere(),F.castShadow=!0,F.receiveShadow=$==="rock",F.userData.full=M.length,F.name=$,t.add(F),ke.push(F)}}let dt=a(new It({color:12172996,metalness:.6,roughness:.45,envMap:e.envMap||null})),de=a(new gn({color:i.biome==="coast"?11050120:9407104})),ve=[],Te=[],ne=[];for(let $=0;$<2;$++){let Q=null,me=()=>{if(!Q||Q.length<3){Q=null;return}let E=Q.type,M=E===za,F=M?.42:0,O=M?.78:.75,D=M?.05:.45,j=[],ee=[],X=[];for(let ce=0;ce<Q.length;ce++){let N=Q[ce],re=i.lim[N*2+$]+(M?.05:.25),se=$?1:-1,ie=i.x[N]+u(N)*se*re,pe=i.z[N]+h(N)*se*re;Zn(i,ie-u(N)*se*.3,pe-h(N)*se*.3,N,p);let ge=p.h,Ee=u(N)*se*D,Xe=h(N)*se*D;if(j.push(ie,ge+F,pe,ie,ge+O,pe,ie+Ee,ge+O,pe+Xe,ie+Ee,ge+F-(M?0:.6),pe+Xe),ee.push(-u(N)*se,.2,-h(N)*se,-u(N)*se,.6,-h(N)*se,0,1,0,u(N)*se,0,h(N)*se),M&&ce%2===0&&ve.push([ie+Ee*.5,ge,pe+Xe*.5]),M&&ri&&ce>0){let xe=Q.pts;ne.push([xe[0],xe[1],xe[2],ie+Ee*.5,ge,pe+Xe*.5,$])}if(M&&(Q.pts=[ie+Ee*.5,ge,pe+Xe*.5]),ce>0){let xe=(ce-1)*4,Ge=ce*4;for(let Ve=0;Ve<3;Ve++)$?X.push(xe+Ve,Ge+Ve,xe+Ve+1,Ge+Ve,Ge+Ve+1,xe+Ve+1):X.push(xe+Ve,xe+Ve+1,Ge+Ve,Ge+Ve,xe+Ve+1,Ge+Ve+1)}}let J=a(new Et);if(J.setAttribute("position",new wt(j,3)),J.setAttribute("normal",new wt(ee,3)),J.setIndex(X),J.computeVertexNormals(),J.computeBoundingSphere(),!(M&&ri)){let ce=new et(J,M?dt:de);ce.castShadow=!M,ce.receiveShadow=!0,t.add(ce)}Q=null};for(let E=0;E<n;E+=2){let M=i.btype[E*2+$];if(M===za||M===Nf)Q&&Q.type!==M&&me(),Q?Q.push(E):(Q=[E],Q.type=M);else if(me(),E%18===0&&M!==Lf){let F=$?1:-1,O=i.hw[E]+1.2,D=i.x[E]+u(E)*F*O,j=i.z[E]+h(E)*F*O;Zn(i,D,j,E,p),Te.push([D,p.h,j])}}me()}let ue=a(Pn(new Gt(.12,.85,.12).translate(0,.42,0),9080726,10988981));if(ri&&(ve.length=0),ne.length){let $=new An(ri.props.rail,Z,ne.length),Q=new V,me=new V;ne.forEach(([E,M,F,O,D,j,ee],X)=>{Q.set(O-E,D-M,j-F);let J=Q.length();Q.divideScalar(J||1),me.crossVectors(Q,Y).normalize(),ee&&(Q.negate(),me.negate()),I.makeBasis(Q.multiplyScalar(J+.06),B.set(0,5,0),me.multiplyScalar(5)),I.setPosition((E+O)/2,(M+D)/2-.04,(F+j)/2),$.setMatrixAt(X,I)}),$.castShadow=!0,$.receiveShadow=!0,$.computeBoundingSphere(),t.add($)}if(ve.length){let $=new An(ue,Z,ve.length);ve.forEach((Q,me)=>{I.makeTranslation(Q[0],Q[1]-.05,Q[2]),$.setMatrixAt(me,I)}),$.castShadow=!0,t.add($)}let _e=a(Eo([Pn(new Gt(.12,1,.12).translate(0,.5,0),15921906),Pn(new Gt(.13,.16,.13).translate(0,.84,0),2105376)])),Ce=a(new Jt({color:e.night?16756784:13664288}));if(Te.length){let $=new An(_e,Z,Te.length),Q=new An(a(new Gt(.14,.08,.14)),Ce,Te.length);Te.forEach((me,E)=>{I.makeTranslation(me[0],me[1],me[2]),$.setMatrixAt(E,I),I.makeTranslation(me[0],me[1]+.84,me[2]),Q.setMatrixAt(E,I)}),t.add($,Q)}let Se=[];for(let $ of i.notes){if($.crest||!($.sev==="hairpin"||$.sev==="square"||$.sev<=2))continue;let Q=Math.floor($.s/Je),me=Math.floor($.s1/Je),E=$.dir==="right"?0:1,M=E?1:-1;for(let F=Q;F<=me;F+=Math.max(3,Math.round((me-Q)/5))){let O=d(F),D=i.lim[O*2+E]+.6,j=i.x[O]+u(O)*M*D,ee=i.z[O]+h(O)*M*D;Zn(i,j-u(O)*M,ee-h(O)*M,O,p),Se.push([j,p.h,ee,Math.atan2(-u(O)*M,-h(O)*M),$.dir==="right"?1:-1])}}if(Se.length){let $=a(nb()),Q=a(new pi(1.4,.7).translate(0,1.15,0)),me=a(new gn({map:$,side:Hn,emissive:e.night?4198416:0})),E=new An(Q,me,Se.length),M=new An(ue,Z,Se.length);Se.forEach(([F,O,D,j,ee],X)=>{z.setFromAxisAngle(Y,j),H.set(ee,1,1),B.set(F,O,D),I.compose(B,z,H),E.setMatrixAt(X,I),I.makeTranslation(F,O,D),M.setMatrixAt(X,I)}),t.add(E,M)}for(let $ of i.patches){if($.rain&&e.weather!=="rain")continue;let Q=$.d1-$.d0>i.hw[Math.floor($.s0/Je)]*1.8,me=[],E=[],M=Math.floor($.s0/Je),F=Math.ceil($.s1/Je);for(let X=M;X<=F;X++){let J=d(X),ce=(X-M)/Math.max(1,F-M),N=Q?1:Math.sin(Math.PI*We(ce,.02,.98))**.5,re=($.d0+$.d1)/2,se=($.d1-$.d0)/2*N;for(let ie of[re-se,re+se]){let pe=i.y[J]+i.bank[J]*ie+(Q?.1:.025);me.push(i.x[J]+u(J)*ie,pe,i.z[J]+h(J)*ie)}if(X>M){let ie=(X-M-1)*2;E.push(ie,ie+1,ie+2,ie+1,ie+3,ie+2)}}let O=a(new Et);O.setAttribute("position",new wt(me,3)),O.setIndex(E),O.computeVertexNormals();let D=$.surf===Ai?e.night?1581614:5071216:$.surf===si?4864038:13624048,j=a(new It({color:D,roughness:$.surf===si?.6:.06,metalness:0,envMap:e.envMap||null,envMapIntensity:$.surf===si?.2:1.2,transparent:!0,opacity:$.surf===si?.88:Q?.78:.82,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1})),ee=new et(O,j);ee.receiveShadow=!0,t.add(ee)}let ze=($,Q,me)=>{let E=Yi(i,$),M=Math.atan2(-E.tx,-E.tz),F=E.hw+1.6,O=new Nt;O.position.set(E.x,E.y,E.z),O.rotation.y=M;let D=a(new Gt(.5,5.4,.5).translate(0,2.7,0)),j=a(new Gt(F*2+.5,1.2,.35)),ee=a(new gn({color:2303791})),X=a(tb(Q,me?"#d61f2c":"#16243a","#ffffff",me)),J=a(new gn({map:X,emissive:e.night?3355443:0,emissiveMap:e.night?X:null})),ce=new et(D,ee);ce.position.x=-F;let N=new et(D,ee);N.position.x=F;let re=new et(j,[ee,ee,ee,ee,J,J]);re.position.y=5.2;for(let se of[ce,N,re])se.castShadow=!0,O.add(se);return t.add(O),O};ze(i.loop?0:i.startS,i.loop?"START \xB7 FINISH":"START",i.loop),i.loop||ze(i.finishS,"FINISH",!0);let Ue=a(new gn({color:15769648}));i.splits.forEach($=>{if(i.loop&&Math.abs($%i.L)<1)return;let Q=Yi(i,$);for(let me of[-1,1]){let E=new et(a(new Gt(.1,.9,1.2).translate(0,1.4,0)),Ue);E.position.set(Q.x+-Q.tz*me*(Q.hw+1.4),Q.y,Q.z+Q.tx*me*(Q.hw+1.4)),E.rotation.y=Math.atan2(-Q.tx,-Q.tz),t.add(E)}});let je=[i.loop?20:i.startS+18,i.loop?i.L-40:i.finishS-25],Qe=i.notes.filter($=>!$.crest&&($.sev==="hairpin"||$.sev==="square"||$.sev<=2||$.jump)).sort(($,Q)=>($.minR||99)-(Q.minR||99)).slice(0,4);for(let $ of Qe)je.push(($.s+$.s1)/2);let it=[],G=[],bt=[15221036,3108822,15909424,3122027,16119285,9060294,16742958,1911364,14236282];for(let $ of je){let Q=Math.floor($/Je);for(let me=0;me<2;me++){let E=i.lim[d(Q)*2+me]-i.hw[d(Q)];if(y[me][d(Q)]<E+5)continue;let F={s:$,members:[]},O=Math.round((6+c()*10)*Math.min(1,k+.3));for(let D=0;D<O;D++){let j=d(Q+Math.round((c()-.5)*18)),ee=E+2.2+c()*3.5,X=P(j,me,ee);if(X.slope>.5)continue;let[J,ce]=T(j,me,ee),N=Math.atan2(-(u(j)*(me?1:-1)),-(h(j)*(me?1:-1)));F.members.push(it.length),it.push({x:J,y:X.h,z:ce,yaw:N+(c()-.5)*.8,ph:c()*6.3,col:bt[Math.floor(c()*bt.length)],hop:0})}F.members.length&&G.push(F)}}ri&&lt();function lt(){let $={},Q=(F,O,D,j,ee,X=1)=>($[F]||($[F]=[])).push([O,D,j,ee,X]),me=F=>Math.atan2(-i.tz[F],i.tx[F]),E=(F,O)=>Math.atan2(-(u(F)*(O?1:-1)),-(h(F)*(O?1:-1))),M=(F,O,D,j,ee=.35,X=0)=>{let J=P(O,D,j);if(J.slope>ee)return!1;let[ce,N]=T(O,D,j);return Q(F,ce,J.h-.1,N,E(O,D)+X),!0};for(let F of G){let O=Math.floor(F.s/Je),D=it[F.members[0]],j=(D.x-i.x[d(O)])*u(d(O))+(D.z-i.z[d(O)])*h(d(O))>0?1:0;for(let ee=-9;ee<=9;ee++){let X=d(O+ee),J=i.lim[X*2+j]-i.hw[X]+1.3,ce=P(X,j,J),[N,re]=T(X,j,J);Q(ee&1?"barrierWhite":"barrierRed",N,ce.h-.02,re,me(X),Je/1.25)}for(let ee of[-11,11]){let X=d(O+ee);M(ee<0?"flagRed":"flagGreen",X,j,i.lim[X*2+j]-i.hw[X]+2.4,.6)}}je.slice(0,2).forEach((F,O)=>{let D=d(Math.floor(F/Je));for(let j=0;j<2;j++){let ee=i.lim[D*2+j]-i.hw[D];y[j][D]<ee+16||((j+O)%2===0?M("grandStand",d(D+12),j,ee+10,.3):(M("tent",d(D+8),j,ee+7,.35,.3),M("tentLong",d(D+14),j,ee+8,.35)))}});for(let F of[i.loop?0:i.startS,i.loop?null:i.finishS]){if(F===null)continue;let O=d(Math.floor(F/Je)+3);for(let D=0;D<2;D++)M(D?"bannerGreen":"bannerRed",O,D,i.lim[O*2+D]-i.hw[O]+2.6,.6)}for(let F of i.notes){if(F.sev!=="hairpin"||F.crest)continue;let O=F.dir==="right"?1:0,D=Math.floor((F.s+F.s1)/2/Je);for(let j of[-4,0,4]){let ee=d(D+j),X=P(ee,O,.45),[J,ce]=T(ee,O,.45);Q("cone",J,X.h-.02,ce,j)}}for(let[F,O]of Object.entries($)){let D=new An(ri.props[F],Z,O.length);O.forEach(([j,ee,X,J,ce],N)=>{z.setFromAxisAngle(Y,J),B.set(j,ee,X),H.set(ce,1,1),I.compose(B,z,H),D.setMatrixAt(N,I)}),D.castShadow=!0,D.receiveShadow=F!=="cone",D.computeBoundingSphere(),t.add(D)}}let ft=null;it.length&&(ft=new An(a(sb()),Z,it.length),it.forEach(($,Q)=>{ft.setColorAt(Q,In.set($.col))}),ft.castShadow=!0,t.add(ft));let Pe=($,Q)=>{if(ft){for(let me of G){let E=Math.abs(me.s-Q)<70;for(let M of me.members){let F=it[M],O=E?Math.max(0,Math.sin($*9+F.ph))*.22:0;z.setFromAxisAngle(Y,F.yaw+(E?Math.sin($*3+F.ph)*.15:0)),B.set(F.x,F.y+O,F.z),H.set(1,1,1),I.compose(B,z,H),ft.setMatrixAt(M,I)}}ft.instanceMatrix.needsUpdate=!0}};return Pe(0,-999),{group:t,instMeshes:ke,extent:y,setDensity($){for(let Q of ke)Q.count=Math.max(0,Math.round(Q.userData.full*$))},update($,Q){Pe($,Q)},dispose(){t.removeFromParent();for(let $ of o)$.dispose&&$.dispose();for(let $ of ke)$.dispose();ft&&ft.dispose(),t.traverse($=>{$.isInstancedMesh&&$.dispose()})}}}function x0(i,e,t=.6){let n=new Nt,s=i.bounds,r=Rf((i.spec.seed>>>0)+77,4),o=[],a=[[s.r+1300,160,520,0],[s.r+2600,300,900,.35]],l=new Oe(e.peak),c=new Oe(e.base),u=new Oe(e.haze),h=new Oe(e.snow),d=new Oe,f=6;for(let[p,_,m,x]of a){let b=[],y=[],A=[];for(let P=0;P<=160;P++){let T=P/160*Math.PI*2,R=Math.sin(T),U=-Math.cos(T),k=r(Math.cos(T)*3+p*.001,Math.sin(T)*3)*.5+.5,L=r(Math.cos(T)*9,Math.sin(T)*9+4)*.5+.5,q=_+(m-_)*Math.pow(k,1.4)*(.8+L*.4),Z=_+(m-_)*t;for(let I=0;I<f;I++){let z=I/(f-1),B=-60+(q+60)*Math.pow(z,.85),H=p+(1-z)*-90+z*140;if(b.push(s.cx+R*H,i.baseY+B,s.cz+U*H),d.copy(c).lerp(l,z),B>Z*.82&&d.lerp(h,We((B-Z*.82)/(q*.12+1),0,.9)),d.lerp(u,We(.5*(1-z)+x+.08,0,1)),y.push(d.r,d.g,d.b),P>0&&I>0){let Y=(P-1)*f+I-1,te=P*f+I-1;A.push(Y,te,Y+1,Y+1,te,te+1)}}}let w=new Et;w.setAttribute("position",new wt(b,3)),w.setAttribute("color",new wt(y,3)),w.setIndex(A);let g=new Jt({vertexColors:!0,fog:!1,side:Hn,depthWrite:!0});o.push(w,g);let S=new et(w,g);S.frustumCulled=!1,S.renderOrder=-1,n.add(S)}return{group:n,dispose(){n.removeFromParent(),o.forEach(p=>p.dispose())}}}function zf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=_0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let p=_0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function _0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new ut(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);a.setComponent(d+h,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Hf(i,e){if(e===$h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_o||e===La){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_o)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gf(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let A=9*y,w=r[A+0],g=r[A+1],S=r[A+2],P=r[A+3],T=r[A+4],R=r[A+5],U=r[A+6],k=r[A+7],L=r[A+8],q=U-P,Z=k-T,I=L-R,z=w-P,B=g-T,H=S-R,Y=Z*H-I*B,te=I*z-q*H,ae=q*B-Z*z,W=1/(Math.sqrt(Y*Y+te*te+ae*ae)||1);c[3*y+0]=Y*W,c[3*y+1]=te*W,c[3*y+2]=ae*W}let u=new Int32Array(s),h=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let f=d-1,p=new Int32Array(d),_=0;for(let y=0;y<s;y++){let A=3*y,w=Math.trunc(r[A+0]*a),g=Math.trunc(r[A+1]*a),S=Math.trunc(r[A+2]*a),P=(Math.imul(w,73856093)^Math.imul(g,19349663)^Math.imul(S,83492791))&f;for(;;){let T=p[P];if(T===0){let U=3*_;h[U+0]=w,h[U+1]=g,h[U+2]=S,p[P]=_+1,u[y]=_++;break}let R=3*(T-1);if(h[R+0]===w&&h[R+1]===g&&h[R+2]===S){u[y]=T-1;break}P=P+1&f}}let m=new Int32Array(_+1);for(let y=0;y<s;y++)m[u[y]+1]++;for(let y=0;y<_;y++)m[y+1]+=m[y];let x=new Int32Array(s),v=m.slice(0,_);for(let y=0;y<l;y++){let A=3*y;x[v[u[A+0]]++]=y,x[v[u[A+1]]++]=y,x[v[u[A+2]]++]=y}let b=new Float32Array(s*3);for(let y=0;y<l;y++){let A=3*y,w=c[A+0],g=c[A+1],S=c[A+2];for(let P=0;P<3;P++){let T=A+P,R=u[T],U=0,k=0,L=0;for(let Z=m[R],I=m[R+1];Z<I;Z++){let z=3*x[Z],B=c[z+0],H=c[z+1],Y=c[z+2];w*B+g*H+S*Y>o&&(U+=B,k+=H,L+=Y)}let q=1/(Math.sqrt(U*U+k*k+L*L)||1);b[3*T+0]=U*q,b[3*T+1]=k*q,b[3*T+2]=L*q}}return t.setAttribute("normal",new ut(b,3,!1)),t}function gu(i){let e=new Map,t=new Map,n=i.clone();return y0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function y0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)y0(i.children[n],e.children[n],t)}var xu=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $f(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new _u(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _u(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new co(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===w0){try{o[xt.KHR_BINARY_GLTF]=new ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case xt.KHR_MATERIALS_UNLIT:o[h]=new Yf;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[h]=new hd(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[h]=new fd;break;case xt.KHR_MESH_QUANTIZATION:o[h]=new dd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qf=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Oe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],On);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fr(u),c.distance=h;break;case"spot":c=new hr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yf=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ad=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ld=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_u=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},cd=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let _=new st,m=new V,x=new dn,v=new V(1,1,1),b=new An(p.geometry,p.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,A),l.SCALE&&v.fromBufferAttribute(l.SCALE,A),b.setMatrixAt(A,_.compose(m,x,v));let y=null;for(let A in l)if(A==="_COLOR_0"){let w=l[A];b.instanceColor=new ls(w.array,w.itemSize,w.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(y===null){let g=b.geometry;y=new Et,y.name=g.name;for(let S in g.attributes)y.setAttribute(S,g.attributes[S]);for(let S in g.morphAttributes)y.morphAttributes[S]=g.morphAttributes[S];g.index!==null&&y.setIndex(g.index),y.morphTargetsRelative=g.morphTargetsRelative;for(let S of g.groups)y.addGroup(S.start,S.count,S.materialIndex);g.boundingBox!==null&&(y.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(y.boundingSphere=g.boundingSphere.clone()),y.drawRange.start=g.drawRange.start,y.drawRange.count=g.drawRange.count,y.userData=Object.assign({},g.userData),b.geometry=y}let w=l[A];y.setAttribute(A,new ls(w.array,w.itemSize,w.normalized))}Ot.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},w0="glTF",Ya=12,v0={JSON:1313821514,BIN:5130562},ud=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==w0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ya,r=new DataView(e,Ya),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===v0.JSON){let c=new Uint8Array(e,Ya+o,a);this.content=n.decode(c)}else if(l===v0.BIN){let c=Ya+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=md[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=md[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ao[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}h(f)},a,c,On,d)})})}},fd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},dd=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},yu=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,_=p-c,m=-2*f+3*d,x=f-d,v=1-m,b=x-d+h;for(let y=0;y!==a;y++){let A=o[_+y+a],w=o[_+y+l]*u,g=o[p+y+a],S=o[p+y]*u;r[y]=v*A+b*w+m*g+x*S}return r}},ob=new dn,pd=class extends yu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ob.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},M0={9728:Ut,9729:sn,9984:xc,9985:go,9986:yr,9987:mi},S0={33071:fi,33648:Yr,10497:Ui},Vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ab={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},Wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new It({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),i.DefaultMaterial}function Er(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ub(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hb(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xf(t.attributes):e=i.indices+":"+Xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xf(i.targets[n]);return e}function Xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var db=new st,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ma(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new co(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Er(r,a,s),Zi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Vf[s.type],a=Ao[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Vf[s.type],c=Ao[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(f&&f!==h){let x=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,b=t.cache.get(v);b||(_=new c(a,x*f,s.count*f/u),b=new Qr(_,f/u),t.cache.add(v,b)),m=new eo(b,l,d%f/u,p)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new ut(_,l,p);if(s.sparse!==void 0){let x=Vf.SCALAR,v=Ao[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new v(o[1],b,s.sparse.count*x),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,S=A.length;g<S;g++){let P=A[g];if(m.setX(P,w[g*l]),l>=2&&m.setY(P,w[g*l+1]),l>=3&&m.setZ(P,w[g*l+2]),l>=4&&m.setW(P,w[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=M0[d.magFilter]||sn,u.minFilter=M0[d.minFilter]||mi,u.wrapS=S0[d.wrapS]||Ui,u.wrapT=S0[d.wrapT]||Ui,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let x=new rn(m);x.needsUpdate=!0,f(x)}),t.load(gs.resolveURL(d,r.path),_,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Zi(d,o),d.userData.mimeType=o.mimeType||fb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new so,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new io,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return It}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let h=s[xt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],On),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ft)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Hn);let u=r.alphaMode||Wf.OPAQUE;if(u===Wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Jt){let h=r.emissiveFactor;a.emissive=new Oe().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&o!==Jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Zi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Er(s,h,r),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return b0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=hb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=b0(new Et,c,t),c.mode===_i.TRIANGLE_STRIP?d=d.then(f=>Hf(f,La)):c.mode===_i.TRIANGLE_FAN&&(d=d.then(f=>Hf(f,_o))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?lb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let _=u[f],m=o[f],x,v=c[f];if(m.mode===_i.TRIANGLES||m.mode===_i.TRIANGLE_STRIP||m.mode===_i.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&y?new sa(_,v):new et(_,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===_i.LINES)x=new ar(_,v);else if(m.mode===_i.LINE_STRIP)x=new or(_,v);else if(m.mode===_i.LINE_LOOP)x=new oa(_,v);else if(m.mode===_i.POINTS)x=new cs(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&ub(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Zi(x,r),m.extensions&&Er(s,x,m),t.assignFinalMaterial(x),h.push(x)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Er(s,h[0],r),h[0];let d=new Nt;r.extensions&&Er(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(nu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new st;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ra(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],_=f.target,m=_.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],_=h[3],m=h[4],x=[];for(let b=0,y=d.length;b<y;b++){let A=d[b],w=f[b],g=p[b],S=_[b],P=m[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let T=n._createAnimationTracks(A,w,g,S,P);if(T)for(let R=0;R<T.length;R++)x.push(T[R])}let v=new va(r,void 0,x);return Zi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,db)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new V().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new to:c.length>1?u=new Nt:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Zi(u,r),r.extensions&&Er(n,u,r),r.matrix!==void 0){let h=new st;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nt;n.name&&(r.name=s.createUniqueName(n.name)),Zi(r,n),n.extensions&&Er(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(gu(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof kn||d instanceof rn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ks[r.path]){case ks.weights:u=ds;break;case ks.rotation:u=ps;break;case ks.translation:case ks.scale:u=Ns;break;default:n.itemSize===1?u=ds:u=Ns;break}let h=s.interpolation!==void 0?ab[s.interpolation]:er,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new u(l[f]+"."+ks[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ps?pd:yu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pb(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let u=gd(Ao[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=gd(Ao[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function b0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Zi(i,e),pb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cb(i,e.targets,t):i})}async function T0(i,{shadows:e=!0}={}){let t=await new xu().loadAsync(i),n=new Map;for(let u of t.scene.children)n.set(u.name,u);let s=new Set;t.scene.traverse(u=>{if(u.isMesh){u.castShadow=e,u.receiveShadow=e;for(let h of Array.isArray(u.material)?u.material:[u.material])if(!s.has(h)){s.add(h);for(let d of["map","emissiveMap"]){let f=h[d];f&&(f.magFilter=Ut,f.minFilter=Ut,f.generateMipmaps=!1,f.needsUpdate=!0)}}}});let r=new Map(t.animations.map(u=>[u.name,u])),o=new Map,a=new Map,l=u=>{let h=n.get(u);if(!h)throw new Error(`kenney: no model "${u}"`);return h},c=null;return{names:[...n.keys()],has:u=>n.has(u),clone(u){let h=l(u);c===null&&(c=new Set,t.scene.traverse(f=>{if(f.isSkinnedMesh){let p=f;for(;p.parent&&p.parent!==t.scene;)p=p.parent;c.add(p.name)}}));let d=c.has(u)?gu(h):h.clone(!0);return d.position.set(0,0,0),d.rotation.set(0,0,0),d.scale.set(1,1,1),d},clip(u,h){let d=r.get(`${u}:${h}`);if(!d)throw new Error(`kenney: no clip "${u}:${h}"`);return d},parts(u){if(o.has(u))return o.get(u);let h=l(u);h.updateMatrixWorld(!0);let d=new st().copy(h.matrixWorld).invert(),f=[];return h.traverse(p=>{if(!p.isMesh||p.isSkinnedMesh)return;let _=mb(p.geometry.clone());_.applyMatrix4(new st().multiplyMatrices(d,p.matrixWorld)),f.push({geometry:_,material:p.material})}),o.set(u,f),f},size(u){if(!a.has(u)){let h=new V;new Bn().setFromObject(this.clone(u)).getSize(h),a.set(u,h)}return a.get(u).clone()},gltf:t}}function mb(i){for(let e of Object.keys(i.attributes)){let t=i.attributes[e];if(t.array instanceof Float32Array&&!t.isInterleavedBufferAttribute)continue;let n=new Float32Array(t.count*t.itemSize);for(let s=0;s<t.count;s++)for(let r=0;r<t.itemSize;r++)n[s*t.itemSize+r]=t.getComponent?t.getComponent(s,r):[t.getX,t.getY,t.getZ,t.getW][r].call(t,s);i.setAttribute(e,new ut(n,t.itemSize))}return i}var gb={hatch:{name:"hatchback-sports",paint:"g"},sedan:{name:"sedan-sports",paint:"r"},coupe:{name:"race",paint:"r"},buggy:{name:"suv",paint:"g"}},E0={spruce:{name:"spruce",h:6.4},broad:{name:"broad",h:5.6},pine:{name:"pine",h:7.2},cypress:{name:"cypress",h:7.2}},A0={forest:{spruce:2771500,broad:4877868,pine:3430202},mountain:{spruce:3099438,broad:5205808,pine:3824692},coast:{cypress:3100465,pine:4022325,broad:5798450},snow:{spruce:2837044,broad:4876858,pine:3034166}},R0=6177584,Za=new Oe;function xb(i){if(i.index)return i;let e=i.attributes.position.count,t=new(e>65535?Uint32Array:Uint16Array)(e);for(let n=0;n<e;n++)t[n]=n;return i.setIndex(new ut(t,1)),i}function C0(i,e=["position","normal","uv"]){for(let t of Object.keys(i.attributes))e.includes(t)||i.deleteAttribute(t);return xb(i)}function I0(i){let e=u=>i.gltf.scene.children.find(h=>h.name===u);function t(u){let h=[];return e(u).traverse(d=>{d.isMesh&&!d.isSkinnedMesh&&h.push(d.name||d.parent&&d.parent.name||"")}),i.parts(u).map((d,f)=>({...d,name:h[f]}))}function n(u,{h,s:d,colors:f={},snow:p=!1,yaw:_=0}){let m=[];for(let{geometry:A,material:w}of i.parts(u)){let g=C0(A.clone(),["position","normal"]),S=f[w.name];S!==void 0?Za.set(S):Za.copy(w.color);let P=g.attributes.position.count,T=new Float32Array(P*3),R=g.attributes.normal,U=/leaf/.test(w.name);for(let k=0;k<P;k++)p&&U&&R.getY(k)>.45?T.set([.86,.9,.95],k*3):T.set([Za.r,Za.g,Za.b],k*3);g.setAttribute("color",new ut(T,3)),m.push(g)}let x=m.length>1?zf(m):m[0];x.computeBoundingBox();let v=x.boundingBox,b=v.getSize(new V),y=d??h/b.y;return x.translate(-(v.min.x+v.max.x)/2,-v.min.y,-(v.min.z+v.max.z)/2).rotateY(_).scale(y,y,y),x.computeBoundingSphere(),x.computeBoundingBox(),x}let s={};function r(u){if(s[u])return s[u];let h=u==="forest"?["spruce","broad","pine"]:u==="coast"?["cypress","pine","broad"]:u==="snow"?["spruce","spruce"]:["spruce","pine"],d=A0[u]||A0.mountain,f=m=>({leafsDark:d[m],leafsGreen:d[m],leafsDarkFall:d[m],woodBark:R0,woodBarkDark:R0}),p=h.map(m=>n(E0[m].name,{h:E0[m].h,colors:f(m),snow:u==="snow"})),_=n("rock",{h:1.3,colors:{dirt:9077624,grass:u==="snow"?15265524:8227410,_defaultMat:9077624}});return s[u]={trees:p,rock:_}}let o={rail:n("rail",{s:1}),barrierRed:n("barrierRed",{s:5}),barrierWhite:n("barrierWhite",{s:5}),grandStand:n("grandStandCovered",{s:9}),tent:n("tent",{s:4.6}),tentLong:n("tentLong",{s:4.6}),bannerRed:n("bannerTowerRed",{s:3.6}),bannerGreen:n("bannerTowerGreen",{s:3.6}),flagRed:n("flagRed",{s:3}),flagGreen:n("flagGreen",{s:3}),cone:n("cone",{h:.7})};o.rail.computeBoundingBox();let a=new gn({vertexColors:!0}),l={};function c(u){if(l[u])return l[u];let h=gb[u],d=t(h.name),f=[],p={};for(let b of d){let y=/wheel-(front|back)-(left|right)/.exec(b.name),A=C0(b.geometry.clone());y?p[y[1]+"-"+y[2]]=A:f.push(A)}let _={},m=0;for(let[b,y]of Object.entries(p)){y.computeBoundingBox();let A=y.boundingBox;_[b]=A.getCenter(new V),m=Math.max(m,(A.max.y-A.min.y)/2),y.translate(-_[b].x,-_[b].y,-_[b].z)}let x=f.length>1?zf(f):f[0],v=d[0].material.map;return l[u]={bodyG:x,wheels:p,wc:_,kr:m,map:v,hue:h.paint}}return{treeGeos:r,props:o,propMat:a,car:c}}var $a={clear:{top:2899578,horizon:15966836,bottom:6115174,sun:16756842,sunI:2.9,elev:.12,az:1.15,hemiSky:11583464,hemiGround:8018500,hemiI:1.75,fog:14853765,near:160,far:1150,clouds:.45,cloudLit:16757898,cloudDark:8018554,stars:0,exposure:1,light:1,wet:0,mtn:{peak:5919864,base:4012626,haze:14260870,snow:16176840}},rain:{top:4608092,horizon:9279651,bottom:4935768,sun:13029598,sunI:.55,elev:.6,az:1.2,hemiSky:12042960,hemiGround:6119512,hemiI:1.75,fog:9411237,near:30,far:430,clouds:.96,cloudLit:10134704,cloudDark:4870748,stars:0,exposure:1.05,light:.8,wet:1,mtn:{peak:6976640,base:5595242,haze:9411237,snow:13160664}},fog:{top:11187390,horizon:12962768,bottom:10133670,sun:15919836,sunI:.6,elev:.3,az:.8,hemiSky:13949406,hemiGround:8027248,hemiI:1.6,fog:12831182,near:4,far:165,clouds:.7,cloudLit:14212578,cloudDark:10923444,stars:0,exposure:1,light:.95,wet:.3,mtn:{peak:12107976,base:11581632,haze:12962768,snow:14081250}},snow:{top:9215152,horizon:14081510,bottom:11055806,sun:15134463,sunI:.8,elev:.25,az:.6,hemiSky:14739698,hemiGround:9080988,hemiI:1.4,fog:13884131,near:20,far:360,clouds:.9,cloudLit:15265526,cloudDark:10529720,stars:0,exposure:1,light:1,wet:0,mtn:{peak:12766424,base:11187392,haze:13884131,snow:15922938}},night:{top:264469,horizon:1581628,bottom:329484,sun:10467046,sunI:.32,elev:.55,az:-.9,hemiSky:4082800,hemiGround:1184282,hemiI:.6,fog:1120814,near:40,far:520,clouds:.25,cloudLit:3424350,cloudDark:791072,stars:1,exposure:1.1,light:.35,wet:0,mtn:{peak:1317936,base:791072,haze:1318194,snow:5924480}}},_b="varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",yb=`
uniform vec3 uTop, uHorizon, uBottom, uSunDir, uSunCol, uCloudLit, uCloudDark; uniform float uClouds, uStars, uTime, uMoon;
varying vec3 vDir;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += vn(p) * a; p = p * 2.07 + 13.1; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 col = h > 0.0 ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.5)) : mix(uHorizon, uBottom, pow(clamp(-h * 4.0, 0.0, 1.0), 0.5));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(s, 5.0) * 0.32 + pow(s, 48.0) * 0.5) * (1.0 - uMoon * 0.85);
  col += uSunCol * smoothstep(0.9993, 0.9997, s) * (uMoon > 0.5 ? 1.4 : 3.0);
  if (uStars > 0.0 && h > 0.0) {
    vec3 q = floor(d * 380.0); float r = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    col += vec3(0.85, 0.9, 1.0) * step(0.9975, r) * uStars * smoothstep(0.02, 0.35, h) * (0.5 + 0.5 * fract(r * 91.0));
  }
  if (uClouds > 0.0 && h > -0.02) {
    vec2 uv = d.xz / (h + 0.12) * 1.6 + vec2(uTime * 0.004, 0.0);
    float c = fbm(uv) * 0.8 + fbm(uv * 3.1 + 7.0) * 0.35;
    float cov = smoothstep(1.0 - uClouds * 0.75, 1.08 - uClouds * 0.55, c) * smoothstep(-0.02, 0.12, h);
    vec3 cc = mix(uCloudDark, uCloudLit, clamp(pow(s, 3.0) * 0.8 + c * 0.5 - 0.15, 0.0, 1.0));
    col = mix(col, cc, cov * 0.92);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function P0(i,e){let t={uTop:{value:new Oe},uHorizon:{value:new Oe},uBottom:{value:new Oe},uSunDir:{value:new V(0,1,0)},uSunCol:{value:new Oe},uCloudLit:{value:new Oe},uCloudDark:{value:new Oe},uClouds:{value:0},uStars:{value:0},uTime:{value:0},uMoon:{value:0}},n=new Rn({uniforms:t,vertexShader:_b,fragmentShader:yb,side:xn,depthWrite:!1,fog:!1}),s=new et(new _a(1,32,16),n);s.scale.setScalar(4e3),s.frustumCulled=!1,s.renderOrder=-10,e.add(s);let r=new Sa(16777215,4473924,1);e.add(r);let o=new pr(16777215,2);o.castShadow=!0,o.shadow.bias=-5e-4,o.shadow.normalBias=.03;let a=o.shadow.camera;a.left=-40,a.right=40,a.top=40,a.bottom=-40,a.near=1,a.far=260,e.add(o,o.target),e.fog=new ia(16777215,100,1e3);let l=new V,c=$a.clear,u=null,h=new vo(i);function d(p,_=0){c=$a[p]||$a.clear;let m=c;t.uTop.value.set(m.top),t.uHorizon.value.set(m.horizon),t.uBottom.value.set(m.bottom),t.uSunCol.value.set(m.sun),t.uCloudLit.value.set(m.cloudLit),t.uCloudDark.value.set(m.cloudDark),t.uClouds.value=m.clouds,t.uStars.value=m.stars,t.uMoon.value=p==="night"?1:0;let x=m.az+_;l.set(Math.sin(x)*Math.cos(m.elev),Math.sin(m.elev),-Math.cos(x)*Math.cos(m.elev)).normalize(),t.uSunDir.value.copy(l),r.color.set(m.hemiSky),r.groundColor.set(m.hemiGround),r.intensity=m.hemiI,o.color.set(m.sun),o.intensity=m.sunI,e.fog.color.set(m.fog),e.fog.near=m.near,e.fog.far=m.far,i.toneMappingExposure=m.exposure;let v=new nr,b=new et(s.geometry,n);return b.scale.setScalar(100),v.add(b),u&&u.dispose(),u=h.fromScene(v,.02,.1,400),u.texture}function f(p,_,m){s.position.copy(_);let x=Math.max(22,Math.min(60,m));Math.abs(a.right-x)>2&&(a.left=-x,a.right=x,a.top=x,a.bottom=-x,a.updateProjectionMatrix()),o.target.position.copy(p),o.position.copy(p).addScaledVector(l,120);let v=o.shadow.mapSize.x||1024,b=x*2/v;o.target.position.x=Math.round(o.target.position.x/b)*b,o.target.position.z=Math.round(o.target.position.z/b)*b,o.position.x=Math.round(o.position.x/b)*b,o.position.z=Math.round(o.position.z/b)*b}return{sky:s,hemi:r,sun:o,uniforms:t,apply:d,follow:f,get look(){return c},get sunDir(){return l},get envMap(){return u?u.texture:null},tick(p){t.uTime.value=p}}}function L0(i){let e=new V(46,26,46),t=2200,n=new Et,s=new Float32Array(t*2*3),r=new Float32Array(t*2);for(let p=0;p<t;p++){let _=Math.random(),m=Math.random(),x=Math.random();for(let v=0;v<2;v++)s.set([_,m,x],(p*2+v)*3),r[p*2+v]=v}n.setAttribute("position",new ut(s,3)),n.setAttribute("end",new ut(r,1));let o={uTime:{value:0},uCam:{value:new V},uBox:{value:e},uVel:{value:new V},uCol:{value:new Oe(13161182)},uA:{value:.32}},a=new Rn({uniforms:o,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute float end; uniform float uTime; uniform vec3 uCam, uBox, uVel; varying float vA;
      void main(){ vec3 fall = vec3(1.5, -24.0, 0.6) - uVel * 0.6; vec3 p = position * uBox + fall * uTime; p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
        p -= normalize(fall) * end * 0.9; vA = 1.0 - end * 0.7; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:"uniform vec3 uCol; uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(uCol, uA * vA); }"}),l=new ar(n,a);l.frustumCulled=!1,l.visible=!1,i.add(l);let c=new Et,u=new Float32Array(t*3);for(let p=0;p<t*3;p++)u[p]=Math.random();c.setAttribute("position",new ut(u,3));let h=new Rn({uniforms:{...o,uScale:{value:300}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`uniform float uTime, uScale; uniform vec3 uCam, uBox, uVel;
      void main(){ vec3 fall = vec3(0.6, -2.4, 0.3) - uVel * 0.35; vec3 p = position * uBox + fall * uTime; p.x += sin(uTime * 0.9 + position.y * 40.0) * 0.8; p.z += cos(uTime * 0.7 + position.x * 30.0) * 0.8;
        p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam; vec4 mv = viewMatrix * vec4(p, 1.0); gl_PointSize = clamp(uScale * 0.09 / -mv.z, 1.0, 14.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform vec3 uCol; uniform float uA; void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; gl_FragColor = vec4(uCol, uA * (1.0 - d)); }"}),d=new cs(c,h);d.frustumCulled=!1,d.visible=!1,i.add(d);let f="none";return{set(p,_=1){f=p==="rain"?"rain":p==="snow"?"snow":"none",l.visible=f==="rain",d.visible=f==="snow";let m=Math.round(t*_);n.setDrawRange(0,m*2),c.setDrawRange(0,m),o.uCol.value.set(f==="snow"?16777215:13161182),o.uA.value=f==="snow"?.85:.3},update(p,_,m,x){o.uTime.value=p,o.uCam.value.copy(_),o.uVel.value.copy(m),h.uniforms.uScale.value=x},get mode(){return f}}}var vb=`attribute float size; attribute vec4 rgba; uniform float uScale; varying vec4 vC;
#include <fog_pars_vertex>
void main(){ vC = rgba; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(uScale * size / -mvPosition.z, 420.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,Mb=`uniform vec3 uLight; varying vec4 vC;
#include <fog_pars_fragment>
void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = vC.a * (1.0 - d) * (1.0 - d * 0.3);
  gl_FragColor = vec4(vC.rgb * uLight, a);
#include <fog_fragment>
#include <colorspace_fragment>
}`;function N0(i){let t=new Float32Array(4800),n=new Float32Array(1600),s=new Float32Array(1600*4),r=new Float32Array(1600*3),o=new Float32Array(1600),a=new Float32Array(1600),l=new Float32Array(1600),c=new Float32Array(1600),u=new Float32Array(1600),h=new Float32Array(1600),d=new Float32Array(1600),f=new Et;f.setAttribute("position",new ut(t,3).setUsage(Mr)),f.setAttribute("size",new ut(n,1).setUsage(Mr)),f.setAttribute("rgba",new ut(s,4).setUsage(Mr));let p=new Rn({uniforms:iu.merge([Be.fog,{uScale:{value:400},uLight:{value:new Oe(1,1,1)}}]),vertexShader:vb,fragmentShader:Mb,transparent:!0,depthWrite:!1,fog:!0}),_=new cs(f,p);_.frustumCulled=!1,_.renderOrder=5,i.add(_);let m=0,x=0,v=1600,b=new Oe;function y(T,R,U,k,L,q,Z,I,z,B,H,Y=0,te=1){let ae=m;m=(m+1)%v,t[ae*3]=T,t[ae*3+1]=R,t[ae*3+2]=U,r[ae*3]=k,r[ae*3+1]=L,r[ae*3+2]=q,b.set(B),s[ae*4]=b.r,s[ae*4+1]=b.g,s[ae*4+2]=b.b,s[ae*4+3]=H,n[ae]=Z,d[ae]=Z,l[ae]=I,o[ae]=z,a[ae]=z,c[ae]=Y,u[ae]=te,h[ae]=H}function A(T){x=0;for(let R=0;R<v;R++){if(o[R]<=0){s[R*4+3]!==0&&(s[R*4+3]=0,n[R]=0);continue}x++,o[R]-=T;let U=Math.exp(-u[R]*T);r[R*3]*=U,r[R*3+1]=r[R*3+1]*U-c[R]*T,r[R*3+2]*=U,t[R*3]+=r[R*3]*T,t[R*3+1]+=r[R*3+1]*T,t[R*3+2]+=r[R*3+2]*T;let k=1-o[R]/a[R];n[R]=d[R]+l[R]*k,s[R*4+3]=o[R]>0?h[R]*Math.min(1,k*8)*(1-k):0}f.attributes.position.needsUpdate=!0,f.attributes.size.needsUpdate=!0,f.attributes.rgba.needsUpdate=!0}let w=Math.random;function g(T,R,U,k,L,q,Z,I=1){let z=T.cx,B=T.cy+.05,H=T.cz,Y=R[0],te=R[2],ae=W=>{let fe=W*q*I,ye=Math.floor(fe);return w()<fe-ye&&ye++,ye};if(U===yn){if(k>2.5)for(let W=ae(Math.min(60,k*4));W>0;W--)y(z+(w()-.5)*.3,B+.1,H+(w()-.5)*.3,Y*.15+(w()-.5),.6+w()*.8,te*.15+(w()-.5),.9,5.5,1.6+w(),15132390,.34,-.4,1.4);if(Z&&L>12)for(let W=ae(L*.9);W>0;W--)y(z,B,H,Y*.5+(w()-.5)*2,.8+w()*1.5,te*.5+(w()-.5)*2,.5,2.5,.5+w()*.3,14673646,.22,2,2)}else if(U===qt||U===Fs){let W=U===qt?13086860:10129258;if(L>4)for(let fe=ae(L*.7+k*5);fe>0;fe--)y(z+(w()-.5)*.4,B+.15,H+(w()-.5)*.4,Y*.25+(w()-.5)*1.5,.4+w()*1.2,te*.25+(w()-.5)*1.5,1.2,6+w()*3,1.8+w()*1.4,W,.26,-.15,1.1);if(k>2)for(let fe=ae(k*7);fe>0;fe--)y(z,B+.05,H,-Y*.15+(w()-.5)*4,1.5+w()*3,-te*.15+(w()-.5)*4,.09,0,.7,w()<.5?5918270:9075298,.95,9.8,.3)}else if(U===pn||U===Us){if(L>4||k>1.5)for(let W=ae(L*.6+k*8);W>0;W--)y(z+(w()-.5)*.4,B+.1,H+(w()-.5)*.4,Y*.3+(w()-.5)*3,.8+w()*2.2,te*.3+(w()-.5)*3,.7,3.5+w()*2,1+w()*.8,16777215,.5,1.2,1.6);if(k>3)for(let W=ae(k*4);W>0;W--)y(z,B,H,(w()-.5)*3,2+w()*2,(w()-.5)*3,.16,0,.6,16054527,.9,9.8,.4)}else if(U===si){if(L>3)for(let W=ae(L*1.2+k*6);W>0;W--)y(z,B,H,Y*.3+(w()-.5)*3,1+w()*3,te*.3+(w()-.5)*3,.14,.1,.8,w()<.5?4140832:5915696,.95,9.8,.4)}else if(U===Ai&&L>2)for(let W=ae(L*3);W>0;W--)y(z+(w()-.5)*.4,B,H+(w()-.5)*.4,Y*.4+(w()-.5)*4,2+w()*3+L*.1,te*.4+(w()-.5)*4,.35,1.5,.9+w()*.4,15266559,.55,9.8,.5)}function S(T,R,U,k,L,q,Z,I=9.8){for(let z=0;z<k;z++)y(T,R,U,(w()-.5)*q,w()*q*.8,(w()-.5)*q,Z,Z*2,.6+w()*.6,L,.7,I,.8)}function P(){o.fill(0);for(let T=0;T<1600;T++)s[T*4+3]=0,n[T]=0;m=0,f.attributes.rgba.needsUpdate=!0}return{emit:y,update:A,wheel:g,burst:S,clear:P,pts:_,mat:p,setLimit(T){v=Math.max(100,Math.min(1600,T)),m>=v&&(m=0);for(let R=v;R<1600;R++)o[R]=0,s[R*4+3]=0,n[R]=0},setScale(T){p.uniforms.uScale.value=T},setLight(T,R){p.uniforms.uLight.value.set(R||16777215).multiplyScalar(T)},get alive(){return x}}}function D0(i){let t=new Float32Array(21600),n=new Float32Array(1800*4*4),s=new Uint16Array(1800*6);for(let v=0;v<1800;v++){let b=v*4;s.set([b,b+1,b+2,b+1,b+3,b+2],v*6)}let r=new Et,o=new ut(t,3).setUsage(Mr),a=new ut(n,4).setUsage(Mr);r.setAttribute("position",o),r.setAttribute("color",a),r.setIndex(new ut(s,1));let l=new Jt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),c=new et(r,l);c.frustumCulled=!1,c.renderOrder=2,i.add(c);let u=0,h=0,d=1/0,f=-1,p=[null,null,null,null],_=new Oe,m={[yn]:[1118484,.6],[qt]:[5063218,.42],[pn]:[9083568,.45],[si]:[3023382,.6],[Fs]:[3813408,.4],[Us]:[11978972,.35]};function x(v,b,y,A){let w=m[A];if(!w||!b.contact||y<=0){p[v]=null;return}let g=b.cx,S=b.cy+.02,P=b.cz,T=p[v];if(!T){p[v]={x:g,y:S,z:P};return}let R=g-T.x,U=P-T.z,k=Math.hypot(R,U);if(k<.35)return;if(k>3){p[v]={x:g,y:S,z:P};return}let L=-U/k*.12,q=R/k*.12,Z=u;u=(u+1)%1800,h=Math.min(1800,h+1);let I=Z*12;t.set([T.x-L,T.y,T.z-q,T.x+L,T.y,T.z+q,g-L,S,P-q,g+L,S,P+q],I),_.set(w[0]);let z=Math.min(1,y)*w[1];for(let B=0;B<4;B++)n.set([_.r,_.g,_.b,B<2?T.a??z:z],Z*16+B*4);p[v]={x:g,y:S,z:P,a:z},d=Math.min(d,Z),f=Math.max(f,Z)}return{add:x,mesh:c,break(v){p[v]=null},flush(){f<0||(o.clearUpdateRanges(),a.clearUpdateRanges(),o.addUpdateRange(d*12,(f-d+1)*12),a.addUpdateRange(d*16,(f-d+1)*16),o.needsUpdate=!0,a.needsUpdate=!0,d=1/0,f=-1)},clear(){t.fill(0),n.fill(0),u=0,h=0,p.fill(null),o.clearUpdateRanges(),a.clearUpdateRanges(),o.needsUpdate=!0,a.needsUpdate=!0},get count(){return h}}}var Ro=[{id:"midnight",name:"Midnight",base:"#1c3d8c",a:"#f2c230",b:"#ffffff",rim:14267482,pat:"stripes"},{id:"ember",name:"Ember",base:"#e2562b",a:"#2a1a3e",b:"#ffd27a",rim:2763312,pat:"split"},{id:"glacier",name:"Glacier",base:"#eef1f4",a:"#22a7c4",b:"#18263c",rim:15263978,pat:"retro"},{id:"carbon",name:"Carbon",base:"#202227",a:"#d8283a",b:"#f2f2f2",rim:10133672,pat:"band"},{id:"moss",name:"Moss",base:"#355a39",a:"#e9ddb2",b:"#c8452e",rim:15326642,pat:"retro"},{id:"dune",name:"Dune",base:"#d9b26a",a:"#3a2a1a",b:"#f4efe4",rim:3811866,pat:"band"},{id:"violet",name:"Afterglow",base:"#4a2a7a",a:"#ff8a4a",b:"#ffd0e0",rim:16747082,pat:"split"},{id:"mint",name:"Mint",base:"#9fe0cc",a:"#1d2a3a",b:"#ffffff",rim:1911354,pat:"stripes"}],vu={wren:[0,1,2,7],tarn:[0,3,2,5],corvid:[3,6,1,2],mako:[5,4,1,0]},Sb={wren:"7",tarn:"22",corvid:"9",mako:"44"},_d=null;function F0(i){_d=i}var U0={hatch:{L:3.9,W:1.72,H:1.38,uf:.78,wb:2.42,wr:.31,body:[[.06,.24],[3.84,.24],[3.9,.36],[3.9,.64],[3.84,.93],[3.55,.97],[1.35,.95],[.4,.83],[.08,.74],[0,.56],[.02,.34]],cabin:[[1.28,.93],[1.98,1.33],[3.12,1.36],[3.74,.95]],cabinW:.84},sedan:{L:4.35,W:1.76,H:1.42,uf:.86,wb:2.56,wr:.32,body:[[.06,.24],[4.28,.24],[4.35,.36],[4.35,.66],[4.3,.96],[3.6,.99],[1.45,.96],[.32,.86],[.04,.76],[0,.5],[.02,.32]],cabin:[[1.5,.96],[2.16,1.38],[3.1,1.4],[3.6,.99]],cabinW:.86},coupe:{L:4.25,W:1.78,H:1.3,uf:.85,wb:2.5,wr:.32,body:[[.06,.22],[4.18,.22],[4.25,.34],[4.25,.64],[4.2,.9],[4.06,.95],[1.55,.9],[.4,.79],[.06,.66],[0,.46],[.02,.3]],cabin:[[1.62,.9],[2.32,1.27],[2.95,1.29],[4,.94]],cabinW:.82},buggy:{L:3.7,W:1.84,H:1.5,uf:.62,wb:2.5,wr:.36,open:!0,body:[[.1,.36],[3.6,.36],[3.7,.62],[3.5,.86],[2.7,.88],[2.5,.96],[1.1,.82],[.3,.74],[0,.56]],cabin:null,tubW:.72}};function O0(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new us(n);return s.colorSpace=Ft,s.anisotropy=4,s}function bb(i,e,t,n){return O0(1024,384,(s,r,o)=>{let a=f=>f/i.L*r,l=f=>(1-f/i.H)*o;s.fillStyle=e.base,s.fillRect(0,0,r,o),s.fillStyle=e.a,e.pat==="stripes"?(s.fillRect(0,l(.72),r,l(.62)-l(.72)),s.fillStyle=e.b,s.fillRect(0,l(.6),r,l(.57)-l(.6)),s.fillStyle=e.a,s.beginPath(),s.moveTo(a(i.L*.55),l(.95)),s.quadraticCurveTo(a(i.L*.8),l(.5),a(i.L),l(.4)),s.lineTo(a(i.L),l(.62)),s.quadraticCurveTo(a(i.L*.82),l(.68),a(i.L*.65),l(.97)),s.fill()):e.pat==="split"?(s.beginPath(),s.moveTo(a(i.L*.3),l(1)),s.lineTo(a(i.L*.62),l(0)),s.lineTo(r,l(0)),s.lineTo(r,l(1)),s.fill(),s.fillStyle=e.b,s.beginPath(),s.moveTo(a(i.L*.26),l(1)),s.lineTo(a(i.L*.58),l(0)),s.lineTo(a(i.L*.6),l(0)),s.lineTo(a(i.L*.28),l(1)),s.fill()):e.pat==="retro"?[e.a,e.b,e.a].forEach((p,_)=>{s.fillStyle=p;let m=_*.1;s.beginPath(),s.moveTo(a(i.uf+.3+m*i.L),l(.24)),s.lineTo(a(i.uf+.3+(m+.05)*i.L),l(.24)),s.lineTo(a(i.L*(.5+m)),l(1)),s.lineTo(a(i.L*(.45+m)),l(1)),s.fill()}):(s.fillRect(0,l(.8),r,l(.44)-l(.8)),s.fillStyle=e.b,s.fillRect(0,l(.82),r,6),s.fillRect(0,l(.44),r,6));let c=s.createLinearGradient(0,l(.5),0,o);c.addColorStop(0,"rgba(90,72,52,0)"),c.addColorStop(1,"rgba(90,72,52,0.55)"),s.fillStyle=c,s.fillRect(0,l(.5),r,o-l(.5));let u=a(i.uf+i.wb*.47),h=l(.66),d=o*.12;s.fillStyle="#ffffff",s.beginPath(),s.ellipse(u,h,d*1.25,d,0,0,Math.PI*2),s.fill(),s.strokeStyle=e.a,s.lineWidth=6,s.stroke(),s.fillStyle="#111",s.font=`italic 900 ${Math.round(d*1.5)}px system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(t,u,h+2),s.font=`italic 800 ${Math.round(o*.06)}px system-ui, sans-serif`,s.fillStyle=e.b,s.fillText("RALLY SPRINT",a(i.L*.86),l(.5)),s.fillText(n.toUpperCase(),a(i.uf+.1),l(.58))})}function wb(i,e){return O0(256,256,(t,n,s)=>{t.fillStyle=i.base,t.fillRect(0,0,n,s),e!=="band"?(t.fillStyle=i.a,t.fillRect(n*.3,0,n*.14,s),t.fillRect(n*.56,0,n*.14,s)):(t.fillStyle=i.a,t.fillRect(n*.44,0,n*.12,s))})}function yd(i,e=0,t=null,n={}){if(_d)return Tb(i,e,t,n);let s=U0[i.kind],r=new Nt,o=new Nt;r.add(o);let a=[],l=de=>(a.push(de),de),c=i.wb*(1-i.front),u=-c-s.uf+s.L/2,h=!!n.ghost,d=h?l(new Jt({color:12575999,transparent:!0,opacity:.3,depthWrite:!1})):null,f=de=>h?d:l(de),p=(de,ve)=>(de.rotateY(-Math.PI/2),de.translate(ve/2,-i.cgH,-s.L/2+u),de),_=vu[i.id]||[0,1,2,3],m=Ro[_[e%_.length]],x=f(new It({roughness:.38,metalness:.2,envMap:t,envMapIntensity:.9})),v=f(new It({roughness:.32,metalness:.2,envMap:t,envMapIntensity:1})),b=f(new It({color:1447707,roughness:.6,metalness:.1})),y=f(new It({color:1845043,roughness:.06,metalness:.55,envMap:t,envMapIntensity:1.6})),A=new lr;if(s.open)s.body.forEach(([de,ve],Te)=>Te?A.lineTo(de,ve):A.moveTo(de,ve));else{let de=s.wr+.07,ve=s.uf+s.wb,Te=.24,ne=s.body;A.moveTo(ne[0][0],ne[0][1]),A.lineTo(s.uf-de,Te),A.absarc(s.uf,s.wr,de,Math.PI,0,!0),A.lineTo(ve-de,Te),A.absarc(ve,s.wr,de,Math.PI,0,!0),A.lineTo(ne[1][0],ne[1][1]);for(let ue=2;ue<ne.length;ue++)A.lineTo(ne[ue][0],ne[ue][1])}A.closePath();let w=s.open?s.W*s.tubW:s.W-.1,g=l(new lo(A,{depth:w,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:8}));{let de=g.attributes.uv,ve=g.attributes.position,Te=g.groups[0];for(let ne=Te.start;ne<Te.start+Te.count;ne++){let ue=ve.getX(ne),_e=ve.getY(ne);de.setXY(ne,(ve.getZ(ne)<w/2?s.L-ue:ue)/s.L,_e/s.H)}for(let ne=g.groups[1].start;ne<g.groups[1].start+g.groups[1].count;ne++)de.setXY(ne,ve.getX(ne)/s.L,(ve.getZ(ne)+.05)/(w+.1))}{let de=g.attributes.position,ve=w/2,Te=Math.max(...s.body.map(ue=>ue[1])),ne=(ue,_e,Ce)=>{let Se=Math.min(1,Math.max(0,(Ce-ue)/(_e-ue)));return Se*Se*(3-2*Se)};for(let ue=0;ue<de.count;ue++){let _e=de.getX(ue),Ce=de.getY(ue),Se=1-.13*ne(.5,0,_e)-.08*ne(s.L-.45,s.L,_e)-.07*ne(Te-.25,Te,Ce)-.05*ne(.36,.2,Ce);s.open&&(Se=1-.1*ne(.4,0,_e)-.06*ne(.3,.6,Ce)),de.setZ(ue,ve+(de.getZ(ue)-ve)*Se)}Gf(g,1.25)}p(g,w);let S=new et(g,[x,v]);if(S.castShadow=!0,o.add(S),s.cabin){let de=new lr;s.cabin.forEach(([ze,Ue],je)=>je?de.lineTo(ze,Ue):de.moveTo(ze,Ue)),de.closePath();let ve=s.W*s.cabinW,Te=l(new lo(de,{depth:ve,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:4}));{let ze=Te.attributes.position,Ue=s.cabin[0][1],je=s.cabin[2][1];for(let Qe=0;Qe<ze.count;Qe++){let it=Math.min(1,Math.max(0,(ze.getY(Qe)-Ue)/(je-Ue)));ze.setZ(Qe,ve/2+(ze.getZ(Qe)-ve/2)*(1-.16*it))}Gf(Te,1)}p(Te,ve);let ne=new et(Te,y);ne.castShadow=!0,o.add(ne);let ue=s.cabin[1],_e=s.cabin[2],Ce=new et(l(new Gt(ve*.84-.04,.05,_e[0]-ue[0]+.05)),v);Ce.position.set(0,(ue[1]+_e[1])/2+.035-i.cgH,(ue[0]+_e[0])/2-s.L/2+u),o.add(Ce);let Se=(ze,Ue,je,Qe)=>{for(let it of[-1,1]){let G=Math.hypot(je-ze,Qe-Ue),bt=new et(l(new Gt(.06,G,.09)),b);bt.position.set(it*(ve/2*.92+.03),(Ue+Qe)/2-i.cgH,(ze+je)/2-s.L/2+u),bt.rotation.x=Math.atan2(je-ze,Qe-Ue),o.add(bt)}};Se(s.cabin[0][0]+.02,s.cabin[0][1],ue[0],ue[1]),Se((ue[0]+_e[0])/2,s.cabin[0][1]+.02,(ue[0]+_e[0])/2,ue[1]),Se(_e[0],_e[1],s.cabin[3][0]-.02,s.cabin[3][1])}let P=de=>de-s.L/2+u,T=de=>de-i.cgH,R=(de,ve,Te,ne,ue,_e,Ce,Se=0)=>{let ze=new et(l(new Gt(de,ve,Te)),Ce);return ze.position.set(ne,ue,_e),ze.rotation.x=Se,ze.castShadow=!0,o.add(ze),ze},U=(de,ve,Te,ne,ue,_e,Ce="z",Se=10)=>{let ze=l(new Xn(de,de,ve,Se));Ce==="z"?ze.rotateX(Math.PI/2):Ce==="x"&&ze.rotateZ(Math.PI/2);let Ue=new et(ze,_e);return Ue.position.set(Te,ne,ue),o.add(Ue),Ue},k=(de,ve,Te,ne)=>{let ue=new V().subVectors(ve,de),_e=new et(l(new Xn(Te,Te,ue.length(),6)),ne);_e.position.copy(de).addScaledVector(ue,.5),_e.quaternion.setFromUnitVectors(new V(0,1,0),ue.normalize()),_e.castShadow=!0,o.add(_e)},L=f(new It({color:16774876,emissive:16773576,emissiveIntensity:.6,roughness:.2})),q=f(new It({color:5900810,emissive:16722458,emissiveIntensity:.5,roughness:.3})),Z=s.body.find(de=>de[0]<.05)||[0,.5],I=T(s.open?.62:Z[1]+.12),z=P(.04),B=P(s.L-.02),H=T(s.open?.66:.78);for(let de of[-1,1])i.kind==="hatch"?U(.09,.06,de*.56,I,z,L,"z",14):R(.34,.12,.05,de*.55,I,z,L),R(s.open?.12:.34,s.open?.1:.16,.05,de*(s.open?.48:.58),H,B,q);s.open||(R(.5,.12,.03,0,T(.5),P(s.L+.03),f(new gn({color:15921126}))),R(s.W*.8,.1,.12,0,T(.27),P(s.L-.02),b),R(s.W*.86,.1,.1,0,T(.28),P(.04),b)),R(s.open?.6:.62,.12,.04,0,I-.13,z+.01,b);let Y=new Nt;o.add(Y);let te=f(new It({color:16776168,emissive:16774352,emissiveIntensity:2.2}));for(let de of[-.45,-.15,.15,.45]){let ve=U(.085,.07,de,I-.02,z-.08,b,"z",12);Y.add(ve);let Te=U(.07,.02,de,I-.02,z-.12,te,"z",12);Y.add(Te)}Y.visible=!1;let ae=b;if(i.kind==="sedan"){R(s.W*.88,.04,.32,0,T(1.16),P(4.12),v);for(let de of[-1,1])R(.05,.18,.1,de*.6,T(1.06),P(4.12),b);R(.5,.06,.4,0,T(.9),P(.95),b),R(.3,.05,.25,0,T(1.43),P(2.6),b)}else if(i.kind==="coupe"){R(s.W*.86,.035,.22,0,T(1),P(4.08),v);for(let de of[-1,1])R(.04,.08,.08,de*.55,T(.96),P(4.08),b);for(let de of[-1,1])U(.045,.2,de*.35,T(.3),P(s.L+.04),b,"z",8)}else if(i.kind==="hatch")R(s.W*.78,.035,.22,0,T(1.37),P(3.7),v,-.2);else if(i.kind==="buggy"){let de=f(new It({color:2763825,roughness:.4,metalness:.6})),ve=s.W*s.tubW/2-.02,Te=(ue,_e,Ce)=>new V(ue,T(_e),P(Ce));for(let ue of[-1,1])k(Te(ue*ve,.82,1.05),Te(ue*ve*.85,1.48,1.7),.03,de),k(Te(ue*ve*.85,1.48,1.7),Te(ue*ve*.85,1.48,2.6),.03,de),k(Te(ue*ve*.85,1.48,2.6),Te(ue*ve,.88,3.2),.03,de),k(Te(ue*ve,.86,2.6),Te(ue*ve*.85,1.48,2.6),.03,de),k(Te(ue*ve,.6,.05),Te(ue*ve*1.05,.9,-.12),.03,de);k(Te(-ve*.85,1.48,1.7),Te(ve*.85,1.48,1.7),.03,de),k(Te(-ve*.85,1.48,2.6),Te(ve*.85,1.48,2.6),.03,de),k(Te(-ve*1.05,.9,-.12),Te(ve*1.05,.9,-.12),.03,de),R(ve*1.7,.04,.95,0,T(1.51),P(2.15),v),R(ve*1.4,.08,.08,0,T(1.56),P(1.72),L);let ne=new et(l(new Xn(.3,.3,.2,14).rotateX(Math.PI/2)),f(new It({color:1579034,roughness:.9})));ne.position.set(0,T(1),P(3.45)),ne.rotation.x=.5,o.add(ne),R(.5,.35,.5,0,T(1.1),P(2.15),b)}if(s.cabin)for(let de of[-1,1])R(.14,.08,.1,de*(s.W/2+.03),T(s.cabin[0][1]+.1),P(s.cabin[0][0]+.25),v);for(let de of[-1,1])for(let ve of[s.uf+.42,s.uf+s.wb+.42])R(.26,.24,.02,de*(i.track/2),T(.2),P(ve),ae);let W=f(new It({color:1579035,roughness:.92})),fe=f(new It({color:m.rim,roughness:.32,metalness:.75,envMap:t})),ye=l(new Xn(i.wr,i.wr,.24,20).rotateZ(Math.PI/2)),Ie=l(new Xn(i.wr*.62,i.wr*.62,.25,12).rotateZ(Math.PI/2)),we=l(new Gt(.26,i.wr*1.15,.05)),ke=[];for(let de=0;de<4;de++){let ve=de<2,Te=de%2===0,ne=new Nt,ue=new Nt;ne.add(ue),r.add(ne);let _e=new et(ye,W),Ce=new et(Ie,fe);_e.castShadow=!0,ue.add(_e,Ce);for(let Se=0;Se<3;Se++){let ze=new et(we,fe);ze.rotation.x=Se/3*Math.PI,ue.add(ze)}ne.position.set((Te?-1:1)*i.track/2,i.wr-i.cgH,ve?-c:i.wb*i.front),ke.push({pivot:ne,spin:ue,front:ve,left:Te})}function dt(de){if(m=Ro[_[de%_.length]],!h){for(let ve of[x,v])ve.map&&ve.map.dispose();x.map=bb(s,m,Sb[i.id]||"1",i.maker),v.map=wb(m,m.pat),x.needsUpdate=!0,v.needsUpdate=!0,fe.color.set(m.rim)}}return dt(e),{root:r,body:o,wheels:ke,def:i,get livery(){return m},paint:dt,setLights(de,ve,Te){h||(L.emissiveIntensity=de,q.emissiveIntensity=ve,Y.visible=Te)},dispose(){r.removeFromParent();for(let de of a)de.dispose&&de.dispose();h||(x.map&&x.map.dispose(),v.map&&v.map.dispose())}}}function Tb(i,e,t,n){let s=_d.car(i.kind),r=!!n.ghost,o=new Nt,a=new Nt;o.add(a);let l=[],c=I=>(l.push(I),I),u=i.wb*(1-i.front),h=vu[i.id]||[0,1,2,3],d=Ro[h[e%h.length]],f=r?c(new Jt({color:12575999,transparent:!0,opacity:.3,depthWrite:!1})):null,p=r?f:c(new It({map:s.map,roughness:.5,metalness:.15,envMap:t,envMapIntensity:.7}));r||Eb(p,s.hue,d.base);let _=r?f:c(new It({map:s.map,roughness:.75,metalness:.1})),m=U0[i.kind];s.bodyG.boundingBox||s.bodyG.computeBoundingBox();let x=s.bodyG.boundingBox,v=Math.min(m.L/(x.max.z-x.min.z),m.W/(x.max.x-x.min.x)),b=-u-m.uf,y=c(s.bodyG.clone());y.translate(0,0,-x.max.z).scale(v,v,v).rotateY(Math.PI).translate(0,-i.cgH,b);let A=I=>{let z=s.wc[I];return new V(-z.x*v,z.y*v-i.cgH,b-(z.z-x.max.z)*v)},w=new et(y,p);w.castShadow=!0,a.add(w),y.computeBoundingBox();let g=y.boundingBox,S=r?f:c(new It({color:16774876,emissive:16773576,emissiveIntensity:.6,roughness:.2})),P=r?f:c(new It({color:5900810,emissive:16722458,emissiveIntensity:.5,roughness:.3})),T=c(new Gt(.26,.09,.03)),R=g.min.y+(g.max.y-g.min.y)*.42;for(let I of[-1,1]){let z=new et(T,S);z.position.set(I*(g.max.x-.32),R,g.min.z-.005),a.add(z);let B=new et(T,P);B.position.set(I*(g.max.x-.3),R+.06,g.max.z+.005),a.add(B)}let U=new Nt;a.add(U);let k=r?f:c(new It({color:16776168,emissive:16774352,emissiveIntensity:2.2})),L=c(new Xn(.07,.07,.03,10).rotateX(Math.PI/2));for(let I of[-.45,-.15,.15,.45]){let z=new et(L,k);z.position.set(I,R-.04,g.min.z-.03),U.add(z)}U.visible=!1;let q=[],Z=v;for(let I=0;I<4;I++){let z=I<2,B=I%2===0,H=new Nt,Y=new Nt;H.add(Y),o.add(H);let te=c(s.wheels[(z?"front":"back")+"-"+(B?"left":"right")].clone().scale(Z,Z,Z).rotateY(Math.PI)),ae=new et(te,_);ae.castShadow=!0,Y.add(ae),H.position.set((B?-1:1)*i.track/2,i.wr-i.cgH,z?-u:i.wb*i.front),Y.position.copy(A((z?"front":"back")+"-"+(B?"left":"right"))).sub(H.position),q.push({pivot:H,spin:Y,front:z,left:B})}return{root:o,body:a,wheels:q,def:i,get livery(){return d},paint(I){d=Ro[h[I%h.length]],r||p.userData.paint.value.set(d.base)},setLights(I,z,B){r||(S.emissiveIntensity=I,P.emissiveIntensity=z,U.visible=B)},dispose(){o.removeFromParent();for(let I of l)I.dispose&&I.dispose()}}}function Eb(i,e,t){let n=e==="g"?["g","r","b"]:["r","g","b"];i.userData.paint={value:new Oe(t)},i.onBeforeCompile=s=>{s.uniforms.uPaint=i.userData.paint,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uPaint;`).replace("#include <map_fragment>",`#include <map_fragment>
  float pk = smoothstep(${e==="g"?"0.03, 0.12":"0.16, 0.3"}, diffuseColor.${n[0]} - max(diffuseColor.${n[1]}, diffuseColor.${n[2]}));
  diffuseColor.rgb = mix(diffuseColor.rgb, uPaint * clamp(diffuseColor.${n[0]} / ${e==="g"?"0.42":"0.8"}, 0.6, 1.25), pk);`)},i.customProgramCacheKey=()=>"rs-paint-"+e}function B0(i){let e=null,t=null,n=!!i.get("muted",!1),s=()=>!1,r=null,o=null,a=!1,l={};function c(){if(e){e.state==="suspended"&&!s()&&e.resume().catch(()=>{});return}let g=window.AudioContext||window.webkitAudioContext;if(g)try{e=new g,t=e.createGain(),t.gain.value=n?0:.85,t.connect(e.destination)}catch{e=null}}addEventListener("pointerdown",c,!0),addEventListener("keydown",g=>{g.key!=="Escape"&&c()},!0);let u=(g,S)=>{if(!e||n||e.state!=="running")return!1;let P=e.currentTime;return S&&l[g]&&P-l[g]<S?!1:(l[g]=P,!0)};function h(){if(!r){let g=e.sampleRate*2;r=e.createBuffer(1,g,e.sampleRate);let S=r.getChannelData(0);for(let P=0;P<g;P++)S[P]=Math.random()*2-1}return r}function d(){let g=e.createBufferSource();return g.buffer=h(),g.loop=!0,g.start(0,Math.random()),g}function f(...g){for(let S=0;S<g.length-1;S++)g[S].connect(g[S+1]);return g[g.length-1]}function p(g,S,P=1){let T=e.createBiquadFilter();return T.type=g,T.frequency.value=S,T.Q.value=P,T}function _(g=0){let S=e.createGain();return S.gain.value=g,S}function m(g,S){let P=e.createOscillator();return P.type=g,P.frequency.value=S,P.start(),P}function x(){if(!(a||!e)){a=!0;try{let g=e.createWaveShaper(),S=new Float32Array(256);for(let ue=0;ue<256;ue++){let _e=ue/128-1;S[ue]=Math.tanh(_e*2.2)}g.curve=S;let P=p("lowpass",900,2.2),T=_(0),R=_(1),U=m("sawtooth",40),k=m("square",20),L=m("sawtooth",80),q=m("sine",7),Z=_(3),I=_(.5),z=_(.32),B=_(.14);f(q,Z),Z.connect(U.frequency),U.connect(I),k.connect(z),L.connect(B),I.connect(R),z.connect(R),B.connect(R),f(R,g,P,T,t);let H=f(d(),p("bandpass",400,1.2),_(0));H.connect(t);let Y=m("sine",3e3),te=_(0);f(Y,te,t);let ae=m("triangle",1e3),W=f(d(),p("bandpass",1700,6)),fe=_(0);ae.connect(fe),W.connect(fe),fe.connect(t);let ye=p("lowpass",1100,.7),Ie=_(0);f(d(),ye,Ie,t);let we=m("square",23),ke=_(0);f(we,ke),ke.connect(Ie.gain);let dt=_(0);f(d(),p("bandpass",2600,.6),dt,t);let de=_(0);f(d(),p("lowpass",700,1),de,t);let ve=p("bandpass",600,.4),Te=_(0);f(d(),ve,Te,t);let ne=_(0);f(d(),p("highpass",2600,.3),ne,t),o={o1:U,o2:k,o3:L,eLP:P,eG:T,intake:H,turbo:Y,turboG:te,squealO:ae,squealG:fe,crunchG:Ie,crunchLP:ye,crunchAMG:ke,hissG:dt,waterG:de,windF:ve,windG:Te,rainG:ne,lastThr:0,lastGear:1,boost:0}}catch{o=null}}}function v(g,S,P="sine",T=.1,R=0,U=0){try{let k=e.currentTime+R,L=e.createOscillator(),q=e.createGain();L.type=P,L.frequency.setValueAtTime(g,k),U&&L.frequency.exponentialRampToValueAtTime(U,k+S),q.gain.setValueAtTime(1e-4,k),q.gain.exponentialRampToValueAtTime(T,k+.01),q.gain.exponentialRampToValueAtTime(1e-4,k+S),L.connect(q),q.connect(t),L.start(k),L.stop(k+S+.03)}catch{}}function b(g,S,P,T,R="bandpass",U=0,k=1){try{let L=e.createBufferSource(),q=e.createBiquadFilter(),Z=e.createGain(),I=e.currentTime+U;L.buffer=h(),q.type=R,q.Q.value=k,q.frequency.setValueAtTime(P,I),q.frequency.exponentialRampToValueAtTime(T,I+g),Z.gain.setValueAtTime(S,I),Z.gain.exponentialRampToValueAtTime(1e-4,I+g),L.connect(q),q.connect(Z),Z.connect(t),L.start(I,Math.random()),L.stop(I+g+.02)}catch{}}let y=(g,S,P=.04)=>g.setTargetAtTime(S,e.currentTime,P);function A(g){if(!e||e.state!=="running"||(a||x(),!o))return;let S=g.on&&!n,P=g.rpm/g.red,T=Math.max(18,g.rpm/60*2);if(y(o.o1.frequency,T,.015),y(o.o2.frequency,T*.5,.015),y(o.o3.frequency,T*2.01,.015),y(o.eLP.frequency,380+2600*g.thr*(.4+P)+900*P,.03),y(o.eG.gain,S?.05+.08*g.thr+.05*P:0,.03),y(o.intake.gain,S?g.thr*P*.05:0,.05),g.turbo&&(y(o.turbo.frequency,2200+g.boost*3800,.08),y(o.turboG.gain,S?g.boost*.012:0,.06),o.lastThr>.6&&g.thr<.2&&g.boost>.5&&u("bov",.4)&&b(.35,.09,5e3,1800,"highpass",0,.7)),g.gear>o.lastGear&&u("shift",.1)&&(b(.06,.08,1800,300,"bandpass",0,1.5),o.eG.gain.setValueAtTime(.02,e.currentTime)),o.lastThr>.5&&g.thr<.1&&P>.6&&u("crackle",.15))for(let U=0;U<3;U++)b(.04,.06,900,200,"lowpass",U*.07+Math.random()*.04);o.lastThr=g.thr,o.lastGear=g.gear;let R=Math.min(1,g.speed/40);y(o.squealG.gain,S?Math.min(.09,g.tarmacSlide*.012):0,.05),y(o.squealO.frequency,950+Math.sin(e.currentTime*13)*60+g.tarmacSlide*20,.05),y(o.crunchG.gain,S?Math.min(.16,g.gravel*(.03+R*.09)):0,.05),y(o.crunchAMG.gain,S?Math.min(.08,g.gravel*.04):0,.05),y(o.crunchLP.frequency,700+R*1400,.1),y(o.hissG.gain,S?Math.min(.08,g.snow*(.015+R*.06)):0,.05),y(o.waterG.gain,S?Math.min(.2,g.water*(.05+R*.2)):0,.03),y(o.windG.gain,S?R*R*.06:0,.1),y(o.windF.frequency,400+R*900,.2),y(o.rainG.gain,g.rain&&!n?.03:0,.3)}return{sfx:{hit(g){if(!u("hit",.12))return;let S=Math.min(.5,.08+g*.05);v(90,.25,"sine",S,0,45),b(.25,S*.8,1400,200,"lowpass"),g>3&&b(.5,S*.4,4e3,1500,"bandpass",.02,2)},land(g){u("land",.2)&&(v(70,.2,"sine",Math.min(.35,g*.08),0,40),b(.15,Math.min(.2,g*.05),800,150,"lowpass"))},splash(){u("splash",.3)&&(b(.8,.3,2500,400,"bandpass",0,.6),b(.5,.2,600,150,"lowpass",.05))},beep(g){u("beep"+g,.2)&&v(g?880:440,g?.5:.18,"square",.06)},split(g){u("split",.3)&&(v(g?784:523,.12,"triangle",.07),v(g?1046:392,.2,"triangle",.07,.1))},finish(){u("finish")&&([523,659,784,1046].forEach((g,S)=>v(g,.3,"triangle",.08,S*.1)),v(1318,.6,"triangle",.06,.4))},medal(g){if(!u("medal"))return;([[523,659],[587,740,880],[659,830,988,1318]][Math.max(0,g-1)]||[440]).forEach((P,T)=>v(P,.35,"sine",.08,.5+T*.12))},unlock(){u("unlock")&&[392,523,659,784,1046].forEach((g,S)=>v(g,.25,"square",.04,S*.08))},click(){u("click",.04)&&v(700,.04,"square",.03)},reset(){u("reset",.3)&&v(300,.2,"sine",.06,0,600)}},unlock:c,engine:A,get ctx(){return e},get muted(){return n},setMuted(g){n=g,i.set("muted",g),t&&(t.gain.value=g?0:.85)},setBlocked(g){s=g},silence(){if(o&&e)for(let g of[o.eG,o.intake,o.turboG,o.squealG,o.crunchG,o.crunchAMG,o.hissG,o.waterG,o.windG,o.rainG])g.gain.setTargetAtTime(0,e.currentTime,.02)},suspend(){e&&e.state==="running"&&e.suspend().catch(()=>{})},resume(){e&&e.state==="suspended"&&e.resume().catch(()=>{})}}}function k0(i){let e=i.getContext("2d"),t=1,n=1,s=1,r=1,o=null;function a(p,_,m){s=m,t=Math.round(p*s),n=Math.round(_*s),i.width=t,i.height=n,r=Math.max(.62,Math.min(1.25,Math.min(p/900,_/560)))*s}function l(p){let _=Math.max(1,Math.floor(p.N/220)),m=[],x=1/0,v=-1/0,b=1/0,y=-1/0;for(let A=0;A<p.N;A+=_)m.push([p.x[A],p.z[A]]),x=Math.min(x,p.x[A]),v=Math.max(v,p.x[A]),b=Math.min(b,p.z[A]),y=Math.max(y,p.z[A]);p.loop||m.push([p.x[p.N-1],p.z[p.N-1]]),o={pts:m,x0:x,x1:v,z0:b,z1:y,loop:p.loop}}let c=(p,_=800,m=!0)=>`${m?"italic ":""}${_} ${Math.round(p*r)}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;function u(p,_,m,x,v=10,b=.55){e.fillStyle=`rgba(10,14,26,${b})`,e.beginPath(),e.roundRect(p,_,m,x,v*r),e.fill()}function h(p,_,m,x,v="#fff",b="left",y=800,A=!0){e.font=c(x,y,A),e.textAlign=b,e.textBaseline="alphabetic",e.fillStyle="rgba(0,0,0,0.45)",e.fillText(p,_+1.5*r,m+2*r),e.fillStyle=v,e.fillText(p,_,m)}function d(p,_,m,x){if(e.save(),e.translate(p,_),e.lineCap="round",e.lineJoin="round",e.strokeStyle="#fff",e.fillStyle="#fff",e.lineWidth=m*.16,x.crest){e.beginPath(),e.moveTo(-m*.6,m*.35),e.quadraticCurveTo(0,-m*.6,m*.6,m*.35),e.stroke(),x.jump&&(e.beginPath(),e.moveTo(0,-m*.75),e.lineTo(-m*.18,-m*.45),e.lineTo(m*.18,-m*.45),e.closePath(),e.fill()),e.restore();return}let v=x.dir==="left"?-1:1;e.scale(v,1);let b,y,A;if(e.beginPath(),e.moveTo(-m*.15,m*.6),x.sev==="hairpin")e.lineTo(-m*.15,-m*.1),e.arc(m*.12,-m*.1,m*.27,Math.PI,0,!1),e.lineTo(m*.39,m*.2),b=m*.39,y=m*.3,A=Math.PI/2;else if(x.sev==="square")e.lineTo(-m*.15,-m*.25),e.lineTo(m*.45,-m*.25),b=m*.55,y=-m*.25,A=0;else{let g=.35+(7-x.sev)/6*1.15,S=m*.85,P=-m*.15+S,T=m*.6-m*.25;e.lineTo(-m*.15,m*.35),e.arc(P,T,S,Math.PI,Math.PI+g,!1),b=P-Math.cos(g)*S,y=T-Math.sin(g)*S,A=g-Math.PI/2}e.stroke(),e.translate(b,y),e.rotate(A),e.beginPath(),e.moveTo(m*.2,0),e.lineTo(-m*.12,-m*.2),e.lineTo(-m*.12,m*.2),e.closePath(),e.fill(),e.restore()}function f(p){if(e.clearRect(0,0,t,n),!p.show)return;let _=14*r,m=p.topPad*s,x=200*r,v=p.delta!=null?74*r:56*r;if(u(_,_,x,v),h(_n(p.t),_+14*r,_+38*r,32,"#fff","left",900,!1),h(p.stageLabel,_+14*r,_+52*r+(p.delta!=null,0),11,"rgba(255,255,255,0.7)","left",700,!1),p.delta!=null){let T=p.delta<=0;h(If(p.delta),_+14*r,_+68*r,14,T?"#6ee68a":"#ff7a6a","left",900,!1),h("vs ghost",_+80*r,_+68*r,11,"rgba(255,255,255,0.6)","left",700,!1)}if(p.note){let T=Math.min(t-2*_-2*x*0,330*r),R=66*r,U=(t-T)/2,k=p.narrow?_+v+10*r:_;u(U,k,T,R,12,.62);let L=We(1-p.noteDist/160,0,1);e.fillStyle=p.note.sev==="hairpin"||p.note.sev===1||p.note.sev==="square"||(p.note.mods||[]).includes("caution")?"rgba(255,90,60,0.9)":"rgba(255,190,60,0.9)",e.beginPath(),e.roundRect(U,k,R,R,12*r),e.fill(),d(U+R/2,k+R/2,R*.62,p.note),h(p.note.text.toUpperCase(),U+R+12*r,k+30*r,17,"#fff","left",900),e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(U+R+12*r,k+42*r,T-R-26*r,5*r),e.fillStyle="#ffd25a",e.fillRect(U+R+12*r,k+42*r,(T-R-26*r)*L,5*r),h(p.noteDist>5?Math.round(p.noteDist/10)*10+" m":"now",U+R+12*r,k+60*r,11,"rgba(255,255,255,0.75)","left",700,!1),p.note2&&h("then "+p.note2.text.toLowerCase(),U+T-12*r,k+60*r,11,"rgba(255,255,255,0.75)","right",700,!1)}if(o&&!p.hideMap){let T=(p.narrow?96:128)*r,R=T*.8,U=t-_-T,k=m+_*.5;u(U,k,T,R,10,.45);let L=9*r,q=(T-L*2)/(o.x1-o.x0||1),Z=(R-L*2)/(o.z1-o.z0||1),I=Math.min(q,Z),z=U+(T-(o.x1-o.x0)*I)/2,B=k+(R-(o.z1-o.z0)*I)/2,H=(te,ae)=>[z+(te-o.x0)*I,B+(ae-o.z0)*I];e.lineJoin="round",e.lineCap="round",e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=5*r,e.beginPath(),o.pts.forEach(([te,ae],W)=>{let[fe,ye]=H(te,ae);W?e.lineTo(fe,ye):e.moveTo(fe,ye)}),o.loop&&e.closePath(),e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=2*r,e.stroke();let Y=(te,ae,W,fe)=>{let[ye,Ie]=H(te,ae);e.fillStyle="#0b0f1a",e.beginPath(),e.arc(ye,Ie,fe+1.5*r,0,7),e.fill(),e.fillStyle=W,e.beginPath(),e.arc(ye,Ie,fe,0,7),e.fill()};if(!o.loop){let te=o.pts[o.pts.length-1];Y(te[0],te[1],"#ff5a5a",3*r)}p.ghost&&Y(p.ghost[0],p.ghost[1],"#9fd4ff",3.5*r),p.car&&Y(p.car[0],p.car[1],"#ffd25a",4.5*r)}let b=n>t,y=58*r,A=p.touch?t/2:t-_-y-6*r,w=p.touch&&b?n-176*s-y:n-_-y-(p.touch?4*r:0);e.fillStyle="rgba(10,14,26,0.55)",e.beginPath(),e.arc(A,w,y,0,7),e.fill();let g=Math.PI*.75,S=Math.PI*2.25;e.lineWidth=7*r,e.lineCap="butt",e.strokeStyle="rgba(255,255,255,0.15)",e.beginPath(),e.arc(A,w,y-10*r,g,S),e.stroke();let P=We(p.rpmK,0,1);if(e.strokeStyle=P>.9?"#ff5a4a":P>.75?"#ffb84a":"#ffe08a",e.beginPath(),e.arc(A,w,y-10*r,g,g+(S-g)*P),e.stroke(),h(String(Math.round(p.speed)),A,w+8*r,30,"#fff","center",900,!1),h("km/h",A,w+24*r,10,"rgba(255,255,255,0.65)","center",700,!1),h(p.gear<0?"R":String(p.gear),A,w-20*r,15,"#ffd25a","center",900,!1),p.progress!=null){let T=Math.min(t*.5,420*r),R=p.touch?(t-T)/2:_,U=p.touch?w-y-16*r:n-_-8*r;e.fillStyle="rgba(10,14,26,0.5)",e.fillRect(R,U,T,6*r),e.fillStyle="#ffd25a",e.fillRect(R,U,T*We(p.progress,0,1),6*r);for(let k of p.splits||[])e.fillStyle="#fff",e.fillRect(R+T*k-r,U-2*r,2*r,10*r);p.ghostProgress!=null&&(e.fillStyle="#9fd4ff",e.fillRect(R+T*We(p.ghostProgress,0,1)-2*r,U-3*r,4*r,12*r)),p.lapText&&h(p.lapText,R,U-8*r,12,"#fff","left",800,!1)}if(p.countdown!=null){let T=p.countdown,R=46*r,U=12*r,k=3*R+2*U,L=(t-k)/2,q=n*.26;u(L-14*r,q-14*r,k+28*r,R+28*r,14,.6);for(let Z=0;Z<3;Z++){let I=T<=0?"go":Z<3-T+1?"red":"off";e.fillStyle=I==="go"?"#46e070":I==="red"?"#ff3b2f":"rgba(255,255,255,0.12)",e.beginPath(),e.arc(L+R/2+Z*(R+U),q+R/2,R/2,0,7),e.fill()}T<=0&&h("GO!",t/2,q+R+60*r,44,"#46e070","center",900)}if(p.split&&p.split.a>0){e.globalAlpha=p.split.a;let T=p.split.delta==null||p.split.delta<=0;h(p.split.title,t/2,n*.34,15,"rgba(255,255,255,0.85)","center",800),h(_n(p.split.t),t/2,n*.34+34*r,30,"#fff","center",900,!1),p.split.delta!=null&&h(If(p.split.delta),t/2,n*.34+58*r,20,T?"#6ee68a":"#ff7a6a","center",900,!1),e.globalAlpha=1}if(p.msg&&(e.globalAlpha=p.msg.a??1,h(p.msg.text,t/2,n*.44,p.msg.size||36,p.msg.color||"#fff","center",900),p.msg.sub&&h(p.msg.sub,t/2,n*.44+28*r,15,"rgba(255,255,255,0.85)","center",700,!1),e.globalAlpha=1),p.drops)for(let T of p.drops)e.fillStyle=`rgba(200,215,235,${T.a})`,e.beginPath(),e.ellipse(T.x*t,T.y*n,T.r*r,T.r*r*1.25,0,0,7),e.fill(),e.fillStyle=`rgba(255,255,255,${T.a*.8})`,e.beginPath(),e.arc(T.x*t-T.r*.3*r,T.y*n-T.r*.4*r,T.r*.3*r,0,7),e.fill()}return{resize:a,draw:f,setStage:l,get W(){return t},get H(){return n}}}function vd(i,e=900,t=0){let n=10+t,s=Math.ceil(i*e),r=new Float32Array(Math.min(s,i*120)*n),o=0;return{rate:i,stride:n,push(a,l,c){if(o>=s)return;if((o+1)*n>r.length){let h=new Float32Array(Math.min(s*n,r.length*2));h.set(r),r=h}let u=o*n;for(let h=0;h<9;h++)r[u+h]=a[h];if(r[u+9]=l,c)for(let h=0;h<t;h++)r[u+10+h]=c[h];o++},get n(){return o},get data(){return r},clear(){o=0},freeze(){return{rate:i,stride:n,n:o,data:r.slice(0,o*n)}}}}function Md(i,e,t){let n=Math.max(0,Math.min(i.n-1.001,e*i.rate)),s=Math.floor(n),r=n-s,o=s*i.stride,a=Math.min(i.n-1,s+1)*i.stride,l=i.data;t.x=l[o]+(l[a]-l[o])*r,t.y=l[o+1]+(l[a+1]-l[o+1])*r,t.z=l[o+2]+(l[a+2]-l[o+2])*r;let c=l[o+3],u=l[o+4],h=l[o+5],d=l[o+6],f=l[a+3],p=l[a+4],_=l[a+5],m=l[a+6];c*f+u*p+h*_+d*m<0&&(f=-f,p=-p,_=-_,m=-m),c+=(f-c)*r,u+=(p-u)*r,h+=(_-h)*r,d+=(m-d)*r;let x=Math.hypot(c,u,h,d)||1;return t.qx=c/x,t.qy=u/x,t.qz=h/x,t.qw=d/x,t.steer=l[o+7]+(l[a+7]-l[o+7])*r,t.speed=l[o+8]+(l[a+8]-l[o+8])*r,t.s=l[o+9]+(l[a+9]-l[o+9])*r,t.i=s,t}function Sd(i,e){let t=i.data,n=i.stride,s=0,r=i.n-1;if(r<1||e<=t[9])return 0;if(e>=t[r*n+9])return r/i.rate;for(;r-s>1;){let l=s+r>>1;t[l*n+9]<e?s=l:r=l}let o=t[s*n+9],a=t[r*n+9];return(s+(a>o?(e-o)/(a-o):0))/i.rate}var z0=i=>({steer:Math.round((i.steer||0)*127)/127,throttle:Math.round((i.throttle||0)*255)/255,brake:Math.round((i.brake||0)*255)/255,hb:i.hb?1:0});function H0(i=120*900){let e=[],t=null,n=0;return{push(s){if(n>=i)return;n++;let r=Math.round(s.steer*127),o=Math.round(s.throttle*255),a=Math.round(s.brake*255),l=s.hb?1:0;t&&t[1]===r&&t[2]===o&&t[3]===a&&t[4]===l&&t[0]<65535?t[0]++:(t=[1,r,o,a,l],e.push(t))},get n(){return n},get runs(){return e},clear(){e.length=0,t=null,n=0}}}function G0(i){let e=[];for(let[t,n,s,r,o]of i){let a={steer:n/127,throttle:s/255,brake:r/255,hb:o};for(let l=0;l<t;l++)e.push(a)}return e}function Ab(i){let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode.apply(null,i.subarray(t,t+32768));return btoa(e)}function Rb(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function bd(i){let e=i.rec,t=e.n,n=new ArrayBuffer(t*24),s=new DataView(n);for(let o=0;o<t;o++){let a=o*e.stride,l=o*24,c=e.data;s.setInt32(l,Math.round(c[a]*1e3),!0),s.setInt32(l+4,Math.round(c[a+1]*1e3),!0),s.setInt32(l+8,Math.round(c[a+2]*1e3),!0);for(let u=0;u<4;u++)s.setInt16(l+12+u*2,Math.round(c[a+3+u]*32767),!0);s.setInt8(l+20,Math.round(Math.max(-1,Math.min(1,c[a+7]/.8))*127)),s.setInt8(l+21,Math.round(Math.max(-127,Math.min(127,c[a+8]/.6)))),s.setUint16(l+22,Math.round(Math.max(0,c[a+9])*10),!0)}let r=null;return i.inputs&&i.inputs.length*5<6e4&&(r=i.inputs.map(o=>o.join(".")).join(",")),JSON.stringify({v:1,id:i.id,car:i.car,livery:i.livery,t:i.t,rate:e.rate,n:t,d:Ab(new Uint8Array(n)),inputs:r,weather:i.weather,assist:i.assist})}function wd(i){try{let e=JSON.parse(i);if(e.v!==1)return null;let t=Rb(e.d),n=new DataView(t.buffer),s=e.n,r=10,o=new Float32Array(s*r);for(let l=0;l<s;l++){let c=l*24,u=l*r;o[u]=n.getInt32(c,!0)/1e3,o[u+1]=n.getInt32(c+4,!0)/1e3,o[u+2]=n.getInt32(c+8,!0)/1e3;for(let h=0;h<4;h++)o[u+3+h]=n.getInt16(c+12+h*2,!0)/32767;o[u+7]=n.getInt8(c+20)/127*.8,o[u+8]=n.getInt8(c+21)*.6,o[u+9]=n.getUint16(c+22,!0)/10}let a=e.inputs?e.inputs.split(",").map(l=>l.split(".").map(Number)):null;return{id:e.id,car:e.car,livery:e.livery,t:e.t,weather:e.weather,assist:e.assist,inputs:a,rec:{rate:e.rate,stride:r,n:s,data:o}}}catch{return null}}function V0(i){return{load(e){let t=i.get("ghost:"+e,null);if(!t)return null;let n=wd(t);return n&&this.touch(e),n},save(e){let t=i.get("ghosts",[]).filter(n=>n.id!==e.id);for(t.push({id:e.id,t:e.t,at:Date.now()}),t.sort((n,s)=>s.at-n.at);t.length>12;){let n=t.pop();i.del("ghost:"+n.id)}i.set("ghost:"+e.id,bd(e)),i.set("ghosts",t)},touch(e){let t=i.get("ghosts",[]),n=t.find(s=>s.id===e);n&&(n.at=Date.now(),i.set("ghosts",t))},list(){return i.get("ghosts",[])}}}var Td="rally-sprint",bs=window.SL,Ne=i=>document.querySelector(i),Tu=new URLSearchParams(location.search),Cb=Tu.has("debug"),cn={get(i,e){try{let t=localStorage.getItem(Td+":"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem(Td+":"+i,JSON.stringify(e))}catch{}},del(i){try{localStorage.removeItem(Td+":"+i)}catch{}}},W0=Ne("#live"),X0=0,Fo=i=>{clearTimeout(X0),W0.textContent="",X0=setTimeout(()=>{W0.textContent=i},60)},Ib=matchMedia("(prefers-reduced-motion: reduce)").matches,Uu=matchMedia("(pointer: coarse)").matches,nl=Ne("#cv"),Mn;try{Mn=new ou({canvas:nl,antialias:!(Uu&&devicePixelRatio>=2),powerPreference:"high-performance"})}catch{throw Ne("#nogl").hidden=!1,Ne("#title").hidden=!0,bs&&bs.ready&&bs.ready(),new Error("WebGL is not available")}Mn.outputColorSpace=Ft;Mn.toneMapping=Ta;Mn.shadowMap.enabled=!0;Mn.shadowMap.type=mr;Mn.info.autoReset=!1;var ci=new nr,vt=new nn(60,1,.1,7e3),$i=P0(Mn,ci),Ou=L0(ci),Ii=N0(ci),Ar=D0(ci),li=B0(cn),Nn=li.sfx,Fd=k0(Ne("#hud")),Qa=V0(cn),Hs=new hr(16773334,0,170,.62,.5,1.15);Hs.castShadow=!1;ci.add(Hs,Hs.target);var bu=new fr(13161727,0,18,1.6);ci.add(bu);var Pb=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.6)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new us(i)})(),Co=new et(new pi(1,1).rotateX(-Math.PI/2),new Jt({map:Pb,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Co.renderOrder=1;ci.add(Co);var Eu=[{pr:2,shadow:2048,shadows:!0,parts:1,trees:1,precip:1},{pr:1.5,shadow:1024,shadows:!0,parts:.8,trees:.85,precip:.8},{pr:1,shadow:1024,shadows:!0,parts:.55,trees:.7,precip:.6},{pr:.75,shadow:512,shadows:!1,parts:.35,trees:.45,precip:.4}],Ci=Tu.has("q")?We(Number(Tu.get("q"))|0,0,3):Uu?1:0,q0=Tu.has("q"),el=1;function Au(){let i=Eu[Ci];el=Math.min(devicePixelRatio||1,i.pr),Mn.setPixelRatio(el),$i.sun.castShadow=i.shadows,$i.sun.shadow.mapSize.x!==i.shadow&&($i.sun.shadow.mapSize.set(i.shadow,i.shadow),$i.sun.shadow.map&&($i.sun.shadow.map.dispose(),$i.sun.shadow.map=null)),Ii.setLimit(Math.round(1600*i.parts)),tt&&(tt.track.setDensity(i.trees),Ou.set(tt.weather,i.precip)),tg()}function tg(){let i=innerWidth,e=innerHeight;Mn.setSize(i,e,!1),vt.aspect=i/e,vt.updateProjectionMatrix(),Fd.resize(i,e,Math.min(devicePixelRatio||1,2)),Ii.setScale(e*el*.5/Math.tan(vt.fov*Math.PI/360))}addEventListener("resize",()=>{tg(),No||Nu()});var Me={mode:["trial","rally","daily"].includes(cn.get("mode","trial"))?cn.get("mode","trial"):"trial",sel:We(cn.get("sel",0)|0,0,Ri.length),seed:cn.get("seed",1)|0||1,wx:cn.get("wx",{}),car:cn.get("car","wren"),liv:cn.get("liv",{}),best:cn.get("best",{}),settings:Object.assign({steer:"buttons",assist:1,ghost:1,cam:0},cn.get("settings",{})),rally:cn.get("rally",null),rallySeed:cn.get("rallySeed",1)|0||1,rallyBest:cn.get("rallyBest",{})};function Kn(){for(let i of["mode","sel","seed","wx","car","liv","best","settings","rally","rallySeed","rallyBest"])cn.set(i,Me[i])}var Rr=[1.08,1.18,1.32],Ru=["","bronze","silver","gold"];function Y0(i,e){return i<=e*Rr[0]?3:i<=e*Rr[1]?2:i<=e*Rr[2]?1:0}function Cr(){let i=0;for(let e of Object.values(Me.best))i+=e.medal||0;for(let e of Object.values(Me.rallyBest))i+=e.medal||0;return i}var ng=i=>Cr()>=i.unlock;ng(vs(Me.car))||(Me.car="wren");function ig(i){let e=["mountain","forest","coast","snow"],t=cu("rally"+i),n=t%4,s=[];for(let r=0;r<4;r++){let o=e[(r+n)%4],a=Ga(o),l=a[(t>>>r*3+2)%a.length],c=Ha(i*10+r+1e3,{biome:o,loop:!1,weather:l});c.length=1700+(t>>>r*5)%600,c.id=`r-${i}-${r}`,c.name=`${Os[o].name} \xB7 SS${r+1}`,s.push(c)}return s}function Ir(){if(Me.mode==="daily")return uu(Pf());if(Me.mode==="rally"){let i=Me.rally&&Me.rally.seed===Me.rallySeed?Me.rally:null;return ig(Me.rallySeed)[i?Math.min(3,i.idx):0]}return Me.sel<Ri.length?Ri[Me.sel]:Ha(Me.seed)}function Uo(i){if(Me.mode!=="trial")return i.weather;let e=Me.wx[i.id];return Ga(i.biome).includes(e)?e:i.weather}var sg=(i,e)=>i.id+":"+e,tt=null,oi=null,Ad="",un=null,Rd="",Dn={car:null,def:null};function Bu(i,e){let t=i.id+":"+e;if(tt&&tt.key===t)return tt;tt&&(tt.track.dispose(),tt.mtn.dispose());let n=Va(i);n.wet=e==="rain";let s=Yi(n,n.startS+20),r=$i.apply(e,Math.atan2(s.tx,-s.tz)+(e==="clear"?.25:0)),o=$a[e],a=g0(n,{weather:e,envMap:r,density:1,night:e==="night"});a.setDensity(Eu[Ci].trees);let l=x0(n,o.mtn,i.biome==="snow"?.3:.62);return ci.add(a.group,l.group),Ou.set(e,Eu[Ci].precip),Ii.setLight(o.light,e==="night"?8425648:16777215),Fd.setStage(n),Ar.clear(),Ii.clear(),tt={spec:i,weather:e,st:n,track:a,mtn:l,key:t,envMap:r,tv:Nb(n),pars:{}},Ad="",Rd="",tt}function rg(i){return tt.pars[i.id]||(tt.pars[i.id]=Ff(tt.st,i,tt.weather)),tt.pars[i.id]}function Lo(){let i=vs(Me.car),e=Me.liv[i.id]|0,t=i.id+":"+(tt?tt.key:"");if(oi&&Ad===t){oi.liv!==e&&(oi.paint(e),oi.liv=e);return}oi&&oi.dispose(),oi=yd(i,e,tt?tt.envMap:null),oi.liv=e,Ad=t,ci.add(oi.root),(!Dn.car||Dn.def!==i)&&(Dn.car=hu(i),Dn.def=i),To(Dn.car,tt.weather,Me.settings.assist?.5:0);let n=tt.weather==="night"||tt.weather==="fog";oi.setLights(n?3:tt.weather==="rain"?1.4:.5,.6,tt.weather==="night")}function Lb(i){let e=i+":"+(tt?tt.key:"");un&&Rd===e||(un&&un.dispose(),un=yd(vs(i),0,null,{ghost:!0}),Rd=e,un.root.visible=!1,ci.add(un.root))}function Nb(i){let e=[],n=i.loop?i.L:i.N*Je-40,s=0;for(let r=30;r<n;r+=85){let o=Yi(i,r),a=o.i,l=i.k[Math.min(i.N-1,a+20)];s=Math.abs(l)>.004?l>0?0:1:1-s;let c=s?1:-1,u=i.lim[a*2+s]+3.5,h=o.x+-o.tz*c*u,d=o.z+o.tx*c*u,f={};Zn(i,h- -o.tz*c*2,d-o.tx*c*2,a,f),e.push({s:r,x:h,y:Math.max(f.h,o.y)+2.6+r%3,z:d})}return e}var be="title",ja=0,Re=null;function Db(){let i=Ir(),e=Uo(i);Bu(i,e),Lo();let t=tt.st,n=vs(Me.car),s=Dn.car;To(s,e,Me.settings.assist?.5:0),Xa(s,t);let r=sg(i,e),o=Me.best[r],a=Me.settings.ghost?Qa.load(r):null;a&&Lb(a.car),Re={spec:i,weather:e,st:t,key:r,def:n,car:s,best:o,ghost:a,t:0,steps:0,countdown:3.2,splitHit:[],splitT:[],finishT:0,resets:0,hits:0,rec:vd(30,900,4),grec:vd(10,900),log:H0(),prevP:[...s.p],prevQ:[...s.q],alpha:0,acc:0,noteIdx:0,splitMsg:null,msg:null,air:0,wasWater:!1,doneT:0,maxSpeed:0,bot:null,par:rg(n)};for(let l of s.wheels)l.contact=!0;Ar.clear(),Ii.clear(),ht.intro=0,ht.init=!1}function Gs(){Db(),be="countdown",Ji(),Fo(`${Re.spec.name}. ${qi[Re.weather].name}. ${Re.st.loop?Re.st.laps+" laps. ":""}Three, two, one.`),Od(),il(),nl.focus({preventScroll:!0})}var Qt={up:0,down:0,left:0,right:0,hb:0},og={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"},Ki={left:0,right:0,gas:0,brake:0,hb:0},Gn={steer:0,thr:0,brk:0,hb:0,active:!1,prev:[]},Ln={on:!1,steer:0,center:null,last:0},Ka=0,Cu=null;function Fb(){Gn.active=!1;let i=navigator.getGamepads?navigator.getGamepads():[];for(let e of i){if(!e||!e.connected)continue;let t=a=>e.buttons[a]?e.buttons[a].value||(e.buttons[a].pressed?1:0):0,n=e.axes[0]||0;n=Math.abs(n)<.12?0:Math.sign(n)*((Math.abs(n)-.12)/.88)**1.3;let s=t(15)-t(14);Gn.steer=n||s,Gn.thr=t(7),Gn.brk=t(6),Gn.hb=t(0)>.5?1:0,Gn.active=!0;let r=e.buttons.map(a=>a&&a.pressed),o=a=>r[a]&&!Gn.prev[a];o(3)&&tl(),o(1)&&be==="race"&&zu(),o(9)&&(be==="race"||be==="countdown"?Oo():be==="paused"?Vs():be==="title"&&Gs()),o(0)&&be==="title"&&Gs(),Gn.prev=r;break}}function Ub(i){if(Cu)return Cu;let e=(Qt.right||Ki.right?1:0)-(Qt.left||Ki.left?1:0),t=e===0?7:Math.sign(e)!==Math.sign(Ka)&&Ka!==0?9:3.6;Ka+=We(e-Ka,-t*i,t*i);let n=Ka;return Gn.active&&Gn.steer&&(n=Gn.steer),Ln.on&&Ln.last&&!e&&(n=Ln.steer),{steer:We(n,-1,1),throttle:Math.max(Qt.up,Ki.gas,Gn.thr),brake:Math.max(Qt.down,Ki.brake,Gn.brk),hb:Qt.hb||Ki.hb||Gn.hb?1:0}}function Z0(i){if(i.beta==null||i.gamma==null)return;let e=i.beta*Math.PI/180,t=i.gamma*Math.PI/180,n=-Math.cos(e)*Math.sin(t),s=Math.sin(e),r=((screen.orientation&&screen.orientation.angle)??window.orientation??0)*Math.PI/180,a=-(n*Math.cos(r)-s*Math.sin(r));Ln.center===null&&(Ln.center=a),a-=Ln.center,Ln.steer=We(Math.abs(a)<.03?0:(a-Math.sign(a)*.03)/.42,-1,1),Ln.last=performance.now()}async function Ob(i){let e=Ne("#tiltNote");if(!i){Ln.on=!1,removeEventListener("deviceorientation",Z0),document.body.classList.remove("tilt"),e.hidden=!0;return}let t=n=>{Me.settings.steer="buttons",Kn(),sl(),Ln.on=!1,document.body.classList.remove("tilt"),e.textContent=n,e.hidden=!1};try{let n=window.DeviceOrientationEvent;if(!n){t("This device has no tilt sensor, so the arrow buttons stay.");return}if(typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted"){t("Tilt steering was not allowed, so the arrow buttons stay.");return}Ln.on=!0,Ln.center=null,Ln.last=0,addEventListener("deviceorientation",Z0),document.body.classList.add("tilt"),e.textContent="Hold the device the way you like to steer from; that becomes straight ahead.",e.hidden=!1,setTimeout(()=>{Ln.on&&!Ln.last&&t("No tilt readings arrived, so the arrow buttons are back.")},1800)}catch{t("Tilt steering is not available here, so the arrow buttons stay.")}}function Bb(i){let e=Re,t=e.car,n=e.st;if(e.prevP[0]=t.p[0],e.prevP[1]=t.p[1],e.prevP[2]=t.p[2],e.prevQ[0]=t.q[0],e.prevQ[1]=t.q[1],e.prevQ[2]=t.q[2],e.prevQ[3]=t.q[3],be==="countdown"){Bs(t,n,{steer:0,throttle:i.throttle,brake:1,hb:1,hold:1});return}if(be==="done"||be==="results"){e.bot||(e.bot=pu(n,t,e.weather,{pace:.3}));let o=e.bot.input(t);Bs(t,n,{steer:o.steer,throttle:t.fwdSpeed<6?.25:0,brake:t.fwdSpeed>8?.7:0,hb:0});return}let s=z0(i);e.log.push(s);let r=t.s;Bs(t,n,s),e.steps++,e.t=e.steps*vn,e.maxSpeed=Math.max(e.maxSpeed,t.speed),e.steps%(120/30)===0&&e.rec.push(du(t),t.s,[t.wheels[0].slide,t.wheels[1].slide,t.wheels[2].slide,t.wheels[3].slide]),e.steps%(120/10)===0&&e.grec.push(du(t),t.s),n.splits.forEach((o,a)=>{if(e.splitHit[a]||t.s<o||r>=o)return;e.splitHit[a]=!0;let l=e.t-vn*(t.s-o)/Math.max(1e-6,t.s-r);e.splitT[a]=l;let c=null;e.best&&e.best.splits&&e.best.splits[a]!=null?c=e.best.splits[a]:e.ghost&&(c=Sd(e.ghost.rec,o)),e.splitMsg={title:n.loop&&(a+1)%2===0?`LAP ${(a+1)/2}`:`SPLIT ${a+1}`,t:l,delta:c!=null?l-c:null,a:3.2},Nn.split(c==null||l<=c)}),t.s>=n.finishS&&r<n.finishS&&(e.finishT=e.t-vn*(t.s-n.finishS)/Math.max(1e-6,t.s-r),kb())}function kb(){let i=Re;be="done",i.doneT=0,i.grec.push(du(i.car),i.car.s),Nn.finish(),i.msg={text:"FINISH",sub:_n(i.finishT),color:"#ffd25a",a:1};let e=i.finishT,t=i.par,n=Y0(e,t),s=Me.best[i.key],r=!s||e<s.t,o=Cr();if(r){Me.best[i.key]={t:+e.toFixed(3),car:i.def.id,medal:Math.max(n,s&&s.medal||0),splits:i.splitT.map(a=>+a.toFixed(3))};try{Qa.save({id:i.key,car:i.def.id,livery:Me.liv[i.def.id]|0,t:e,rec:i.grec.freeze(),inputs:i.log.runs.map(a=>a.slice()),weather:i.weather,assist:Me.settings.assist?.5:0})}catch{}}else n>(s.medal||0)&&(Me.best[i.key].medal=n);if(i.result={t:e,par:t,medal:n,isBest:r,prev:s,ptsBefore:o},Me.mode==="rally"){let a=Me.rally&&Me.rally.seed===Me.rallySeed?Me.rally:{seed:Me.rallySeed,idx:0,times:[],pars:[]};if(a.times[a.idx]=+e.toFixed(3),a.pars[a.idx]=+t.toFixed(3),a.idx++,Me.rally=a,a.idx>=4){let l=a.times.reduce((d,f)=>d+f,0),c=a.pars.reduce((d,f)=>d+f,0),u=Y0(l,c),h=Me.rallyBest[a.seed];(!h||l<h.t)&&(Me.rallyBest[a.seed]={t:+l.toFixed(3),medal:Math.max(u,h?h.medal:0)}),i.rallyDone={total:l,parT:c,medal:u}}}Me.mode==="daily"&&(i.daily=!0),i.ptsAfter=Cr(),Kn(),i.replay=i.rec.freeze(),Fo(`Finished in ${_n(e)}.${n?" "+Ru[n]+" medal.":""}${r&&s?" New best time.":""}`)}function ag(){let i=Re,e=i.result;be="results";let t=Me.mode==="rally"&&Me.rally;Ne("#resTitle").textContent=i.rallyDone?"Rally complete":t?`Stage ${t.idx} of 4 complete`:Me.mode==="daily"?"Daily stage complete":"Stage complete";let n=i.rallyDone?i.rallyDone.total:e.t,s=i.rallyDone?i.rallyDone.medal:e.medal;Ne("#resTime").textContent=_n(n);let r=Ne("#resMedal");r.className="medal "+(Ru[s]||"none"),r.textContent=s?["","B","S","G"][s]:"\u2013",r.setAttribute("aria-label",s?Ru[s]+" medal":"no medal"),Ne("#resBest").textContent=i.rallyDone?`Stage times: ${Me.rally.times.map(h=>_n(h)).join(" \xB7 ")}`:e.isBest?e.prev?`New best! ${(e.prev.t-e.t).toFixed(2)} s quicker`:"First time set on this stage":`Best ${_n(e.prev.t)} (+${(e.t-e.prev.t).toFixed(2)})`,Ne("#resBest").classList.toggle("new",!!e.isBest);let o=i.rallyDone?i.rallyDone.parT:e.par;Ne("#resTargets").innerHTML=[["gold","#ffcf3f",0],["silver","#d0d6de",1],["bronze","#d98a4a",2]].map(([h,d,f])=>`<span><i style="background:${d}"></i>${_n(o*Rr[f],1)}</span>`).join("");let a=[["Top speed",Math.round(i.maxSpeed*3.6)+" km/h"],["Resets",String(i.resets)]];i.splitT.forEach((h,d)=>a.push([i.st.loop&&(d+1)%2===0?`Lap ${(d+1)/2}`:`Split ${d+1}`,_n(h)])),t&&a.push(["Rally total",_n(Me.rally.times.reduce((h,d)=>h+d,0))]),Ne("#resStats").innerHTML=a.map(([h,d])=>`<div><span>${h}</span><b>${d}</b></div>`).join("");let l=wr.filter(h=>h.unlock>e.ptsBefore&&h.unlock<=i.ptsAfter),c=Ne("#unlock");c.hidden=!l.length,l.length&&(c.textContent=`New car unlocked: ${l.map(h=>h.maker+" "+h.name).join(", ")}!`,Nn.unlock());let u=Ne("#resNext");t&&!i.rallyDone?(u.firstChild.textContent="Next stage",Ne("#resRetry").hidden=!0):i.rallyDone?(u.firstChild.textContent="New rally",Ne("#resRetry").hidden=!0):(u.firstChild.textContent="Retry",Ne("#resRetry").hidden=!0),s&&Nn.medal(s),Ji(),u.focus({preventScroll:!0})}var ht={mode:Me.settings.cam|0,dir:new V(0,0,-1),init:!1,intro:0,shake:0,tv:-1,replayChase:!1,y:0},St=new V,Yt=new dn,Zt=new V,Ss=new V,Iu=new V,$0=new dn;function tl(){if(be==="replay"){ht.replayChase=!ht.replayChase;return}ht.mode=(ht.mode+1)%3,Me.settings.cam=ht.mode,Kn(),Fo(["Chase camera","Far chase camera","Bumper camera"][ht.mode])}function Ud(i,e,t){let n={};return Zn(tt.st,i,e,t,n),n.h}function zb(i){let e=Dn.car,t=Dn.def,n=vt.aspect<.8,s=60,r=Iu;if(be==="title"||be==="garage"||be==="paused"&&$n==="title"){let o=innerHeight<521,a=n?11.5:o?9:8.4,l=n?60:50,c=.55,u=n?.29:o?.3:.34,h=Math.sin(ja*.11)*.7+.35;Zt.set(0,0,-1).applyQuaternion(Yt),Zt.y=0,Zt.normalize();let d=Zt.x*Math.cos(h)-Zt.z*Math.sin(h),f=Zt.x*Math.sin(h)+Zt.z*Math.cos(h);vt.position.set(St.x+d*a,St.y+c,St.z+f*a);let p=Ud(vt.position.x,vt.position.z,e.si);vt.position.y<p+.9&&(vt.position.y=p+.9);let _=Math.atan((.5-u)*2*Math.tan(l*Math.PI/360)),m=Math.atan((vt.position.y-St.y)/a);r.set(St.x,vt.position.y-a*Math.tan(_+m),St.z),s=l}else if(be==="replay"){let o=jt.pose.s,a=tt.tv,l=tt.st.L;if(ht.replayChase)return K0(i,n),J0(i,62,Iu);let c=tt.st.loop?(o%l+l)%l:o,u=-1;for(let f=0;f<a.length;f++)if(a[f].s>=c-28){u=f;break}u<0&&(u=a.length-1);let h=a[u];vt.position.set(h.x,h.y,h.z),r.set(St.x,St.y+.3,St.z);let d=vt.position.distanceTo(St);s=We(2*Math.atan(5.5/d)*180/Math.PI,10,58)}else if(ht.mode===2&&be!=="results")Zt.set(0,-t.cgH+.72,-t.len/2+.2).applyQuaternion(Yt).add(St),vt.position.copy(Zt),Ss.set(0,-.04,-1).applyQuaternion(Yt),r.copy(Zt).add(Ss),s=72+Math.min(8,e.speed*.12),ht.init=!1;else if(K0(i,n),s=(n?70:58)+Math.min(10,e.speed*.16),be==="countdown"&&ht.intro<1){ht.intro=Math.min(1,ht.intro+i/2.6);let o=1-(1-ht.intro)**3,a=(1-o)*2.4,l=6+(1-o)*2;Zt.set(Math.sin(a)*l,1.2+o*.9,Math.cos(a)*l).applyQuaternion(Yt).add(St),vt.position.lerp(Zt,1-o)}J0(i,s,r)}function K0(i,e){let t=Dn.car;Zt.set(0,0,-1).applyQuaternion(Yt),Zt.y=0,Zt.normalize(),Ss.set(t.v[0],0,t.v[2]);let n=Ss.length(),s=Iu.copy(Zt);n>3&&t.fwdSpeed>0&&s.lerp(Ss.normalize(),We(n/25,0,1)*.55).normalize(),ht.init||(ht.dir.copy(s),ht.y=St.y,ht.init=!0),ht.dir.lerp(s,1-Math.exp(-3.4*i)).normalize();let r=ht.mode===1,o=(r?8.6:5.9)*(e?1.25:1)+Math.min(1.5,n*.02),a=r?3:2;ht.y=Af(ht.y,St.y,t.air>.1?3:9,i),vt.position.set(St.x-ht.dir.x*o,ht.y+a,St.z-ht.dir.z*o);let l=Ud(vt.position.x,vt.position.z,t.si);vt.position.y<l+.9&&(vt.position.y=l+.9),Iu.set(St.x+ht.dir.x*3.5,ht.y+.95,St.z+ht.dir.z*3.5)}function J0(i,e,t){ht.shake>0&&!Ib&&(vt.position.x+=(Math.random()-.5)*ht.shake*.3,vt.position.y+=(Math.random()-.5)*ht.shake*.2),ht.shake=Math.max(0,ht.shake-i*3),vt.lookAt(t),Math.abs(vt.fov-e)>.05&&(vt.fov=Af(vt.fov,e,4,i),vt.updateProjectionMatrix(),Ii.setScale(innerHeight*el*.5/Math.tan(vt.fov*Math.PI/360))),vt.updateMatrixWorld()}var ai={},jt={t:0,pose:{},rec:null,speed:1},zs=[];function Pu(i){ja+=i,$i.tick(ja);let e=Dn.car;if(!e||!tt)return;let t={steer:0,throttle:0,brake:0,hb:0};if(be==="countdown"||be==="race"||be==="done"||be==="results"){t=Ub(i),Pd&&be==="race"&&(Re.botDrv||(Re.botDrv=pu(Re.st,e,Re.weather)),t=Re.botDrv.input(e)),Re.acc+=i;let u=0;for(;Re.acc>=vn&&u<10;)Bb(t),Re.acc-=vn,u++,be==="done"&&Re.doneT;if(u>=10&&(Re.acc=0),Re.alpha=Re.acc/vn,be==="countdown"){let d=Math.ceil(Re.countdown-.2);Re.countdown-=i;let f=Math.ceil(Re.countdown-.2);f!==d&&f>=1&&f<=3&&Nn.beep(!1),Re.countdown<=.2&&(be="race",Nn.beep(!0),Re.go=1.2,Fo("Go!"),Xa(e,Re.st),Re.prevP=[...e.p],Re.prevQ=[...e.q],Re.acc=0)}if(Re.go>0&&(Re.go-=i),be==="done"&&(Re.doneT+=i,Re.doneT>1.6&&ag()),be==="race"){e.upT>2.5&&zu(),Re.splitMsg&&(Re.splitMsg.a=Math.min(1,Re.splitMsg.a-i*.45)),e.hit>2.5&&(Nn.hit(e.hit),ht.shake=Math.min(1,ht.shake+e.hit*.08),Re.hits++);let d=e.air;Re.air>.35&&d===0&&Nn.land(Re.air*4),Re.air=d}let h=Re.alpha;St.set(Re.prevP[0]+(e.p[0]-Re.prevP[0])*h,Re.prevP[1]+(e.p[1]-Re.prevP[1])*h,Re.prevP[2]+(e.p[2]-Re.prevP[2])*h),$0.set(Re.prevQ[0],Re.prevQ[1],Re.prevQ[2],Re.prevQ[3]),Yt.set(e.q[0],e.q[1],e.q[2],e.q[3]),Yt.slerpQuaternions($0,Yt,h)}else if(be==="replay"){jt.t+=i*jt.speed;let u=jt.rec;jt.t>u.n/u.rate+1.5&&(jt.t=0),Md(u,jt.t,jt.pose),St.set(jt.pose.x,jt.pose.y,jt.pose.z),Yt.set(jt.pose.qx,jt.pose.qy,jt.pose.qz,jt.pose.qw)}else St.set(e.p[0],e.p[1],e.p[2]),Yt.set(e.q[0],e.q[1],e.q[2],e.q[3]);if(Hb(oi,St,Yt,e,be==="replay"?jt.pose:null),un){let u=Re&&Re.ghost&&(be==="race"||be==="countdown"||be==="done")?Re.ghost:null;if(un.root.visible=!!u&&Re.t<u.t+1.5&&be!=="countdown",un.root.visible){Md(u.rec,Re.t,ai),un.root.position.set(ai.x,ai.y,ai.z),un.root.quaternion.set(ai.qx,ai.qy,ai.qz,ai.qw);for(let d of un.wheels)d.spin.rotation.x-=ai.speed*i/un.def.wr,d.front&&(d.pivot.rotation.y=-ai.steer);let h=un.root.position.distanceTo(St);un.root.traverse(d=>{d.material&&d.material.opacity!==void 0&&(d.material.opacity=We((h-2)/10,.08,.3))})}}let n=be==="race"||be==="done"||be==="countdown",s=0,r=0,o=0,a=0;if(n||be==="results"){let u=Eu[Ci].parts,h=Re.weather==="rain";e.wheels.forEach((f,p)=>{if(!f.contact){Ar.break(p);return}let _=f.slide;Ii.wheel(f,e.v,f.surf,_,e.speed,i,h&&f.surf===yn,u);let m=f.surf===yn?_>3:f.surf===pn||f.surf===qt||f.surf===si?_>1.5||e.speed>3&&f.surf===pn:_>2;Ar.add(p,f,m?We(_/8,.35,1):0,f.surf),f.surf===yn?s+=Math.max(0,_-2):f.surf===qt||f.surf===Fs||f.surf===si?r+=.25+_*.05:f.surf===pn||f.surf===Us?o+=.25+_*.04:f.surf===Ai&&(a+=.25)});let d=a>0;if(d&&!Re.wasWater&&e.speed>6){Nn.splash();for(let f of e.wheels)Ii.burst(f.cx,f.cy,f.cz,14,15266559,6+e.speed*.2,.4)}Re.wasWater=d}Ii.update(i),Ar.flush(),li.engine({rpm:e.rpm,red:e.def.red,thr:e.throttle,gear:e.gear,boost:e.boost,turbo:e.def.turbo,speed:e.speed,tarmacSlide:s,gravel:r,snow:o,water:a,rain:tt.weather==="rain"&&be!=="title",on:n||be==="results"});let l=tt.weather==="night",c=tt.weather==="fog"||tt.weather==="rain"||tt.weather==="snow";if(oi){let u=n&&e.brake>.1||be==="countdown";oi.setLights(l?3.2:c?1.6:.5,u?2.6:l?.9:.5,l)}Hs.intensity=l?90:c?22:0,bu.intensity=l?14:tt.weather==="fog"?4:0,bu.intensity&&bu.position.copy(vt.position).lerp(St,.35).add(Ss.set(0,1.5,0)),Hs.intensity&&(Zt.set(0,.1-e.def.cgH+.65,-e.def.len/2).applyQuaternion(Yt).add(St),Hs.position.copy(Zt),Ss.set(0,-.12,-1).applyQuaternion(Yt).multiplyScalar(30).add(Zt),Hs.target.position.copy(Ss),Hs.target.updateMatrixWorld());{let u=Ud(St.x,St.z,e.si);Co.position.set(St.x,u+.03,St.z);let h=Math.atan2(-2*(Yt.x*Yt.z+Yt.w*Yt.y),1-2*(Yt.y*Yt.y+Yt.x*Yt.x));Co.rotation.y=h,Co.scale.set(e.def.wid*1.5,1,e.def.len*1.25),Co.material.opacity=We(1-(St.y-u-e.def.cgH)*.6,0,1)*(l?.9:.7)}if(tt.track.update(ja,Re?Re.car.s:-999),zb(i),$i.follow(St,vt.position,46),Zt.set(e.v[0],e.v[1],e.v[2]),Ou.update(ja,vt.position,be==="replay"?Ss.set(0,0,0):Zt,innerHeight*el),tt.weather==="rain"&&ht.mode===2&&n){Math.random()<i*6&&zs.length<24&&zs.push({x:Math.random(),y:Math.random()*.8,r:3+Math.random()*6,a:.5});for(let u=zs.length-1;u>=0;u--){let h=zs[u];h.a-=i*(.12+e.speed*.01),h.y+=i*e.speed*.004,h.a<=0&&zs.splice(u,1)}}else zs.length=0}function Hb(i,e,t,n,s){if(i){i.root.position.copy(e),i.root.quaternion.copy(t),i.root.visible=!(ht.mode===2&&(be==="race"||be==="countdown"||be==="done"));for(let r=0;r<4;r++){let o=i.wheels[r],a=n.wheels[r];if(s){o.pivot.position.y=a.ly-n.def.travel*.55,o.spin.rotation.x-=s.speed*(1/60)/n.def.wr,o.front&&(o.pivot.rotation.y=-s.steer);continue}o.pivot.position.set(a.lx,a.ly-a.susLen,a.lz),o.spin.rotation.x=-a.rot,o.front&&(o.pivot.rotation.y=-n.steer)}}}function Gb(){let i=be==="countdown"||be==="race"||be==="done";if(!i||!Re)return{show:!1};let e=Re,t=e.car,n=e.st,s=null,r=null,o=0,a=t.s;if(be!=="done"){let d=n.L,f=n.loop?Math.floor(Math.max(0,a)/d)*d:0,p=n.notes;for(let _=0;_<p.length*2&&!r;_++){let m=p[_%p.length],x=m.s+(n.loop?f+Math.floor(_/p.length)*d:0);if(!n.loop&&_>=p.length)break;x+(m.crest?0:Math.min(25,m.len*.5))<a||(s?r=m:(s=m,o=Math.max(0,x-a)))}}let l=null,c=null,u=null;e.ghost&&be!=="countdown"&&(t.s>n.startS+5&&(l=e.t-Sd(e.ghost.rec,t.s)),un&&un.root.visible&&(c=[ai.x,ai.z],u=(ai.s-n.startS)/n.raceLen));let h=n.loop?Math.min(n.laps,Math.max(1,t.lap+1)):0;return{show:i,t:be==="done"?e.finishT:e.t,delta:be==="done"?null:l,stageLabel:`${e.spec.name} \xB7 ${qi[e.weather].name}`,note:s,note2:r,noteDist:o,speed:Math.abs(t.fwdSpeed)*3.6,gear:t.gear,rpmK:(t.rpm-t.def.idle)/(t.def.red-t.def.idle),car:[St.x,St.z],ghost:c,progress:(t.s-n.startS)/n.raceLen,ghostProgress:u,splits:n.splits.map(d=>(d-n.startS)/n.raceLen),lapText:n.loop?`LAP ${h}/${n.laps}`:"",countdown:be==="countdown"?Math.ceil(e.countdown-.2):e.go>0?0:null,split:e.splitMsg,msg:be==="done"?e.msg:t.upT>.8||Vb()?{text:"PRESS R TO RESET",size:20,sub:Do?"or tap the reset button":"",color:"#ffd25a"}:null,touch:Do&&(be==="race"||be==="countdown"),topPad:62,narrow:innerWidth<640,hideMap:innerWidth<380,drops:zs.length?zs:null}}var Lu=0;function Vb(){return Lu>3}var No=!1,Cd=0,Io=0,Ed=0,Mu=0,Ja=0,Su=0,Id=0,wu=0,Pd=!1;function Nu(){Mn.info.reset(),Mn.render(ci,vt),Fd.draw(Gb())}var lg=!1;function cg(i){if(Io=0,!No)return;if(!lg){No=!1;return}let e=i-(Cd||i),t=Math.min(.05,e/1e3);Cd=i,Fb(),be==="race"&&Dn.car&&(Lu=Dn.car.speed<1&&(Qt.up||Ki.gas||Gn.thr>.5)?Lu+t:0),Pu(t),Nu(),++Ed===2&&bs&&bs.ready&&bs.ready(),!q0&&Ci<3&&Ed>3&&(Su=e>100?Su+1:0,Su>=3&&(Ci++,Au(),Su=0,Mu=0,Ja=0)),!q0&&Ci<3&&Ed>60&&(Mu+=t,Ja++,Ja>=120&&(Mu/Ja>1/45&&(Ci++,Au()),Mu=0,Ja=0)),Id+=t,wu++,Io=requestAnimationFrame(cg)}function il(){No||(No=!0,Cd=0,Io=requestAnimationFrame(cg))}function Ld(){No=!1,Io&&cancelAnimationFrame(Io),Io=0}var $n=null,Nd=!1;function Oo(i=!0){if(be!=="paused"){$n=be,be="paused",Ld(),li.silence(),li.suspend(),Qt.up=Qt.down=Qt.left=Qt.right=Qt.hb=0;for(let e in Ki)Ki[e]=0;i&&($n==="race"||$n==="countdown"||$n==="done")&&(Ne("#pause").hidden=!1,Ne("#topbar").hidden=!0,Ne("#touch").hidden=!0,Ne("#resume").focus({preventScroll:!0}))}}function Vs(){be!=="paused"||document.hidden||Nd||Ne("#help").open||Ne("#settings").open||(be=$n,Ne("#pause").hidden=!0,li.resume(),Ji(),il())}if(bs)try{bs.onPause(()=>{Nd=!0,Oo()}),bs.onResume(()=>{Nd=!1,$n!=="race"&&$n!=="countdown"&&Vs()})}catch{}li.setBlocked(()=>be==="paused");document.addEventListener("visibilitychange",()=>{document.hidden?Oo():$n!=="race"&&$n!=="countdown"&&Vs()});var Do=Uu;function Od(){document.body.classList.toggle("touch",Do),document.body.classList.toggle("tilt",Ln.on)}function Ji(){let i=be==="race"||be==="countdown"||be==="done";Ne("#title").hidden=be!=="title",Ne("#garage").hidden=be!=="garage",Ne("#results").hidden=be!=="results",Ne("#topbar").hidden=!i,Ne("#touch").hidden=!(i&&Do),Ne("#replayBar").hidden=be!=="replay",be!=="paused"&&(Ne("#pause").hidden=!0),be==="title"&&Du()}function Du(){for(let a of document.querySelectorAll("[data-mode]"))a.setAttribute("aria-pressed",String(a.dataset.mode===Me.mode));let i=Ir(),e=Uo(i),t=vs(Me.car),n=Me.rally&&Me.rally.seed===Me.rallySeed?Me.rally:null,s=Ne("#stLbl");Me.mode==="trial"?s.innerHTML=`${i.name}<small>${Me.sel<Ri.length?"Classic "+(Me.sel+1)+" of "+Ri.length+" \xB7 "+Os[i.biome].name:"Random stage \xB7 seed "+Me.seed}</small>`:Me.mode==="rally"?s.innerHTML=`Rally ${Me.rallySeed}<small>Stage ${n?Math.min(4,n.idx+1):1} of 4 \xB7 ${i.name}</small>`:s.innerHTML=`${i.name}<small>${Os[i.biome].name} \xB7 same for everyone today</small>`,Ne("#stPrev").disabled=Me.mode==="daily",Ne("#stNext").disabled=Me.mode==="daily",Ne("#stPrev").setAttribute("aria-label",Me.mode==="rally"?"Previous rally":"Previous stage"),Ne("#stNext").setAttribute("aria-label",Me.mode==="rally"?"Next rally":"Next stage"),Ne("#wxLbl").innerHTML=`${qi[e].name}<small>${ka[i.surface??0].name}</small>`,Ne("#wxPrev").disabled=Ne("#wxNext").disabled=Me.mode!=="trial",Ne("#carLbl").textContent=`${t.maker} ${t.name}`,Ne("#ptsAmt").textContent=Cr();let r=Me.best[sg(i,e)],o="";if(tt&&tt.key===i.id+":"+e){let a=rg(t);o=(r?`Best <b>${_n(r.t)}</b>${r.medal?` <span class="m">\u2605 ${Ru[r.medal]}</span>`:""} \xB7 `:"")+`Gold ${_n(a*Rr[0],1)} \xB7 Silver ${_n(a*Rr[1],1)} \xB7 Bronze ${_n(a*Rr[2],1)}`,Me.mode==="rally"&&n&&n.idx>0&&n.idx<4&&(o=`Rally time so far <b>${_n(n.times.reduce((l,c)=>l+c,0))}</b> \xB7 `+o)}Ne("#info").innerHTML=o,Ne("#play").firstChild.textContent=Me.mode==="rally"&&n&&n.idx>0&&n.idx<4?"Continue":"Race"}var j0=0;function Bd(){clearTimeout(j0),Du(),j0=setTimeout(()=>{if(be!=="title"&&be!=="garage")return;let i=Ir();Bu(i,Uo(i)),Lo(),ku(),Du()},180)}function ku(){let i=tt.st,e=Dn.car;wo(e,i,i.loop?6:i.startS+8);for(let t=0;t<60;t++)Bs(e,i,{steer:0,throttle:0,brake:1,hb:1,hold:1});Re=null,ht.init=!1}for(let i of document.querySelectorAll("[data-mode]"))i.addEventListener("click",()=>{Me.mode=i.dataset.mode,Kn(),Nn.click(),Bd()});Ne("#stPrev").addEventListener("click",()=>ug(-1));Ne("#stNext").addEventListener("click",()=>ug(1));function ug(i){Nn.click(),Me.mode==="trial"?(Me.sel=(Me.sel+i+Ri.length+1)%(Ri.length+1),Me.sel===Ri.length&&i>0&&cn.get("seenRandom",0)&&(Me.seed=Me.seed%9999+1),cn.set("seenRandom",1)):Me.mode==="rally"&&(Me.rallySeed=Math.max(1,Me.rallySeed+i),Me.rally&&Me.rally.seed!==Me.rallySeed&&(Me.rally=null)),Kn(),Bd()}Ne("#wxPrev").addEventListener("click",()=>hg(-1));Ne("#wxNext").addEventListener("click",()=>hg(1));function hg(i){if(Me.mode!=="trial")return;let e=Ir(),t=Ga(e.biome),n=t.indexOf(Uo(e));Me.wx[e.id]=t[(n+i+t.length)%t.length],Kn(),Nn.click(),Bd()}Ne("#play").addEventListener("click",()=>Gs());Ne("#resNext").addEventListener("click",()=>{Me.mode==="rally"&&Re&&Re.rallyDone&&(Me.rallySeed++,Me.rally=null,Kn()),Gs()});Ne("#resRetry").addEventListener("click",()=>Gs());Ne("#resMenu").addEventListener("click",Fu);Ne("#resReplay").addEventListener("click",fg);Ne("#replayExit").addEventListener("click",kd);Ne("#replayCam").addEventListener("click",()=>{ht.replayChase=!ht.replayChase});Ne("#resume").addEventListener("click",Vs);Ne("#restart").addEventListener("click",()=>{Ne("#pause").hidden=!0,be=$n,Me.mode==="rally"&&Re&&Re.result,Gs()});Ne("#quit").addEventListener("click",()=>{Ne("#pause").hidden=!0,be=$n,Fu()});Ne("#pauseBtn").addEventListener("click",()=>Oo());Ne("#camBtn").addEventListener("click",()=>{tl(),nl.focus({preventScroll:!0})});Ne("#resetBtn").addEventListener("click",()=>{zu(),nl.focus({preventScroll:!0})});function zu(){if(!(be!=="race"||!Re)){fu(Re.car,Re.st),Re.prevP=[...Re.car.p],Re.prevQ=[...Re.car.q],Re.resets++;for(let i=0;i<4;i++)Ar.break(i);Nn.reset(),ht.init=!1,Lu=0}}function Fu(){be="title",un&&(un.root.visible=!1);let i=Ir();Bu(i,Uo(i)),Lo(),ku(),li.silence(),Ji(),il(),Ne("#play").focus({preventScroll:!0})}function fg(){!Re||!Re.replay||Re.replay.n<2||(jt.rec=Re.replay,jt.t=0,ht.replayChase=!1,be="replay",Ji(),li.silence(),Fo("Replay. Press C to change camera, Escape or Enter to leave."))}function kd(){be==="replay"&&(be="results",Ji(),Ne("#resNext").focus({preventScroll:!0}))}function dg(){be="garage",Dd(),Ji(),(document.querySelector(".car[aria-pressed=true]")||Ne("#garageDone")).focus({preventScroll:!0})}function zd(){be="title",Ji(),Ne("#garageBtn").focus({preventScroll:!0})}function Dd(){let i=Cr(),e=Ne("#cars");e.replaceChildren();for(let s of wr){let r=document.createElement("button");r.type="button",r.className="btn car"+(i>=s.unlock?"":" locked"),r.setAttribute("aria-pressed",String(s.id===Me.car));let o=Object.entries(s.stats).map(([a,l])=>`<span>${a}</span><span class="bar"><i style="width:${l*20}%"></i></span>`).join("");r.innerHTML=`<small>${s.maker}</small><b>${s.name}</b><small>${i>=s.unlock?{fwd:"Front-wheel drive",rwd:"Rear-wheel drive",awd:"Four-wheel drive"}[s.drive]:"\u{1F512} "+s.unlock+" medal points"}</small><span class="bars">${o}</span>`,r.setAttribute("aria-label",`${s.maker} ${s.name}${i>=s.unlock?"":", locked: earn "+s.unlock+" medal points"}`),r.addEventListener("click",()=>{if(i<s.unlock){Ne("#carBlurb").textContent=`Locked. Earn ${s.unlock} medal points to drive the ${s.name} (you have ${i}). ${s.blurb}`,Nn.click();return}Me.car=s.id,Kn(),Nn.click(),Lo(),ku(),Dd()}),e.append(r)}let t=vs(Me.car);Ne("#carBlurb").textContent=t.blurb;let n=Ne("#liveries");n.replaceChildren(),(vu[t.id]||[0]).forEach((s,r)=>{let o=Ro[s],a=document.createElement("button");a.type="button",a.className="btn sw",a.style.background=`linear-gradient(135deg, ${o.base} 55%, ${o.a} 55% 75%, ${o.b} 75%)`,a.setAttribute("aria-label",o.name+" livery"),a.setAttribute("aria-pressed",String((Me.liv[t.id]|0)===r)),a.title=o.name,a.addEventListener("click",()=>{Me.liv[t.id]=r,Kn(),Lo(),Dd(),Nn.click(),Fo(o.name+" livery")}),n.append(a)})}Ne("#garageBtn").addEventListener("click",dg);Ne("#garageDone").addEventListener("click",()=>{zd(),Du()});var Pi=Ne("#settings");function sl(){for(let i of Pi.querySelectorAll("[data-steer]"))i.setAttribute("aria-pressed",String(i.dataset.steer===Me.settings.steer));for(let i of Pi.querySelectorAll("[data-assist]"))i.setAttribute("aria-pressed",String(+i.dataset.assist==(Me.settings.assist?1:0)));for(let i of Pi.querySelectorAll("[data-ghost]"))i.setAttribute("aria-pressed",String(+i.dataset.ghost==(Me.settings.ghost?1:0)))}for(let i of Pi.querySelectorAll("[data-steer]"))i.addEventListener("click",()=>{Me.settings.steer=i.dataset.steer,Kn(),sl(),Ob(i.dataset.steer==="tilt")});for(let i of Pi.querySelectorAll("[data-assist]"))i.addEventListener("click",()=>{Me.settings.assist=+i.dataset.assist,Kn(),sl(),Dn.car&&tt&&To(Dn.car,tt.weather,Me.settings.assist?.5:0)});for(let i of Pi.querySelectorAll("[data-ghost]"))i.addEventListener("click",()=>{Me.settings.ghost=+i.dataset.ghost,Kn(),sl()});Ne("#setBtn").addEventListener("click",()=>{sl(),Pi.showModal?Pi.showModal():Pi.setAttribute("open",""),Ne("#setTitle").focus()});Ne("#setClose").addEventListener("click",()=>Pi.close());var pg=document.querySelectorAll("[data-mute]");function Hd(){for(let i of pg)i.setAttribute("aria-pressed",String(li.muted)),i.setAttribute("aria-label","Mute sound")}for(let i of pg)i.addEventListener("click",()=>{li.setMuted(!li.muted),Hd()});Hd();var Po=Ne("#help");Ne("#helpBtn").addEventListener("click",()=>{Po.showModal?Po.showModal():Po.setAttribute("open",""),Ne("#helpTitle").focus()});Ne("#helpClose").addEventListener("click",()=>Po.close());Po.addEventListener("close",()=>{be==="paused"&&$n!=="race"&&$n!=="countdown"&&Vs()});addEventListener("keydown",i=>{if(Po.open||Pi.open)return;if(be==="garage"){i.key==="Escape"&&zd();return}if(be==="replay"){i.key==="Escape"||i.key==="Enter"?(i.preventDefault(),kd()):(i.key==="c"||i.key==="C")&&tl();return}let e=og[i.key];if(e){if(be!=="title"&&be!=="results")i.preventDefault();else if(i.target.tagName==="BUTTON"&&(e==="left"||e==="right"||e==="up"||e==="down"))return;Qt[e]=1;return}if(i.key===" "||i.code==="Space"){if(i.target.tagName==="BUTTON"&&be!=="race"&&be!=="countdown")return;i.preventDefault(),Qt.hb=1;return}if((i.key==="c"||i.key==="C")&&!i.repeat){tl();return}if((i.key==="r"||i.key==="R")&&!i.repeat){zu();return}if((i.key==="p"||i.key==="P"||i.key==="Escape")&&!i.repeat){be==="race"||be==="countdown"||be==="done"?Oo():be==="paused"&&Vs();return}if((i.key==="m"||i.key==="M")&&!i.repeat){li.setMuted(!li.muted),Hd();return}i.key==="Enter"&&i.target.tagName!=="BUTTON"&&(be==="title"?Gs():be==="paused"?Vs():be==="results"&&Ne("#resNext").click())});addEventListener("keyup",i=>{let e=og[i.key];e&&(Qt[e]=0),(i.key===" "||i.code==="Space")&&(Qt.hb=0)});addEventListener("blur",()=>{Qt.up=Qt.down=Qt.left=Qt.right=Qt.hb=0});for(let[i,e]of[["#tL","left"],["#tR","right"],["#tGas","gas"],["#tBrake","brake"],["#tHb","hb"]]){let t=Ne(i),n=r=>{r.preventDefault(),Ki[e]=1,t.classList.add("on");try{t.setPointerCapture(r.pointerId)}catch{}},s=()=>{Ki[e]=0,t.classList.remove("on")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s)}addEventListener("pointerdown",i=>{i.pointerType==="touch"&&!Do&&(Do=!0,Od(),(be==="race"||be==="countdown")&&Ji())},!0);nl.addEventListener("contextmenu",i=>i.preventDefault());Uu&&(Ne("#keys").textContent="Steer on the left, gas and brake on the right. Tilt steering is in Settings.");var Wb=T0("models.glb").then(I0).catch(i=>(console.warn("models.glb did not load; building procedural models",i),null));(async()=>{let i=await Wb;F0(i),m0(i);{let e=Ir();Bu(e,Uo(e)),Lo(),ku()}Au(),Od(),Ji(),Me.settings.steer==="tilt"&&(Me.settings.steer="buttons"),lg=!0,Pu(.016),Mn.compile(ci,vt),il(),Cb&&Xb()})();function Xb(){let i=t=>typeof t=="string"?t.startsWith("d-")?uu(t.slice(2)):Ri.find(n=>n.id===t):t&&t.seed!==void 0?t:Ha(t|0),e=()=>{let t=Dn.car,n=Re;return{state:be,quality:Ci,mode:Me.mode,stage:tt&&tt.spec.id,weather:tt&&tt.weather,car:Me.car,t:n?+n.t.toFixed(3):0,finishT:n?+n.finishT.toFixed(3):0,s:t?+t.s.toFixed(1):0,speed:t?+(t.speed*3.6).toFixed(0):0,gear:t&&t.gear,resets:n?n.resets:0,nan:t?t.nan:0,medal:n&&n.result?n.result.medal:null,points:Cr(),particles:Ii.alive,skids:Ar.count,x:t&&+t.p[0].toFixed(2),y:t&&+t.p[1].toFixed(2),z:t&&+t.p[2].toFixed(2),finite:t?t.p.every(isFinite)&&t.v.every(isFinite):!0}};window.__rs={snap:e,CARS:wr,CLASSICS:Ri,stageWeathers:Ga,dailySpec:uu,todayKey:Pf,seededSpec:Ha,rallySpecs:ig,stage(t){let n=Va(i(t));return{id:n.id,N:n.N,L:n.L,notes:n.notes.length,attempts:n.attempts,clearance:n.clearance,loop:n.loop,laps:n.laps,biome:n.biome,surf:n.surf0,sample:n.notes.slice(0,6).map(s=>s.text),hash:Array.from(n.x.filter((s,r)=>r%50===0)).map(s=>s.toFixed(2)).join(",")}},simulate(t,n="wren",s,r={}){let o=i(t),a=Va(o),l=vs(n),c=s||o.weather,u=kf(a,l,c,r);return{id:o.id,weather:c,car:n,t:+u.t.toFixed(3),finished:u.finished,resets:u.resets,nan:u.nan,par:+Ff(a,l,c).toFixed(2),maxD:+u.maxD.toFixed(2),maxOut:+u.maxOut.toFixed(2),avgKmh:+(u.avgV*3.6).toFixed(1),surfaces:u.surfaces,maxAir:+u.maxAir.toFixed(2),final:u.car.p.map(h=>+h.toFixed(4)),steps:u.steps,finite:u.car.p.every(isFinite)}},replayInputs(t,n,s,r,o=.5){let a=i(t),l=Va(a),c=vs(n),u=kf(l,c,s,{inputs:G0(r),assist:o,limit:900});return{t:u.t,finished:u.finished,final:u.car.p.slice(),steps:u.steps}},setMode(t,n={}){return Me.mode=t,n.sel!==void 0&&(Me.sel=n.sel),n.seed!==void 0&&(Me.seed=n.seed),n.rallySeed!==void 0&&(Me.rallySeed=n.rallySeed,Me.rally=null),n.car&&(Me.car=n.car),n.weather&&(Me.wx[Ir().id]=n.weather),Kn(),Fu(),e()},start(t={}){return t.mode&&this.setMode(t.mode,t),Gs(),t.skipCountdown&&(Re.countdown=.21),e()},step(t,n,s){Ld();let r=Math.round(t*60);Pd=n==="bot";for(let o=0;o<r&&!(be==="paused"||(Cu=n&&n!=="bot"?n:null,Pu(1/60),be==="results"&&!(n&&n.keepGoing)));o++);return Cu=null,Pd=!1,s||Nu(),e()},lastRun(){return Re?{t:Re.finishT,key:Re.key,runs:Re.log.runs.map(t=>t.slice()),car:Re.def.id,weather:Re.weather,spec:Re.spec,ghostN:Re.grec.n,assist:Me.settings.assist?.5:0}:null},ghost(t){let n=Qa.load(t);return n?{t:n.t,car:n.car,n:n.rec.n,inputs:n.inputs?n.inputs.length:0,first:[n.rec.data[0],n.rec.data[1],n.rec.data[2]],lastS:n.rec.data[(n.rec.n-1)*n.rec.stride+9],runs:n.inputs,weather:n.weather,assist:n.assist}:null},ghostList:()=>Qa.list(),best:()=>Me.best,points:Cr,unlocked:()=>wr.filter(t=>ng(t)).map(t=>t.id),addBest(t,n,s){Me.best[t]={t:n,car:"wren",medal:s},Kn()},resetSave(){for(let t of["best","rally","rallyBest","car","liv","ghosts"])cn.del(t);for(let t of Qa.list())cn.del("ghost:"+t.id)},toTitle:Fu,showResults:()=>ag(),startReplay:fg,endReplay:kd,openGarage:dg,closeGarage:zd,cycleCam:tl,pause:Oo,resume:Vs,replayStep(t){Ld();for(let n=0;n<Math.round(t*60);n++)Pu(1/60);return Nu(),{t:jt.t,s:jt.pose.s}},setCam(t){ht.mode=t},setQuality(t){Ci=t,Au()},fps(){let t=wu?wu/Id:0;return Id=0,wu=0,t},resume2(){il()},info(){let t=Mn.info.render;return{calls:t.calls,triangles:t.triangles,geometries:Mn.info.memory.geometries,textures:Mn.info.memory.textures,programs:Mn.info.programs?Mn.info.programs.length:0}},get state(){return be},get race(){return Re},get quality(){return Ci},encodeGhost:bd,decodeGhost:wd,scene:ci,fx:Ii,env:$i,precip:Ou,get cur(){return tt}}}})();
