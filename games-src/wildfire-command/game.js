"use strict";(()=>{var Np=0,Gu=1,Dp=2;var ar=1,Up=2,co=3,Ui=0,qn=1,Yn=2,lr=0,Rs=1,Fa=2,Vu=3,Wu=4,_c=5;var cr=100,Fp=101,Op=102,Bp=103,kp=104,zp=200,Oa=201,Hp=202,Gp=203,Xu=204,ho=205,Vp=206,Wp=207,Xp=208,qp=209,Yp=210,$p=211,Kp=212,Zp=213,Jp=214,Hl=0,Gl=1,Vl=2,Xr=3,Wl=4,Xl=5,ql=6,Yl=7,Ba=0,jp=1,Qp=2,Fi=0,qu=1,Yu=2,$u=3,Ku=4,Zu=5,Ju=6,ju=7,Tu="attached",em="detached",Qu=300,hr=301,uo=302,vc=303,Mc=304,Ms=1e3,fi=1001,qr=1002,tn=1003,bc=1004;var ur=1005;var an=1006,fo=1007;var gi=1008;var Qn=1009,ed=1010,td=1011,po=1012,Sc=1013,Ei=1014,ci=1015,Ai=1016,wc=1017,Tc=1018,dr=1020,nd=35902,id=35899,sd=1021,rd=1022,ei=1023,ji=1026,cs=1027,Ec=1028,Ac=1029,Cs=1030,Rc=1031;var Cc=1033,ka=33776,za=33777,Ha=33778,Ga=33779,Ic=35840,Pc=35841,Lc=35842,Nc=35843,Dc=36196,Uc=37492,Fc=37496,Oc=37488,Bc=37489,Va=37490,kc=37491,zc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,$c=37816,Kc=37817,Zc=37818,Jc=37819,jc=37820,Qc=37821,eh=36492,th=36494,nh=36495,ih=36283,sh=36284,Wa=36285,rh=36286;var Ks=2300,Zs=2301,kl=2302,Eu=2303,Au=2400,Ru=2401,Cu=2402,tm=2500;var od=0,Xa=1,mo=2,nm=3200;var go=0,im=1,hs="",en="srgb",Wn="srgb-linear",Qo="linear",Gt="srgb";var zl=7680;var sm=519,rm=512,om=513,am=514,ad=515,lm=516,cm=517,ld=518,cd=519,hd=35044,ud=35048;var dd="300 es",pi=2e3,Yr=2001;function ag(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){let i=$r("canvas");return i.style.display="block",i}var Of={},Kr=null;function ea(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function um(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=um(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=um(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $s(...i){let e=i.join(" ");e in Of||(Of[e]=!0,dt(...i))}function dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fm={[Hl]:Hl,[Vl]:ql,[Wl]:Wl,[Xr]:Xl,[Gl]:Gl,[ql]:Vl,[Yl]:Yl,[Xl]:Xr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,Ko=Math.PI/180,Js=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function cg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hg(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function ug(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function dg(i,e=1){return e-Math.abs(fd(i,e*2)-e)}function fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gg(i,e){return i+Math.random()*(e-i)}function xg(i){return i*(.5-Math.random())}function yg(i){i!==void 0&&(Bf=i);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(i){return i*Ko}function vg(i){return i*Js}function Mg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,e){if(e.constructor===Float32Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gd(i,e){if(e.constructor===Float32Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ah={DEG2RAD:Ko,RAD2DEG:Js,generateUUID:Ri,clamp:It,euclideanModulo:fd,mapLinear:cg,inverseLerp:hg,lerp:Zo,damp:ug,pingpong:dg,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:xg,seededRandom:yg,degToRad:_g,radToDeg:vg,isPowerOfTwo:Mg,ceilPowerOfTwo:bg,floorPowerOfTwo:pd,setQuaternionFromProperEuler:Sg,normalize:gd,denormalize:md},bd=class bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;var Ce=bd,Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],m=r[o+2],S=r[o+3];if(d!==S||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*S;g<0&&(h=-h,f=-f,m=-m,S=-S,g=-g);let y=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);y=Math.sin(y*v)/E,a=Math.sin(a*v)/E,l=l*y+h*a,c=c*y+f*a,u=u*y+m*a,d=d*y+S*a}else{l=l*y+h*a,c=c*y+f*a,u=u*y+m*a,d=d*y+S*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-a*f,e[t+2]=c*m+u*f+a*h-l*d,e[t+3]=u*m-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sd=class Sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;var G=Sd,Jh=new G,kf=new Fn,wd=class wd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],S=s[0],g=s[3],y=s[6],v=s[1],E=s[4],_=s[7],M=s[2],A=s[5],x=s[8];return r[0]=o*S+a*v+l*M,r[3]=o*g+a*E+l*A,r[6]=o*y+a*_+l*x,r[1]=c*S+u*v+d*M,r[4]=c*g+u*E+d*A,r[7]=c*y+u*_+d*x,r[2]=h*S+f*v+m*M,r[5]=h*g+f*E+m*A,r[8]=h*y+f*_+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=d*S,e[1]=(s*c-u*n)*S,e[2]=(a*n-s*o)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wd.prototype.isMatrix3=!0;var St=wd,jh=new St,zf=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:Qo,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Ct=wg();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,$l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=$r("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,Zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Eg=0,eu=new G,xn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=an,o=gi,a=ei,l=Qn,c=i.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Ri(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Qu;xn.DEFAULT_ANISOTROPY=1;var Td=class Td{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],S=l[2],g=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,M=(y+1)/2,A=(u+h)/4,x=(d+S)/4,T=(m+g)/4;return E>_&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=x/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-S)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;var Wt=Td,Kl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yc=class yc{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,m,S,g)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,m,S,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=h,y[3]=f,y[7]=m,y[11]=S,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),o=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,S=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-S*c,t[9]=-a*l,t[2]=S-h*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,S=c*d;t[0]=h+S*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,S=c*d;t[0]=h-S*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=S-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,S=a*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,m=a*l,S=a*c;t[0]=l*u,t[4]=S-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-S*d}else if(e.order==="XZY"){let h=o*l,f=o*c,m=a*l,S=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ms.crossVectors(n,si),ms.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ms.crossVectors(n,si)),ms.normalize(),cl.crossVectors(si,ms),s[0]=ms.x,s[4]=cl.x,s[8]=si.x,s[1]=ms.y,s[5]=cl.y,s[9]=si.y,s[2]=ms.z,s[6]=cl.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],S=n[6],g=n[10],y=n[14],v=n[3],E=n[7],_=n[11],M=n[15],A=s[0],x=s[4],T=s[8],F=s[12],w=s[1],N=s[5],D=s[9],B=s[13],b=s[2],z=s[6],W=s[10],O=s[14],V=s[3],$=s[7],Q=s[11],ie=s[15];return r[0]=o*A+a*w+l*b+c*V,r[4]=o*x+a*N+l*z+c*$,r[8]=o*T+a*D+l*W+c*Q,r[12]=o*F+a*B+l*O+c*ie,r[1]=u*A+d*w+h*b+f*V,r[5]=u*x+d*N+h*z+f*$,r[9]=u*T+d*D+h*W+f*Q,r[13]=u*F+d*B+h*O+f*ie,r[2]=m*A+S*w+g*b+y*V,r[6]=m*x+S*N+g*z+y*$,r[10]=m*T+S*D+g*W+y*Q,r[14]=m*F+S*B+g*O+y*ie,r[3]=v*A+E*w+_*b+M*V,r[7]=v*x+E*N+_*z+M*$,r[11]=v*T+E*D+_*W+M*Q,r[15]=v*F+E*B+_*O+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],S=e[7],g=e[11],y=e[15],v=l*f-c*h,E=a*f-c*d,_=a*h-l*d,M=o*f-c*u,A=o*h-l*u,x=o*d-a*u;return t*(S*v-g*E+y*_)-n*(m*v-g*M+y*A)+s*(m*E-S*M+y*x)-r*(m*_-S*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],S=e[13],g=e[14],y=e[15],v=t*a-n*o,E=t*l-s*o,_=t*c-r*o,M=n*l-s*a,A=n*c-r*a,x=s*c-r*l,T=u*S-d*m,F=u*g-h*m,w=u*y-f*m,N=d*g-h*S,D=d*y-f*S,B=h*y-f*g,b=v*B-E*D+_*N+M*w-A*F+x*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/b;return e[0]=(a*B-l*D+c*N)*z,e[1]=(s*D-n*B-r*N)*z,e[2]=(S*x-g*A+y*M)*z,e[3]=(h*A-d*x-f*M)*z,e[4]=(l*w-o*B-c*F)*z,e[5]=(t*B-s*w+r*F)*z,e[6]=(g*_-m*x-y*E)*z,e[7]=(u*x-h*_+f*E)*z,e[8]=(o*D-a*w+c*T)*z,e[9]=(n*w-t*D-r*T)*z,e[10]=(m*A-S*_+y*v)*z,e[11]=(d*_-u*A-f*v)*z,e[12]=(a*F-o*N-l*T)*z,e[13]=(t*N-n*F+s*T)*z,e[14]=(S*E-m*M-g*v)*z,e[15]=(u*M-d*E+h*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,S=o*u,g=o*d,y=a*d,v=l*c,E=l*u,_=l*d,M=n.x,A=n.y,x=n.z;return s[0]=(1-(S+y))*M,s[1]=(f+_)*M,s[2]=(m-E)*M,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(h+y))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(m+E)*x,s[9]=(g-v)*x,s[10]=(1-(h+S))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,u=1/a,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,S;if(l)m=r/(o-r),S=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Yr)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),m,S;if(l)m=1/(o-r),S=o/(o-r);else if(a===pi)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===Yr)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yc.prototype.isMatrix4=!0;var ft=yc,Ar=new G,Si=new ft,Ag=new G(0,0,0),Rg=new G(1,1,1),ms=new G,cl=new G,si=new G,Gf=new ft,Vf=new Fn,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,Wf=new G,Rr=new Fn,Wi=new ft,hl=new G,Fo=new G,Ig=new G,Pg=new Fn,Xf=new G(1,0,0),qf=new G(0,1,0),Yf=new G(0,0,1),$f={type:"added"},Lg={type:"removed"},Cr={type:"childadded",child:null},tu={type:"childremoved",child:null},jt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Kn,n=new Fn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new St}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hl.copy(e):hl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Fo,hl,this.up):Wi.lookAt(hl,Fo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Wi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new G(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),y=this._getHandJoint(c,S);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},ul={h:0,s:0,l:0};function nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=fd(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nu(o,r,e+1/3),this.g=nu(o,r,e),this.b=nu(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ct.workingToColorSpace(Un.copy(this),e),Math.round(It(Un.r*255,0,255))*65536+Math.round(It(Un.g*255,0,255))*256+Math.round(It(Un.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=en){Ct.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(ul);let n=Zo(gs.h,ul.h,t),s=Zo(gs.s,ul.s,t),r=Zo(gs.l,ul.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new je;je.NAMES=pm;var na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new G,Xi=new G,iu=new G,qi=new G,Ir=new G,Pr=new G,Kf=new G,su=new G,ru=new G,ou=new G,au=new Wt,lu=new Wt,cu=new Wt,Zi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),Xi.subVectors(n,t),iu.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(Xi),l=wi.dot(iu),c=Xi.dot(Xi),u=Xi.dot(iu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),Xi.subVectors(e,t),wi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),wi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),su.subVectors(e,n);let l=Ir.dot(su),c=Pr.dot(su);if(l<=0&&c<=0)return t.copy(n);ru.subVectors(e,s);let u=Ir.dot(ru),d=Pr.dot(ru);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ir,o);ou.subVectors(e,r);let f=Ir.dot(ou),m=Pr.dot(ou);if(m>=0&&f<=m)return t.copy(r);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Pr,a);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Kf.subVectors(r,s),a=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Kf,a);let y=1/(g+S+h);return o=S*y,a=h*y,t.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),fl.subVectors(this.max,Oo),Lr.subVectors(e.a,Oo),Nr.subVectors(e.b,Oo),Dr.subVectors(e.c,Oo),xs.subVectors(Nr,Lr),ys.subVectors(Dr,Nr),Vs.subVectors(Lr,Dr);let t=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Vs.z,Vs.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Vs.z,0,-Vs.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Vs.y,Vs.x,0];return!hu(t,Lr,Nr,Dr,fl)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,Lr,Nr,Dr,fl))?!1:(pl.crossVectors(xs,ys),t=[pl.x,pl.y,pl.z],hu(t,Lr,Nr,Dr,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new G,new G,new G,new G,new G,new G,new G,new G],Ti=new G,dl=new Cn,Lr=new G,Nr=new G,Dr=new G,xs=new G,ys=new G,Vs=new G,Oo=new G,fl=new G,pl=new G,Ws=new G;function hu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new G,ml=new Ce,Dg=0,Ft=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var sa=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ug=new Cn,Bo=new G,uu=new G,Zn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ug.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(uu)),this.expandByPoint(Bo.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,di=new ft,du=new jt,Ur=new G,ri=new Cn,ko=new Cn,En=new G,Ht=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ag(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ri.min,ko.min),ri.expandByPoint(En),En.addVectors(ri.max,ko.max),ri.expandByPoint(En)):(ri.expandByPoint(ko.min),ri.expandByPoint(ko.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(e,c),En.add(Ur)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new G,l[F]=new G;let u=new G,d=new G,h=new G,f=new Ce,m=new Ce,S=new Ce,g=new G,y=new G;function v(F,w,N){c[F]=c[w]=c[N]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,w),S.fromBufferAttribute(r,N),d.sub(u),h.sub(u),m.sub(f),S.sub(f);let D=1/(m.x*S.y-S.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(h,-m.y).multiplyScalar(D),y.copy(h).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(D),a[F].add(g),a[w].add(g),a[N].add(g),l[F].add(y),l[w].add(y),l[N].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,w=E.length;F<w;++F){let N=E[F],D=N.start,B=N.count;for(let b=D,z=D+B;b<z;b+=3)v(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let _=new G,M=new G,A=new G,x=new G;function T(F){A.fromBufferAttribute(s,F),x.copy(A);let w=a[F];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(x,w);let D=M.dot(l[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,D)}for(let F=0,w=n.count;F<w;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),S=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*u;for(let y=0;y<u;y++)h[m++]=c[f++]}return new Ft(h,u,d)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new G,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.data.array)}},fu=new G,Og=new G,Bg=new St,oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fu.subVectors(n,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(fu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,In=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Rs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=ho,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qr=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,zo=new G,Or=new G,Br=new G,kr=new Ce,Ho=new Ce,mm=new ft,gl=new G,Go=new G,xl=new G,Jf=new Ce,pu=new Ce,jf=new Ce,oa=class extends jt{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new bs(n,3,0,!1)),Fr.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),mm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yl(gl.set(-.5,-.5,0),Br,o,Or,s,r),yl(Go.set(.5,-.5,0),Br,o,Or,s,r),yl(xl.set(.5,.5,0),Br,o,Or,s,r),Jf.set(0,0),pu.set(1,0),jf.set(1,1);let a=e.ray.intersectTriangle(gl,Go,xl,!1,zo);if(a===null&&(yl(Go.set(-.5,.5,0),Br,o,Or,s,r),pu.set(0,1),a=e.ray.intersectTriangle(gl,xl,Go,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Zi.getInterpolation(zo,gl,Go,xl,Jf,pu,jf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function yl(i,e,t,n,s,r){kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ho.x=r*kr.x-s*kr.y,Ho.y=s*kr.x+r*kr.y):Ho.copy(kr),i.copy(e),i.x+=Ho.x,i.y+=Ho.y,i.applyMatrix4(mm)}var $i=new G,mu=new G,_l=new G,vl=new G,Ss=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mu.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_l),a=vl.dot(this.direction),l=-vl.dot(_l),c=vl.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let S=1/u;d*=S,h*=S,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mu).addScaledVector(_l,h),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,S=t.y-o.y,g=t.z-o.z,y=n.x-o.x,v=n.y-o.y,E=n.z-o.z,_=Math.abs(l),M=Math.abs(c),A=Math.abs(u),x,T,F,w,N,D,B,b,z,W,O,V;if(_>=M&&_>=A?(F=l,D=d,z=m,V=y,l>=0?(x=c,T=u,w=h,N=f,B=S,b=g,W=v,O=E):(x=u,T=c,w=f,N=h,B=g,b=S,W=E,O=v)):M>=A?(F=c,D=h,z=S,V=v,c>=0?(x=u,T=l,w=f,N=d,B=g,b=m,W=E,O=y):(x=l,T=u,w=d,N=f,B=m,b=g,W=y,O=E)):(F=u,D=f,z=g,V=E,u>=0?(x=l,T=c,w=d,N=h,B=m,b=S,W=y,O=v):(x=c,T=l,w=h,N=d,B=S,b=m,W=v,O=y)),F===0)return null;let $=x/F,Q=T/F,ie=1/F,Ie=w-$*D,Be=N-Q*D,re=B-$*z,we=b-Q*z,ke=W-$*V,Fe=O-Q*V,Pe=ke*we-Fe*re,Qe=Ie*Fe-Be*ke,$e=re*Be-we*Ie;if(s){if(Pe<0||Qe<0||$e<0)return null}else if((Pe<0||Qe<0||$e<0)&&(Pe>0||Qe>0||$e>0))return null;let Je=Pe+Qe+$e;if(Je===0)return null;let Me=ie*(Pe*D+Qe*z+$e*V);return(Je>0?Me<0:Me>0)?null:this.at(Me/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new ft,Xs=new Ss,Ml=new Zn,ep=new G,bl=new G,Sl=new G,wl=new G,gu=new G,Tl=new G,tp=new G,El=new G,Nt=class extends jt{constructor(e=new Ht,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(gu.fromBufferAttribute(d,e),o?Tl.addScaledVector(gu,u):Tl.addScaledVector(gu.sub(t),u))}t.add(Tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Ml.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Ml,ep)===null||Xs.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=h.length;m<S;m++){let g=h[m],y=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,M=E;_<M;_+=3){let A=a.getX(_),x=a.getX(_+1),T=a.getX(_+2);s=Al(this,y,e,n,c,u,d,A,x,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let g=m,y=S;g<y;g+=3){let v=a.getX(g),E=a.getX(g+1),_=a.getX(g+2);s=Al(this,o,e,n,c,u,d,v,E,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=h.length;m<S;m++){let g=h[m],y=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,M=E;_<M;_+=3){let A=_,x=_+1,T=_+2;s=Al(this,y,e,n,c,u,d,A,x,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=m,y=S;g<y;g+=3){let v=g,E=g+1,_=g+2;s=Al(this,o,e,n,c,u,d,v,E,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function zg(i,e,t,n,s,r,o,a){let l;if(e.side===qn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ui,a),l===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:i}}function Al(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,bl),i.getVertexPosition(l,Sl),i.getVertexPosition(c,wl);let u=zg(i,e,t,n,bl,Sl,wl,tp);if(u){let d=new G;Zi.getBarycoord(tp,bl,Sl,wl,d),s&&(u.uv=Zi.getInterpolatedAttribute(s,a,l,c,d,new Ce)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,a,l,c,d,new Ce)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,l,c,d,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new G,materialIndex:0};Zi.getNormal(bl,Sl,wl,h.normal),u.face=h,u.barycoord=d}return u}var Vo=new Wt,np=new Wt,ip=new Wt,Hg=new Wt,sp=new ft,Rl=new G,xu=new Zn,rp=new ft,yu=new Ss,aa=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(rp.copy(s).invert(),yu.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&yu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===em?this.bindMatrixInverse.copy(this.bindMatrix).invert():dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;np.fromBufferAttribute(s.attributes.skinIndex,e),ip.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vo.copy(t),t.set(0,0,0,0)):(Vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ip.getComponent(r);if(o!==0){let a=np.getComponent(r);sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hg.copy(Vo).applyMatrix4(sp),o)}}return t.isVector4&&(t.w=Vo.w),t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ws=class extends xn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=tn,u=tn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new ft,Gg=new ft,la=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Gg;op.multiplyMatrices(a,t[r]),op.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ws(t,e,e,ei,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(dt("Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},On=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new ft,ap=new ft,Cl=[],lp=new Cn,Vg=new ft,Wo=new Nt,Xo=new Zn,Bn=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),lp.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Xo.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),ap.multiplyMatrices(n,zr),Wo.matrixWorld=ap,Wo.raycast(e,Cl);for(let o=0,a=Cl.length;o<a;o++){let l=Cl[o];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Ec,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new Zn,Wg=new Ce(.5,.5),Il=new G,Ts=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],S=r[9],g=r[10],y=r[11],v=r[12],E=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,f-u,y-m,M-v).normalize(),s[1].setComponents(c+o,f+u,y+m,M+v).normalize(),s[2].setComponents(c+a,f+d,y+S,M+E).normalize(),s[3].setComponents(c-a,f-d,y-S,M-E).normalize(),n)s[4].setComponents(l,h,g,_).normalize(),s[5].setComponents(c-l,f-h,y-g,M-_).normalize();else if(s[4].setComponents(c-l,f-h,y-g,M-_).normalize(),t===pi)s[5].setComponents(c+l,f+h,y+g,M+_).normalize();else if(t===Yr)s[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=Wg.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Il.x=s.normal.x>0?e.max.x:e.min.x,Il.y=s.normal.y>0?e.max.y:e.min.y,Il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new ft,Jl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qi=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new G,Ql=new G,hp=new ft,qo=new Ss,Pl=new Zn,_u=new G,up=new G,es=class extends jt{constructor(e=new Ht,t=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),Ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jl.distanceTo(Ql);e.setAttribute("lineDistance",new Bt(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;hp.copy(s).invert(),qo.copy(e.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let S=f,g=m-1;S<g;S+=c){let y=u.getX(S),v=u.getX(S+1),E=Ll(this,e,qo,l,y,v,S);E&&t.push(E)}if(this.isLineLoop){let S=u.getX(m-1),g=u.getX(f),y=Ll(this,e,qo,l,S,g,m-1);y&&t.push(y)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let S=f,g=m-1;S<g;S+=c){let y=Ll(this,e,qo,l,S,S+1,S);y&&t.push(y)}if(this.isLineLoop){let S=Ll(this,e,qo,l,m-1,f,m-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(jl.fromBufferAttribute(a,s),Ql.fromBufferAttribute(a,r),t.distanceSqToSegment(jl,Ql,_u,up)>n)return;_u.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_u);if(!(c<e.near||c>e.far))return{distance:c,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dp=new G,fp=new G,ts=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dp.fromBufferAttribute(t,s),fp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dp.distanceTo(fp);e.setAttribute("lineDistance",new Bt(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new ft,Iu=new Ss,Nl=new Zn,Dl=new G,ha=class extends jt{constructor(e=new Ht,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;pp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,S=f;m<S;m++){let g=c.getX(m);Dl.fromBufferAttribute(d,g),mp(Dl,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,S=f;m<S;m++)Dl.fromBufferAttribute(d,m),mp(Dl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mp(i,e,t,n,s,r,o){let a=Iu.distanceSqToPoint(i);if(a<t){let l=new G;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends xn{constructor(e=[],t=hr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends xn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends xn{constructor(e,t,n=Ei,s,r,o,a=tn,l=tn,c,u=ji,d=1){if(u!==ji&&u!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends ns{constructor(e,t=Ei,n=hr,s,r,o=tn,a=tn,l,c=ji){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Es=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function m(S,g,y,v,E,_,M,A,x,T,F){let w=_/x,N=M/T,D=_/2,B=M/2,b=A/2,z=x+1,W=T+1,O=0,V=0,$=new G;for(let Q=0;Q<W;Q++){let ie=Q*N-B;for(let Ie=0;Ie<z;Ie++){let Be=Ie*w-D;$[S]=Be*v,$[g]=ie*E,$[y]=b,c.push($.x,$.y,$.z),$[S]=0,$[g]=0,$[y]=A>0?1:-1,u.push($.x,$.y,$.z),d.push(Ie/x),d.push(1-Q/T),O+=1}}for(let Q=0;Q<T;Q++)for(let ie=0;ie<x;ie++){let Ie=h+ie+z*Q,Be=h+ie+z*(Q+1),re=h+(ie+1)+z*(Q+1),we=h+(ie+1)+z*Q;l.push(Ie,Be,we),l.push(Be,re,we),V+=6}a.addGroup(f,V,F),f+=V,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pa=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,u=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},is=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,S=[],g=n/2,y=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function v(){let _=new G,M=new G,A=0,x=(t-e)/n;for(let T=0;T<=r;T++){let F=[],w=T/r,N=w*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,b=B*l+a,z=Math.sin(b),W=Math.cos(b);M.x=N*z,M.y=-w*n+g,M.z=N*W,d.push(M.x,M.y,M.z),_.set(z,x,W).normalize(),h.push(_.x,_.y,_.z),f.push(B,1-w),F.push(m++)}S.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let w=S[F][T],N=S[F+1][T],D=S[F+1][T+1],B=S[F][T+1];(e>0||F!==0)&&(u.push(w,N,B),A+=3),(t>0||F!==r-1)&&(u.push(N,D,B),A+=3)}c.addGroup(y,A,0),y+=A}function E(_){let M=m,A=new Ce,x=new G,T=0,F=_===!0?e:t,w=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*w,0),h.push(0,w,0),f.push(.5,.5),m++;let N=m;for(let D=0;D<=s;D++){let b=D/s*l+a,z=Math.cos(b),W=Math.sin(b);x.x=F*W,x.y=g*w,x.z=F*z,d.push(x.x,x.y,x.z),h.push(0,w,0),A.x=z*.5+.5,A.y=W*.5*w+.5,f.push(A.x,A.y),m++}for(let D=0;D<s;D++){let B=M+D,b=N+D;_===!0?u.push(b,b+1,B):u.push(b+1,b,B),T+=3}c.addGroup(y,T,_===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ma=class i extends is{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ec=class i extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new G,_=new G,M=new G;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],_),f(t[A+2],M),l(E,_,M,v)}function l(v,E,_,M){let A=M+1,x=[];for(let T=0;T<=A;T++){x[T]=[];let F=v.clone().lerp(_,T/A),w=E.clone().lerp(_,T/A),N=A-T;for(let D=0;D<=N;D++)D===0&&T===A?x[T][D]=F:x[T][D]=F.clone().lerp(w,D/N)}for(let T=0;T<A;T++)for(let F=0;F<2*(A-T)-1;F++){let w=Math.floor(F/2);F%2===0?(h(x[T][w+1]),h(x[T+1][w]),h(x[T][w])):(h(x[T][w+1]),h(x[T+1][w+1]),h(x[T+1][w]))}}function c(v){let E=new G;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(v),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function u(){let v=new G;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let _=g(v)/2/Math.PI+.5,M=y(v)/Math.PI+.5;o.push(_,1-M)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],_=o[v+2],M=o[v+4],A=Math.max(E,_,M),x=Math.min(E,_,M);A>.9&&x<.1&&(E<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,E){let _=v*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function m(){let v=new G,E=new G,_=new G,M=new G,A=new Ce,x=new Ce,T=new Ce;for(let F=0,w=0;F<r.length;F+=9,w+=6){v.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),_.set(r[F+6],r[F+7],r[F+8]),A.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),M.copy(v).add(E).add(_).divideScalar(3);let N=g(M);S(A,w+0,v,N),S(x,w+2,E,N),S(T,w+4,_,N)}}function S(v,E,_,M){M<0&&v.x===1&&(o[E]=v.x-1),_.x===0&&_.z===0&&(o[E]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function y(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new ft;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(It(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(It(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},io=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends io{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var gp=new G,xp=new G,vu=new xd,Mu=new xd,bu=new xd,nc=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(xp.subVectors(s[0],s[1]).add(s[0]),c=xp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),vu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,S,g),Mu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,S,g),bu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,S,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Mu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),bu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(vu.calc(l),Mu.calc(l),bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Xg(i,e){let t=1-i;return t*t*e}function qg(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function Jo(i,e,t,n){return Xg(i,e)+qg(i,t)+Yg(i,n)}function $g(i,e){let t=1-i;return t*t*t*e}function Kg(i,e){let t=1-i;return 3*t*t*i*e}function Zg(i,e){return 3*(1-i)*i*i*e}function Jg(i,e){return i*i*i*e}function jo(i,e,t,n,s){return $g(i,e)+Kg(i,t)+Zg(i,n)+Jg(i,s)}var ga=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends li{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y),jo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends li{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends li{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends li{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(yp(a,l.x,c.x,u.x,d.x),yp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:nc,CubicBezierCurve:ga,CubicBezierCurve3:ic,EllipseCurve:io,LineCurve:xa,LineCurve3:sc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:rc,SplineCurve:_a}),oc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ga(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new io(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},so=class extends va{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new va().fromJSON(s))}return this}};function jg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ix(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],m=i[h+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ma(r,o,t,a,l,c,0),o}function gm(i,e,t,n,s){let r;if(s===px(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_p(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_p(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(Sa(r),r=r.next),r}function Qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ro(t,t.next)||rn(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ma(i,e,t,n,s,r,o){if(!i)return;!o&&r&&lx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ex(i,n,s,r):Qg(i)){e.push(l.i,i.i,c.i),Sa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=tx(Qs(i),e),Ma(i,e,t,n,s,r,2)):o===2&&nx(i,e,t,n,s,r):Ma(Qs(i),e,t,n,s,r,1);break}}}function Qg(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Yo(s,a,r,l,o,c,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ex(i,e,t,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),m=Math.min(u,d,h),S=Math.max(a,l,c),g=Math.max(u,d,h),y=Lu(f,m,e,t,n),v=Lu(S,g,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=y&&_&&_.z<=v;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Yo(a,u,l,d,c,h,E.x,E.y)&&rn(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=S&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yo(a,u,l,d,c,h,_.x,_.y)&&rn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=y;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Yo(a,u,l,d,c,h,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=S&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yo(a,u,l,d,c,h,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ro(n,s)&&ym(n,t,t.next,s)&&ba(n,s)&&ba(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return Qs(t)}function nx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ux(o,a)){let l=_m(o,a);o=Qs(o,o.next),l=Qs(l,l.next),Ma(o,e,t,n,s,r,0),Ma(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ix(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hx(c))}s.sort(sx);for(let r=0;r<s.length;r++)t=rx(s[r],t);return t}function sx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rx(i,e){let t=ox(i,e);if(!t)return e;let n=_m(t,i);return Qs(n,n.next),Qs(t,t.next)}function ox(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ro(i,t))return t;do{if(ro(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ba(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&ax(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function ax(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function lx(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cx(s)}function cx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xm(i,e,t,n,s,r,o,a)}function ux(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dx(i,e)&&(ba(i,e)&&ba(e,i)&&fx(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||ro(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ro(i,e){return i.x===e.x&&i.y===e.y}function ym(i,e,t,n){let s=Fl(rn(i,e,t)),r=Fl(rn(i,e,n)),o=Fl(rn(t,n,i)),a=Fl(rn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ul(i,t,e)||r===0&&Ul(i,n,e)||o===0&&Ul(t,i,n)||a===0&&Ul(t,e,n))}function Ul(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fl(i){return i>0?1:i<0?-1:0}function dx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ym(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _p(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function px(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Du=class{static triangulate(e,t,n=2){return jg(e,t,n)}},Ys=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vp(e),Mp(n,e);let o=e.length;t.forEach(vp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Mp(n,t[l]);let a=Du.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wa=class i extends Ht{constructor(e=new so([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mx,E,_=!1,M,A,x,T;if(y){E=y.getSpacedPoints(u),_=!0,h=!1;let oe=y.isCatmullRomCurve3?y.closed:!1;M=y.computeFrenetFrames(u,oe),A=new G,x=new G,T=new G}h||(g=0,f=0,m=0,S=0);let F=a.extractPoints(c),w=F.shape,N=F.holes;if(!Ys.isClockWise(w)){w=w.reverse();for(let oe=0,me=N.length;oe<me;oe++){let xe=N[oe];Ys.isClockWise(xe)&&(N[oe]=xe.reverse())}}function B(oe){let xe=10000000000000001e-36,Ne=oe[0];for(let Te=1;Te<=oe.length;Te++){let nt=Te%oe.length,et=oe[nt],yt=et.x-Ne.x,pt=et.y-Ne.y,Tt=yt*yt+pt*pt,k=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(Ne.x),Math.abs(Ne.y)),K=xe*k*k;if(Tt<=K){oe.splice(nt,1),Te--;continue}Ne=et}}B(w),N.forEach(B);let b=N.length,z=w;for(let oe=0;oe<b;oe++){let me=N[oe];w=w.concat(me)}function W(oe,me,xe){return me||xt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(me,xe)}let O=w.length;function V(oe,me,xe){let Ne,Te,nt,et=oe.x-me.x,yt=oe.y-me.y,pt=xe.x-oe.x,Tt=xe.y-oe.y,k=et*et+yt*yt,K=et*Tt-yt*pt;if(Math.abs(K)>Number.EPSILON){let ee=Math.sqrt(k),ce=Math.sqrt(pt*pt+Tt*Tt),J=me.x-yt/ee,Ee=me.y+et/ee,be=xe.x-Tt/ce,Se=xe.y+pt/ce,L=((be-J)*Tt-(Se-Ee)*pt)/(et*Tt-yt*pt);Ne=J+et*L-oe.x,Te=Ee+yt*L-oe.y;let R=Ne*Ne+Te*Te;if(R<=2)return new Ce(Ne,Te);nt=Math.sqrt(R/2)}else{let ee=!1;et>Number.EPSILON?pt>Number.EPSILON&&(ee=!0):et<-Number.EPSILON?pt<-Number.EPSILON&&(ee=!0):Math.sign(yt)===Math.sign(Tt)&&(ee=!0),ee?(Ne=-yt,Te=et,nt=Math.sqrt(k)):(Ne=et,Te=yt,nt=Math.sqrt(k/2))}return new Ce(Ne/nt,Te/nt)}let $=[];for(let oe=0,me=z.length,xe=me-1,Ne=oe+1;oe<me;oe++,xe++,Ne++)xe===me&&(xe=0),Ne===me&&(Ne=0),$[oe]=V(z[oe],z[xe],z[Ne]);let Q=[],ie,Ie=$.concat();for(let oe=0,me=b;oe<me;oe++){let xe=N[oe];ie=[];for(let Ne=0,Te=xe.length,nt=Te-1,et=Ne+1;Ne<Te;Ne++,nt++,et++)nt===Te&&(nt=0),et===Te&&(et=0),ie[Ne]=V(xe[Ne],xe[nt],xe[et]);Q.push(ie),Ie=Ie.concat(ie)}let Be;if(g===0)Be=Ys.triangulateShape(z,N);else{let oe=[],me=[];for(let xe=0;xe<g;xe++){let Ne=xe/g,Te=f*Math.cos(Ne*Math.PI/2),nt=m*Math.sin(Ne*Math.PI/2)+S;for(let et=0,yt=z.length;et<yt;et++){let pt=W(z[et],$[et],nt);Qe(pt.x,pt.y,-Te),Ne===0&&oe.push(pt)}for(let et=0,yt=b;et<yt;et++){let pt=N[et];ie=Q[et];let Tt=[];for(let k=0,K=pt.length;k<K;k++){let ee=W(pt[k],ie[k],nt);Qe(ee.x,ee.y,-Te),Ne===0&&Tt.push(ee)}Ne===0&&me.push(Tt)}}Be=Ys.triangulateShape(oe,me)}let re=Be.length,we=m+S;for(let oe=0;oe<O;oe++){let me=h?W(w[oe],Ie[oe],we):w[oe];_?(x.copy(M.normals[0]).multiplyScalar(me.x),A.copy(M.binormals[0]).multiplyScalar(me.y),T.copy(E[0]).add(x).add(A),Qe(T.x,T.y,T.z)):Qe(me.x,me.y,0)}for(let oe=1;oe<=u;oe++)for(let me=0;me<O;me++){let xe=h?W(w[me],Ie[me],we):w[me];_?(x.copy(M.normals[oe]).multiplyScalar(xe.x),A.copy(M.binormals[oe]).multiplyScalar(xe.y),T.copy(E[oe]).add(x).add(A),Qe(T.x,T.y,T.z)):Qe(xe.x,xe.y,d/u*oe)}for(let oe=g-1;oe>=0;oe--){let me=oe/g,xe=f*Math.cos(me*Math.PI/2),Ne=m*Math.sin(me*Math.PI/2)+S;for(let Te=0,nt=z.length;Te<nt;Te++){let et=W(z[Te],$[Te],Ne);Qe(et.x,et.y,d+xe)}for(let Te=0,nt=N.length;Te<nt;Te++){let et=N[Te];ie=Q[Te];for(let yt=0,pt=et.length;yt<pt;yt++){let Tt=W(et[yt],ie[yt],Ne);_?Qe(Tt.x,Tt.y+E[u-1].y,E[u-1].x+xe):Qe(Tt.x,Tt.y,d+xe)}}}ke(),Fe();function ke(){let oe=s.length/3;if(h){let me=0,xe=O*me;for(let Ne=0;Ne<re;Ne++){let Te=Be[Ne];$e(Te[2]+xe,Te[1]+xe,Te[0]+xe)}me=u+g*2,xe=O*me;for(let Ne=0;Ne<re;Ne++){let Te=Be[Ne];$e(Te[0]+xe,Te[1]+xe,Te[2]+xe)}}else{for(let me=0;me<re;me++){let xe=Be[me];$e(xe[2],xe[1],xe[0])}for(let me=0;me<re;me++){let xe=Be[me];$e(xe[0]+O*u,xe[1]+O*u,xe[2]+O*u)}}n.addGroup(oe,s.length/3-oe,0)}function Fe(){let oe=s.length/3,me=0;Pe(z,me),me+=z.length;for(let xe=0,Ne=N.length;xe<Ne;xe++){let Te=N[xe];Pe(Te,me),me+=Te.length}n.addGroup(oe,s.length/3-oe,1)}function Pe(oe,me){let xe=oe.length;for(;--xe>=0;){let Ne=xe,Te=xe-1;Te<0&&(Te=oe.length-1);for(let nt=0,et=u+g*2;nt<et;nt++){let yt=O*nt,pt=O*(nt+1),Tt=me+Ne+yt,k=me+Te+yt,K=me+Te+pt,ee=me+Ne+pt;Je(Tt,k,K,ee)}}}function Qe(oe,me,xe){l.push(oe),l.push(me),l.push(xe)}function $e(oe,me,xe){Me(oe),Me(me),Me(xe);let Ne=s.length/3,Te=v.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Xe(Te[0]),Xe(Te[1]),Xe(Te[2])}function Je(oe,me,xe,Ne){Me(oe),Me(me),Me(Ne),Me(me),Me(xe),Me(Ne);let Te=s.length/3,nt=v.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Xe(nt[0]),Xe(nt[1]),Xe(nt[3]),Xe(nt[1]),Xe(nt[2]),Xe(nt[3])}function Me(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function Xe(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},mx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],S=e[r*3],g=e[r*3+1],y=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-d),new Ce(h,1-m),new Ce(S,1-y)]:[new Ce(a,1-l),new Ce(u,1-d),new Ce(f,1-m),new Ce(g,1-y)]}};function gx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class i extends ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Li=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],m=[],S=[],g=[];for(let y=0;y<u;y++){let v=y*h-o;for(let E=0;E<c;E++){let _=E*d-r;m.push(_,-v,0),S.push(0,0,1),g.push(E/a),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let v=0;v<a;v++){let E=v+c*y,_=v+c*(y+1),M=v+1+c*(y+1),A=v+1+c*y;f.push(E,_,A),f.push(_,M,A)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(S,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},er=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new G,m=new Ce;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let y=r+g/n*o;f.x=d*Math.cos(y),f.y=d*Math.sin(y),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let S=0;S<s;S++){let g=S*(n+1);for(let y=0;y<n;y++){let v=y+g,E=v,_=v+n+1,M=v+n+2,A=v+1;a.push(E,_,A),a.push(_,M,A)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tr=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new G,h=new G,f=[],m=[],S=[],g=[];for(let y=0;y<=n;y++){let v=[],E=y/n,_=o+E*a,M=e*Math.cos(_),A=Math.sqrt(e*e-M*M),x=0;y===0&&o===0?x=.5/t:y===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let F=T/t,w=s+F*r;d.x=-A*Math.cos(w),d.y=M,d.z=A*Math.sin(w),m.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),g.push(F+x,1-E),v.push(c++)}u.push(v)}for(let y=0;y<n;y++)for(let v=0;v<t;v++){let E=u[y][v+1],_=u[y][v],M=u[y+1][v],A=u[y+1][v+1];(y!==0||o>0)&&f.push(E,_,A),(y!==n-1||l<Math.PI)&&f.push(_,M,A)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(S,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bp(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function bp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var vm={clone:fr,merge:kn},yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nr=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends nr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ea=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mi=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Mx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,l=2*n-t;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),S=m*m,g=S*m,y=-h*g+2*h*S-h*m,v=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*m+1,E=(-1-f)*g+(1.5+f)*S+.5*m,_=f*g-f*S;for(let M=0;M!==a;++M)r[M]=y*o[u+M]+v*o[c+M]+E*o[l+M]+_*o[d+M];return r}},uc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},dc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(s-t),S=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*S+o[l+g]*m;return r}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let S=o[c+m],g=o[l+m],y=f*h+m*2,v=d[y],E=d[y+1],_=e*h+m*2,M=u[_],A=u[_+1],x=Sx(n,t,v,M,s);r[m]=Mm(x,S,E,A,g)}return r}};function Mm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Mm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$o(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case Eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$o(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$o(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){xt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&lg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let S=t[d+m];if(S!==t[h+m]||S!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Zs;var ss=class extends jn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ks;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="color";var rs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};rs.prototype.ValueTypeName="number";var pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},os=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends jn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ks;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};As.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],s=tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=vx(l);l=Sp(l,1,u),c=Sp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new rs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return Aa;case"quaternion":return os;case"bool":case"boolean":return ss;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wx(i.type);if(i.times===void 0){let n=[],s=[];Mx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),$o(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ep(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ep(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ep(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new mc,Di=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Uu=class extends Error{constructor(e,t){super(e),this.response=t}},oo=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&dt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ki[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,S=0,g=new ReadableStream({start(y){v();function v(){d.read().then(({done:E,value:_})=>{if(E)y.close();else{S+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:S,total:f});for(let A=0,x=u.length;A<x;A++){let T=u[A];T.onProgress&&T.onProgress(M)}y.enqueue(_),v()}},E=>{y.error(E)})}}});return new Response(g)}else throw new Uu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ii.add(`file:${e}`,c);let u=Ki[e];delete Ki[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hr=new WeakMap,gc=class extends Di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Hr.get(o);d===void 0&&(d=[],Hr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=$r("img");function l(){u(),t&&t(this);let d=Hr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Hr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ii.remove(`image:${e}`);let h=Hr.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ca=class extends Di{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new gc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new ft,Ap=new G,Rp=new G,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ol=new G,Bl=new Fn,Ci=new G,Pa=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,Bl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ol,Bl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new G,Cp=new Ce,Ip=new Ce,gn=class extends Pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Ip),t.subVectors(Ip,Cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fu=class extends ao{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},La=class extends ir{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ou=class extends ao{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rr=class extends Pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bu=class extends ao{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Na=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wu=new WeakMap,Da=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&dt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&dt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{wu.has(o)===!0?(s&&s(wu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),wu.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=-90,Vr=1,lo=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Gr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Gr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Gr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Gr,Vr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Gr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Gr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xc=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _d="\\[\\]\\.:\\/",Ex=new RegExp("["+_d+"]","g"),vd="[^"+_d+"]",Ax="[^"+_d.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",vd),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),Lx=new RegExp("^"+Rx+Cx+Ix+Px+"$"),Nx=["material","materials","bones","map"],ku=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=Lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=ku;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var Pp=new ft,Ua=class{constructor(e,t,n=0,s=1/0){this.ray=new Ss(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(Lp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zu(e[s],this,n,t);return n.sort(Lp),n}};function Lp(i,e){return i.distance-e.distance}function zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zu(r[o],e,t,!0)}}var Ed=class Ed{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ed.prototype.isMatrix2=!0;var Hu=Ed;function Md(i,e,t,n){let s=Dx(n);switch(t){case sd:return i*e;case Ec:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case rd:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Lc:return Math.max(i,8)*Math.max(e,8)/2;case Dc:case Uc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Va:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ih:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dx(i){switch(i){case Qn:case ed:return{byteLength:1,components:1};case po:case td:case Ai:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Ei:case Sc:case ci:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],S=d[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++h,d[h]=S)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let S=d[f];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Dy=`uniform sampler2D dfgLUT;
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
}`,Uy=`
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qy=`#if defined( USE_POINTS_UV )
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
#endif`,Yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:kx,alphamap_pars_fragment:zx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:Vx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:$x,bsdfs:Kx,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ty,color_fragment:ny,color_pars_fragment:iy,color_pars_vertex:sy,color_vertex:ry,common:oy,defaultnormal_vertex:ay,displacementmap_pars_vertex:ly,displacementmap_vertex:cy,emissivemap_fragment:hy,emissivemap_pars_fragment:uy,colorspace_fragment:dy,colorspace_pars_fragment:fy,envmap_fragment:py,envmap_common_pars_fragment:my,envmap_pars_fragment:gy,envmap_pars_vertex:xy,envmap_physical_pars_fragment:Ry,envmap_vertex:yy,fog_vertex:_y,fog_pars_vertex:vy,fog_fragment:My,fog_pars_fragment:by,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:wy,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ay,lights_toon_fragment:Cy,lights_toon_pars_fragment:Iy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Ny,lights_physical_pars_fragment:Dy,lights_fragment_begin:Uy,lights_fragment_maps:Fy,lights_fragment_end:Oy,lightprobes_pars_fragment:By,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Gy,map_fragment:Vy,map_pars_fragment:Wy,map_particle_fragment:Xy,map_particle_pars_fragment:qy,metalnessmap_fragment:Yy,metalnessmap_pars_fragment:$y,morphinstance_vertex:Ky,morphcolor_vertex:Zy,morphnormal_vertex:Jy,morphtarget_pars_vertex:jy,morphtarget_vertex:Qy,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:__,shadowmap_vertex:v_,shadowmask_pars_fragment:M_,skinbase_vertex:b_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:I_,transmission_pars_fragment:P_,uv_pars_fragment:L_,uv_pars_vertex:N_,uv_vertex:D_,worldpos_vertex:U_,background_vert:F_,background_frag:O_,backgroundCube_vert:B_,backgroundCube_frag:k_,cube_vert:z_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distance_vert:W_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:K_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:ov,meshphysical_frag:av,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},Ze={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Bi={basic:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:kn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:kn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new je(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:kn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:kn([Ze.points,Ze.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:kn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:kn([Ze.common,Ze.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:kn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:kn([Ze.sprite,Ze.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:kn([Ze.common,Ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:kn([Ze.lights,Ze.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Bi.physical={uniforms:kn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var lh={r:0,b:0,g:0},gv=new ft,Xm=new St;Xm.set(-1,0,0,0,1,0,0,0,1);function xv(i,e,t,n,s,r){let o=new je(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let _=v.backgroundBlurriness>0;E=e.get(E,_)}return E}function m(v){let E=!1,_=f(v);_===null?g(o,a):_&&_.isColor&&(g(_,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(v,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new Nt(new Es(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:fr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Gt,(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Nt(new Li(2,2),new Jn({name:"BackgroundMaterial",uniforms:fr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,E){v.getRGB(lh,yd(i)),t.buffers.color.setClear(lh.r,lh.g,lh.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:S,dispose:y}}function yv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(N,D,B,b,z){let W=!1,O=d(N,b,B,D);r!==O&&(r=O,c(r.object)),W=f(N,b,B,z),W&&m(N,b,B,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(N,D,B,b),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,D,B,b){let z=b.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let O=N.isInstancedMesh===!0?N.id:0,V=W[O];V===void 0&&(V={},W[O]=V);let $=V[B.id];$===void 0&&($={},V[B.id]=$);let Q=$[z];return Q===void 0&&(Q=h(l()),$[z]=Q),Q}function h(N){let D=[],B=[],b=[];for(let z=0;z<t;z++)D[z]=0,B[z]=0,b[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:b,object:N,attributes:{},index:null}}function f(N,D,B,b){let z=r.attributes,W=D.attributes,O=0,V=B.getAttributes();for(let $ in V)if(V[$].location>=0){let ie=z[$],Ie=W[$];if(Ie===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Ie=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Ie=N.instanceColor)),ie===void 0||ie.attribute!==Ie||Ie&&ie.data!==Ie.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function m(N,D,B,b){let z={},W=D.attributes,O=0,V=B.getAttributes();for(let $ in V)if(V[$].location>=0){let ie=W[$];ie===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let Ie={};Ie.attribute=ie,ie&&ie.data&&(Ie.data=ie.data),z[$]=Ie,O++}r.attributes=z,r.attributesNum=O,r.index=b}function S(){let N=r.newAttributes;for(let D=0,B=N.length;D<B;D++)N[D]=0}function g(N){y(N,0)}function y(N,D){let B=r.newAttributes,b=r.enabledAttributes,z=r.attributeDivisors;B[N]=1,b[N]===0&&(i.enableVertexAttribArray(N),b[N]=1),z[N]!==D&&(i.vertexAttribDivisor(N,D),z[N]=D)}function v(){let N=r.newAttributes,D=r.enabledAttributes;for(let B=0,b=D.length;B<b;B++)D[B]!==N[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function E(N,D,B,b,z,W,O){O===!0?i.vertexAttribIPointer(N,D,B,z,W):i.vertexAttribPointer(N,D,B,b,z,W)}function _(N,D,B,b){S();let z=b.attributes,W=B.getAttributes(),O=D.defaultAttributeValues;for(let V in W){let $=W[V];if($.location>=0){let Q=z[V];if(Q===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ie=Q.normalized,Ie=Q.itemSize,Be=e.get(Q);if(Be===void 0)continue;let re=Be.buffer,we=Be.type,ke=Be.bytesPerElement,Fe=we===i.INT||we===i.UNSIGNED_INT||Q.gpuType===Sc;if(Q.isInterleavedBufferAttribute){let Pe=Q.data,Qe=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,$e=Q.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)y($.location+Je,Pe.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Je=0;Je<$.locationSize;Je++)g($.location+Je);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Je=0;Je<$.locationSize;Je++)E($.location+Je,Ie/$.locationSize,we,ie,Qe*ke,($e+Ie/$.locationSize*Je)*ke,Fe)}else{if(Q.isInstancedBufferAttribute){for(let Pe=0;Pe<$.locationSize;Pe++)y($.location+Pe,Q.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)g($.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Pe=0;Pe<$.locationSize;Pe++)E($.location+Pe,Ie/$.locationSize,we,ie,Ie*ke,Ie/$.locationSize*Pe*ke,Fe)}}else if(O!==void 0){let ie=O[V];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv($.location,ie);break;case 3:i.vertexAttrib3fv($.location,ie);break;case 4:i.vertexAttrib4fv($.location,ie);break;default:i.vertexAttrib1fv($.location,ie)}}}}v()}function M(){F();for(let N in n){let D=n[N];for(let B in D){let b=D[B];for(let z in b){let W=b[z];for(let O in W)u(W[O].object),delete W[O];delete b[z]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let B in D){let b=D[B];for(let z in b){let W=b[z];for(let O in W)u(W[O].object),delete W[O];delete b[z]}}delete n[N.id]}function x(N){for(let D in n){let B=n[D];for(let b in B){let z=B[b];if(z[N.id]===void 0)continue;let W=z[N.id];for(let O in W)u(W[O].object),delete W[O];delete z[N.id]}}}function T(N){for(let D in n){let B=n[D],b=N.isInstancedMesh===!0?N.id:0,z=B[b];if(z!==void 0){for(let W in z){let O=z[W];for(let V in O)u(O[V].object),delete O[V];delete z[W]}delete B[b],Object.keys(B).length===0&&delete n[D]}}}function F(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function _v(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==ci&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:_,maxSamples:M,samples:A}}function Mv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,y=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,E=v*4,_=y.clippingState||null;l.value=_,_=u(m,h,E,f);for(let M=0;M!==E;++M)_[M]=t[M];y.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,m!==!0||g===null){let y=f+S*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<y)&&(g=new Float32Array(y));for(let E=0,_=f;E!==S;++E,_+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var $a=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:lr});r.uniforms.tEquirect.value=t;let o=new Nt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=an),new lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sm=256,bv=3,Sv=20,qm=256,Ym=16,wv=3,Tv=new G,Ev=new je,hh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lo(1,10,null),this._boxMesh=new Nt(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Ev));let g=new lo(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sm,pd(e))}_fromTexture(e,t){e.mapping===hr||e.mapping===uo?this._setSize(e.image.length===0?Sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wm(e,!1,!1),n=Math.log2(e)-bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hr||e.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Av(),this._integrationMaterial=Rv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ym);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function wm(i,e,t){return new $a(i,{minFilter:gi,generateMipmaps:e,type:Ai,colorSpace:Wn,depthBuffer:t})}function Ka(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:qn,blending:lr,depthTest:!1,depthWrite:!1})}function Av(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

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
	`)}function Rv(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ym}},`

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
	`)}function Cv(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sv}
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
	`)}function Tm(){return Ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Em(){return Ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Iv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===vc||f===Mc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let S=new $a(m.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===vc||f===Mc,S=f===hr||f===uo;if(m||S){let g=t.get(h),y=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return n===null&&(n=new hh(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new hh(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===vc?h.mapping=hr:f===Mc&&(h.mapping=uo),h}function l(h){let f=0,m=6;for(let S=0;S<m;S++)h[S]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function Lv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function u(m){let S=m.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function d(m){let S=m.index,g=m.attributes.position,y=0;if(g===void 0)return;let v=S!==null?S.array.length:g.array.length/3-1,E=g.count>=65535?ra:sa,_=new E(Math.ceil(v/3)*6,1),M=_.array;if(S!==null){let x=S.array;y=S.version;for(let T=0,F=0;T<v;T+=3){let w=x[T+0],N=x[T+1],D=x[T+2];M[F++]=w,M[F++]=N,M[F++]=N,M[F++]=D,M[F++]=D,M[F++]=w}}else{y=g.version;for(let x=0,T=0;x<v;x+=3){let F=x+0,w=x+1,N=x+2;M[T++]=F,M[T++]=w,M[T++]=w,M[T++]=N,M[T++]=N,M[T++]=F}}_.version=y;let A=r.get(m);A&&e.remove(A),r.set(m,_)}function h(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Nv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=h[g];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uv(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let F=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let _=a.attributes.position.count*E,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*M*4*d),x=new ta(A,_,M,d);x.type=ci,x.needsUpdate=!0;let T=E*4;for(let w=0;w<d;w++){let N=g[w],D=y[w],B=v[w],b=_*M*4*w;for(let z=0;z<N.count;z++){let W=z*T;f===!0&&(s.fromBufferAttribute(N,z),A[b+W+0]=s.x,A[b+W+1]=s.y,A[b+W+2]=s.z,A[b+W+3]=0),m===!0&&(s.fromBufferAttribute(D,z),A[b+W+4]=s.x,A[b+W+5]=s.y,A[b+W+6]=s.z,A[b+W+7]=0),S===!0&&(s.fromBufferAttribute(B,z),A[b+W+8]=s.x,A[b+W+9]=s.y,A[b+W+10]=s.z,A[b+W+11]=B.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Ce(_,M)},n.set(a,h),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Fv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ov={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[$u]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function Bv(i,e,t,n,s,r){let o=new ai(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let d=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nt(u,d),f=new rr(-1,1,1,-1,0,1),m=null,S=null,g=!1,y,v=null,E=[],_=!1;this.setSize=function(M,A){o.setSize(M,A),a!==null&&a.setSize(M,A),l!==null&&l.setSize(M,A);for(let x=0;x<E.length;x++){let T=E[x];T.setSize&&T.setSize(M,A)}},this.setEffects=function(M){E=M,_=E.length>0&&E[0].isRenderPass===!0;let A=o.width,x=o.height;E.length>0&&a===null&&(a=new ai(A,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new ai(A,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(F=>F.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ns(A,x),r===!0&&(c.format=cs,c.type=dr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let F=0;F<E.length;F++){let w=E[F];w.setSize&&w.setSize(A,x),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(M,A){if(g||M.toneMapping===Fi&&E.length===0)return!1;if(v=A,A!==null){let x=A.width,T=A.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return _===!1&&M.setRenderTarget(o),y=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return _},this.end=function(M,A){M.toneMapping=y,g=!0;let x=o,T=a;for(let F=0;F<E.length;F++){let w=E[F];w.enabled!==!1&&(w.render(M,T,x,A),w.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(m!==M.outputColorSpace||S!==M.toneMapping){m=M.outputColorSpace,S=M.toneMapping,d.defines={},Ct.getTransfer(m)===Gt&&(d.defines.SRGB_TRANSFER="");let F=Ov[S];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(h,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var $m=new xn,Km=new ns(1,1),Zm=new da(1),Jm=new ta,jm=new Zl,Qm=new ua,Am=[],Rm=[],Cm=new Float32Array(16),Im=new Float32Array(9),Pm=new Float32Array(4);function yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Am[s];if(r===void 0&&(r=new Float32Array(s),Am[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dh(i,e){let t=Rm[e];t===void 0&&(t=new Int32Array(e),Rm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Pm.set(n),i.uniformMatrix2fv(this.addr,!1,Pm),_n(t,n)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Im.set(n),i.uniformMatrix3fv(this.addr,!1,Im),_n(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Cm.set(n),i.uniformMatrix4fv(this.addr,!1,Cm),_n(t,n)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function fh(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function eM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fh(Km):r=$m,t.setTexture2D(e||r,s)}function tM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jm,s)}function nM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fh(Zm):r=Qm,t.setTextureCube(e||r,s)}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jm,s)}function sM(i){switch(i){case 5126:return kv;case 35664:return zv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(i,e){i.uniform1fv(this.addr,e)}function oM(i,e){let t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function aM(i,e){let t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function lM(i,e){let t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function cM(i,e){let t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hM(i,e){let t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uM(i,e){let t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dM(i,e){i.uniform1iv(this.addr,e)}function fM(i,e){i.uniform2iv(this.addr,e)}function pM(i,e){i.uniform3iv(this.addr,e)}function mM(i,e){i.uniform4iv(this.addr,e)}function gM(i,e){i.uniform1uiv(this.addr,e)}function xM(i,e){i.uniform2uiv(this.addr,e)}function yM(i,e){i.uniform3uiv(this.addr,e)}function _M(i,e){i.uniform4uiv(this.addr,e)}function vM(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fh(Km):o=$m;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function MM(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jm,r[o])}function bM(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fh(Zm):o=Qm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function SM(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jm,r[o])}function wM(i){switch(i){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return yM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return SM}}var Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},Id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function Lm(i,e){i.seq.push(e),i.map[e.id]=e}function TM(i,e,t){let n=i.name,s=n.length;for(Ad.lastIndex=0;;){let r=Ad.exec(n),o=Ad.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lm(t,c===void 0?new Cd(a,i,e):new Id(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Pd(a),Lm(t,d)),t=d}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);TM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var EM=37297,AM=0;function RM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Dm=new St;function CM(i){Ct._getMatrix(Dm,Ct.workingColorSpace,i);let e=`mat3( ${Dm.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+RM(i.getShaderSource(e),a)}else return r}function IM(i,e){let t=CM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PM={[qu]:"Linear",[Yu]:"Reinhard",[$u]:"Cineon",[Ku]:"ACESFilmic",[Ju]:"AgX",[ju]:"Neutral",[Zu]:"Custom"};function LM(i,e){let t=PM[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ch=new G;function NM(){Ct.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),e=ch.y.toFixed(4),t=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function UM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function FM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function Fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(OM,BM)}function BM(i,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ld(t)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(i){return i.replace(kM,zM)}function zM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var HM={[ar]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function GM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VM={[uo]:"ENVMAP_MODE_REFRACTION"};function WM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[Ba]:"ENVMAP_BLENDING_MULTIPLY",[jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function qM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=GM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WM(t),d=qM(t),h=DM(t),f=UM(r),m=s.createProgram(),S,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),g.length>0&&(g+=`
`)):(S=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),g=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?LM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,IM("linearToOutputTexel",t.outputColorSpace),NM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Ld(o),o=Fm(o,t),o=Om(o,t),a=Ld(a),a=Fm(a,t),a=Om(a,t),o=Bm(o),a=Bm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+S+o,E=y+g+a,_=Nm(s,s.VERTEX_SHADER,v),M=Nm(s,s.FRAGMENT_SHADER,E);s.attachShader(m,_),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(w){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(M)||"",b=N.trim(),z=D.trim(),W=B.trim(),O=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,M);else{let $=Um(s,_,"vertex"),Q=Um(s,M,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+b+`
`+$+`
`+Q)}else b!==""?dt("WebGLProgram: Program Info Log:",b):(z===""||W==="")&&(V=!1);V&&(w.diagnostics={runnable:O,programLog:b,vertexShader:{log:z,prefix:S},fragmentShader:{log:W,prefix:g}})}s.deleteShader(_),s.deleteShader(M),x=new xo(s,m),T=FM(s,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,EM)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}var $M=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dd(e),t.set(e,n)),n}},Dd=class{constructor(e){this.id=$M++,this.code=e,this.usedTimes=0}};function KM(i){return i===Cs||i===Va||i===Wa}function ZM(i,e,t,n,s,r){let o=new Jr,a=new Nd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,F,w,N,D){let B=w.fog,b=N.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||z,W),V=h[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&dt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let Q=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,ie=Q!==void 0?Q.length:0,Ie=0;b.morphAttributes.position!==void 0&&(Ie=1),b.morphAttributes.normal!==void 0&&(Ie=2),b.morphAttributes.color!==void 0&&(Ie=3);let Be,re,we,ke;if(V){let qe=Bi[V];Be=qe.vertexShader,re=qe.fragmentShader}else{Be=x.vertexShader,re=x.fragmentShader;let qe=a.getVertexShaderStage(x),p=a.getFragmentShaderStage(x);a.update(x,qe,p),we=qe.id,ke=p.id}let Fe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Qe=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,Je=!!x.map,Me=!!x.matcap,Xe=!!O,oe=Xe&&O.isPMREMTexture===!0,me=!!x.aoMap,xe=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,nt=!!x.displacementMap,et=!!x.emissiveMap,yt=!!x.metalnessMap,pt=!!x.roughnessMap,Tt=x.anisotropy>0,k=x.clearcoat>0,K=x.diffuseRoughness>0,ee=x.dispersion>0,ce=x.retroreflectivity>0,J=x.iridescence>0,Ee=x.sheen>0,be=x.transmission>0,Se=Tt&&!!x.anisotropyMap,L=k&&!!x.clearcoatMap,R=k&&!!x.clearcoatNormalMap,Z=k&&!!x.clearcoatRoughnessMap,ve=K&&!!x.diffuseRoughnessMap,ne=J&&!!x.iridescenceMap,ye=J&&!!x.iridescenceThicknessMap,Ae=Ee&&!!x.sheenColorMap,he=Ee&&!!x.sheenRoughnessMap,de=!!x.specularMap,De=!!x.specularColorMap,H=!!x.specularIntensityMap,fe=be&&!!x.transmissionMap,ue=be&&!!x.thicknessMap,ze=!!x.gradientMap,Oe=!!x.alphaMap,He=x.alphaTest>0,st=!!x.alphaHash,Mt=!!x.extensions,Ue=Fi;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let ot=oe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,gt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:re,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&N.instanceColor!==null,instancingMorph:Qe&&N.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:Me,envMap:Xe,envMapMode:Xe&&O.mapping,envMapPMREM:oe,envMapMaxLod:oe?ot.length-1:null,envMapSize:oe?ot[0].width:null,aoMap:me,lightMap:xe,bumpMap:Ne,normalMap:Te,displacementMap:nt,emissiveMap:et,normalMapObjectSpace:Te&&x.normalMapType===im,normalMapTangentSpace:Te&&x.normalMapType===go,packedNormalMap:Te&&x.normalMapType===go&&KM(x.normalMap.format),metalnessMap:yt,roughnessMap:pt,anisotropy:Tt,anisotropyMap:Se,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:K,diffuseRoughnessMap:ve,dispersion:ee,retroreflection:ce,iridescence:J,iridescenceMap:ne,iridescenceThicknessMap:ye,sheen:Ee,sheenColorMap:Ae,sheenRoughnessMap:he,specularMap:de,specularColorMap:De,specularIntensityMap:H,transmission:be,transmissionMap:fe,thicknessMap:ue,gradientMap:ze,opaque:x.transparent===!1&&x.blending===Rs&&x.alphaToCoverage===!1,alphaMap:Oe,alphaTest:He,alphaHash:st,combine:x.combine,mapUv:Je&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:xe&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:Te&&f(x.normalMap.channel),displacementMapUv:nt&&f(x.displacementMap.channel),emissiveMapUv:et&&f(x.emissiveMap.channel),metalnessMapUv:yt&&f(x.metalnessMap.channel),roughnessMapUv:pt&&f(x.roughnessMap.channel),anisotropyMapUv:Se&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:he&&f(x.sheenRoughnessMap.channel),specularMapUv:de&&f(x.specularMap.channel),specularColorMapUv:De&&f(x.specularColorMap.channel),specularIntensityMapUv:H&&f(x.specularIntensityMap.channel),transmissionMapUv:fe&&f(x.transmissionMap.channel),thicknessMapUv:ue&&f(x.thicknessMap.channel),alphaMapUv:Oe&&f(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Te||Tt),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!b.attributes.uv&&(Je||Oe),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.filter(qe=>qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===Gt,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(x.emissiveMap.colorSpace)===Gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&x.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function S(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)T.push(F),T.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(T,x),y(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function y(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=h[x.type],F;if(T){let w=Bi[T];F=vm.clone(w.uniforms)}else F=x.uniforms;return F}function E(x,T){let F=u.get(T);return F!==void 0?++F.usedTimes:(F=new YM(i,T,x,s),c.push(F),u.set(T,F)),F}function _(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:A}}function JM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,S,g,y){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:y},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=o(h),v.groupOrder=S,v.renderOrder=h.renderOrder,v.z=g,v.group=y),e++,v}function l(h,f,m,S,g,y,v){v.reversedDepth===!0&&(g=-g);let E=a(h,f,m,S,g,y);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,f,m,S,g,y){let v=a(h,f,m,S,g,y);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||jM),n.length>1&&n.sort(f||zm),s.length>1&&s.sort(f||zm)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function QM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hm,i.set(n,[o])):s>=r.length?(o=new Hm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function eb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new je};break;case"SpotLight":t={position:new G,direction:new G,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function tb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nb=0;function ib(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sb(i){let e=new eb,t=tb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new ft,o=new ft;function a(c){let u=0,d=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,S=0,g=0,y=0,v=0,E=0,_=0,M=0,A=0,x=0,T=0,F=0,w=0;c.sort(ib);for(let D=0,B=c.length;D<B;D++){let b=c[D],z=b.color,W=b.intensity,O=b.distance,V=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Cs?V=b.shadow.map.texture:V=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=z.r*W,d+=z.g*W,h+=z.b*W;else if(b.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(b.sh.coefficients[$],W);w++}else if(b.isSunLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Q=b.shadow,ie=t.get(b);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=V;let Ie=Q.getViewportCount();for(let Be=0;Be<Ie;Be++)n.sunShadowMatrix[S+Be]=Q.getMatrix(Be),n.sunShadowCascade[S+Be]=Q._cascadeData[Be];S+=Ie,m++}n.sun[f]=$,f++}else if(b.isDirectionalLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Q=b.shadow,ie=t.get(b);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=b.shadow.matrix,M++}n.directional[g]=$,g++}else if(b.isSpotLight){let $=e.get(b);$.position.setFromMatrixPosition(b.matrixWorld),$.color.copy(z).multiplyScalar(W),$.distance=O,$.coneCos=Math.cos(b.angle),$.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),$.decay=b.decay,n.spot[v]=$;let Q=b.shadow;if(b.map&&(n.spotLightMap[T]=b.map,T++,Q.updateMatrices(b),b.castShadow&&F++),n.spotLightMatrix[v]=Q.matrix,b.castShadow){let ie=t.get(b);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=V,x++}v++}else if(b.isRectAreaLight){let $=e.get(b);$.color.copy(z).multiplyScalar(W),$.halfWidth.set(b.width*.5,0,0),$.halfHeight.set(0,b.height*.5,0),n.rectArea[E]=$,E++}else if(b.isPointLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),$.distance=b.distance,$.decay=b.decay,b.castShadow){let Q=b.shadow,ie=t.get(b);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,ie.shadowCameraNear=Q.camera.near,ie.shadowCameraFar=Q.camera.far,n.pointShadow[y]=ie,n.pointShadowMap[y]=V,n.pointShadowMatrix[y]=b.shadow.matrix,A++}n.point[y]=$,y++}else if(b.isHemisphereLight){let $=e.get(b);$.skyColor.copy(b.color).multiplyScalar(W),$.groundColor.copy(b.groundColor).multiplyScalar(W),n.hemi[_]=$,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==y||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==_||N.numSunShadows!==m||N.numDirectionalShadows!==M||N.numPointShadows!==A||N.numSpotShadows!==x||N.numSpotMaps!==T||N.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=y,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=w,N.sunLength=f,N.directionalLength=g,N.pointLength=y,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=_,N.numSunShadows=m,N.numDirectionalShadows=M,N.numPointShadows=A,N.numSpotShadows=x,N.numSpotMaps=T,N.numLightProbes=w,n.version=nb++)}function l(c,u){let d=0,h=0,f=0,m=0,S=0,g=0,y=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let _=c[v];if(_.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(y),d++}else if(_.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),h++}else if(_.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),m++}else if(_.isRectAreaLight){let M=n.rectArea[S];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(y),o.identity(),r.copy(_.matrixWorld),r.premultiply(y),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(y),f++}else if(_.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(y),g++}}}return{setup:a,setupView:l,state:n}}function Gm(i){let e=new sb(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function rb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gm(i),e.set(s,[a])):r>=o.length?(a=new Gm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,lb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],cb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Vm=new ft,qa=new G,Rd=new G;function hb(i,e,t){let n=new Ts,s=new Ce,r=new Ce,o=new Wt,a=new lc,l=new cc,c={},u=t.maxTextureSize,d={[Ui]:qn,[qn]:Ui,[Yn]:Yn},h=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:ob,fragmentShader:ab}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Nt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let y=this.type;this.render=function(A,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Up&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let F=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(lr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=y!==this.type;B&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(z=>z.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,z=A.length;b<z;b++){let W=A[b],O=W.shadow;if(O===void 0){dt("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=$,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===co){if(W.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ai(s.x,s.y,{format:Cs,type:Ai,minFilter:an,magFilter:an,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new ns(s.x,s.y,ci),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=ji,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn}else W.isPointLight?(O.map=new $a(s.x),O.map.depthTexture=new da(s.x,Ei)):(O.map=new ai(s.x,s.y),O.map.depthTexture=new ns(s.x,s.y,Ei)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=ji,this.type===ar?(O.map.depthTexture.compareFunction=$?ld:ad,O.map.depthTexture.minFilter=an,O.map.depthTexture.magFilter=an):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,T);let ie=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let Ie=0;Ie<Q;Ie++){let Be=O.getCamera(Ie);if(W.isPointLight){let re=O.camera,we=O.matrix,ke=W.distance||re.far;ke!==re.far&&(re.far=ke,re.updateProjectionMatrix()),qa.setFromMatrixPosition(W.matrixWorld),re.position.copy(qa),Rd.copy(re.position),Rd.add(lb[Ie]),re.up.copy(cb[Ie]),re.lookAt(Rd),re.updateMatrixWorld(),we.makeTranslation(-qa.x,-qa.y,-qa.z),Vm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Vm,re.coordinateSystem,re.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(O.map),i.clear());let re=O.getViewport(Ie);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),D.viewport(o)}n=O.getFrustum(Ie),_(x,T,Be,W,ie,this.type)}O.isPointLightShadow!==!0&&this.type===co&&v(O,T),O.needsUpdate=!1}y=this.type,g.needsUpdate=!1,i.setRenderTarget(F,w,N)};function v(A,x){let T=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ai(s.x,s.y,{format:Cs,type:Ai}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,T,h,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,T,f,S,null)}function E(A,x,T,F){let w=null,N=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)w=N;else if(w=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,B=x.uuid,b=c[D];b===void 0&&(b={},c[D]=b);let z=b[B];z===void 0&&(z=w.clone(),b[B]=z,x.addEventListener("dispose",M)),w=z}if(w.visible=x.visible,w.wireframe=x.wireframe,F===co?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=T}return w}function _(A,x,T,F,w,N){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===co)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let b=e.update(A),z=A.material;if(Array.isArray(z)){let W=b.groups;for(let O=0,V=W.length;O<V;O++){let $=W[O],Q=z[$.materialIndex];if(Q&&Q.visible){let ie=E(A,Q,F,N);A.onBeforeShadow(i,A,x,T,b,ie,$),i.renderBufferDirect(T,null,b,ie,A,$),A.onAfterShadow(i,A,x,T,b,ie,$)}}}else if(z.visible){let W=E(A,z,F,N);A.onBeforeShadow(i,A,x,T,b,W,null),i.renderBufferDirect(T,null,b,W,A,null),A.onAfterShadow(i,A,x,T,b,W,null)}}let B=A.children;for(let b=0,z=B.length;b<z;b++)_(B[b],x,T,F,w,N)}function M(A){A.target.removeEventListener("dispose",M);for(let T in c){let F=c[T],w=A.target.uuid;w in F&&(F[w].dispose(),delete F[w])}}}function ub(i,e){function t(){let H=!1,fe=new Wt,ue=null,ze=new Wt(0,0,0,0);return{setMask:function(Oe){ue!==Oe&&!H&&(i.colorMask(Oe,Oe,Oe,Oe),ue=Oe)},setLocked:function(Oe){H=Oe},setClear:function(Oe,He,st,Mt,Ue){Ue===!0&&(Oe*=Mt,He*=Mt,st*=Mt),fe.set(Oe,He,st,Mt),ze.equals(fe)===!1&&(i.clearColor(Oe,He,st,Mt),ze.copy(fe))},reset:function(){H=!1,ue=null,ze.set(-1,0,0,0)}}}function n(){let H=!1,fe=!1,ue=null,ze=null,Oe=null;return{setReversed:function(He){if(fe!==He){let st=e.get("EXT_clip_control");He?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),fe=He;let Mt=Oe;Oe=null,this.setClear(Mt)}},getReversed:function(){return fe},setTest:function(He){He?Pe(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(He){ue!==He&&!H&&(i.depthMask(He),ue=He)},setFunc:function(He){if(fe&&(He=fm[He]),ze!==He){switch(He){case Hl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=He}},setLocked:function(He){H=He},setClear:function(He){Oe!==He&&(Oe=He,fe&&(He=1-He),i.clearDepth(He))},reset:function(){H=!1,ue=null,ze=null,Oe=null,fe=!1}}}function s(){let H=!1,fe=null,ue=null,ze=null,Oe=null,He=null,st=null,Mt=null,Ue=null;return{setTest:function(ot){H||(ot?Pe(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!H&&(i.stencilMask(ot),fe=ot)},setFunc:function(ot,gt,qe){(ue!==ot||ze!==gt||Oe!==qe)&&(i.stencilFunc(ot,gt,qe),ue=ot,ze=gt,Oe=qe)},setOp:function(ot,gt,qe){(He!==ot||st!==gt||Mt!==qe)&&(i.stencilOp(ot,gt,qe),He=ot,st=gt,Mt=qe)},setLocked:function(ot){H=ot},setClear:function(ot){Ue!==ot&&(i.clearStencil(ot),Ue=ot)},reset:function(){H=!1,fe=null,ue=null,ze=null,Oe=null,He=null,st=null,Mt=null,Ue=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],S=null,g=!1,y=null,v=null,E=null,_=null,M=null,A=null,x=null,T=new je(0,0,0),F=0,w=!1,N=null,D=null,B=null,b=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),O=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=V>=2);let Q=null,ie={},Ie=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),re=new Wt().fromArray(Ie),we=new Wt().fromArray(Be);function ke(H,fe,ue,ze){let Oe=new Uint8Array(4),He=i.createTexture();i.bindTexture(H,He),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<ue;st++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(fe+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return He}let Fe={};Fe[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(Xr),Ne(!1),Te(Gu),Pe(i.CULL_FACE),me(lr);function Pe(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Qe(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function $e(H,fe){return h[H]!==fe?(i.bindFramebuffer(H,fe),h[H]=fe,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Je(H,fe){let ue=m,ze=!1;if(H){ue=f.get(fe),ue===void 0&&(ue=[],f.set(fe,ue));let Oe=H.textures;if(ue.length!==Oe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let He=0,st=Oe.length;He<st;He++)ue[He]=i.COLOR_ATTACHMENT0+He;ue.length=Oe.length,ze=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ze=!0);ze&&i.drawBuffers(ue)}function Me(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let Xe={[cr]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};Xe[Bp]=i.MIN,Xe[kp]=i.MAX;let oe={[zp]:i.ZERO,[Oa]:i.ONE,[Hp]:i.SRC_COLOR,[Xu]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[Vp]:i.DST_ALPHA,[Gp]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[$p]:i.CONSTANT_COLOR,[Kp]:i.ONE_MINUS_CONSTANT_COLOR,[Zp]:i.CONSTANT_ALPHA,[Jp]:i.ONE_MINUS_CONSTANT_ALPHA};function me(H,fe,ue,ze,Oe,He,st,Mt,Ue,ot){if(H===lr){g===!0&&(Qe(i.BLEND),g=!1);return}if(g===!1&&(Pe(i.BLEND),g=!0),H!==_c){if(H!==y||ot!==w){if((v!==cr||M!==cr)&&(i.blendEquation(i.FUNC_ADD),v=cr,M=cr),ot)switch(H){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",H);break}else switch(H){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",H);break}E=null,_=null,A=null,x=null,T.set(0,0,0),F=0,y=H,w=ot}return}Oe=Oe||fe,He=He||ue,st=st||ze,(fe!==v||Oe!==M)&&(i.blendEquationSeparate(Xe[fe],Xe[Oe]),v=fe,M=Oe),(ue!==E||ze!==_||He!==A||st!==x)&&(i.blendFuncSeparate(oe[ue],oe[ze],oe[He],oe[st]),E=ue,_=ze,A=He,x=st),(Mt.equals(T)===!1||Ue!==F)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Ue),T.copy(Mt),F=Ue),y=H,w=!1}function xe(H,fe){H.side===Yn?Qe(i.CULL_FACE):Pe(i.CULL_FACE);let ue=H.side===qn;fe&&(ue=!ue),Ne(ue),H.blending===Rs&&H.transparent===!1?me(lr):me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ze=H.stencilWrite;a.setTest(ze),ze&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),et(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(H){N!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),N=H)}function Te(H){H!==Np?(Pe(i.CULL_FACE),H!==D&&(H===Gu?i.cullFace(i.BACK):H===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),D=H}function nt(H){H!==B&&(O&&i.lineWidth(H),B=H)}function et(H,fe,ue){H?(Pe(i.POLYGON_OFFSET_FILL),(b!==fe||z!==ue)&&(b=fe,z=ue,o.getReversed()&&(fe=-fe,ue=-ue),i.polygonOffset(fe,ue))):Qe(i.POLYGON_OFFSET_FILL)}function yt(H){H?Pe(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function pt(H){H===void 0&&(H=i.TEXTURE0+W-1),Q!==H&&(i.activeTexture(H),Q=H)}function Tt(H,fe,ue){ue===void 0&&(Q===null?ue=i.TEXTURE0+W-1:ue=Q);let ze=ie[ue];ze===void 0&&(ze={type:void 0,texture:void 0},ie[ue]=ze),(ze.type!==H||ze.texture!==fe)&&(Q!==ue&&(i.activeTexture(ue),Q=ue),i.bindTexture(H,fe||Fe[H]),ze.type=H,ze.texture=fe)}function k(){let H=ie[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(H){xt("WebGLState:",H)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(H){xt("WebGLState:",H)}}function ce(){try{i.texSubImage2D(...arguments)}catch(H){xt("WebGLState:",H)}}function J(){try{i.texSubImage3D(...arguments)}catch(H){xt("WebGLState:",H)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(H){xt("WebGLState:",H)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(H){xt("WebGLState:",H)}}function Se(){try{i.texStorage2D(...arguments)}catch(H){xt("WebGLState:",H)}}function L(){try{i.texStorage3D(...arguments)}catch(H){xt("WebGLState:",H)}}function R(){try{i.texImage2D(...arguments)}catch(H){xt("WebGLState:",H)}}function Z(){try{i.texImage3D(...arguments)}catch(H){xt("WebGLState:",H)}}function ve(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function ne(H,fe){d[H]!==fe&&(i.pixelStorei(H,fe),d[H]=fe)}function ye(H){re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function Ae(H){we.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),we.copy(H))}function he(H,fe){let ue=c.get(fe);ue===void 0&&(ue=new WeakMap,c.set(fe,ue));let ze=ue.get(H);ze===void 0&&(ze=i.getUniformBlockIndex(fe,H.name),i.uniformBlockBinding(fe,ze,ze),ue.set(H,ze))}function de(H,fe,ue){let Oe=c.get(fe).get(H);l[Oe]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,ue),l[Oe]=ue)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,ie={},h={},l={},f=new WeakMap,m=[],S=null,g=!1,y=null,v=null,E=null,_=null,M=null,A=null,x=null,T=new je(0,0,0),F=0,w=!1,N=null,D=null,B=null,b=null,z=null,re.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:Qe,bindFramebuffer:$e,drawBuffers:Je,useProgram:Me,setBlending:me,setMaterial:xe,setFlipSided:Ne,setCullFace:Te,setLineWidth:nt,setPolygonOffset:et,setScissorTest:yt,activeTexture:pt,bindTexture:Tt,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:R,texImage3D:Z,pixelStorei:ne,getParameter:ve,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:Se,texStorage3D:L,texSubImage2D:ce,texSubImage3D:J,compressedTexSubImage2D:Ee,compressedTexSubImage3D:be,scissor:ye,viewport:Ae,reset:De}}function db(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,S=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,R){return g?new OffscreenCanvas(L,R):$r("canvas")}function v(L,R,Z){let ve=1,ne=Se(L);if((ne.width>Z||ne.height>Z)&&(ve=Z/Math.max(ne.width,ne.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ye=Math.floor(ve*ne.width),Ae=Math.floor(ve*ne.height);h===void 0&&(h=y(ye,Ae));let he=R?y(ye,Ae):h;return he.width=ye,he.height=Ae,he.getContext("2d").drawImage(L,0,0,ye,Ae),dt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ye+"x"+Ae+")."),he}else return"data"in L&&dt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function E(L){return L.generateMipmaps}function _(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,R,Z,ve,ne,ye=!1){if(L!==null){if(i[L]!==void 0)return i[L];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;ve&&(Ae=e.get("EXT_texture_norm16"),Ae||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=R;if(R===i.RED&&(Z===i.FLOAT&&(he=i.R32F),Z===i.HALF_FLOAT&&(he=i.R16F),Z===i.UNSIGNED_BYTE&&(he=i.R8),Z===i.UNSIGNED_SHORT&&Ae&&(he=Ae.R16_EXT),Z===i.SHORT&&Ae&&(he=Ae.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.R8UI),Z===i.UNSIGNED_SHORT&&(he=i.R16UI),Z===i.UNSIGNED_INT&&(he=i.R32UI),Z===i.BYTE&&(he=i.R8I),Z===i.SHORT&&(he=i.R16I),Z===i.INT&&(he=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(he=i.RG32F),Z===i.HALF_FLOAT&&(he=i.RG16F),Z===i.UNSIGNED_BYTE&&(he=i.RG8),Z===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RG16_EXT),Z===i.SHORT&&Ae&&(he=Ae.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RG8UI),Z===i.UNSIGNED_SHORT&&(he=i.RG16UI),Z===i.UNSIGNED_INT&&(he=i.RG32UI),Z===i.BYTE&&(he=i.RG8I),Z===i.SHORT&&(he=i.RG16I),Z===i.INT&&(he=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Z===i.UNSIGNED_INT&&(he=i.RGB32UI),Z===i.BYTE&&(he=i.RGB8I),Z===i.SHORT&&(he=i.RGB16I),Z===i.INT&&(he=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Z===i.UNSIGNED_INT&&(he=i.RGBA32UI),Z===i.BYTE&&(he=i.RGBA8I),Z===i.SHORT&&(he=i.RGBA16I),Z===i.INT&&(he=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RGB16_EXT),Z===i.SHORT&&Ae&&(he=Ae.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),R===i.RGBA){let de=ye?Qo:Ct.getTransfer(ne);Z===i.FLOAT&&(he=i.RGBA32F),Z===i.HALF_FLOAT&&(he=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(he=de===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RGBA16_EXT),Z===i.SHORT&&Ae&&(he=Ae.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(L,R){let Z;return L?R===null||R===Ei||R===dr?Z=i.DEPTH24_STENCIL8:R===ci?Z=i.DEPTH32F_STENCIL8:R===po&&(Z=i.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ei||R===dr?Z=i.DEPTH_COMPONENT24:R===ci?Z=i.DEPTH_COMPONENT32F:R===po&&(Z=i.DEPTH_COMPONENT16),Z}function T(L,R){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==an?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function F(L){let R=new WeakRef(L);n.get(L).__ref=R,m.add(R),S.register(L,R,R)}function w(L){let R=n.get(L).__ref;R!==void 0&&(m.delete(R),S.unregister(R))}function N(L){B(L.target)}function D(L){b(L.target)}function B(L){L.removeEventListener("dispose",N),w(L),W(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function b(L){L.removeEventListener("dispose",D),w(L),V(L)}function z(){for(let L of m){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?b(R):B(R))}m.clear(),d.clear()}function W(L){let R=n.get(L);if(R.__webglInit===void 0)return;let Z=L.source,ve=f.get(Z);if(ve){let ne=ve[R.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(L),Object.keys(ve).length===0&&f.delete(Z)}n.remove(L)}function O(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let Z=L.source,ve=f.get(Z);delete ve[R.__cacheKey],o.memory.textures--}function V(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&B(Z),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(R.__webglFramebuffer[ne]))for(let ye=0;ye<R.__webglFramebuffer[ne].length;ye++)i.deleteFramebuffer(R.__webglFramebuffer[ne][ye]);else i.deleteFramebuffer(R.__webglFramebuffer[ne]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ne])}else{if(Array.isArray(R.__webglFramebuffer))for(let ne=0;ne<R.__webglFramebuffer.length;ne++)i.deleteFramebuffer(R.__webglFramebuffer[ne]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ne=0;ne<R.__webglColorRenderbuffer.length;ne++)R.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ne]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ve=L.textures;for(let ne=0,ye=ve.length;ne<ye;ne++){let Ae=n.get(ve[ne]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(ve[ne])}n.remove(L)}let $=0;function Q(){$=0}function ie(){return $}function Ie(L){$=L}function Be(){let L=$;return L>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,L}function re(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function we(L,R){let Z=n.get(L);if(L.isVideoTexture&&Ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ve=L.image;if(ve===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Z,L,R);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function ke(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){xe(Z,L,R);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function Fe(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){xe(Z,L,R);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function Pe(L,R){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){Ne(Z,L,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let Qe={[Ms]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},$e={[tn]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Je={[rm]:i.NEVER,[cd]:i.ALWAYS,[om]:i.LESS,[ad]:i.LEQUAL,[am]:i.EQUAL,[ld]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function Me(L,R){if(R.type===ci&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===an||R.magFilter===fo||R.magFilter===ur||R.magFilter===gi||R.minFilter===an||R.minFilter===fo||R.minFilter===ur||R.minFilter===gi)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Qe[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Qe[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Qe[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$e[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$e[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Je[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==ur&&R.minFilter!==gi||R.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Xe(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",N),F(R));let ve=R.source,ne=f.get(ve);ne===void 0&&(ne={},f.set(ve,ne));let ye=re(R);if(ye!==L.__cacheKey){ne[ye]===void 0&&(ne[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ne[ye].usedTimes++;let Ae=ne[L.__cacheKey];Ae!==void 0&&(ne[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&O(R)),L.__cacheKey=ye,L.__webglTexture=ne[ye].texture}return Z}function oe(L,R,Z){return Math.floor(Math.floor(L/Z)/R)}function me(L,R,Z,ve){let ye=L.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,ve,R.data);else{ye.sort((H,fe)=>H.start-fe.start);let Ae=0;for(let H=1;H<ye.length;H++){let fe=ye[Ae],ue=ye[H],ze=fe.start+fe.count,Oe=oe(ue.start,R.width,4),He=oe(fe.start,R.width,4);ue.start<=ze+1&&Oe===He&&oe(ue.start+ue.count-1,R.width,4)===Oe?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++Ae,ye[Ae]=ue)}ye.length=Ae+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let H=0,fe=ye.length;H<fe;H++){let ue=ye[H],ze=Math.floor(ue.start/4),Oe=Math.ceil(ue.count/4),He=ze%R.width,st=Math.floor(ze/R.width),Mt=Oe,Ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,st),t.texSubImage2D(i.TEXTURE_2D,0,He,st,Mt,Ue,Z,ve,R.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function xe(L,R,Z){let ve=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ve=i.TEXTURE_3D);let ne=Xe(L,R),ye=R.source;t.bindTexture(ve,L.__webglTexture,i.TEXTURE0+Z);let Ae=n.get(ye);if(ye.version!==Ae.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ue=Ct.getPrimaries(Ct.workingColorSpace),ot=R.colorSpace===hs?null:Ct.getPrimaries(R.colorSpace),gt=R.colorSpace===hs||Ue===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let de=v(R.image,!1,s.maxTextureSize);de=be(R,de);let De=r.convert(R.format,R.colorSpace),H=r.convert(R.type),fe=A(R.internalFormat,De,H,R.normalized,R.colorSpace,R.isVideoTexture);Me(ve,R);let ue,ze=R.mipmaps,Oe=R.isVideoTexture!==!0,He=Ae.__version===void 0||ne===!0,st=ye.dataReady,Mt=T(R,de);if(R.isDepthTexture)fe=x(R.format===cs,R.type),He&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,fe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,fe,de.width,de.height,0,De,H,null));else if(R.isDataTexture)if(ze.length>0){Oe&&He&&t.texStorage2D(i.TEXTURE_2D,Mt,fe,ze[0].width,ze[0].height);for(let Ue=0,ot=ze.length;Ue<ot;Ue++)ue=ze[Ue],Oe?st&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,ue.width,ue.height,De,H,ue.data):t.texImage2D(i.TEXTURE_2D,Ue,fe,ue.width,ue.height,0,De,H,ue.data);R.generateMipmaps=!1}else Oe?(He&&t.texStorage2D(i.TEXTURE_2D,Mt,fe,de.width,de.height),st&&me(R,de,De,H)):t.texImage2D(i.TEXTURE_2D,0,fe,de.width,de.height,0,De,H,de.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Oe&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,fe,ze[0].width,ze[0].height,de.depth);for(let Ue=0,ot=ze.length;Ue<ot;Ue++)if(ue=ze[Ue],R.format!==ei)if(De!==null)if(Oe){if(st)if(R.layerUpdates.size>0){let gt=Md(ue.width,ue.height,R.format,R.type);for(let qe of R.layerUpdates){let p=ue.data.subarray(qe*gt/ue.data.BYTES_PER_ELEMENT,(qe+1)*gt/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,qe,ue.width,ue.height,1,De,p)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,ue.width,ue.height,de.depth,De,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ue,fe,ue.width,ue.height,de.depth,0,ue.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?st&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,ue.width,ue.height,de.depth,De,H,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ue,fe,ue.width,ue.height,de.depth,0,De,H,ue.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Oe&&He&&t.texStorage2D(i.TEXTURE_2D,Mt,fe,ze[0].width,ze[0].height);for(let Ue=0,ot=ze.length;Ue<ot;Ue++)ue=ze[Ue],R.format!==ei?De!==null?Oe?st&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ue,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Ue,fe,ue.width,ue.height,0,ue.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?st&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,ue.width,ue.height,De,H,ue.data):t.texImage2D(i.TEXTURE_2D,Ue,fe,ue.width,ue.height,0,De,H,ue.data)}else if(R.isDataArrayTexture)if(Oe){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,fe,de.width,de.height,de.depth),st)if(R.layerUpdates.size>0){let Ue=Md(de.width,de.height,R.format,R.type);for(let ot of R.layerUpdates){let gt=de.data.subarray(ot*Ue/de.data.BYTES_PER_ELEMENT,(ot+1)*Ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,de.width,de.height,1,De,H,gt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,De,H,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,de.width,de.height,de.depth,0,De,H,de.data);else if(R.isData3DTexture)Oe?(He&&t.texStorage3D(i.TEXTURE_3D,Mt,fe,de.width,de.height,de.depth),st&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,De,H,de.data)):t.texImage3D(i.TEXTURE_3D,0,fe,de.width,de.height,de.depth,0,De,H,de.data);else if(R.isFramebufferTexture){if(He)if(Oe)t.texStorage2D(i.TEXTURE_2D,Mt,fe,de.width,de.height);else{let Ue=de.width,ot=de.height;for(let gt=0;gt<Mt;gt++)t.texImage2D(i.TEXTURE_2D,gt,fe,Ue,ot,0,De,H,null),Ue>>=1,ot>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let Ue=i.canvas;if(Ue.hasAttribute("layoutsubtree")||Ue.setAttribute("layoutsubtree","true"),de.parentNode!==Ue){Ue.appendChild(de),d.add(R),Ue.onpaint=ot=>{let gt=ot.changedElements;for(let qe of d)gt.includes(qe.image)&&(qe.needsUpdate=!0)},Ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let gt=i.RGBA,qe=i.RGBA,p=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,qe,p,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Oe&&He){let Ue=Se(ze[0]);t.texStorage2D(i.TEXTURE_2D,Mt,fe,Ue.width,Ue.height)}for(let Ue=0,ot=ze.length;Ue<ot;Ue++)ue=ze[Ue],Oe?st&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,De,H,ue):t.texImage2D(i.TEXTURE_2D,Ue,fe,De,H,ue);R.generateMipmaps=!1}else if(Oe){if(He){let Ue=Se(de);t.texStorage2D(i.TEXTURE_2D,Mt,fe,Ue.width,Ue.height)}st&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,H,de)}else t.texImage2D(i.TEXTURE_2D,0,fe,De,H,de);E(R)&&R.mipmapsAutoUpdate===!0&&_(ve),Ae.__version=ye.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Ne(L,R,Z){if(R.image.length!==6)return;let ve=Xe(L,R),ne=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let ye=n.get(ne);if(ne.version!==ye.__version||ve===!0){t.activeTexture(i.TEXTURE0+Z);let Ae=Ct.getPrimaries(Ct.workingColorSpace),he=R.colorSpace===hs?null:Ct.getPrimaries(R.colorSpace),de=R.colorSpace===hs||Ae===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let De=R.isCompressedTexture||R.image[0].isCompressedTexture,H=R.image[0]&&R.image[0].isDataTexture,fe=[];for(let qe=0;qe<6;qe++)!De&&!H?fe[qe]=v(R.image[qe],!0,s.maxCubemapSize):fe[qe]=H?R.image[qe].image:R.image[qe],fe[qe]=be(R,fe[qe]);let ue=fe[0],ze=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),He=A(R.internalFormat,ze,Oe,R.normalized,R.colorSpace),st=R.isVideoTexture!==!0,Mt=ye.__version===void 0||ve===!0,Ue=ne.dataReady,ot=T(R,ue);Me(i.TEXTURE_CUBE_MAP,R);let gt;if(R.isDepthTexture){if(He=x(R.format===cs,R.type),Mt)if(st)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,ue.width,ue.height);else for(let qe=0;qe<6;qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,ue.width,ue.height,0,ze,Oe,null)}else if(De){st&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,He,ue.width,ue.height);for(let qe=0;qe<6;qe++){gt=fe[qe].mipmaps;for(let p=0;p<gt.length;p++){let C=gt[p];R.format!==ei?ze!==null?st?Ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p,0,0,C.width,C.height,ze,C.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p,He,C.width,C.height,0,C.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p,0,0,C.width,C.height,ze,Oe,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p,He,C.width,C.height,0,ze,Oe,C.data)}}}else{if(gt=R.mipmaps,st&&Mt){gt.length>0&&ot++;let qe=Se(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,He,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(H){st?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,fe[qe].width,fe[qe].height,ze,Oe,fe[qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,fe[qe].width,fe[qe].height,0,ze,Oe,fe[qe].data);for(let p=0;p<gt.length;p++){let P=gt[p].image[qe].image;st?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p+1,0,0,P.width,P.height,ze,Oe,P.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p+1,He,P.width,P.height,0,ze,Oe,P.data)}}else{st?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ze,Oe,fe[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,ze,Oe,fe[qe]);for(let p=0;p<gt.length;p++){let C=gt[p];st?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p+1,0,0,ze,Oe,C.image[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,p+1,He,ze,Oe,C.image[qe])}}}E(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ye.__version=ne.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Te(L,R,Z,ve,ne,ye){let Ae=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),de=A(Z.internalFormat,Ae,he,Z.normalized,Z.colorSpace),De=n.get(R),H=n.get(Z);if(H.__renderTarget=R,!De.__hasExternalTextures){let fe=Math.max(1,R.width>>ye),ue=Math.max(1,R.height>>ye);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ye,de,fe,ue,R.depth,0,Ae,he,null):t.texImage2D(ne,ye,de,fe,ue,0,Ae,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),J(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ne,H.__webglTexture,0,ce(R)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ne,H.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let ve=R.depthTexture,ne=ve&&ve.isDepthTexture?ve.type:null,ye=x(R.stencilBuffer,ne),Ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(R),ye,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(R),ye,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,L)}else{let ve=R.textures;for(let ne=0;ne<ve.length;ne++){let ye=ve[ne],Ae=r.convert(ye.format,ye.colorSpace),he=r.convert(ye.type),de=A(ye.internalFormat,Ae,he,ye.normalized,ye.colorSpace);J(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(R),de,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(R),de,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,de,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(L,R,Z){let ve=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(R.depthTexture);ne.__renderTarget=R;let ye=ve?R.depthTexture.image[0]:R.depthTexture.image;(!ne.__webglTexture||ye.width!==R.width||ye.height!==R.height)&&(ye.width=R.width,ye.height=R.height,R.depthTexture.needsUpdate=!0),ve?Pe(R.depthTexture,0):we(R.depthTexture,0);let Ae=ne.__webglTexture,he=ce(R),de=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,De=R.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===ji)J(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,de,Ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,de,Ae,0);else if(R.depthTexture.format===cs)J(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,de,Ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,de,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(L){let R=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ve=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ve){let ne=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ve.removeEventListener("dispose",ne)};ve.addEventListener("dispose",ne),R.__depthDisposeCallback=ne}R.__boundDepthTexture=ve}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let ve=0;ve<6;ve++)et(R.__webglFramebuffer[ve],L,ve);else L.texture.mipmaps.length>0?et(R.__webglFramebuffer[0],L,0):et(R.__webglFramebuffer,L,0);else if(Z){R.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ve]),R.__webglDepthbuffer[ve]===void 0)R.__webglDepthbuffer[ve]=i.createRenderbuffer(),nt(R.__webglDepthbuffer[ve],L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ye)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),nt(R.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,R,Z){let ve=n.get(L);R!==void 0&&Te(ve.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&yt(L)}function Tt(L){let R=L.texture,Z=n.get(L),ve=n.get(R);L.addEventListener("dispose",D),F(L);let ne=L.textures,ye=L.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=R.version,o.memory.textures++),ye){Z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps.length>0){Z.__webglFramebuffer[he]=[];for(let de=0;de<R.mipmaps.length;de++)Z.__webglFramebuffer[he][de]=i.createFramebuffer()}else Z.__webglFramebuffer[he]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)Z.__webglFramebuffer[he]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let he=0,de=ne.length;he<de;he++){let De=n.get(ne[he]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&J(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let he=0;he<ne.length;he++){let de=ne[he];Z.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[he]);let De=r.convert(de.format,de.colorSpace),H=r.convert(de.type),fe=A(de.internalFormat,De,H,de.normalized,de.colorSpace,L.isXRRenderTarget===!0),ue=ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Z.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Me(i.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)Te(Z.__webglFramebuffer[he][de],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else Te(Z.__webglFramebuffer[he],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);E(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let he=0,de=ne.length;he<de;he++){let De=ne[he],H=n.get(De),fe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,H.__webglTexture),Me(fe,De),Te(Z.__webglFramebuffer,L,De,i.COLOR_ATTACHMENT0+he,fe,0),E(De)&&_(fe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ve.__webglTexture),Me(he,R),R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)Te(Z.__webglFramebuffer[de],L,R,i.COLOR_ATTACHMENT0,he,de);else Te(Z.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,he,0);E(R)?_(he):R.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&yt(L)}function k(L){let R=L.textures;for(let Z=0,ve=R.length;Z<ve;Z++){let ne=R[Z];if(E(ne)&&ne.mipmapsAutoUpdate===!0){let ye=M(L),Ae=n.get(ne).__webglTexture;t.bindTexture(ye,Ae),_(ye),t.unbindTexture()}}}let K=[];function ee(L){if(L.samples>0){if(J(L)===!1){let R=L.textures,Z=L.width,ve=L.height,ne=i.COLOR_BUFFER_BIT,ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(L),he=R.length>1;if(he)for(let De=0;De<R.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let De=0;De<R.length;De++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[De]);let H=n.get(R[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,Z,ve,0,0,Z,ve,ne,i.NEAREST),l===!0&&(K.length=0,K.push(i.COLOR_ATTACHMENT0+De),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&K.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<R.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[De]);let H=n.get(R[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ce(L){return Math.min(s.maxSamples,L.samples)}function J(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ee(L){let R=o.render.frame;u.get(L)!==R&&(u.set(L,R),L.update())}function be(L,R){let Z=L.colorSpace,ve=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Wn&&Z!==hs&&(Ct.getTransfer(Z)===Gt?(ve!==ei||ne!==Qn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),R}function Se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Q,this.getTextureUnits=ie,this.setTextureUnits=Ie,this.setTexture2D=we,this.setTexture2DArray=ke,this.setTexture3D=Fe,this.setTextureCube=Pe,this.rebindTextures=pt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=J,this.dispose=z}function fb(i,e){function t(n,s=hs){let r,o=Ct.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===td)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===rd)return i.RGB;if(n===ei)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===ka||n===za||n===Ha||n===Ga)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Pc||n===Lc||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===Va||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===th||n===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===Wa||n===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,Ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fd=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,S=typeof XRWebGLBinding<"u",g=new Ud,y={},v=t.getContextAttributes(),E=null,_=null,M=[],A=[],x=new Ce,T=null,F=null,w=new gn;w.viewport=new Wt;let N=new gn;N.viewport=new Wt;let D=[w,N],B=new xc,b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let we=M[re];return we===void 0&&(we=new jr,M[re]=we),we.getTargetRaySpace()},this.getControllerGrip=function(re){let we=M[re];return we===void 0&&(we=new jr,M[re]=we),we.getGripSpace()},this.getHand=function(re){let we=M[re];return we===void 0&&(we=new jr,M[re]=we),we.getHandSpace()};function W(re){let we=A.indexOf(re.inputSource);if(we===-1)return;let ke=M[we];ke!==void 0&&(ke.update(re.inputSource,re.frame,c||o),ke.dispatchEvent({type:re.type,data:re.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let re=0;re<M.length;re++){let we=A[re];we!==null&&(A[re]=null,M[re].disconnect(we))}b=null,z=null,g.reset();for(let re in y)delete y[re];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),F!==null){let re=F.camera;re.fov=F.fov,re.zoom=F.zoom,re.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Fe=null,Pe=null;v.depth&&(Pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=v.stencil?cs:ji,Fe=v.stencil?dr:Ei);let Qe={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new ai(h.textureWidth,h.textureHeight,{format:ei,type:Qn,depthTexture:new ns(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ke={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ai(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(re){for(let we=0;we<re.removed.length;we++){let ke=re.removed[we],Fe=A.indexOf(ke);Fe>=0&&(A[Fe]=null,M[Fe].disconnect(ke))}for(let we=0;we<re.added.length;we++){let ke=re.added[we],Fe=A.indexOf(ke);if(Fe===-1){for(let Qe=0;Qe<M.length;Qe++)if(Qe>=A.length){A.push(ke),Fe=Qe;break}else if(A[Qe]===null){A[Qe]=ke,Fe=Qe;break}if(Fe===-1)break}let Pe=M[Fe];Pe&&Pe.connect(ke)}}function $(re,we){we===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(we.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let we=re.near,ke=re.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(ke=g.depthFar)),B.near=N.near=w.near=we,B.far=N.far=w.far=ke,(b!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),b=B.near,z=B.far),B.layers.mask=re.layers.mask|6,w.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let Fe=re.parent,Pe=B.cameras;$(B,Fe);for(let Qe=0;Qe<Pe.length;Qe++)$(Pe[Qe],Fe);B.projectionMatrix.copy(w.projectionMatrix),B.projectionMatrixInverse.copy(w.projectionMatrixInverse),F===null&&re.isPerspectiveCamera&&(F={camera:re,fov:re.fov,zoom:re.zoom}),Q(re,B,Fe)};function Q(re,we,ke){ke===null?re.matrix.copy(we.matrixWorld):(re.matrix.copy(ke.matrixWorld),re.matrix.invert(),re.matrix.multiply(we.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(we.projectionMatrix),re.projectionMatrixInverse.copy(we.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Js*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(re){return y[re]};let ie=null;function Ie(re,we){if(u=we.getViewerPose(c||o),m=we,u!==null){let ke=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Fe=!1;ke.length!==B.cameras.length&&(B.cameras.length=0,Fe=!0);for(let Je=0;Je<ke.length;Je++){let Me=ke[Je],Xe=null;if(f!==null)Xe=f.getViewport(Me);else{let me=d.getViewSubImage(h,Me);Xe=me.viewport,Je===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let oe=D[Je];oe===void 0&&(oe=new gn,oe.layers.enable(Je),oe.viewport=new Wt,D[Je]=oe),oe.matrix.fromArray(Me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Je===0&&(B.matrix.copy(oe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Fe===!0&&B.cameras.push(oe)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Je=d.getDepthInformation(ke[0]);Je&&Je.isValid&&Je.texture&&g.init(Je,s.renderState)}if(Pe&&Pe.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Je=0;Je<ke.length;Je++){let Me=ke[Je].camera;if(Me){let Xe=y[Me];Xe||(Xe=new fa,y[Me]=Xe);let oe=d.getCameraImage(Me);Xe.sourceTexture=oe}}}}for(let ke=0;ke<M.length;ke++){let Fe=A[ke],Pe=M[ke];Fe!==null&&Pe!==void 0&&Pe.update(Fe,we,c||o)}ie&&ie(re,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),m=null}let Be=new Wm;Be.setAnimationLoop(Ie),this.setAnimationLoop=function(re){ie=re},this.dispose=function(){}}},gb=new ft,e0=new St;e0.set(-1,0,0,0,1,0,0,0,1);function xb(i,e){function t(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function n(g,y){y.color.getRGB(g.fogColor.value,yd(i)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function s(g,y,v,E,_){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),d(g,y)):y.isMeshPhongMaterial?(r(g,y),u(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),h(g,y),y.isMeshPhysicalMaterial&&f(g,y,_)):y.isMeshMatcapMaterial?(r(g,y),m(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),S(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(o(g,y),y.isLineDashedMaterial&&a(g,y)):y.isPointsMaterial?l(g,y,v,E):y.isSpriteMaterial?c(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,t(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===qn&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,t(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===qn&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,t(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,t(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let v=e.get(y),E=v.envMap,_=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(e0),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,g.aoMapTransform))}function o(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform))}function a(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function l(g,y,v,E){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*v,g.scale.value=E*.5,y.map&&(g.map.value=y.map,t(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function c(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function u(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function d(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function h(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function f(g,y,v){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===qn&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,y){y.matcap&&(g.matcap.value=y.matcap)}function S(g,y){let v=e.get(y).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yb(i,e,t,n){let s={},r={};function o(v,E){let _=E.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,E){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let M=E.program;n.updateUBOMapping(v,M);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let E=i.createBuffer(),_=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,x=_.length;A<x;A++){let T=_[A];if(Array.isArray(T))for(let F=0,w=T.length;F<w;F++)u(T[F],A,F,M);else u(T,A,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,_,M){if(h(v,E,_,M)===!0){let A=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let F=0;F<x.length;F++){let w=x[F],N=S(w,!0);d(w,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function d(v,E,_){typeof v=="number"||typeof v=="boolean"?E[_]=v:v.isMatrix3?(E[_]=v.elements[0],E[_+1]=v.elements[1],E[_+2]=v.elements[2],E[_+3]=0,E[_+4]=v.elements[3],E[_+5]=v.elements[4],E[_+6]=v.elements[5],E[_+7]=0,E[_+8]=v.elements[6],E[_+9]=v.elements[7],E[_+10]=v.elements[8],E[_+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-_),_):v.toArray(E,_)}function h(v,E,_,M){let A=v.value,x=E+"_"+_;if(Array.isArray(A)){M[x]===void 0&&(M[x]=[]);let T=M[x],F=!1;for(let w=0;w<A.length;w++)f(A[w],T,w)===!0&&(F=!0);return F}return f(A,M,x)}function f(v,E,_){if(E[_]===void 0)return typeof v=="number"||typeof v=="boolean"?E[_]=v:ArrayBuffer.isView(v)?E[_]=v.slice():E[_]=v.clone(),!0;{let M=E[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return E[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let E=v.uniforms,_=0,M=16;for(let x=0,T=E.length;x<T;x++){let F=Array.isArray(E[x])?E[x]:[E[x]];for(let w=0,N=F.length;w<N;w++){let D=F[w],B=Array.isArray(D.value)?D.value:[D.value],b=Array.isArray(E[x])||Array.isArray(D.value),z=_;for(let O=0,V=B.length;O<V;O++){let $=B[O],Q=S($,b),ie=_%M,Ie=ie%Q.boundary,Be=ie+Ie;_+=Ie,Be!==0&&M-Be<Q.storage&&(_+=M-Be),O===0&&(z=_),_+=Q.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let A=_%M;return A>0&&(_+=M-A),v.__size=_,v.__cache={},this}function S(v,E){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function y(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:y}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function vb(){return Oi===null&&(Oi=new ws(_b,16,16,Cs,Ai),Oi.name="DFG_LUT",Oi.minFilter=an,Oi.magFilter=an,Oi.wrapS=fi,Oi.wrapT=fi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var uh=class{constructor(e={}){let{canvas:t=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Qn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let S=f,g=new Set([Cc,Rc,Ac]),y=new Set([Qn,Ei,po,dr,wc,Tc]),v=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,A=null,x=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,D=null,B=null,b=null,z=null;this._outputColorSpace=en;let W=0,O=0,V=null,$=-1,Q=null,ie=new Wt,Ie=new Wt,Be=null,re=new je(0),we=0,ke=t.width,Fe=t.height,Pe=1,Qe=null,$e=null,Je=new Wt(0,0,ke,Fe),Me=new Wt(0,0,ke,Fe),Xe=!1,oe=new Ts,me=new Jl,xe=!1,Ne=!1,Te=new ft,nt=new G,et=new Wt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Tt(){return V===null?Pe:1}let k=n;function K(I,X){return t.getContext(I,X)}let ee,ce,J,Ee,be,Se,L,R,Z,ve,ne,ye,Ae,he,de,De,H,fe,ue,ze,Oe,He,st;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",qe,!1),k===null){let X="webgl2";if(k=K(X,I),k===null)throw K(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(I){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),xt("WebGLRenderer: "+I.message),I}function Mt(){ee=new Pv(k),ee.init(),Oe=new fb(k,ee),ce=new vv(k,ee,e,Oe),J=new ub(k,ee),ce.reversedDepthBuffer&&h&&J.buffers.depth.setReversed(!0),B=k.createFramebuffer(),b=k.createFramebuffer(),z=k.createFramebuffer(),Ee=new Dv(k),be=new JM,Se=new db(k,ee,J,be,ce,Oe,Ee),L=new Iv(w),R=new Fx(k),He=new yv(k,R),Z=new Lv(k,R,Ee,He),ve=new Fv(k,Z,R,He,Ee),fe=new Uv(k,ce,Se),de=new Mv(be),ne=new ZM(w,L,ee,ce,He,de),ye=new xb(w,be),Ae=new QM,he=new rb(ee),H=new xv(w,L,J,ve,m,l),De=new hb(w,ve,ce),st=new yb(k,Ee,ce,J),ue=new _v(k,ee,Ee),ze=new Nv(k,ee,Ee),Ee.programs=ne.programs,w.capabilities=ce,w.extensions=ee,w.properties=be,w.renderLists=Ae,w.shadowMap=De,w.state=J,w.info=Ee}S!==Qn&&(F=new Bv(S,t.width,t.height,a,s,r));let Ue=new Fd(w,k);this.xr=Ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=ee.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ee.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(I){I!==void 0&&(Pe=I,this.setSize(ke,Fe,!1))},this.getSize=function(I){return I.set(ke,Fe)},this.setSize=function(I,X,ae=!0){if(Ue.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=I,Fe=X,t.width=Math.floor(I*Pe),t.height=Math.floor(X*Pe),ae===!0&&(t.style.width=I+"px",t.style.height=X+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(ke*Pe,Fe*Pe).floor()},this.setDrawingBufferSize=function(I,X,ae){ke=I,Fe=X,Pe=ae,t.width=Math.floor(I*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(S===Qn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ie)},this.getViewport=function(I){return I.copy(Je)},this.setViewport=function(I,X,ae,j){I.isVector4?Je.set(I.x,I.y,I.z,I.w):Je.set(I,X,ae,j),J.viewport(ie.copy(Je).multiplyScalar(Tt()).round())},this.getScissor=function(I){return I.copy(Me)},this.setScissor=function(I,X,ae,j){I.isVector4?Me.set(I.x,I.y,I.z,I.w):Me.set(I,X,ae,j),J.scissor(Ie.copy(Me).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(I){J.setScissorTest(Xe=I)},this.setOpaqueSort=function(I){Qe=I},this.setTransparentSort=function(I){$e=I},this.getClearColor=function(I){return I.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,ae=!0){let j=0;if(I){let se=!1;if(V!==null){let Ve=V.texture.format;se=g.has(Ve)}if(se){let Ve=V.texture.type,it=y.has(Ve),We=H.getClearColor(),Ke=H.getClearAlpha(),at=We.r,bt=We.g,Lt=We.b;it?(v[0]=at,v[1]=bt,v[2]=Lt,v[3]=Ke,k.clearBufferuiv(k.COLOR,0,v)):(E[0]=at,E[1]=bt,E[2]=Lt,E[3]=Ke,k.clearBufferiv(k.COLOR,0,E))}else j|=k.COLOR_BUFFER_BIT}X&&(j|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),D=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),H.dispose(),Ae.dispose(),he.dispose(),Se.dispose(),be.dispose(),L.dispose(),ve.dispose(),Z.dispose(),He.dispose(),st.dispose(),ne.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",pe),Ue.removeEventListener("sessionend",Re),Le.stop()};function ot(I){I.preventDefault(),ea("WebGLRenderer: Context Lost."),N=!0}function gt(){ea("WebGLRenderer: Context Restored."),N=!1;let I=Ee.autoReset,X=De.enabled,ae=De.autoUpdate,j=De.needsUpdate,se=De.type;Mt(),Ee.autoReset=I,De.enabled=X,De.autoUpdate=ae,De.needsUpdate=j,De.type=se}function qe(I){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function p(I){let X=I.target;X.removeEventListener("dispose",p),C(X)}function C(I){P(I),be.remove(I)}function P(I){let X=be.get(I).programs;X!==void 0&&(X.forEach(function(ae){ne.releaseProgram(ae)}),I.isShaderMaterial&&ne.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,ae,j,se,Ve){X===null&&(X=yt);let it=se.isMesh&&se.matrixWorld.determinantAffine()<0,We=wr(I,X,ae,j,se);J.setMaterial(j,it);let Ke=ae.index,at=1;if(j.wireframe===!0){if(Ke=Z.getWireframeAttribute(ae),Ke===void 0)return;at=2}let bt=ae.drawRange,Lt=ae.attributes.position,lt=bt.start*at,Ot=(bt.start+bt.count)*at;Ve!==null&&(lt=Math.max(lt,Ve.start*at),Ot=Math.min(Ot,(Ve.start+Ve.count)*at)),Ke!==null?(lt=Math.max(lt,0),Ot=Math.min(Ot,Ke.count)):Lt!=null&&(lt=Math.max(lt,0),Ot=Math.min(Ot,Lt.count));let dn=Ot-lt;if(dn<0||dn===1/0)return;He.setup(se,j,We,ae,Ke);let Kt,qt=ue;if(Ke!==null&&(Kt=R.get(Ke),qt=ze,qt.setIndex(Kt)),se.isMesh)j.wireframe===!0?(J.setLineWidth(j.wireframeLinewidth*Tt()),qt.setMode(k.LINES)):qt.setMode(k.TRIANGLES);else if(se.isLine){let Ln=j.linewidth;Ln===void 0&&(Ln=1),J.setLineWidth(Ln*Tt()),se.isLineSegments?qt.setMode(k.LINES):se.isLineLoop?qt.setMode(k.LINE_LOOP):qt.setMode(k.LINE_STRIP)}else se.isPoints?qt.setMode(k.POINTS):se.isSprite&&qt.setMode(k.TRIANGLES);if(se.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))qt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Ln=se._multiDrawStarts,ct=se._multiDrawCounts,Gn=se._multiDrawCount,zt=Ke?R.get(Ke).bytesPerElement:1,Hs=be.get(j).currentProgram.getUniforms();for(let Nn=0;Nn<Gn;Nn++)Hs.setValue(k,"_gl_DrawID",Nn),qt.render(Ln[Nn]/zt,ct[Nn])}else if(se.isInstancedMesh)qt.renderInstances(lt,dn,se.count);else if(ae.isInstancedBufferGeometry){let Ln=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ct=Math.min(ae.instanceCount,Ln);qt.renderInstances(lt,dn,ct)}else qt.render(lt,dn)};function U(I,X,ae,j){D!==null&&I.isNodeMaterial&&D.setObject(j,I),xe===!0&&de.setState(I,ae,!1),I.transparent===!0&&I.side===Yn&&I.forceSinglePass===!1?(I.side=qn,I.needsUpdate=!0,$t(I,X,j),I.side=Ui,I.needsUpdate=!0,$t(I,X,j),I.side=Yn):$t(I,X,j)}this.compile=function(I,X,ae=null){ae===null&&(ae=I),D!==null&&D.renderStart(I,X,ae),A=he.get(ae),A.init(X),T.push(A),ae.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(A.pushLight(se),se.castShadow&&A.pushShadow(se))}),I!==ae&&I.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(A.pushLight(se),se.castShadow&&A.pushShadow(se))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),Ne=this.localClippingEnabled,xe=de.init(this.clippingPlanes,Ne),xe===!0&&de.setGlobalState(this.clippingPlanes,X),D!==null&&De.render(A.state.shadowsArray,ae,X);let j=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ve=se.material;if(Ve)if(Array.isArray(Ve))for(let it=0;it<Ve.length;it++){let We=Ve[it];U(We,ae,X,se),j.add(We)}else U(Ve,ae,X,se),j.add(Ve)}),A=T.pop(),D!==null&&D.renderEnd(),j},this.compileAsync=function(I,X,ae=null){let j=this.compile(I,X,ae);return new Promise(se=>{function Ve(){if(j.forEach(function(it){let Ke=be.get(it).currentProgram;(Ke===void 0||Ke.isReady())&&j.delete(it)}),j.size===0){se(I);return}setTimeout(Ve,10)}ee.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let q=null;function Y(I){q&&q(I)}function pe(){Le.stop()}function Re(){Le.start()}let Le=new Wm;Le.setAnimationLoop(Y),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(I){q=I,Ue.setAnimationLoop(I),I===null?Le.stop():Le.start()},Ue.addEventListener("sessionstart",pe),Ue.addEventListener("sessionend",Re),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(I,X);let ae=Ue.enabled===!0&&Ue.isPresenting===!0,j=F!==null&&(V===null||ae)&&F.begin(w,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(X),X=Ue.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,X,V),A=he.get(I,T.length),A.init(X),A.state.textureUnits=Se.getTextureUnits(),T.push(A),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?me.setFromArrayCamera(X):oe.setFromProjectionMatrix(Te,pi,X.reversedDepth),Ne=this.localClippingEnabled,xe=de.init(this.clippingPlanes,Ne),M=Ae.get(I,x.length),M.init(),x.push(M),this.info.render.frame++,Ue.enabled===!0&&Ue.isPresenting===!0){let it=w.xr.getDepthSensingMesh();it!==null&&rt(it,X,-1/0,w.sortObjects)}rt(I,X,0,w.sortObjects),M.finish(),D!==null&&D.updateLights(A.state.lightsArray),w.sortObjects===!0&&M.sort(Qe,$e),pt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,pt&&H.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),xe===!0&&de.beginShadows();let se=A.state.shadowsArray;if(De.render(se,I,X),xe===!0&&de.endShadows(),(j&&F.hasRenderPass())===!1){let it=M.opaque,We=M.transmissive;if(A.setupLights(),X.isArrayCamera){let Ke=X.cameras;if(We.length>0)for(let at=0,bt=Ke.length;at<bt;at++){let Lt=Ke[at];ge(it,We,I,Lt)}pt&&H.render(I);for(let at=0,bt=Ke.length;at<bt;at++){let Lt=Ke[at];_e(M,I,Lt,Lt.viewport)}}else We.length>0&&ge(it,We,I,X),pt&&H.render(I),_e(M,I,X)}V!==null&&O===0&&(Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V)),j&&F.end(w),I.isScene===!0&&I.onAfterRender(w,I,X),He.resetDefaultState(),$=-1,Q=null,T.pop(),T.length>0?(A=T[T.length-1],Se.setTextureUnits(A.state.textureUnits),xe===!0&&de.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,D!==null&&D.renderEnd()};function rt(I,X,ae,j){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)A.pushLight(I),I.castShadow&&A.pushShadow(I);else if(I.isSprite){let it=X.isArrayCamera?me:oe;if(!I.frustumCulled||I.intersectsFrustum(it)){j&&et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Te);let We=ve.update(I),Ke=I.material;Ke.visible&&M.push(I,We,Ke,ae,et.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let it=X.isArrayCamera?me:oe;if(!I.frustumCulled||I.intersectsFrustum(it)){let We=ve.update(I),Ke=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),et.copy(I.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),et.copy(We.boundingSphere.center)),et.applyMatrix4(I.matrixWorld).applyMatrix4(Te)),Array.isArray(Ke)){let at=We.groups;for(let bt=0,Lt=at.length;bt<Lt;bt++){let lt=at[bt],Ot=Ke[lt.materialIndex];Ot&&Ot.visible&&M.push(I,We,Ot,ae,et.z,lt,X)}}else Ke.visible&&M.push(I,We,Ke,ae,et.z,null,X)}}}let Ve=I.children;for(let it=0,We=Ve.length;it<We;it++)rt(Ve[it],X,ae,j)}function _e(I,X,ae,j){let{opaque:se,transmissive:Ve,transparent:it}=I;A.setupLightsView(ae),xe===!0&&de.setGlobalState(w.clippingPlanes,ae),j&&J.viewport(ie.copy(j)),se.length>0&&ut(se,X,ae),Ve.length>0&&ut(Ve,X,ae),it.length>0&&ut(it,X,ae),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ge(I,X,ae,j){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){let lt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new ai(1,1,{generateMipmaps:!0,type:lt?Ai:Qn,minFilter:gi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ve=A.state.transmissionRenderTarget[j.id],it=j.viewport||ie;Ve.setSize(it.z*w.transmissionResolutionScale,it.w*w.transmissionResolutionScale);let We=w.getRenderTarget(),Ke=w.getActiveCubeFace(),at=w.getActiveMipmapLevel();w.setRenderTarget(Ve),w.getClearColor(re),we=w.getClearAlpha(),we<1&&w.setClearColor(16777215,.5),w.clear(),pt&&H.render(ae);let bt=w.toneMapping;w.toneMapping=Fi;let Lt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),xe===!0&&de.setGlobalState(w.clippingPlanes,j),ut(I,ae,j),Se.updateMultisampleRenderTarget(Ve),Se.updateRenderTargetMipmap(Ve),ee.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ot=0,dn=X.length;Ot<dn;Ot++){let Kt=X[Ot],{object:qt,geometry:Ln,material:ct,group:Gn}=Kt;if(ct.side===Yn&&qt.layers.test(j.layers)){let zt=ct.side;ct.side=qn,ct.needsUpdate=!0,mt(qt,ae,j,Ln,ct,Gn),ct.side=zt,ct.needsUpdate=!0,lt=!0}}lt===!0&&(Se.updateMultisampleRenderTarget(Ve),Se.updateRenderTargetMipmap(Ve))}w.setRenderTarget(We,Ke,at),w.setClearColor(re,we),Lt!==void 0&&(j.viewport=Lt),w.toneMapping=bt}function ut(I,X,ae){let j=X.isScene===!0?X.overrideMaterial:null;for(let se=0,Ve=I.length;se<Ve;se++){let it=I[se],{object:We,geometry:Ke,group:at}=it,bt=it.material;bt.allowOverride===!0&&j!==null&&(bt=j),We.layers.test(ae.layers)&&mt(We,X,ae,Ke,bt,at)}}function mt(I,X,ae,j,se,Ve){D!==null&&se.isNodeMaterial&&D.setObject(I,se),I.onBeforeRender(w,X,ae,j,se,Ve),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(w,X,ae,j,I,Ve),se.transparent===!0&&se.side===Yn&&se.forceSinglePass===!1?(se.side=qn,se.needsUpdate=!0,w.renderBufferDirect(ae,X,j,se,I,Ve),se.side=Ui,se.needsUpdate=!0,w.renderBufferDirect(ae,X,j,se,I,Ve),se.side=Yn):w.renderBufferDirect(ae,X,j,se,I,Ve),I.onAfterRender(w,X,ae,j,se,Ve)}function Sn(I){let X=0;for(let ae of I)ae.texture!==null&&X++;return X}function $t(I,X,ae){X.isScene!==!0&&(X=yt);let j=be.get(I),se=A.state.lights,Ve=A.state.shadowsArray,it=se.state.version,We=ne.getParameters(I,se.state,Ve,X,ae,A.state.lightProbeGridArray),Ke=ne.getProgramCacheKey(We),at=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let bt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=L.get(I.envMap||j.environment,bt),j.envMapRotation=j.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,at===void 0&&(I.addEventListener("dispose",p),at=new Map,j.programs=at,j.programVariants=new Map);let Lt=at.get(Ke);if(Lt!==void 0){if(j.currentProgram===Lt&&j.lightsStateVersion===it)return nn(I,We),Lt}else We.uniforms=ne.getUniforms(I),D!==null&&I.isNodeMaterial&&D.build(I,ae,We),I.onBeforeCompile(We,w),Lt=ne.acquireProgram(We,Ke),at.set(Ke,Lt),j.uniforms=We.uniforms;let lt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(lt.clippingPlanes=de.uniform),nn(I,We),j.needsLights=zs(I),j.lightsStateVersion=it,j.needsLights&&(lt.ambientLightColor.value=se.state.ambient,lt.lightProbe.value=se.state.probe,lt.sunLights.value=se.state.sun,lt.sunLightShadows.value=se.state.sunShadow,lt.directionalLights.value=se.state.directional,lt.directionalLightShadows.value=se.state.directionalShadow,lt.spotLights.value=se.state.spot,lt.spotLightShadows.value=se.state.spotShadow,lt.rectAreaLights.value=se.state.rectArea,lt.ltc_1.value=se.state.rectAreaLTC1,lt.ltc_2.value=se.state.rectAreaLTC2,lt.pointLights.value=se.state.point,lt.pointLightShadows.value=se.state.pointShadow,lt.hemisphereLights.value=se.state.hemi,lt.sunShadowMatrix.value=se.state.sunShadowMatrix,lt.sunShadowCascade.value=se.state.sunShadowCascade,lt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,lt.spotLightMatrix.value=se.state.spotLightMatrix,lt.spotLightMap.value=se.state.spotLightMap,lt.pointShadowMatrix.value=se.state.pointShadowMatrix),j.numLightProbeGrids=Sn(A.state.lightProbeGridArray),j.currentProgram=Lt,j.uniformsList=null,Lt}function Pn(I,X,ae,j,se){let Ve=be.get(I),it=Ve.currentProgram.id+","+j+","+se,We=Ve.programVariants.get(it);return We===void 0?(We=$t(I,X,ae),Ve.programVariants.set(it,We)):(Ve.currentProgram=We,Ve.uniformsList=null,Ve.outputColorSpace=j,Ve.toneMapping=se),We}function wn(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=xo.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function nn(I,X){let ae=be.get(I);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function wr(I,X,ae,j,se){X.isScene!==!0&&(X=yt),Se.resetTextureUnits();let Ve=X.fog,it=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,We=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ct.workingColorSpace,Ke=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,at=L.get(j.envMap||it,Ke),bt=j.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Lt=!!ae.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),lt=!!ae.morphAttributes.position,Ot=!!ae.morphAttributes.normal,dn=!!ae.morphAttributes.color,Kt=Fi;j.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Kt=w.toneMapping);let qt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ln=qt!==void 0?qt.length:0,ct=be.get(j),Gn=A.state.lights;if(xe===!0&&(Ne===!0||I!==Q)){let sn=I===Q&&j.id===$;de.setState(j,I,sn)}let zt=!1,Hs=!1;j.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==Gn.state.version||se.isBatchedMesh&&ct.batching===!1||!se.isBatchedMesh&&ct.batching===!0||se.isBatchedMesh&&ct.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ct.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ct.instancing===!1||!se.isInstancedMesh&&ct.instancing===!0||se.isSkinnedMesh&&ct.skinning===!1||!se.isSkinnedMesh&&ct.skinning===!0||se.isInstancedMesh&&ct.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ct.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ct.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ct.instancingMorph===!1&&se.morphTexture!==null||ct.envMap!==at||j.fog===!0&&ct.fog!==Ve||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==de.numPlanes||ct.numIntersection!==de.numIntersection)||ct.vertexAlphas!==bt||ct.vertexTangents!==Lt||ct.morphTargets!==lt||ct.morphNormals!==Ot||ct.morphColors!==dn||ct.morphTargetsCount!==Ln||ct.numLightProbeGrids!==Sn(A.state.lightProbeGridArray)?zt=!0:(ct.outputColorSpace!==We||ct.toneMapping!==Kt)&&(Hs=!0):(zt=!0,ct.__version=j.version);let Nn=ct.currentProgram;(zt===!0||Hs===!0)&&(Nn=Hs===!0?Pn(j,X,se,We,Kt):$t(j,X,se),D&&j.isNodeMaterial&&D.onUpdateProgram(j,Nn,ct));let ll=!1,ps=!1,Gs=!1,kt=Nn.getUniforms(),An=ct.uniforms;if(J.useProgram(Nn.program)&&(ll=!0,ps=!0,Gs=!0),j.id!==$&&($=j.id,ps=!0),ll||Q!==I){J.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),kt.setValue(k,"projectionMatrix",I.projectionMatrix),kt.setValue(k,"viewMatrix",I.matrixWorldInverse);let Tn=kt.map.cameraPosition;Tn!==void 0&&Tn.setValue(k,nt.setFromMatrixPosition(I.matrixWorld)),ce.logarithmicDepthBuffer&&kt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),Q!==I&&(Q=I,ps=!0,Gs=!0)}if(ct.needsLights&&(Gn.state.sunShadowMap.length>0&&kt.setValue(k,"sunShadowMap",Gn.state.sunShadowMap,Se),Gn.state.directionalShadowMap.length>0&&kt.setValue(k,"directionalShadowMap",Gn.state.directionalShadowMap,Se),Gn.state.spotShadowMap.length>0&&kt.setValue(k,"spotShadowMap",Gn.state.spotShadowMap,Se),Gn.state.pointShadowMap.length>0&&kt.setValue(k,"pointShadowMap",Gn.state.pointShadowMap,Se)),se.isSkinnedMesh){kt.setOptional(k,se,"bindMatrix"),kt.setOptional(k,se,"bindMatrixInverse");let sn=se.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),kt.setValue(k,"boneTexture",sn.boneTexture,Se))}se.isBatchedMesh&&(kt.setOptional(k,se,"batchingTexture"),kt.setValue(k,"batchingTexture",se._matricesTexture,Se),kt.setOptional(k,se,"batchingIdTexture"),kt.setValue(k,"batchingIdTexture",se._indirectTexture,Se),kt.setOptional(k,se,"batchingColorTexture"),se._colorsTexture!==null&&kt.setValue(k,"batchingColorTexture",se._colorsTexture,Se));let bi=ae.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&fe.update(se,ae,Nn),(ps||ct.receiveShadow!==se.receiveShadow)&&(ct.receiveShadow=se.receiveShadow,kt.setValue(k,"receiveShadow",se.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(An.envMapIntensity.value=X.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=vb()),ps){if(kt.setValue(k,"toneMappingExposure",w.toneMappingExposure),ct.needsLights&&$n(An,Gs),Ve&&j.fog===!0&&ye.refreshFogUniforms(An,Ve),ye.refreshMaterialUniforms(An,j,Pe,Fe,A.state.transmissionRenderTarget[I.id]),ct.needsLights&&ct.numLightProbeGrids>0){let sn=_,Tn=0;for(let Vi of A.state.lightProbeGridArray)Vi.texture!==null&&(sn.textures[Tn]=Vi.texture,sn.min[Tn]=Vi.boundingBox.min,sn.max[Tn]=Vi.boundingBox.max,sn.resolution[Tn]=Vi.resolution,Tn++);for(let Vi in sn)sn[Vi].length=Tn;An.probesSH.value=sn.textures,An.probesMin.value=sn.min,An.probesMax.value=sn.max,An.probesResolution.value=sn.resolution}xo.upload(k,wn(ct),An,Se)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xo.upload(k,wn(ct),An,Se),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(k,"center",se.center),kt.setValue(k,"modelViewMatrix",se.modelViewMatrix),kt.setValue(k,"normalMatrix",se.normalMatrix),kt.setValue(k,"modelMatrix",se.matrixWorld),j.uniformsGroups!==void 0){let sn=j.uniformsGroups;for(let Tn=0,Vi=sn.length;Tn<Vi;Tn++){let Ff=sn[Tn];st.update(Ff,Nn),st.bind(Ff,Nn)}}return Nn}function $n(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function zs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,X,ae){let j=be.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),be.get(I.texture).__webglTexture=X,be.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ae,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let ae=be.get(I);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,ae=0){V=I,W=X,O=ae;let j=null,se=!1,Ve=!1;if(I){let We=be.get(I);if(We.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(k.FRAMEBUFFER,We.__webglFramebuffer),ie.copy(I.viewport),Ie.copy(I.scissor),Be=I.scissorTest,J.viewport(ie),J.scissor(Ie),J.setScissorTest(Be),$=-1;return}else if(We.__webglFramebuffer===void 0)Se.setupRenderTarget(I);else if(We.__hasExternalTextures)Se.rebindTextures(I,be.get(I.texture).__webglTexture,be.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let bt=I.depthTexture;if(We.__boundDepthTexture!==bt){if(bt!==null&&be.has(bt)&&(I.width!==bt.image.width||I.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ve=!0);let at=be.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(at[X])?j=at[X][ae]:j=at[X],se=!0):I.samples>0&&Se.useMultisampledRTT(I)===!1?j=be.get(I).__webglMultisampledFramebuffer:Array.isArray(at)?j=at[ae]:j=at,ie.copy(I.viewport),Ie.copy(I.scissor),Be=I.scissorTest}else ie.copy(Je).multiplyScalar(Pe).floor(),Ie.copy(Me).multiplyScalar(Pe).floor(),Be=Xe;if(ae!==0&&(j=B),J.bindFramebuffer(k.FRAMEBUFFER,j)&&J.drawBuffers(I,j),J.viewport(ie),J.scissor(Ie),J.setScissorTest(Be),se){let We=be.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,We.__webglTexture,ae)}else if(Ve){let We=X;for(let Ke=0;Ke<I.textures.length;Ke++){let at=be.get(I.textures[Ke]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ke,at.__webglTexture,ae,We)}}else if(I!==null&&ae!==0){let We=be.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,ae)}$=-1};function Tr(I){let X=be.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=ce.textureFormatReadable(I.format),X.__typeReadable=ce.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,ae,j,se,Ve,it,We=0){if(!(I&&I.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(Ke=Ke[it],Array.isArray(Ke)&&(Ke=Ke[0])),Ke){J.bindFramebuffer(k.FRAMEBUFFER,Ke);try{let at=I.textures[We],bt=at.format,Lt=at.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let lt=Tr(at);if(lt.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-j&&ae>=0&&ae<=I.height-se&&k.readPixels(X,ae,j,se,Oe.convert(bt),Oe.convert(Lt),Ve)}finally{let at=V!==null?be.get(V).__webglFramebuffer:null;J.bindFramebuffer(k.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(I,X,ae,j,se,Ve,it,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(Ke=Ke[it],Array.isArray(Ke)&&(Ke=Ke[0])),Ke)if(X>=0&&X<=I.width-j&&ae>=0&&ae<=I.height-se){J.bindFramebuffer(k.FRAMEBUFFER,Ke);let at=I.textures[We],bt=at.format,Lt=at.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let lt=Tr(at);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.bufferData(k.PIXEL_PACK_BUFFER,Ve.byteLength,k.STREAM_READ),k.readPixels(X,ae,j,se,Oe.convert(bt),Oe.convert(Lt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let dn=V!==null?be.get(V).__webglFramebuffer:null;J.bindFramebuffer(k.FRAMEBUFFER,dn);let Kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dm(k,Kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ot),k.deleteSync(Kt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,ae=0){let j=Math.pow(2,-ae),se=Math.floor(I.image.width*j),Ve=Math.floor(I.image.height*j),it=X!==null?X.x:0,We=X!==null?X.y:0;Se.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,ae,0,0,it,We,se,Ve),J.unbindTexture()},this.copyTextureToTexture=function(I,X,ae=null,j=null,se=0,Ve=0){let it,We,Ke,at,bt,Lt,lt,Ot,dn,Kt=I.isCompressedTexture?I.mipmaps[Ve]:I.image;if(ae!==null)it=ae.max.x-ae.min.x,We=ae.max.y-ae.min.y,Ke=ae.isBox3?ae.max.z-ae.min.z:1,at=ae.min.x,bt=ae.min.y,Lt=ae.isBox3?ae.min.z:0;else{let kt=Math.pow(2,-se);it=Math.floor(Kt.width*kt),We=Math.floor(Kt.height*kt),I.isDataArrayTexture?Ke=Kt.depth:I.isData3DTexture?Ke=Math.floor(Kt.depth*kt):Ke=1,at=0,bt=0,Lt=0}j!==null?(lt=j.x,Ot=j.y,dn=j.z):(lt=0,Ot=0,dn=0);let qt=Oe.convert(X.format),Ln=Oe.convert(X.type),ct;X.isData3DTexture?(Se.setTexture3D(X,0),ct=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Se.setTexture2DArray(X,0),ct=k.TEXTURE_2D_ARRAY):(Se.setTexture2D(X,0),ct=k.TEXTURE_2D),J.activeTexture(k.TEXTURE0),J.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),J.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),J.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let Gn=J.getParameter(k.UNPACK_ROW_LENGTH),zt=J.getParameter(k.UNPACK_IMAGE_HEIGHT),Hs=J.getParameter(k.UNPACK_SKIP_PIXELS),Nn=J.getParameter(k.UNPACK_SKIP_ROWS),ll=J.getParameter(k.UNPACK_SKIP_IMAGES);J.pixelStorei(k.UNPACK_ROW_LENGTH,Kt.width),J.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Kt.height),J.pixelStorei(k.UNPACK_SKIP_PIXELS,at),J.pixelStorei(k.UNPACK_SKIP_ROWS,bt),J.pixelStorei(k.UNPACK_SKIP_IMAGES,Lt);let ps=I.isDataArrayTexture||I.isData3DTexture,Gs=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let kt=be.get(I),An=be.get(X),bi=be.get(kt.__renderTarget),sn=be.get(An.__renderTarget);J.bindFramebuffer(k.READ_FRAMEBUFFER,bi.__webglFramebuffer),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Tn=0;Tn<Ke;Tn++)ps&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(I).__webglTexture,se,Lt+Tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(X).__webglTexture,Ve,dn+Tn)),k.blitFramebuffer(at,bt,at+it,bt+We,lt,Ot,lt+it,Ot+We,k.DEPTH_BUFFER_BIT,k.NEAREST);J.bindFramebuffer(k.READ_FRAMEBUFFER,null),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||be.has(I)){let kt=be.get(I),An=be.get(X);J.bindFramebuffer(k.READ_FRAMEBUFFER,b),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let bi=0;bi<Ke;bi++)ps?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,se,Lt+bi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,se),Gs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,An.__webglTexture,Ve,dn+bi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,An.__webglTexture,Ve),se!==0?k.blitFramebuffer(at,bt,at+it,bt+We,lt,Ot,lt+it,Ot+We,k.COLOR_BUFFER_BIT,k.NEAREST):Gs?k.copyTexSubImage3D(ct,Ve,lt,Ot,dn+bi,at,bt,it,We):k.copyTexSubImage2D(ct,Ve,lt,Ot,at,bt,it,We);J.bindFramebuffer(k.READ_FRAMEBUFFER,null),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Gs?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(ct,Ve,lt,Ot,dn,it,We,Ke,qt,Ln,Kt.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(ct,Ve,lt,Ot,dn,it,We,Ke,qt,Kt.data):k.texSubImage3D(ct,Ve,lt,Ot,dn,it,We,Ke,qt,Ln,Kt):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ve,lt,Ot,it,We,qt,Ln,Kt.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ve,lt,Ot,Kt.width,Kt.height,qt,Kt.data):k.texSubImage2D(k.TEXTURE_2D,Ve,lt,Ot,it,We,qt,Ln,Kt);J.pixelStorei(k.UNPACK_ROW_LENGTH,Gn),J.pixelStorei(k.UNPACK_IMAGE_HEIGHT,zt),J.pixelStorei(k.UNPACK_SKIP_PIXELS,Hs),J.pixelStorei(k.UNPACK_SKIP_ROWS,Nn),J.pixelStorei(k.UNPACK_SKIP_IMAGES,ll),Ve===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&k.generateMipmap(ct),J.unbindTexture()},this.initRenderTarget=function(I){be.get(I).__webglFramebuffer===void 0&&Se.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Se.setTextureCube(I,0):I.isData3DTexture?Se.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Se.setTexture2DArray(I,0):Se.setTexture2D(I,0),J.unbindTexture()},this.resetState=function(){W=0,O=0,V=null,J.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var vt=(i,e,t)=>i<e?e:i>t?t:i,Is=(i,e,t)=>i+(e-i)*t,vo=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),pr=i=>i*i*(3-2*i),qw=Math.PI*2;function Mb(i,e=0,t=0,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)^Math.imul(n|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}var vn=(i,e,t,n)=>Mb(i,e,t,n)/4294967296;function mr(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>n+Math.floor(t()*(s-n+1)),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.state=()=>e,t.setState=n=>{e=n>>>0},t}function ph(i){let e=(n,s)=>vn(n,s,i),t=(n,s)=>{let r=Math.floor(n),o=Math.floor(s),a=pr(n-r),l=pr(s-o),c=e(r,o),u=e(r+1,o),d=e(r,o+1),h=e(r+1,o+1);return Is(Is(c,u,a),Is(d,h,a),l)};return t.fbm=(n,s,r=4)=>{let o=0,a=.5,l=1,c=0;for(let u=0;u<r;u++)o+=a*t(n*l,s*l),c+=a,a*=.5,l*=2.03;return o/c},t}var tt=mr(1592594996^Date.now()&65535);function mh(i){let e=new Int32Array(i),t=new Float64Array(i),n=0;return{get size(){return n},clear(){n=0},push(s,r){if(n>=e.length){let a=new Int32Array(e.length*2),l=new Float64Array(e.length*2);a.set(e),l.set(t),e=a,t=l}let o=n++;for(;o>0;){let a=o-1>>1;if(t[a]<=r)break;e[o]=e[a],t[o]=t[a],o=a}e[o]=s,t[o]=r},pop(){let s=e[0],r=e[--n],o=t[n],a=0;for(;;){let l=2*a+1;if(l>=n||(l+1<n&&t[l+1]<t[l]&&l++,t[l]>=o))break;e[a]=e[l],t[a]=t[l],a=l}return e[a]=r,t[a]=o,s}}}var le={NONE:0,GRASS:1,CROP:2,BRUSH:3,FOREST:4,TOWN:5,HOUSE:6,ROAD:7,WATER:8,ROCK:9,PAD:10,SAND:11},Zt=[];Zt[le.GRASS]={k:1,burn:7,I:.55,mext:.62,name:"grass"};Zt[le.CROP]={k:1.15,burn:6,I:.6,mext:.6,name:"crops"};Zt[le.BRUSH]={k:.6,burn:15,I:.85,mext:.7,name:"brush"};Zt[le.FOREST]={k:.36,burn:32,I:1,mext:.75,name:"forest"};Zt[le.TOWN]={k:.75,burn:9,I:.5,mext:.7,name:"gardens"};Zt[le.HOUSE]={k:.62,burn:45,I:1.25,mext:.95,name:"buildings"};for(let i of[le.NONE,le.ROAD,le.WATER,le.ROCK,le.PAD,le.SAND])Zt[i]={k:0,burn:0,I:0,mext:1,name:"bare"};var t0={n:[.5,0],s:[.5,1],w:[0,.5],e:[1,.5]};function bb(i,e,t){let n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,l]=t[s+1],c=a-r,u=l-o,d=c*c+u*u||1,h=vt(((i-r)*c+(e-o)*u)/d,0,1),f=r+c*h-i,m=o+u*h-e,S=f*f+m*m;S<n&&(n=S)}return Math.sqrt(n)}function n0(i,e){let t=i.size||80,n=i.size||80,s=t*n,r=mr(e*2654435761^5369127),o=ph(e*7+1),a=ph(e*13+5),l=ph(e*31+9),c=i.relief??4,u=i.terrain||"hills",d=(i.axis??r.range(0,180))*Math.PI/180,h=Math.cos(d),f=Math.sin(d),m=i.axisAt??.5,S=t+1,g=new Float32Array(S*(n+1)),y=1e9,v=-1e9;for(let K=0;K<=n;K++)for(let ee=0;ee<=t;ee++){let ce=(o.fbm(ee/21,K/21,4)-.45)*2,J=(ee/t-.5)*-f+(K/n-m)*h;u==="ridge"?ce=ce*.55+(1-pr(vt(Math.abs(J)/.42,0,1)))*1.5:u==="valley"?ce=ce*.5+pr(vt(Math.abs(J)/.45,0,1))*1.6:u==="slope"?ce=ce*.5+(J+.5)*1.4:u==="flat"&&(ce=ce*.35),g[K*S+ee]=ce,y=Math.min(y,ce),v=Math.max(v,ce)}let E=Math.max(.3,v-y)/(u==="flat"?.35:1);for(let K=0;K<g.length;K++)g[K]=.35+(g[K]-y)/E*c;let _=(i.lakes||[]).map(([K,ee,ce])=>({x:K*t,y:ee*n,r:ce*t})),M=null;if(i.river){let K=t0[i.river.from||"n"],ee=t0[i.river.to||"s"],ce=(i.river.a??K[0])*t,J=(i.river.a2??K[1])*n,Ee=(i.river.b??ee[0])*t,be=(i.river.b2??ee[1])*n,Se=[],L=24,R=-(be-J),Z=Ee-ce,ve=Math.hypot(R,Z)||1;for(let de=0;de<=L;de++){let De=de/L,H=(l(De*3.1,7.3)-.5)*t*.32*(i.river.wiggle??1)*Math.sin(De*Math.PI);Se.push([Is(ce,Ee,De)+R/ve*H,Is(J,be,De)+Z/ve*H])}let ne=Se[0],ye=Se[1],Ae=Se[L],he=Se[L-1];Se.unshift([ne[0]*2-ye[0]-(ye[0]-ne[0])*3,ne[1]*2-ye[1]-(ye[1]-ne[1])*3]),Se.push([Ae[0]*2-he[0]+(Ae[0]-he[0])*3,Ae[1]*2-he[1]+(Ae[1]-he[1])*3]),M={pts:Se,w:i.river.w??1.4}}for(let K=0;K<=n;K++)for(let ee=0;ee<=t;ee++){let ce=K*S+ee,J=g[ce];for(let Ee of _){let be=Math.hypot(ee-Ee.x,K-Ee.y)/Ee.r;be<1.25&&(J=Math.min(J,Is(-1.1,Math.max(J,.5),pr(vt((be-.62)/.63,0,1)))))}if(M){let Ee=bb(ee,K,M.pts);Ee<M.w+4&&(J=Math.min(J,Is(-.9,Math.max(J,.45),pr(vt((Ee-M.w)/4,0,1))))),Ee<M.w&&(J=Math.min(J,-.9))}g[ce]=J}let A=new Float32Array(s),x=new Uint8Array(s),T=new Uint8Array(s);for(let K=0;K<n;K++)for(let ee=0;ee<t;ee++){let ce=g[K*S+ee],J=g[K*S+ee+1],Ee=g[(K+1)*S+ee],be=g[(K+1)*S+ee+1],Se=K*t+ee;A[Se]=(ce+J+Ee+be)/4,x[Se]=A[Se]<0?le.WATER:le.GRASS}let F=(K,ee)=>K<0||ee<0||K>=t||ee>=n?-1:ee*t+K,w=K=>x[K]===le.WATER&&!T[K],N=K=>{let ee=K%t,ce=K/t|0,J=0;for(let[Ee,be]of[[1,0],[0,1],[-1,0],[0,-1]]){let Se=F(ee+Ee,ce+be);Se>=0&&(J=Math.max(J,Math.abs(A[Se]-A[K])))}return J},D=(K,ee)=>{let ce=-1,J=1e9;for(let Ee=Math.max(0,(ee|0)-14);Ee<Math.min(n,(ee|0)+15);Ee++)for(let be=Math.max(0,(K|0)-14);be<Math.min(t,(K|0)+15);be++){let Se=Ee*t+be;if(x[Se]===le.WATER)continue;let L=Math.hypot(be-K,Ee-ee)+N(Se)*6;L<J&&(J=L,ce=Se)}return ce},B=mh(s*4),b=new Float32Array(s),z=new Int32Array(s),W=new Uint8Array(s);function O(K,ee,ce){b.fill(1e9),z.fill(-1),W.fill(0),B.clear(),b[K]=0,B.push(K,0);let J=ee%t,Ee=ee/t|0;for(;B.size;){let Se=B.pop();if(W[Se])continue;if(W[Se]=1,Se===ee)break;let L=Se%t,R=Se/t|0;for(let[Z,ve]of[[1,0],[-1,0],[0,1],[0,-1]]){let ne=F(L+Z,R+ve);if(ne<0||W[ne])continue;let ye=1+Math.abs(A[ne]-A[Se])*7+(x[ne]===le.WATER?9:0)+(x[ne]===le.ROAD?-.55:0)+(x[ne]===le.HOUSE?1e4:0)+(ce?ce(ne):0),Ae=b[Se]+ye;Ae<b[ne]&&(b[ne]=Ae,z[ne]=Se,B.push(ne,Ae+(Math.abs(L+Z-J)+Math.abs(R+ve-Ee))*.6))}}let be=[];for(let Se=ee;Se>=0&&(be.push(Se),Se!==K);Se=z[Se]);return be.reverse()}let V=[];function $(K,ee="road"){if(!(K.length<2)){for(let ce of K)x[ce]===le.WATER&&(T[ce]=1),x[ce]=le.ROAD;V.push({cells:K,kind:ee})}}let Q=i.base||"s",ie=i.baseAt??.5,Ie=Q==="n"?F(Math.round(ie*(t-1)),0):Q==="s"?F(Math.round(ie*(t-1)),n-1):F(Q==="w"?0:t-1,Math.round(ie*(n-1)));for(let K=0;K<t&&x[Ie]===le.WATER;K++){let ee=Ie%t,ce=Ie/t|0;Ie=Q==="n"||Q==="s"?F((ee+1)%t,ce):F(ee,(ce+1)%n)}let Be=Ie%t,re=Ie/t|0,we=Q==="w"?1:Q==="e"?-1:0,ke=Q==="n"?1:Q==="s"?-1:0,Fe={x:Be+.5+we*3,y:re+.5+ke*3,entry:{x:Be+.5,y:re+.5},side:Q,cells:[]},Pe=Math.round(Fe.x-.5)+(ke?2:0),Qe=Math.round(Fe.y-.5)+(we?2:0);for(let K=-1;K<=1;K++)for(let ee=-1;ee<=1;ee++){let ce=F(Pe+ee,Qe+K);ce>=0&&(x[ce]=le.PAD,T[ce]=0,Fe.cells.push(ce))}Fe.pad={x:Pe+.5,y:Qe+.5};let $e=null;if(i.town){let K=D(i.town.x*t,i.town.y*n);$e={x:K%t+.5,y:(K/t|0)+.5,r:i.town.r??7,houses:[]}}let Je=i.exit||{n:"s",s:"n",e:"w",w:"e"}[Q],Me=i.exitAt??.5,Xe=Je==="n"?[Me*t,0]:Je==="s"?[Me*t,n-1]:Je==="w"?[0,Me*n]:[t-1,Me*n],oe=D(Xe[0],Xe[1]),me=Ie;if(!i.noRoads)if($e){let K=F(Math.floor($e.x),Math.floor($e.y));$(O(me,K)),i.deadEnd||$(O(K,oe));let ee=4,ce=Math.ceil($e.r/ee),J=Math.floor($e.x),Ee=Math.floor($e.y),be=!i.town.vertical;for(let Se=-ce;Se<=ce;Se++)for(let L of[be,!be]){if(L!==be&&Se!==0)continue;let R=[];for(let Z=-$e.r;Z<=$e.r;Z++){let ve=L?J+Z:J+Se*ee,ne=L?Ee+Se*ee:Ee+Z,ye=F(ve,ne);ye>=0&&x[ye]!==le.WATER&&x[ye]!==le.PAD&&Math.hypot(ve-J,ne-Ee)<=$e.r+.5&&N(ye)<.9?R.push(ye):(R.length>3&&$(R.slice(),"street"),R.length=0)}R.length>3&&$(R,"street")}}else $(O(me,oe));for(let K of i.roads||[]){let ee=D(K[0]*t,K[1]*n),ce=D(K[2]*t,K[3]*n);$(O(ee,ce))}if(!i.noRoads){let K=Fe.cells[4]??Fe.cells[0],ee=-1,ce=1e9;for(let J=0;J<s;J++)if(x[J]===le.ROAD){let Ee=Math.abs(J%t-K%t)+Math.abs((J/t|0)-(K/t|0));Ee<ce&&(ce=Ee,ee=J)}ee>=0&&ce>1&&$(O(K,ee).filter(J=>x[J]!==le.PAD),"street")}let xe=[],Ne=(K,ee,ce)=>{if(x[K]!==le.GRASS&&x[K]!==le.TOWN&&x[K]!==le.CROP)return null;x[K]=le.HOUSE;let J=K%t,Ee=K/t|0,be=0,Se=-1;for(let[R,Z,ve]of[[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){let ne=F(J+R,Ee+Z);if(ne>=0&&x[ne]===le.ROAD){be=ve,Se=ne;break}}let L={id:xe.length,i:K,x:J+.5,y:Ee+.5,kind:ee,residents:ce,rot:be,door:Se,state:"ok",burnt:0};return xe.push(L),L};if($e){let K=[];for(let J=0;J<s;J++){if(x[J]!==le.GRASS)continue;let Ee=J%t,be=J/t|0,Se=Math.hypot(Ee+.5-$e.x,be+.5-$e.y);if(Se>$e.r+1.2||N(J)>.8)continue;let L=!1;for(let[R,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){let ve=F(Ee+R,be+Z);ve>=0&&x[ve]===le.ROAD&&(L=!0)}L&&K.push([Se+r()*2.5,J])}K.sort((J,Ee)=>J[0]-Ee[0]);let ee=i.town.houses??14,ce=i.town.residents??0;for(let[,J]of K){if($e.houses.length>=ee)break;let Ee=Ne(J,r()<.12?"shop":"house",r()<ce?r.int(1,4):0);Ee&&$e.houses.push(Ee)}for(let J=0;J<s;J++){if(x[J]!==le.GRASS)continue;let Ee=J%t,be=J/t|0;Math.hypot(Ee+.5-$e.x,be+.5-$e.y)<=$e.r+1.5&&(x[J]=le.TOWN)}}let Te=[];for(let K of i.farms||[]){let ee=D(K[0]*t,K[1]*n);if(ee<0)continue;let ce=ee%t,J=ee/t|0,Ee=K[2]??7,be=K[3]??5;for(let ne=J-be;ne<=J+be;ne++)for(let ye=ce-Ee;ye<=ce+Ee;ye++){let Ae=F(ye,ne);Ae<0||x[Ae]!==le.GRASS||N(Ae)>.7||Math.abs(ye-ce)<=1&&Math.abs(ne-J)<=1||(ye-ce+100)%5===0&&r()<.8||(x[Ae]=le.CROP)}let Se=Ne(ee,"farm",r()<(K[4]??.9)?r.int(2,4):0),L=F(ce+1,J)>=0&&x[F(ce+1,J)]===le.GRASS?F(ce+1,J):F(ce-1,J);L>=0&&(x[L]===le.CROP&&(x[L]=le.GRASS),Ne(L,"barn",0));let R=-1,Z=1e9;for(let ne=0;ne<s;ne++)if(x[ne]===le.ROAD){let ye=Math.hypot(ne%t-ce,(ne/t|0)-J);ye<Z&&(Z=ye,R=ne)}let ve=F(ce,J+1)>=0&&x[F(ce,J+1)]!==le.HOUSE?F(ce,J+1):F(ce,J-1);if(R>=0&&ve>=0&&$(O(ve,R,ne=>x[ne]===le.CROP?2:0),"track"),Se){Se.door=-1;for(let[ne,ye,Ae]of[[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){let he=F(ce+ne,J+ye);if(he>=0&&x[he]===le.ROAD){Se.rot=Ae,Se.door=he;break}}}Te.push({x:ce+.5,y:J+.5})}for(let K of[...i.lodge?[[...i.lodge,"lodge"]]:[],...i.cabins||[]]){let ee=D(K[0]*t,K[1]*n),ce=Ne(ee,K[3]||"cabin",K[2]??2);if(ce&&ce.door<0){let J=-1,Ee=1e9;for(let R=0;R<s;R++)if(x[R]===le.ROAD){let Z=Math.hypot(R%t-ee%t,(R/t|0)-(ee/t|0));Z<Ee&&(Ee=Z,J=R)}let be=ee%t,Se=ee/t|0,L=[[0,1],[1,0],[0,-1],[-1,0]].map(([R,Z])=>F(be+R,Se+Z)).find(R=>R>=0&&x[R]!==le.WATER&&x[R]!==le.HOUSE);J>=0&&L!==void 0&&($(O(L,J),"track"),ce.door=L)}}let nt=new Float32Array(s).fill(99);{let K=[];for(let ee=0;ee<s;ee++)x[ee]===le.WATER&&!T[ee]&&(nt[ee]=0,K.push(ee));for(let ee=0;ee<K.length;ee++){let ce=K[ee],J=ce%t,Ee=ce/t|0;for(let[be,Se]of[[1,0],[-1,0],[0,1],[0,-1]]){let L=F(J+be,Ee+Se);L>=0&&nt[L]>nt[ce]+1&&(nt[L]=nt[ce]+1,K.push(L))}}}let et=[];for(let K=0;K<s;K++){if(x[K]!==le.GRASS)continue;let ee=K%t,ce=K/t|0;if(nt[K]<=1&&A[K]<.3&&i.sand!==!1){x[K]=le.SAND;continue}if(N(K)>1&&l(ee/5,ce/5)>.55){x[K]=le.ROCK;continue}et.push([a.fbm(ee/13,ce/13,3)+A[K]/Math.max(1,c)*.22+(l(ee/3.3,ce/3.3)-.5)*.18-(nt[K]<3?.1:0),K])}et.sort((K,ee)=>ee[0]-K[0]);let yt=Math.round(et.length*(i.forest??.35)),pt=Math.round(et.length*(i.brush??.2));for(let K=0;K<et.length;K++){let ee=et[K][1];x[ee]=K<yt?le.FOREST:K<yt+pt?le.BRUSH:le.GRASS}for(let K of xe){if(K.kind!=="cabin"&&K.kind!=="lodge")continue;let ee=K.kind==="lodge"?3.2:2.4;for(let ce=Math.floor(K.y-ee);ce<=Math.floor(K.y+ee);ce++)for(let J=Math.floor(K.x-ee);J<=Math.floor(K.x+ee);J++){let Ee=F(J,ce);Ee<0||Math.hypot(J+.5-K.x,ce+.5-K.y)<=ee&&(x[Ee]===le.FOREST||x[Ee]===le.BRUSH)&&(x[Ee]=le.GRASS)}}for(let K=0;K<s;K++){let ee=K%t,ce=K/t|0;Math.hypot(ee+.5-Fe.pad.x,ce+.5-Fe.pad.y)<3.2&&(x[K]===le.FOREST||x[K]===le.BRUSH)&&(x[K]=le.GRASS)}let Tt=new Float32Array(s);for(let K=0;K<s;K++){let ee=K%t,ce=K/t|0;Tt[K]=vt(.1+(nt[K]<6?(6-nt[K])*.035:0)+(l(ee/9+11,ce/9)-.5)*.12-A[K]/Math.max(1,c)*.05,0,.5)}let k=[];if($e){let K=[];for(let ee=0;ee<s;ee++)x[ee]===le.ROAD&&Math.hypot(ee%t+.5-$e.x,(ee/t|0)+.5-$e.y)<$e.r&&K.push(ee);for(let ee of K){if(k.length>=(i.hydrants??4))break;k.every(ce=>Math.hypot(ce%t-ee%t,(ce/t|0)-(ee/t|0))>5)&&r()<.5&&k.push(ee)}}return k.push(Fe.cells[4]??Fe.cells[0]),{W:t,H:n,N:s,hv:g,h:A,type:x,bridge:T,moist:Tt,dist:nt,houses:xe,hydrants:k,base:Fe,town:$e,farms:Te,roads:V,river:M,lakes:_,relief:c,isWater:w}}var Dt=.1,Od=5,gr=Dt*Od,Sb=.36,Ut={engine:{name:"Engine",plural:"Engines",cost:900,delay:6,speed:2.7,move:"engine",water:100,hp:100},crew:{name:"Hand crew",plural:"Hand crews",cost:500,delay:8,speed:1.05,move:"foot",hp:100,cut:1.5},dozer:{name:"Dozer",plural:"Dozers",cost:1200,delay:12,speed:1.35,move:"dozer",hp:150,cut:.6},heli:{name:"Helicopter",plural:"Helicopters",cost:2200,delay:10,speed:5.2,air:!0,water:1,hp:100},bus:{name:"Bus",plural:"Buses",cost:300,delay:6,speed:2.4,move:"road",hp:100,cap:16},police:{name:"Police car",plural:"Police cars",cost:200,delay:4,speed:3.5,move:"road",hp:100,cap:4}},pn={name:"Air tanker",cost:1800,cooldown:70,len:18,speed:10},ja=["engine","crew","dozer","heli","bus","police"],zn=1e9,Za={engine:[2,2,2.2,3.4,6.5,1.8,zn,1,zn,6,1,2.4],dozer:[1.3,1.3,1.4,1.6,2.1,1.4,zn,1.1,zn,2.4,1.1,1.5],foot:[1.15,1.15,1.25,1.6,2,1.2,zn,1,zn,2.2,1,1.4],road:[6,5,6,12,zn,4,zn,1,zn,zn,1,8]},wb=[1,1,1,1.6,2.6,1.2,1,1,1,1,1,1],Tb=[0,.5,.5,.24,.07,.4,.04,0,0,0,0,0],Ja=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]],i0=[];for(let i=-2;i<=2;i++)for(let e=-2;e<=2;e++)Math.max(Math.abs(e),Math.abs(i))===2&&i0.push([e,i,Math.hypot(e,i)]);var Eb=["east","south-east","south","south-west","west","north-west","north","north-east"],Mo=i=>Eb[(Math.round(i/(Math.PI/4))%8+8)%8];function gh(i){let e=i.seed>>>0,t=n0(i.map,e),{W:n,H:s,N:r,h:o,type:a,moist:l}=t,c=mr(e^15852243),u=new Uint8Array(r),d=new Float32Array(r),h=new Float32Array(r),f=new Float32Array(r),m=new Uint8Array(r),S=new Float32Array(r),g=new Uint8Array(r),y=new Float32Array(r),v=new Uint8Array(r),E=new Uint8Array(r),_=new Int16Array(r).fill(-1);for(let p=0;p<r;p++)y[p]=.78+vn(p,e,3)*.44;let M=t.houses;for(let p of M)_[p.i]=p.id;if(!["bus","police"].some(p=>(i.start||[]).includes(p)||(i.roster||{})[p]>0))for(let p of M)p.residents=0;let x=[],T=[],F=[],w=[],N=[],D=[],B=[],b={def:i,map:t,W:n,H:s,N:r,fire:u,heat:d,wet:h,ret:f,brk:m,crown:g,burnT:S,houses:M,units:[],embers:D,planes:B,events:w,log:N,dirty:F,t:0,step:0,money:i.budget??5e3,spent:0,result:null,reason:"",stars:0,nextId:1,weather:{dir:0,speed:0,hum:40,rain:0,tDir:0,tSpeed:0,tHum:40,tRain:0,gust:0},tankerCd:0,tankerUses:0,pending:[],counts:{},caught:0,evacuated:0,unitsLost:0,peakBurning:0,stats:null,goals:[],firstOut:-1},z=(p,C)=>p<0||C<0||p>=n||C>=s?-1:C*n+p,W=(p,C)=>z(Math.floor(p),Math.floor(C)),O=p=>p%n+.5,V=p=>(p/n|0)+.5,$=p=>{v[p]||(v[p]=1,F.push(p))},Q=p=>{w.push(p),w.length>300&&w.splice(0,w.length-300)},ie=(p,C="info",P,U)=>{N.push({t:b.t,text:p,kind:C,x:P,y:U}),N.length>60&&N.shift(),Q({type:"msg",text:p,kind:C})};b.say=ie,b.cellOf=W,b.cx=O,b.cy=V,b.at=z;let Ie=(()=>{let p=0;for(let C=0;C<r;C++)Zt[a[C]].k>0&&p++;return p})();b.burnable=Ie;let Be=i.weather||{},re=p=>(p-90)*Math.PI/180;Object.assign(b.weather,{dir:re(Be.dir??90),tDir:re(Be.dir??90),speed:Be.speed??4,tSpeed:Be.speed??4,hum:Be.hum??40,tHum:Be.hum??40});let we=(i.events||[]).map(p=>({...p,done:!1,warned:!p.warn}));b.eventQueue=we;function ke(p,C){if(p<0||u[p]!==0||Zt[a[p]].k<=0||m[p]||b.preburning&&_[p]>=0)return!1;u[p]=1,S[p]=Zt[a[p]].burn*(.85+vn(p,e,5)*.3),d[p]=Math.max(d[p],.35),x.push(p),$(p);let P=_[p];if(P>=0){let U=M[P];U.state="burning",ie(U.kind==="barn"?"A barn has caught fire!":U.kind==="farm"?"The farmhouse is on fire!":"A house is on fire!","alert",U.x,U.y),U.residents>0&&(b.caught+=U.residents,ie(`${U.residents} ${U.residents===1?"resident":"residents"} had to flee the flames on their own!`,"alert",U.x,U.y),U.residents=0),Q({type:"house",id:P})}return C&&Q({type:C,x:O(p),y:V(p)}),!0}b.ignite=ke;function Fe(p,C){u[p]=C?3:2,d[p]=0,g[p]=0,$(p);let P=_[p];if(P>=0){let U=M[P];U.state=C?"saved":"lost",C?ie("Fire at a house knocked down. Good work.","good",U.x,U.y):ie(U.kind==="barn"?"A barn has burnt down.":"A house has been lost.","alert",U.x,U.y),Q({type:"house",id:P})}}function Pe(){let p=b.weather,C=p.speed*(1+p.gust),P=Math.cos(p.dir),U=Math.sin(p.dir),q=(p.hum-35)/140,Y=p.rain,pe=gr*.0045*vt(1+(35-p.hum)/45,.25,2.2);for(let ge=0;ge<r;ge++)Y>0?h[ge]=Math.min(1,h[ge]+Y*.05*gr):h[ge]>0&&(h[ge]=Math.max(0,h[ge]-pe)),f[ge]>0&&(f[ge]=Math.max(0,f[ge]-gr/260));let Re=[];for(let ge of T){if(u[ge]!==0){E[ge]=0;continue}d[ge]=d[ge]*.9-h[ge]*.05,d[ge]>.01?Re.push(ge):(d[ge]=0,E[ge]=0)}T=Re;let Le=[],rt=i.embers??1,_e=x;x=[];for(let ge=0;ge<_e.length;ge++){let ut=_e[ge];if(u[ut]!==1)continue;let mt=a[ut],Sn=Zt[mt],$t=Sn.I*(1-.85*h[ut])*(g[ut]?1.38:1)*(1+C*.015);if(S[ut]<.3*Sn.burn&&($t*=S[ut]/(.3*Sn.burn)*.9+.1),d[ut]+=($t-d[ut])*.3-Y*.09*gr,d[ut]<.06){Fe(ut,S[ut]>Sn.burn*.25);continue}if(S[ut]-=gr,S[ut]<=0){Fe(ut,!1);continue}Le.push(ut);let Pn=ut%n,wn=ut/n|0;mt===le.FOREST&&!g[ut]&&d[ut]>.85&&C>8.5&&h[ut]<.1&&(g[ut]=1,$(ut));let nn=d[ut],wr=nn>.92;for(let $n=0;$n<2;$n++){let zs=$n?i0:Ja;for(let Tr=0;Tr<zs.length;Tr++){let[I,X,ae]=zs[Tr],j=z(Pn+I,wn+X);if(j<0||u[j]!==0||m[j])continue;let se=a[j],Ve=Zt[se];if(Ve.k<=0)continue;let it=(I*P+X*U)/ae,We=$n?(wr?.24:.1)+Math.max(0,it)*Math.max(0,C-3)*.03:1;if(We<=0)continue;let Ke=l[j]+q+h[j]*1.15,at=1-Ke/Ve.mext;if(at<=0)continue;let bt=vt(Math.exp(2.2*(o[j]-o[ut])/ae),.5,3),Lt=gr*Sb*Ve.k*nn*Math.exp(.12*C*it)*bt*at*(1-.93*f[j])*We/(ae*ae);d[j]+=Lt,E[j]||(E[j]=1,T.push(j)),d[j]>=y[j]*(f[j]>.4?1.8:1)&&ke(j)}}if(C>=3&&nn>.72&&(mt===le.FOREST||mt===le.BRUSH||mt===le.HOUSE)&&D.length<40&&c()<6e-4*(C-3)*nn*rt*(g[ut]?2:1)){let $n=2.5+c()*C*.7,zs=p.dir+(c()-.5)*.7;D.push({x0:Pn+.5,y0:wn+.5,x1:Pn+.5+Math.cos(zs)*$n,y1:wn+.5+Math.sin(zs)*$n,t:0,T:.8+$n/7})}}for(let ge of x)u[ge]===1&&Le.push(ge);x=Le,b.peakBurning=Math.max(b.peakBurning,x.length)}function Qe(){for(let p=D.length-1;p>=0;p--){let C=D[p];if(C.t+=Dt,C.t<C.T)continue;D.splice(p,1);let P=W(C.x1,C.y1);if(P<0||u[P]!==0||m[P]||Zt[a[P]].k<=0)continue;let U=a[P],q=l[P]+(b.weather.hum-35)/140+h[P]*1.15,Y=1-q/Zt[U].mext;Y>0&&c()<Y*.5*(1-f[P])*(U===le.GRASS||U===le.CROP?1.2:1)&&ke(P,"spot")&&b.t-(b.spotMsg??-99)>30&&(b.spotMsg=b.t,ie("Spot fire! Embers have started a new fire ahead of the front.","warn",O(P),V(P)))}}function $e(p,C,P,U,q){let Y=P*P;for(let pe=Math.floor(C-P);pe<=Math.floor(C+P);pe++)for(let Re=Math.floor(p-P);Re<=Math.floor(p+P);Re++){let Le=z(Re,pe);if(Le<0)continue;let rt=(Re+.5-p)**2+(pe+.5-C)**2;if(rt>Y)continue;let _e=1-rt/Y*.5;h[Le]=Math.min(1,h[Le]+q*_e),u[Le]===1?(d[Le]-=U*_e,d[Le]<.06&&Fe(Le,S[Le]>Zt[a[Le]].burn*.25)):d[Le]>0&&(d[Le]=Math.max(0,d[Le]-U*_e)),$(Le)}}b.water=$e;let Je=mh(r*4),Me=new Float32Array(r),Xe=new Int32Array(r),oe=new Uint8Array(r);function me(p,C){let P=p[u[C]===2||u[C]===3||m[C]?a[C]===le.HOUSE?le.HOUSE:a[C]===le.ROAD?le.ROAD:le.NONE:a[C]];return t.bridge[C]&&(P=p[le.ROAD]),P>=zn?zn:(u[C]===1&&(P+=25),P)}b.moveCost=(p,C)=>me(Za[Ut[p.type].move],C);function xe(p,C,P,U){let q=Za[Ut[p.type].move],Y=W(p.x,p.y);Y<0&&(Y=W(vt(p.x,0,n-.01),vt(p.y,0,s-.01))),Me.fill(1e9),Xe.fill(-1),oe.fill(0),Je.clear(),Me[Y]=0,Je.push(Y,0);let pe=-1,Re=0,Le=U*U;for(;Je.size;){let ge=Je.pop();if(oe[ge])continue;oe[ge]=1;let ut=ge%n,mt=ge/n|0;if((ut+.5-C)**2+(mt+.5-P)**2<=Le+.01&&(ge===Y||me(q,ge)<20)){pe=ge;break}if(++Re>r*2)break;for(let[$t,Pn,wn]of Ja){let nn=z(ut+$t,mt+Pn);if(nn<0||oe[nn])continue;let wr=me(q,nn);if(wr>=zn||$t&&Pn&&(me(q,z(ut+$t,mt))>=zn||me(q,z(ut,mt+Pn))>=zn))continue;let $n=Me[ge]+wn*(wr+Math.abs(o[nn]-o[ge])*1.5);$n<Me[nn]&&(Me[nn]=$n,Xe[nn]=ge,Je.push(nn,$n+Math.max(0,Math.hypot(ut+$t+.5-C,mt+Pn+.5-P)-U)))}}if(pe<0)return null;let rt=[];for(let ge=pe;ge>=0&&(rt.push(ge),ge!==Y);ge=Xe[ge]);rt.reverse();let _e=rt.slice(1).map(ge=>[O(ge),V(ge)]);return W(C,P)===pe&&U<.8&&(_e.length?_e[_e.length-1]=[C,P]:_e.push([C,P])),Ne(p,_e)}function Ne(p,C){if(C.length<3)return C;let P=Za[Ut[p.type].move],U=[],q=p.x,Y=p.y,pe=0;for(;pe<C.length;){let Re=pe;for(let Le=pe+1;Le<Math.min(C.length,pe+7)&&Te(P,q,Y,C[Le][0],C[Le][1]);Le++)Re=Le;U.push(C[Re]),q=C[Re][0],Y=C[Re][1],pe=Re+1}return U}function Te(p,C,P,U,q){let Y=W(C,P),pe=Math.max(Y>=0?me(p,Y):1,me(p,W(U,q)))+.01,Re=Math.hypot(U-C,q-P),Le=Math.ceil(Re*3);for(let rt=1;rt<Le;rt++){let _e=rt/Le,ge=W(C+(U-C)*_e,P+(q-P)*_e);if(ge<0||me(p,ge)>pe)return!1}return!0}function nt(p,C,P,U,q=[]){let Y=Math.floor(p),pe=Math.floor(C),Re=Math.floor(P),Le=Math.floor(U),rt=Math.abs(P-p),_e=Math.abs(U-C),ge=P>p?1:-1,ut=U>C?1:-1,mt=rt?(ge>0?Y+1-p:p-Y)/rt:1/0,Sn=_e?(ut>0?pe+1-C:C-pe)/_e:1/0,$t=rt?1/rt:1/0,Pn=_e?1/_e:1/0,wn=()=>{let nn=z(Y,pe);nn>=0&&q[q.length-1]!==nn&&q.push(nn)};wn();for(let nn=0;nn<1e3&&(Y!==Re||pe!==Le);nn++)mt<Sn?(mt+=$t,Y+=ge):(Sn+=Pn,pe+=ut),wn();return q}b.lineCells=nt;let et={};function yt(p,C,P){let U=Ut[p];et[p]=(et[p]||0)+1;let q={id:b.nextId++,type:p,name:`${U.name} ${et[p]}`,x:C,y:P,z:U.air?4:0,hd:-Math.PI/2,path:null,pi:0,job:null,mode:"idle",water:U.water??0,hp:U.hp,cargo:0,t:0,spraying:-1,sprayX:0,sprayY:0,moving:0,cutting:0,repath:0,sel:!1,lost:!1,msgT:0};return b.units.push(q),b.counts[p]=(b.counts[p]||0)+1,q}function pt(p){let C=t.base.pad,P=p*2.399,U=1.2+Math.sqrt(p)*.9;return[vt(C.x+Math.cos(P)*U,.5,n-.5),vt(C.y+Math.sin(P)*U,.5,s-.5)]}for(let[p,C]of(i.start||[]).entries()){let[P,U]=pt(p),q=yt(C,P,U);Ut[C].air&&(q.z=4)}let Tt=Object.assign({engine:0,crew:0,dozer:0,heli:0,bus:0,police:0,tanker:0},i.roster||{});b.roster=Tt,b.canDispatch=p=>p==="tanker"?Tt.tanker>b.tankerUses?b.tankerCd>0?"cooldown":b.money<pn.cost?"money":"ok":"none":b.pending.filter(P=>P.type===p).length+(b.dispatched?.[p]||0)>=Tt[p]?"none":b.money<Ut[p].cost?"money":"ok",b.dispatched={},b.dispatch=p=>{if(b.result||b.canDispatch(p)!=="ok")return null;b.money-=Ut[p].cost,b.spent+=Ut[p].cost,b.dispatched[p]=(b.dispatched[p]||0)+1;let P={type:p,at:b.t+Ut[p].delay};return b.pending.push(P),ie(`${Ut[p].name} dispatched. On scene in ${Ut[p].delay} s.`,"info"),Q({type:"dispatch",unit:p}),P};let k=(p,C,P,U)=>Math.hypot(p-P,C-U);function K(p,C){p.job=C,p.mode="start",p.path=null,p.spraying=-1,p.cutting=0,p.t=0}function ee(p,C,P,U=.3){if(Ut[p.type].air)return p.path=[[vt(C,.3,n-.3),vt(P,.3,s-.3)]],p.pi=0,!0;let Y=xe(p,C,P,U);return Y?(p.path=Y,p.pi=0,p.repath=3,!0):(p.path=null,!1)}function ce(p){if(!p.path)return!0;if(p.pi>=p.path.length)return p.path=null,p.moving=0,!0;let C=Ut[p.type],[P,U]=p.path[p.pi],q=W(p.x,p.y),Y=C.speed;if(!C.air){let _e=q>=0?me(Za[C.move],q):1;Y=C.speed/Math.min(_e>=zn?3:_e>20?_e-24:_e,8)}let pe=P-p.x,Re=U-p.y,Le=Math.hypot(pe,Re),rt=Y*Dt;if(Le>.001){let ge=Math.atan2(Re,pe)-p.hd;for(;ge>Math.PI;)ge-=2*Math.PI;for(;ge<-Math.PI;)ge+=2*Math.PI;p.hd+=ge*Math.min(1,Dt*(C.air?4:9))}if(Le<=rt?(p.x=P,p.y=U,p.pi++):(p.x+=pe/Le*rt,p.y+=Re/Le*rt),p.moving=1,!C.air&&(p.repath-=Dt)<=0){p.repath=3;for(let _e=p.pi;_e<Math.min(p.path.length,p.pi+6);_e++){let ge=W(p.path[_e][0],p.path[_e][1]);if(ge>=0&&u[ge]===1){let ut=p.path[p.path.length-1];ee(p,ut[0],ut[1],.6);break}}}return!1}function J(p){let C=Ut[p.type],P=null,U=1e9;if(C.air){for(let q=0;q<r;q++)if(a[q]===le.WATER&&!t.bridge[q]){let Y=k(p.x,p.y,O(q),V(q));Y<U&&(U=Y,P=[O(q),V(q),q])}return P}for(let q of t.hydrants){let Y=k(p.x,p.y,O(q),V(q));Y<U&&(U=Y,P=[O(q),V(q),q,"hydrant"])}for(let q=0;q<r;q++){if(a[q]!==le.WATER||t.bridge[q])continue;let Y=q%n,pe=q/n|0;for(let[Re,Le]of[[1,0],[-1,0],[0,1],[0,-1]]){let rt=z(Y+Re,pe+Le);if(rt<0||a[rt]===le.WATER||me(Za[C.move],rt)>=20)continue;let _e=k(p.x,p.y,O(rt),V(rt))*1.15;_e<U&&(U=_e,P=[O(rt),V(rt),rt,"shore"])}}return P}function Ee(p,C,P,U){let q=-1,Y=1e9;for(let pe of x){if(u[pe]!==1)continue;let Re=k(O(pe),V(pe),p,C);if(Re>P)continue;let Le=U?Re+k(O(pe),V(pe),U.x,U.y)*.35:Re;Le<Y&&(Y=Le,q=pe)}return q}b.nearestBurning=Ee;function be(p,C){C&&ie(`${p.name}: ${C}`,"info",p.x,p.y),p.job=null,p.mode="idle",p.path=null,p.spraying=-1,p.cutting=0}function Se(p,C){K(p,{kind:"refill",then:C})}function L(p){let C=Ut[p.type],P=p.job;if(p.moving=0,p.spraying=-1,p.cutting=0,p.msgT>0&&(p.msgT-=Dt),!C.air){let U=W(p.x,p.y);if(U>=0&&u[U]===1&&d[U]>.25){if(p.hp-=(p.type==="crew"?16:9)*d[U]*Dt,p.hp<=0){p.lost=!0,b.unitsLost++,ie(`${p.name} was overrun and has been taken off the fire line.`,"alert",p.x,p.y),Q({type:"lost",id:p.id});return}p.hp<35&&(!P||P.kind!=="return")&&(K(p,{kind:"return",forced:!0}),ie(`${p.name} is pulling back to the station to recover.`,"warn",p.x,p.y))}}if(!P){p.mode="idle",C.air&&(p.z=4);return}switch(P.kind){case"move":{if(p.mode==="start"){if(!ee(p,P.x,P.y,.3)&&!ee(p,P.x,P.y,1.3)&&!ee(p,P.x,P.y,2.6)){be(p,"can't get there.");return}p.mode="go"}ce(p)&&be(p);return}case"return":{if(p.mode==="start"){let[U,q]=pt(p.id%9);P.x=U,P.y=q,ee(p,U,q,1.2)||(p.x=U,p.y=q),p.mode="go"}if(p.mode==="go"){ce(p)&&(p.mode="rest");return}p.hp=Math.min(C.hp,p.hp+12*Dt),C.water&&(p.water=Math.min(C.water,p.water+(C.air?.4:30)*Dt)),p.hp>=C.hp&&(!C.water||p.water>=C.water)&&be(p,P.forced?"back on duty.":null);return}case"refill":{if(p.mode==="start"){let U=J(p);if(!U){be(p,"no water source in reach.");return}if(P.src=U,!ee(p,U[0],U[1],C.air?.2:1.1)){be(p,"can't reach water.");return}p.mode="go"}if(p.mode==="go"){ce(p)&&(p.mode="fill",p.t=0);return}if(C.air){p.z=Math.max(1.2,p.z-Dt*4),p.t+=Dt,p.t>2.6&&(p.water=1,p.z=4,Q({type:"scoop",x:p.x,y:p.y}),P.then?K(p,P.then):be(p));return}p.water=Math.min(C.water,p.water+(P.src[3]==="hydrant"?28:16)*Dt),p.water>=C.water&&(P.then?K(p,P.then):be(p,"tank full."));return}case"spray":{if(p.water<=.5){Se(p,{kind:"spray",x:P.x,y:P.y,had:P.had}),p.msgT<=0&&(ie(`${p.name}: tank empty, going to refill.`,"info",p.x,p.y),p.msgT=20);return}let U=4.2,q=Ee(P.x,P.y,6.5,p);if(q>=0&&(P.had=!0),p.mode==="start"||p.mode==="reposition"){let Re=q>=0?O(q):P.x,Le=q>=0?V(q):P.y;if(k(p.x,p.y,Re,Le)<=U-.5)p.mode="work";else if(ee(p,Re,Le,U-1.2)||ee(p,Re,Le,U+1.5))p.mode="go";else{be(p,"can't get close enough.");return}}if(p.mode==="go")if(q>=0&&k(p.x,p.y,O(q),V(q))<U-.5)p.path=null,p.mode="work";else{ce(p)&&(p.mode="work");return}let Y=-1,pe=1e9;for(let Re of x){if(u[Re]!==1)continue;let Le=k(O(Re),V(Re),p.x,p.y);if(Le>U)continue;let rt=k(O(Re),V(Re),P.x,P.y);if(rt>7)continue;let _e=rt+Le*.3;_e<pe&&(pe=_e,Y=Re)}if(Y>=0)p.spraying=Y,p.sprayX=O(Y),p.sprayY=V(Y),$e(p.sprayX,p.sprayY,1.3,.82*Dt,.5*Dt),p.water=Math.max(0,p.water-5*Dt),p.hd=Math.atan2(p.sprayY-p.y,p.sprayX-p.x);else if(q>=0)p.mode="reposition";else if(P.had)be(p,"fire knocked down here.");else{let Re=W(P.x,P.y);Re<0||h[Re]>=.92?be(p,"area soaked, standing by."):k(p.x,p.y,P.x,P.y)>U+.3?p.mode="reposition":(p.spraying=Re,p.sprayX=P.x,p.sprayY=P.y,$e(P.x,P.y,1.7,0,.6*Dt),p.water=Math.max(0,p.water-5*Dt),p.hd=Math.atan2(P.y-p.y,P.x-p.x))}return}case"fight":{let U=Ee(P.x,P.y,6.5,p);if(U<0){be(p,"flames out here.");return}if(k(p.x,p.y,O(U),V(U))>1.45){if(p.mode!=="go"||!p.path||(p.t-=Dt)<=0){if(!ee(p,O(U),V(U),1.2)){be(p,"can't reach the flames.");return}p.mode="go",p.t=2}ce(p);return}p.mode="work",p.path=null,p.spraying=U,p.sprayX=O(U),p.sprayY=V(U),p.hd=Math.atan2(V(U)-p.y,O(U)-p.x);for(let Y of x)u[Y]===1&&(k(O(Y),V(Y),p.x,p.y)>1.6||(d[Y]-=Tb[a[Y]]*Dt*1.1,d[Y]<.06&&Fe(Y,S[Y]>Zt[a[Y]].burn*.25)));return}case"drop":{if(p.water<1){Se(p,{kind:"drop",x:P.x,y:P.y});return}let U=Ee(P.x,P.y,4.5,p),q=U>=0?O(U):P.x,Y=U>=0?V(U):P.y;p.path=[[q,Y]],p.pi=0,p.z=Math.max(2.2,p.z-Dt*2),ce(p)&&($e(q,Y,2.4,1.3,.95),p.water=0,p.z=4,Q({type:"drop",x:q,y:Y,id:p.id}),P.drops=(P.drops||0)+1,Ee(P.x,P.y,5.5)<0&&(K(p,{kind:"refill",then:null}),ie(`${p.name}: target area is out. Refilling.`,"info",p.x,p.y)));return}case"line":{for(;P.k<P.cells.length;){let Re=P.cells[P.k];if(m[Re]||Zt[a[Re]].k<=0||a[Re]===le.HOUSE||u[Re]===2)P.k++;else break}if(P.k>=P.cells.length){be(p,`${p.type==="dozer"?"dozer line":"hand line"} finished.`),Q({type:"lineDone",id:p.id});return}let U=P.cells[P.k],q=O(U),Y=V(U);if(u[U]===1){P.k++;return}let pe=k(p.x,p.y,q,Y);if(pe>.25){if(pe<1.6&&!p.path)p.path=[[q,Y]],p.pi=0;else if(!p.path&&!ee(p,q,Y,.2)){P.k++;return}ce(p);return}if(p.cutting=1,p.t+=Dt,p.t>=C.cut*wb[a[U]]){if(p.t=0,m[U]=1,d[U]=0,$(U),p.type==="dozer"){let Re=P.cells[P.k+1]??P.cells[P.k-1];if(Re!==void 0){let Le=Re%n-U%n,rt=(Re/n|0)-(U/n|0),_e=z(U%n+(rt!==0?1:0),(U/n|0)+(Le!==0?1:0));_e>=0&&u[_e]!==1&&Zt[a[_e]].k>0&&a[_e]!==le.HOUSE&&(m[_e]=1,d[_e]=0,$(_e))}}P.k++,p.path=null}return}case"evac":{let U=M[P.house];if(p.mode==="start"){if(p.cargo>=C.cap)p.mode="tosafe";else if(!U||U.residents<=0||U.state==="lost")if(p.cargo>0)p.mode="tosafe";else{be(p,"nobody left to collect there.");return}else{let q=U.door>=0?O(U.door):U.x,Y=U.door>=0?V(U.door):U.y;if(!ee(p,q,Y,1.2)){be(p,"can't reach that house.");return}p.mode="go"}if(p.mode==="tosafe"){let q=t.base.pad;if(!ee(p,q.x,q.y,1.6)){be(p,"can't reach the station.");return}p.mode="safe"}}if(p.mode==="go"){ce(p)&&(p.mode="load",p.t=0);return}if(p.mode==="load"){if(p.t+=Dt,p.t>=.4&&U.residents>0&&p.cargo<C.cap&&U.state!=="lost"&&(p.t=0,U.residents--,p.cargo++,Q({type:"board",id:U.id})),U.residents<=0||p.cargo>=C.cap||U.state==="lost"){let q=-1,Y=1e9;if(p.cargo<C.cap)for(let pe of M){if(pe.residents<=0||pe.state==="lost")continue;let Re=k(pe.x,pe.y,U.x,U.y);Re<6&&Re<Y&&!b.units.some(Le=>Le!==p&&Le.job&&Le.job.kind==="evac"&&Le.job.house===pe.id)&&(Y=Re,q=pe.id)}if(q>=0)P.house=q,p.mode="start";else if(p.cargo){let pe=t.base.pad;if(!ee(p,pe.x,pe.y,1.6)){be(p,"can't reach the station.");return}p.mode="safe",U.residents<=0&&ie(`${p.name}: house cleared, heading for the station with ${p.cargo} aboard.`,"info",p.x,p.y)}else{be(p,"nobody left to collect there.");return}}return}if(p.mode==="safe"){if(ce(p)){b.evacuated+=p.cargo,p.cargo&&ie(`${p.name} dropped ${p.cargo} ${p.cargo===1?"resident":"residents"} at the station.`,"good",p.x,p.y),Q({type:"unload",id:p.id,n:p.cargo}),p.cargo=0;let q=M.find(Y=>Y.residents>0&&Y.state!=="lost"&&k(Y.x,Y.y,P.ox??U.x,P.oy??U.y)<7);q?K(p,{kind:"evac",house:q.id,ox:P.ox??U.x,oy:P.oy??U.y}):be(p)}return}return}}}let R=p=>p.map(C=>b.units.find(P=>P.id===C&&!P.lost)).filter(Boolean),Z=p=>{if(!p)return[0,0];let C=p*2.399,P=.55+Math.sqrt(p)*.55;return[Math.cos(C)*P,Math.sin(C)*P]};b.order=(p,C,P,U,q={})=>{let Y=R(p);if(!Y.length)return 0;let pe=0;return Y.forEach((Re,Le)=>{let rt=Ut[Re.type],_e=null;if(C==="stop"){be(Re),pe++;return}if(C==="return")_e={kind:"return"};else if(C==="refill"){if(!rt.water)return;_e={kind:"refill"}}else if(C==="move"){let[ge,ut]=Z(Le);_e={kind:"move",x:P+ge,y:U+ut}}else C==="spray"&&Re.type==="engine"?_e={kind:"spray",x:P,y:U}:C==="drop"&&Re.type==="heli"?_e={kind:"drop",x:P,y:U}:C==="fight"&&Re.type==="crew"?_e={kind:"fight",x:P,y:U}:C==="evac"&&rt.cap&&(_e={kind:"evac",house:q.house,ox:P,oy:U});_e&&(K(Re,_e),pe++)}),pe},b.act=(p,C,P)=>{let U=R(p);if(!U.length)return[];let q=W(C,P);if(q<0)return[];let Y=Ee(C,P,2.6)>=0,pe=a[q]===le.WATER&&!t.bridge[q],Re=t.hydrants.find(ge=>k(O(ge),V(ge),C,P)<1.2),Le=-1,rt=1.6;for(let ge of M){let ut=k(ge.x,ge.y,C,P);ut<rt&&ge.residents>0&&(rt=ut,Le=ge.id)}let _e=[];return U.forEach((ge,ut)=>{let mt="move";if((pe||Re!==void 0)&&Ut[ge.type].water?mt="refill":Le>=0&&Ut[ge.type].cap?mt="evac":Y&&ge.type==="engine"?mt="spray":Y&&ge.type==="heli"?mt="drop":Y&&ge.type==="crew"&&(mt="fight"),mt==="refill"&&Ut[ge.type].air&&!pe&&(mt="move"),mt==="refill")K(ge,{kind:"refill"});else if(mt==="evac")K(ge,{kind:"evac",house:Le,ox:C,oy:P});else if(mt==="move"){let[Sn,$t]=Z(ut);K(ge,{kind:"move",x:C+Sn,y:P+$t})}else b.order([ge.id],mt,C,P);_e.push(mt)}),_e},b.line=(p,C)=>{let P=R(p).filter(_e=>_e.type==="crew"||_e.type==="dozer");if(!P.length||C.length<2)return 0;let U=[];for(let _e=0;_e<C.length-1;_e++)nt(C[_e][0],C[_e][1],C[_e+1][0],C[_e+1][1],U);if(!U.filter(_e=>!m[_e]&&Zt[a[_e]].k>0&&a[_e]!==le.HOUSE&&u[_e]!==2).length)return 0;let Y=_e=>1/Ut[_e.type].cut,pe=P.reduce((_e,ge)=>_e+Y(ge),0),Re=_e=>{let ge=0,ut=1e9;for(let mt=0;mt<U.length;mt++){let Sn=k(_e.x,_e.y,O(U[mt]),V(U[mt]));Sn<ut&&(ut=Sn,ge=mt)}return ge},Le=P.map(_e=>[Re(_e),_e]).sort((_e,ge)=>_e[0]-ge[0]).map(_e=>_e[1]),rt=0;return Le.forEach((_e,ge)=>{let ut=ge===Le.length-1?U.length-rt:Math.round(U.length*Y(_e)/pe),mt=U.slice(rt,rt+ut);rt+=ut,mt.length&&(k(_e.x,_e.y,O(mt[mt.length-1]),V(mt[mt.length-1]))<k(_e.x,_e.y,O(mt[0]),V(mt[0]))&&(mt=mt.reverse()),K(_e,{kind:"line",cells:mt,k:0,total:mt.length}))}),U.length},b.tanker=(p,C,P,U)=>{if(b.result||b.canDispatch("tanker")!=="ok")return!1;let q=P-p,Y=U-C,pe=Math.hypot(q,Y);pe<.5&&(q=Math.cos(b.weather.dir+Math.PI/2),Y=Math.sin(b.weather.dir+Math.PI/2),pe=1,p-=q*pn.len/2,C-=Y*pn.len/2);let Re=vt(pe,6,pn.len);return q/=pe,Y/=pe,b.money-=pn.cost,b.spent+=pn.cost,b.tankerUses++,b.tankerCd=pn.cooldown,B.push({x0:p,y0:C,dx:q,dy:Y,len:Re,s:-30,id:b.nextId++,dropping:!1}),ie(`Air tanker inbound with a ${Math.round(Re)}-cell retardant line.`,"info",p,C),Q({type:"tanker"}),!0};function ve(p){if(p.s+=pn.speed*Dt,p.dropping=p.s>=0&&p.s<=p.len,p.dropping){let C=p.x0+p.dx*p.s,P=p.y0+p.dy*p.s;for(let U=Math.floor(P-1.3);U<=Math.floor(P+1.3);U++)for(let q=Math.floor(C-1.3);q<=Math.floor(C+1.3);q++){let Y=z(q,U);Y<0||Math.hypot(q+.5-C,U+.5-P)>1.25||(f[Y]<1&&(f[Y]=1,h[Y]=Math.min(1,h[Y]+.3),$(Y)),u[Y]===1&&(d[Y]-=.12,d[Y]<.06&&Fe(Y,!0)))}}return p.s<p.len+34}let ne=p=>{let C=W(p.x*n,p.y*s);if(C>=0&&Zt[a[C]].k>0&&a[C]!==le.HOUSE)return C;let P=-1,U=1e9;for(let q=0;q<r;q++){if(Zt[a[q]].k<=0||a[q]===le.HOUSE)continue;let Y=k(O(q),V(q),p.x*n,p.y*s);Y<U&&(U=Y,P=q)}return P};b.cellFromRel=ne;for(let p of i.fires||[])if(!p.t){let C=ne(p);ke(C);for(let P=0;P<(p.n??3);P++){let[U,q]=Ja[P%8];ke(z(C%n+U,(C/n|0)+q))}}let ye=(i.fires||[]).filter(p=>p.t).map(p=>({kind:"ignite",t:p.t,x:p.x,y:p.y,warn:p.warn,done:!1,warned:!p.warn,text:p.text}));we.push(...ye),we.sort((p,C)=>p.t-C.t);function Ae(){for(let p of we){if(p.done||(!p.warned&&b.t>=p.t-p.warn&&(p.warned=!0,ie(p.warnText||he(p),"warn")),b.t<p.t))continue;p.done=!0;let C=b.weather;if(p.kind==="wind")p.dir!==void 0&&(C.tDir=re(p.dir)),p.speed!==void 0&&(C.tSpeed=p.speed),ie(p.text||`The wind has turned: now blowing ${Mo(C.tDir)} at ${Math.round(C.tSpeed)} m/s.`,"warn");else if(p.kind==="humid")C.tHum=p.value,ie(p.text||(p.value<C.hum?`Dry air moving in. Humidity falling to ${p.value}%.`:`Humidity rising to ${p.value}%.`),"warn");else if(p.kind==="rain")C.tRain=p.amount??.8,C.tHum=Math.max(C.tHum,75),p.end=b.t+(p.dur??90),ie(p.text||"Rain is falling across the fire ground!","good");else if(p.kind==="ignite"){let P=ne(p);if(ke(P,"lightning")){for(let U=0;U<2;U++)ke(z(P%n+Ja[U][0],(P/n|0)+Ja[U][1]));ie(p.text||"New fire reported!","alert",O(P),V(P))}}else p.kind==="msg"?ie(p.text,p.tone||"info"):p.kind==="money"&&(b.money+=p.amount,ie(p.text||`Extra funding: $${p.amount}.`,"good"))}for(let p of we)p.kind==="rain"&&p.end&&b.t>=p.end&&(p.end=0,b.weather.tRain=0,b.weather.tHum=p.after??45,ie("The rain is easing off.","info"))}function he(p){let C=Math.round(p.warn);return p.kind==="wind"?`Forecast: in about ${C} s the wind will turn to blow ${Mo(re(p.dir??90))}${p.speed?` at ${p.speed} m/s`:""}.`:p.kind==="rain"?`Forecast: a rain shower is due in about ${C} s.`:p.kind==="humid"?`Forecast: ${p.value<b.weather.hum?"a dry spell":"moister air"} arrives in about ${C} s.`:p.kind==="ignite"?`Lightning in the area. Watch for new fires in about ${C} s.`:p.text||""}function de(){let p=b.weather,C=p.tDir-p.dir;for(;C>Math.PI;)C-=2*Math.PI;for(;C<-Math.PI;)C+=2*Math.PI;p.dir+=vt(C,-.12*Dt,.12*Dt),p.speed+=vt(p.tSpeed-p.speed,-.6*Dt,.6*Dt),p.hum+=vt(p.tHum-p.hum,-1.2*Dt,1.2*Dt),p.rain+=vt(p.tRain-p.rain,-.05*Dt,.05*Dt),p.gust=.12*Math.sin(b.t*.41+e)*Math.sin(b.t*.093+1.3)}let De=i.goals||[{kind:"houses",pct:80}],H=i.bonus||[],fe=M.filter(p=>p.kind!=="barn").length,ue=M.reduce((p,C)=>p+C.residents,0);b.residents0=ue,b.housesTotal=fe;let ze=()=>M.filter(p=>p.kind!=="barn"&&p.state==="lost").length,Oe=()=>{let p=0;for(let C=0;C<r;C++)(u[C]===2||u[C]===3)&&p++;return p},He=i.limit??900;function st(p){return p.kind==="houses"?p.pct>=100?"Save every home":`Save at least ${p.pct}% of homes`:p.kind==="evac"?"Evacuate every resident":p.kind==="contain"?`Put the fire out by ${bo(p.t)}`:p.kind==="area"?`Keep burnt land under ${p.pct}%`:p.kind==="spend"?p.max?`Spend no more than $${p.max.toLocaleString("en")}`:"Win without calling in extra units":p.kind==="protect"?`Save ${p.name||"the lodge"}`:p.kind==="noloss"?"Lose no crews or vehicles":p.kind}b.goalText=st;function Mt(p,C){if(p.kind==="houses"){let P=Math.floor(fe*(1-p.pct/100)+1e-6);return ze()>P?"fail":C?"ok":"open"}if(p.kind==="evac")return b.caught>0?"fail":M.every(P=>P.residents===0)&&b.units.every(P=>!P.cargo)||C?"ok":"open";if(p.kind==="contain")return b.firstOut>=0&&b.firstOut<=p.t?"ok":b.t>p.t?"fail":"open";if(p.kind==="area")return Oe()/Ie*100>p.pct?"fail":C?"ok":"open";if(p.kind==="spend")return b.spent>p.max?"fail":C?"ok":"open";if(p.kind==="protect"){let P=M.find(U=>U.kind===(p.house||"lodge"));return!P||P.state==="lost"?"fail":C?"ok":"open"}return p.kind==="noloss"?b.unitsLost>0?"fail":C?"ok":"open":"open"}b.goals=De.map(p=>({...p,text:st(p),state:"open",primary:!0})).concat(H.map(p=>({...p,text:st(p),state:"open",primary:!1})));function Ue(){let p=x.length===0&&D.length===0&&!we.some(q=>!q.done&&q.kind==="ignite");p&&b.firstOut<0&&(b.firstOut=b.t),p||(b.firstOut=-1);let C=M.some(q=>q.residents>0&&q.state!=="lost")||b.units.some(q=>q.cargo>0),P=p&&!(De.some(q=>q.kind==="evac")&&C);for(let q of b.goals)q.state=Mt(q,P);let U=b.goals.find(q=>q.primary&&q.state==="fail");if(U)return ot("fail",U.kind==="houses"?"Too many homes were lost.":U.kind==="evac"?"Residents were caught by the fire.":U.kind==="contain"?"The fire was still burning at the deadline.":U.kind==="protect"?`${U.name||"The lodge"} burnt down.`:U.kind==="noloss"?"A unit was lost.":"An objective failed.");if(P)return ot("win","Fire out. All units, stand down.");if(b.t>=He)return ot("fail","Time ran out with the fire still burning.")}function ot(p,C){if(!b.result){if(b.result=p,b.reason=C,p==="win"){for(let P of b.goals)P.state==="open"&&(P.state="ok");b.stars=1+b.goals.filter(P=>!P.primary&&P.state==="ok").length}else b.stars=0;b.stats=gt(),ie(p==="win"?"Fire out. Mission complete.":`Mission failed: ${C}`,p==="win"?"good":"alert"),Q({type:"end",result:p})}}function gt(){let p=Oe();return{time:b.t,burntPct:Math.round(p/Ie*1e3)/10,burnt:p,houses:fe,saved:fe-ze(),lost:ze(),residents:b.residents0,evacuated:b.evacuated,caught:b.caught,spent:b.spent,unitsLost:b.unitsLost,peak:b.peakBurning}}b.summary=gt,b.limit=He,b.fmt=bo,b.stepOnce=()=>{if(!b.result){b.step++,b.t=Math.round(b.step*Dt*1e3)/1e3,de(),Ae(),b.tankerCd>0&&(b.tankerCd=Math.max(0,b.tankerCd-Dt));for(let p=b.pending.length-1;p>=0;p--){let C=b.pending[p];if(b.t<C.at)continue;b.pending.splice(p,1);let P=t.base.entry,U=yt(C.type,P.x,P.y),[q,Y]=pt(b.units.length%9);K(U,{kind:"move",x:q,y:Y}),ie(`${U.name} is on scene.`,"good",P.x,P.y),Q({type:"arrive",id:U.id})}for(let p of b.units)p.lost||L(p);b.units.some(p=>p.lost)&&(b.units=b.units.filter(p=>!p.lost));for(let p=B.length-1;p>=0;p--)ve(B[p])||B.splice(p,1);Qe(),b.step%Od===0&&Pe(),b.step%10===0&&(Ue(),qe())}},b.run=p=>{let C=Math.round(p/Dt);for(let P=0;P<C&&!b.result;P++)b.stepOnce()};function qe(){for(let p of M)p.threat=0;for(let p of x){let C=O(p),P=V(p);for(let U of M){if(U.state==="lost")continue;let q=k(C,P,U.x,U.y);q<9&&(U.threat=Math.max(U.threat,1-q/9))}}}if(b.burningList=()=>x,b.takeDirty=()=>{let p=F.splice(0);for(let C of p)v[C]=0;return p},b.takeEvents=()=>w.splice(0),b.isOut=()=>x.length===0&&D.length===0,b.hash=()=>{let p=2166136261;for(let C=0;C<r;C++)p^=u[C]*31+m[C]*7+(Math.round(d[C]*50)&255),p=Math.imul(p,16777619)>>>0;return p.toString(16)},b.counts2=()=>{let p=0,C=0,P=0,U=0;for(let q=0;q<r;q++)u[q]===1?p++:u[q]===2?C++:u[q]===3&&U++,m[q]&&P++;return{burning:p,burnt:C,out:U,breaks:P}},b.check=()=>{for(let C of b.units)if(![C.x,C.y,C.hd,C.hp,C.water].every(Number.isFinite))return"unit "+C.name;for(let C=0;C<r;C++)if(!Number.isFinite(d[C])||!Number.isFinite(h[C])||!Number.isFinite(f[C]))return"cell "+C;let p=b.weather;return[p.dir,p.speed,p.hum,p.rain].every(Number.isFinite)?null:"weather"},i.preburn){let p=Math.round(i.preburn/gr);b.preburning=!0;let C=P=>M.some(U=>Math.abs(U.x-O(P))<9&&Math.abs(U.y-V(P))<9);for(let P=0;P<p;P++){de(),Pe();for(let U=0;U<Od;U++)Qe();if(x.some(C))break}b.preburning=!1}for(let p of M)p.residents&&x.some(C=>Math.hypot(O(C)-p.x,V(C)-p.y)<(i.selfEvac??14))&&(p.residents=0);return b.residents0=M.reduce((p,C)=>p+C.residents,0),N.length=0,w.length=0,qe(),b}function bo(i){return i=Math.max(0,Math.floor(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}var hn=[{id:"first-call",preburn:30,name:"First Call",seed:1101,region:"Larkfield Meadows",brief:"A grass fire has started west of Larkfield hamlet and a light breeze is pushing it east. Two engines are on standby at the station.",tip:"Select an engine (click it, or tap its card), then right-click or tap the flames to spray. Engines refill at red hydrants and at the lake.",map:{size:52,terrain:"flat",relief:2,lakes:[[.3,.82,.07]],town:{x:.72,y:.42,r:5,houses:8,residents:0},forest:.12,brush:.12,base:"e",baseAt:.62,deadEnd:!0},weather:{dir:90,speed:3.5,hum:38},fires:[{x:.3,y:.42,n:4}],start:["engine","engine"],roster:{engine:1},budget:1500,limit:600,goals:[{kind:"houses",pct:100}],bonus:[{kind:"area",pct:10},{kind:"spend",max:0}]},{id:"hand-line",preburn:25,name:"Hand Line",seed:2207,region:"Copper Brook Farm",brief:"Brush is burning on the slope above Copper Brook Farm. Hand crews can scrape a firebreak that grass and brush fires cannot cross.",tip:"Select a hand crew and press Cut line (or L), then drag a line across the fire's path. Anchor it on a road or water so the fire cannot run round the end.",map:{size:56,terrain:"slope",relief:3,axis:90,axisAt:.45,lakes:[[.85,.18,.08]],farms:[[.62,.7,7,5]],forest:.16,brush:.34,base:"s",baseAt:.3,exit:"n",exitAt:.35},weather:{dir:150,speed:4.5,hum:32},fires:[{x:.42,y:.22,n:5}],start:["crew","crew","engine"],roster:{crew:2,engine:1},budget:2e3,limit:720,goals:[{kind:"houses",pct:100}],bonus:[{kind:"area",pct:16},{kind:"spend",max:500}]},{id:"big-blade",preburn:60,name:"Big Blade",seed:3313,region:"Pinegate Hill",brief:"A forest fire is creeping toward the village of Pinegate. Forest fires burn hot and long. A bulldozer cuts a wide break fast, even through trees.",tip:"Dozers clear a two-cell-wide line, which even a hot forest fire struggles to jump. Use crews to beat out small grass flames.",map:{size:60,terrain:"hills",relief:4,lakes:[[.15,.2,.08]],town:{x:.68,y:.64,r:6,houses:12,residents:0},forest:.5,brush:.15,base:"e",baseAt:.8,deadEnd:!0},weather:{dir:135,speed:5,hum:30},fires:[{x:.3,y:.3,n:5}],start:["dozer","crew","engine"],roster:{dozer:1,engine:2,crew:1},budget:3500,limit:900,goals:[{kind:"houses",pct:90}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:1500}]},{id:"bucket-run",preburn:60,name:"Bucket Run",seed:4421,region:"Mirror Lake",brief:"Lightning has lit the forest on the far side of Mirror Lake, where trucks struggle to reach. A water helicopter can scoop from the lake and drop on the flames.",tip:"Select the helicopter and right-click or tap the fire to start bucket drops. It refills from the nearest lake by itself.",map:{size:60,terrain:"hills",relief:5,lakes:[[.42,.55,.14]],town:{x:.78,y:.78,r:5,houses:9,residents:0},cabins:[[.6,.16,2],[.72,.34,2]],forest:.52,brush:.18,base:"e",baseAt:.8,deadEnd:!0},weather:{dir:100,speed:5,hum:34},fires:[{x:.14,y:.3,n:4}],start:["heli","engine"],roster:{heli:1,crew:2,engine:1},budget:4500,limit:900,goals:[{kind:"houses",pct:90}],bonus:[{kind:"area",pct:14},{kind:"spend",max:2500}]},{id:"everyone-out",preburn:30,name:"Everyone Out",seed:5531,region:"Hollin Cross",brief:"A fast grass fire is running at Hollin Cross and people are still at home. Get every resident out by bus and police car while the engines hold the edge.",tip:"Houses with people inside show a figure. Select a bus or police car and tap the house. They drive everyone back to the station by themselves.",map:{size:64,terrain:"flat",relief:2.5,lakes:[[.85,.85,.07]],town:{x:.58,y:.5,r:8,houses:18,residents:.65},farms:[[.22,.75,6,4]],forest:.14,brush:.18,base:"s",baseAt:.7},weather:{dir:80,speed:6,hum:28},fires:[{x:.12,y:.38,n:5}],start:["bus","police","engine","engine"],roster:{bus:1,police:2,engine:1,dozer:1},budget:3500,limit:900,goals:[{kind:"evac"},{kind:"houses",pct:60}],bonus:[{kind:"houses",pct:90},{kind:"spend",max:1500}]},{id:"red-line",preburn:15,name:"Red Line",seed:6637,region:"Saltbush Flats",brief:"Wind is driving a brush fire across Saltbush Flats toward two farms. An air tanker can lay a long line of retardant that slows the fire to a crawl.",tip:"Press the Air tanker card, then drag across the map ahead of the fire to set the drop line. Back the line up with crews and engines before the retardant wears off.",map:{size:68,terrain:"hills",relief:3,farms:[[.8,.32,6,4],[.84,.7,5,4]],lakes:[[.5,.88,.07]],forest:.1,brush:.45,base:"s",baseAt:.55,exit:"e"},weather:{dir:95,speed:7,hum:26},fires:[{x:.08,y:.5,n:5}],start:["engine","crew","crew"],roster:{tanker:3,engine:2,dozer:1,crew:1},budget:7e3,limit:900,goals:[{kind:"houses",pct:75}],bonus:[{kind:"houses",pct:100},{kind:"area",pct:25}]},{id:"turning-wind",preburn:35,name:"Turning Wind",seed:7741,region:"Alder Gap",brief:"The fire above Alder Gap is running north-east, away from town. The forecast says that will not last: the wind will swing round and drive it south, straight at the houses.",tip:"Watch the wind dial and the radio. Build your defences on the side the fire will turn toward before the shift arrives.",map:{size:72,terrain:"valley",relief:4,axis:90,river:{from:"n",to:"s",w:1.2,wiggle:.6,a:.3,b:.25},town:{x:.66,y:.66,r:7,houses:16,residents:.4},forest:.42,brush:.2,base:"e",baseAt:.85,deadEnd:!0},weather:{dir:60,speed:4,hum:30},fires:[{x:.56,y:.3,n:8}],events:[{kind:"wind",t:75,warn:55,dir:180,speed:8}],start:["engine","engine","dozer","bus"],roster:{engine:1,crew:2,dozer:1,heli:1,police:1},budget:6e3,limit:960,goals:[{kind:"houses",pct:80},{kind:"evac"}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:3500}]},{id:"dry-lightning",preburn:30,name:"Dry Lightning",seed:8849,region:"Tamarack Basin",brief:"A dry thunderstorm is rolling over Tamarack Basin. Lightning will start new fires one after another, and the air is getting drier.",tip:"Hit new starts while they are small. A single engine can stop a fresh fire that would take a whole team an hour later.",map:{size:76,terrain:"hills",relief:4,lakes:[[.5,.48,.09],[.15,.85,.06]],town:{x:.8,y:.25,r:6,houses:12,residents:0},farms:[[.25,.3,6,4]],cabins:[[.6,.85,2]],forest:.4,brush:.2,base:"s",baseAt:.55},weather:{dir:60,speed:4,hum:30},fires:[{x:.3,y:.62,n:3},{x:.7,y:.6,t:60,warn:25},{x:.45,y:.2,t:140,warn:25},{x:.82,y:.7,t:230,warn:25}],events:[{kind:"humid",t:120,warn:40,value:18}],start:["engine","engine","heli"],roster:{engine:2,crew:2,heli:1,dozer:1},budget:7e3,limit:1020,goals:[{kind:"houses",pct:90}],bonus:[{kind:"area",pct:12},{kind:"spend",max:4e3}]},{id:"across-the-river",preburn:60,name:"Across the River",seed:9901,region:"Fordwick",brief:"The fire is on the far bank of the Fordwick river, and the wind is strong enough to throw embers across the water at the town.",tip:"Spot fires start ahead of the main front in strong wind. Keep a unit back on the town side to catch them early, and get people out.",map:{size:76,terrain:"valley",relief:3,axis:0,river:{from:"w",to:"e",w:1.8,wiggle:.5},town:{x:.55,y:.78,r:7,houses:16,residents:.5},forest:.42,brush:.2,base:"s",baseAt:.25},weather:{dir:175,speed:9,hum:24},fires:[{x:.5,y:.14,n:5}],embers:1.5,start:["engine","engine","bus","police"],roster:{engine:2,crew:2,heli:1,bus:1,police:1,tanker:1},budget:7e3,limit:960,goals:[{kind:"evac"},{kind:"houses",pct:75}],bonus:[{kind:"houses",pct:95},{kind:"area",pct:30}]},{id:"night-shift",preburn:60,name:"Night Shift",seed:10303,region:"Owlwood Lodge",brief:"A fire broke out in Owlwood after dark. The old lodge and the cabins around it are in its path. At night the glow shows you where the fire is.",tip:"The lodge is the key target. Ring it with breaks and soaked ground early, then fight the head of the fire.",night:!0,map:{size:72,terrain:"hills",relief:4.5,lakes:[[.72,.32,.09]],town:{x:.65,y:.68,r:5,houses:8,residents:.3},lodge:[.48,.48,3],cabins:[[.82,.55,2],[.4,.75,2]],forest:.55,brush:.15,base:"e",baseAt:.85},weather:{dir:120,speed:5,hum:36},fires:[{x:.2,y:.2,n:5}],start:["engine","engine","dozer","crew","police"],roster:{engine:1,crew:2,dozer:1,heli:1,bus:1},budget:6e3,limit:1020,goals:[{kind:"protect",house:"lodge",name:"the lodge"},{kind:"evac"}],bonus:[{kind:"houses",pct:90},{kind:"noloss"}]},{id:"ridgeline",preburn:50,name:"Ridgeline",seed:11411,region:"High Sorrel",brief:"High Sorrel sits on a ridge with brush slopes below. Fire runs uphill much faster than down, and it is climbing toward the town from the valley.",tip:"Cut breaks on the ridge top, not halfway up the slope: the fire slows as it crests. Helicopters can reach the steep ground.",map:{size:80,terrain:"ridge",relief:7,axis:0,axisAt:.4,lakes:[[.85,.85,.07]],town:{x:.5,y:.38,r:7,houses:16,residents:.35},forest:.3,brush:.4,base:"w",baseAt:.38},weather:{dir:0,speed:5,hum:26},fires:[{x:.45,y:.82,n:5},{x:.65,y:.86,n:3}],start:["dozer","engine","engine","crew","bus"],roster:{dozer:1,engine:1,crew:2,heli:2,police:1},budget:8e3,limit:1020,goals:[{kind:"houses",pct:80},{kind:"evac"}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:5e3}]},{id:"lean-year",preburn:40,name:"Lean Year",seed:12517,region:"Dunmore Downs",brief:"The budget has been cut to the bone and a big grass fire is heading for Dunmore. Every dollar has to count.",tip:"Hand crews are cheap and grass fires stop dead at a cut line. Use roads and the lake as anchors, and only call in what you need.",map:{size:76,terrain:"flat",relief:2.5,lakes:[[.45,.6,.08]],town:{x:.72,y:.55,r:8,houses:20,residents:0},farms:[[.3,.25,7,5]],forest:.14,brush:.16,base:"s",baseAt:.72},weather:{dir:100,speed:6,hum:28},fires:[{x:.12,y:.55,n:5}],start:["crew","engine"],roster:{crew:4,engine:2,dozer:1,heli:1},budget:2200,limit:960,goals:[{kind:"houses",pct:80}],bonus:[{kind:"houses",pct:95},{kind:"spend",max:1200}]},{id:"firestorm",preburn:45,name:"Firestorm",seed:13619,region:"Ashby Valley",brief:"The worst day of the season. A gale is driving a crown fire down Ashby Valley toward two towns, throwing embers far ahead. Rain is forecast, but not for a while.",tip:"You cannot stop the head of this fire until the rain comes. Get people out, protect the towns with wide breaks and retardant, and hold on.",map:{size:88,terrain:"valley",relief:4,axis:0,axisAt:.5,river:{from:"w",to:"e",w:1.3,wiggle:.8,a2:.62,b2:.66},town:{x:.68,y:.48,r:7,houses:16,residents:.5},farms:[[.35,.78,7,5]],cabins:[[.82,.8,3]],forest:.45,brush:.2,base:"s",baseAt:.8},weather:{dir:95,speed:10,hum:18},fires:[{x:.1,y:.42,n:6}],embers:1.4,selfEvac:26,events:[{kind:"rain",t:420,warn:120,dur:160,amount:.9},{kind:"wind",t:260,warn:50,dir:110,speed:12}],start:["engine","engine","dozer","bus","police","heli"],roster:{engine:2,crew:2,dozer:1,heli:1,bus:1,police:1,tanker:3},budget:12e3,limit:1080,goals:[{kind:"evac"},{kind:"houses",pct:70}],bonus:[{kind:"houses",pct:90},{kind:"noloss"}]}],Ab=["Bramble","Kestrel","Willowmere","Stonecroft","Harrow","Fernley","Cinder","Juniper","Marrow","Elmstead","Gorse","Hazel","Quarry","Rook","Thistle","Wren","Oakhurst","Sedge","Larch","Bracken"],Rb=["Hollow","Ridge","Valley","Heights","Downs","Creek","Flats","Park","Springs","Hills"];function xh(i,e=1){let t=mr(i*7919+e*104729),n=Math.min(1,(e-1)/12),s=64+Math.round(t()*3+n*3)*4,r=t.pick(["hills","hills","valley","ridge","flat","slope"]),o=Math.round(t()*8)*45,a=(o-90)*Math.PI/180,l=Math.cos(a),c=Math.sin(a),u=.5+l*.16+(t()-.5)*.1,d=.5+c*.16+(t()-.5)*.1,h=.5-l*.22+(t()-.5)*.12,f=.5-c*.22+(t()-.5)*.12,m=Math.abs(l)>Math.abs(c)?l>0?"e":"w":c>0?"s":"n",S=t()<.6?.3+t()*.4:0,g=[];for(let T=0;T<1+(t()<.6?1:0);T++)g.push([.15+t()*.7,.15+t()*.7,.05+t()*.05]);let y=t()<.7?[[.2+t()*.6,.2+t()*.6,5+t.int(0,2),4+t.int(0,1)]]:[],v=t()<.5?.16:.84,E=r==="valley"&&t()<.7?Math.abs(l)>Math.abs(c)?{from:"w",to:"e",a2:v,b2:v,w:1.3,wiggle:.3}:{from:"n",to:"s",a:v,b:v,w:1.3,wiggle:.3}:null,_=[{x:So(h),y:So(f),n:5+Math.round(n*2)}],M=[];t()<.35+n*.3&&_.push({x:So(.5+(t()-.5)*.7),y:So(.5+(t()-.5)*.7),t:90+t.int(0,150),warn:25}),t()<.3+n*.3&&M.push({kind:"wind",t:150+t.int(0,150),warn:60,dir:(o+(t()<.5?45:-45)+360)%360,speed:6+Math.round(n*4)}),t()<.4&&M.push({kind:"rain",t:480+t.int(0,200),warn:90,dur:90+t.int(0,60),amount:.7}),t()<.3+n*.2&&M.push({kind:"humid",t:80+t.int(0,100),warn:40,value:16});let A=Math.round((5e3+n*5e3+(S?1e3:0))/100)*100,x=[{kind:"houses",pct:85-Math.round(n*10)}];return S&&x.push({kind:"evac"}),{id:`season-${i}-${e}`,season:!0,day:e,name:`${t.pick(Ab)} ${t.pick(Rb)}`,seed:i*31+e*977>>>0,region:"Fire Season",preburn:40+Math.round(n*40),brief:`Day ${e} of the fire season. ${S?"People are still at home in the town.":"The town has already been warned."} Wind toward the ${["north","north-east","east","south-east","south","south-west","west","north-west"][Math.round(o/45)%8]} at ${Math.round(5+n*4.5)} m/s.`,tip:"",night:t()<.2,map:{size:s,terrain:r,relief:2.5+t()*3,axis:t.int(0,179),river:E,lakes:g,farms:y,town:{x:So(u),y:So(d),r:6+t.int(0,2),houses:12+t.int(0,6),residents:S},cabins:t()<.4?[[.2+t()*.6,.2+t()*.6,2]]:[],forest:.25+t()*.25,brush:.15+t()*.15,base:m,baseAt:.35+t()*.3,deadEnd:!0},weather:{dir:o,speed:5+n*4.5+t()*1.5,hum:32-n*12},fires:_,events:M,embers:1+n*.4,selfEvac:16+Math.round(n*10),start:["engine","engine",...S?["bus"]:["crew"]],roster:{engine:2,crew:2,dozer:1,heli:1,bus:S?1:0,police:S?2:0,tanker:n>.3?1:0},budget:A,limit:1020,goals:x,bonus:[{kind:"houses",pct:95},{kind:"area",pct:15+Math.round(n*10)}]}}var So=i=>Math.min(.88,Math.max(.12,i));function yh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=s0(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let S=0;S<o[u].length;++S)f.push(o[u][S][h]);let m=s0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function s0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let S=u.getComponent(h,m);a.setComponent(h+d,m,S)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Bd(i,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mo||e===Xa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===mo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var _h=new je;function us(i,e,t=1){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv"),_h.set(e);let n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=_h.r*t,s[r*3+1]=_h.g*t,s[r*3+2]=_h.b*t;return i.setAttribute("color",new Ft(s,3)),i}var Ye=(i,e,t,n,s,r,o,a=0)=>{let l=new Es(i,e,t);return a&&l.rotateY(a),l.translate(n,s,r),us(l,o)},Mn=(i,e,t,n,s,r,o,a,l=0,c=0)=>{let u=new is(i,e,t,n);return l&&u.rotateX(l),c&&u.rotateZ(c),u.translate(s,r,o),us(u,a)},kd=(i,e,t,n,s,r,o)=>{let a=new ma(i,e,t,1,!0);return a.translate(n,s,r),us(a,o)},wo=(i,e,t,n,s,r=1,o=1,a=1)=>{let l=new Ta(i,0);return l.scale(r,o,a),l.translate(e,t,n),us(l,s)},cn=i=>{let e=yh(i,!1);return e.computeBoundingSphere(),e},zd=(i,e,t,n=t)=>i.flatMap(s=>[Mn(t,t,.07,8,s,n,e,2237480,Math.PI/2),Mn(t,t,.07,8,s,n,-e,2237480,Math.PI/2)]);function Cb(i,e,t,n,s){let r=new so;r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(0,t),r.lineTo(-e/2,0);let o=new wa(r,{depth:i,bevelEnabled:!1});return o.rotateY(Math.PI/2),o.translate(-i/2,n,0),us(o,s)}function r0(){let i=cn([Mn(.05,.07,.3,5,0,.15,0,7031342),kd(.36,.62,6,0,.55,0,3107636),kd(.27,.5,6,0,.86,0,3833148),kd(.16,.34,6,0,1.12,0,4623429)]),e=cn([Mn(.05,.07,.4,5,0,.2,0,7031342),wo(.34,0,.62,0,5212730,1,.85,1),wo(.22,.14,.82,.06,6134339)]),t=cn([wo(.2,0,.12,0,7113276,1.2,.7,1.1),wo(.14,.13,.15,.08,8231749,1,.8,1)]),n=cn([wo(.26,0,.08,0,9209725,1.2,.55,1),wo(.15,.2,.05,.1,10196619,1,.6,1)]),s=cn([Mn(.13,.13,.24,8,0,.13,0,14267990,Math.PI/2)]);return{conifer:i,broad:e,bush:t,rock:n,bale:s}}function o0(){let i=cn([Ye(.66,.4,.56,0,.2,0,16777215),Ye(.12,.22,.02,.12,.11,.285,4863014),Ye(.13,.11,.02,-.16,.24,.285,3623258),Ye(.13,.11,.02,.12,.24,-.285,3623258),Ye(.02,.11,.13,.335,.24,0,3623258),Ye(.02,.11,.13,-.335,.24,0,3623258)]),e=cn([Cb(.76,.68,.28,.4,16777215),Ye(.08,.16,.08,-.18,.6,-.1,10128768)]),t=cn([Ye(.11,.09,.012,-.16,.24,.293,16777215),Ye(.11,.09,.012,.12,.24,-.293,16777215),Ye(.012,.09,.11,.343,.24,0,16777215),Ye(.012,.09,.11,-.343,.24,0,16777215)]),n=cn([Ye(1.7,.62,1.1,0,.31,0,14209732),Ye(1.74,.08,1.14,0,.66,0,10369580),Ye(.42,.44,.02,-.5,.22,.56,12071466),Ye(.42,.44,.02,0,.22,.56,12071466),Ye(.42,.44,.02,.5,.22,.56,12071466),Ye(.5,.34,.5,.55,.87,-.2,14209732),Ye(.54,.06,.54,.55,1.06,-.2,10369580),Mn(.015,.015,1.4,4,-.95,.7,.45,14540253),Ye(.3,.18,.01,-.8,1.3,.45,14173230),Mn(.22,.22,.5,10,-1.25,.25,-.3,13223096),Mn(.24,.24,.05,10,-1.25,.52,-.3,10369580)]),s=cn([Mn(.05,.06,.2,6,0,.1,0,14170154),Mn(.06,.06,.04,6,0,.21,0,15781952),Mn(.025,.025,.12,5,0,.13,0,14170154,0,Math.PI/2)]),r=cn([Ye(1,.1,1,0,0,0,9077112),Ye(1,.08,.05,0,.09,.47,7037530),Ye(1,.08,.05,0,.09,-.47,7037530)]),o=cn([Ye(.6,.08,.5,0,.04,0,2236448),Ye(.2,.18,.15,-.15,.09,.1,2762276,.4),Ye(.08,.3,.08,-.18,.15,-.1,3814448),Ye(.25,.06,.3,.15,.1,-.05,1710103,.7)]);return{walls:i,roof:e,windows:t,station:n,hydrant:s,deck:r,rubble:o}}function a0(i){if(i==="engine")return cn([Ye(1,.1,.4,0,.13,0,2763310),Ye(.3,.3,.42,.34,.33,0,13970206),Ye(.02,.12,.36,.495,.39,0,10474222),Ye(.18,.1,.43,.32,.4,0,10474222),Ye(.64,.33,.44,-.15,.345,0,13970206),Ye(.65,.04,.45,-.15,.29,0,15921906),Ye(.58,.05,.08,-.15,.54,.12,13224393),Ye(.58,.05,.08,-.15,.54,-.12,13224393),Mn(.08,.08,.3,8,-.34,.6,0,15263976,Math.PI/2),Ye(.06,.04,.26,.36,.5,0,16726832),...zd([.33,-.12,-.36],.21,.09)]);if(i==="crew"){let e=(t,n,s)=>[Ye(.07,.13,.1,t,.065,n,3881518),Ye(.1,.14,.13,t,.2,n,s),Ye(.07,.07,.07,t,.31,n,14857356),Mn(.06,.065,.04,8,t,.36,n,15909424)];return cn([...e(.16,0,15909424),...e(-.02,.15,15251488),...e(-.02,-.15,15909424),...e(-.2,.02,15251488),Ye(.36,.02,.02,.14,.2,.1,9071170,.5),Ye(.3,.02,.02,-.06,.2,-.22,9071170,-.4)])}if(i==="dozer")return cn([Ye(.72,.15,.13,0,.08,.2,2500138),Ye(.72,.15,.13,0,.08,-.2,2500138),Ye(.52,.24,.34,-.04,.26,0,15906565),Ye(.26,.24,.3,-.12,.5,0,15906565),Ye(.2,.14,.31,-.1,.52,0,3623258),Ye(.06,.24,.6,.46,.16,0,5921374),Ye(.22,.04,.04,.34,.24,.12,5921374),Ye(.22,.04,.04,.34,.24,-.12,5921374),Mn(.025,.025,.22,6,.12,.47,.1,3355443)]);if(i==="heli"){let e=new tr(.3,8,6);e.scale(1.5,.95,.95),e.translate(.05,0,0);let t=new tr(.2,8,6);return t.scale(1,.8,1.05),t.translate(.33,.06,0),cn([us(e,13970206),us(t,10474222),Ye(.7,.07,.07,-.6,.06,0,13970206),Ye(.12,.22,.03,-.93,.15,0,15921906),Ye(.08,.03,.26,-.9,.06,0,15921906),Ye(.7,.03,.03,.03,-.3,.17,3355443),Ye(.7,.03,.03,.03,-.3,-.17,3355443),Ye(.03,.12,.03,.2,-.24,.15,3355443),Ye(.03,.12,.03,-.15,-.24,.15,3355443),Ye(.03,.12,.03,.2,-.24,-.15,3355443),Ye(.03,.12,.03,-.15,-.24,-.15,3355443),Mn(.04,.04,.08,6,0,.3,0,3355443),Ye(.36,.06,.06,-.05,.05,.3,15921906)])}return cn(i==="bus"?[Ye(1.25,.34,.42,0,.29,0,15910171),Ye(1.2,.12,.43,0,.36,0,3095626),Ye(1.26,.04,.43,0,.47,0,16183512),Ye(.02,.14,.36,.63,.34,0,10474222),...zd([.38,-.38],.21,.09)]:i==="police"?[Ye(.72,.15,.36,0,.17,0,2574248),Ye(.72,.05,.365,0,.27,0,15921906),Ye(.38,.13,.32,-.04,.35,0,3095626),Ye(.38,.03,.32,-.04,.43,0,15921906),Ye(.06,.04,.1,-.04,.46,.08,16726832),Ye(.06,.04,.1,-.04,.46,-.08,3111935),...zd([.24,-.24],.19,.075)]:[Ye(.4,.4,.4,0,.2,0,16711935)])}function l0(){return cn([Ye(1.5,.015,.07,0,0,0,2763310),Ye(.07,.015,1.5,0,0,0,2763310)])}function c0(){return cn([Mn(.008,.008,.7,3,0,.35,0,2236962),Mn(.13,.09,.18,8,0,-.04,0,15231530)])}function h0(){let i=new is(.2,.17,2.6,8);i.rotateZ(Math.PI/2);let e=new tr(.2,8,6);return e.scale(1.6,1,1),e.translate(1.3,0,0),cn([us(i,15921906),us(e,13970206),Ye(.6,.05,3.2,.15,.12,0,15921906),Ye(.6,.06,.4,.15,.12,1.45,13970206),Ye(.6,.06,.4,.15,.12,-1.45,13970206),Ye(.4,.5,.05,-1.15,.35,0,13970206),Ye(.35,.04,1.1,-1.15,.1,0,15921906),Ye(1.8,.06,.41,-.1,0,0,13970206),Mn(.1,.1,.5,8,.35,.02,.75,10132122,0,Math.PI/2),Mn(.1,.1,.5,8,.35,.02,-.75,10132122,0,Math.PI/2),Ye(.5,.12,.3,.1,-.2,0,6974058)])}var Qa=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;function u0(){let i=new Na;return i.setAttribute("position",new Ft(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i}function vh(i,e,t,n){let s=new On(new Float32Array(t*n),n);return s.setUsage(ud),i.setAttribute(e,s),s}function d0(i,e){let t=u0(),n=vh(t,"iPos",e,4),s=vh(t,"iSize",e,2);t.instanceCount=0;let r={uTime:{value:0},uRight:{value:new G(1,0,0)},uWind:{value:new Ce},uBright:{value:1}},o=new Jn({uniforms:r,transparent:!0,depthWrite:!1,blending:_c,blendSrc:Oa,blendDst:ho,blendSrcAlpha:Oa,blendDstAlpha:ho,vertexShader:`
      attribute vec4 iPos; attribute vec2 iSize; uniform vec3 uRight; uniform float uTime; uniform vec2 uWind;
      varying vec2 vUv; varying float vSeed; varying float vHeat;
      void main(){
        vec3 p = iPos.xyz + uRight * position.x * iSize.x + vec3(0.0, position.y * iSize.y, 0.0);
        float s = sin(uTime * 3.1 + iPos.w * 37.0) * 0.12;
        p.xz += (uWind + vec2(s, s * 0.6)) * position.y * position.y * iSize.y * 0.55;
        vUv = vec2(position.x + 0.5, position.y); vSeed = iPos.w; vHeat = iSize.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uTime; uniform float uBright; varying vec2 vUv; varying float vSeed; varying float vHeat; ${Qa}
      void main(){
        float t = uTime * (1.7 + vSeed * 0.9);
        float y = vUv.y;
        // turbulence bends the tongue more toward its tip
        float bend = (vn(vec2(y * 1.7 - t * 1.2, vSeed * 23.0)) - 0.5) * 0.55 * y;
        float x = vUv.x - 0.5 - bend;
        // a teardrop: rounded foot, tapering tip
        float w = 0.44 * pow(max(0.0, 1.0 - y), 0.65) * smoothstep(-0.06, 0.16, y);
        float e = vn(vec2(vUv.x * 4.5 + vSeed * 7.0, y * 3.6 - t * 2.0)) * 0.55 + vn(vec2(vUv.x * 10.0 - vSeed * 5.0, y * 8.0 - t * 3.3)) * 0.45;
        float body = 1.0 - abs(x) / max(w, 0.001) + (e - 0.5) * (0.55 + y * 0.9);
        body -= smoothstep(0.45, 1.0, y) * (0.35 + e * 0.75);
        float a = smoothstep(0.0, 0.32, body);
        if (a < 0.01) discard;
        float core = smoothstep(0.3, 0.95, body) * (1.0 - y * 0.75);
        vec3 col = mix(vec3(0.78, 0.1, 0.02), vec3(1.0, 0.44, 0.05), smoothstep(0.0, 0.5, body));
        col = mix(col, vec3(1.0, 0.8, 0.34), core * 0.85);
        gl_FragColor = vec4(col * a * uBright, a * 0.72);
      }`}),a=new Nt(t,o);a.frustumCulled=!1,a.renderOrder=3,i.add(a);let l=0,c=e;return{mesh:a,uniforms:r,get count(){return l},get max(){return c},set limit(u){c=Math.min(e,u)},begin(){l=0},add(u,d,h,f,m,S){if(l>=c)return!1;let g=l++;return n.array[g*4]=u,n.array[g*4+1]=d,n.array[g*4+2]=h,n.array[g*4+3]=S,s.array[g*2]=f,s.array[g*2+1]=m,!0},end(){t.instanceCount=l,n.needsUpdate=!0,s.needsUpdate=!0,n.addUpdateRange?.(0,l*4),s.addUpdateRange?.(0,l*2)},dispose(){i.remove(a),t.dispose(),o.dispose()}}}function Mh(i,e,{additive:t=!1,soft:n=!1,order:s=2}={}){let r=u0(),o=vh(r,"iPos",e,4),a=vh(r,"iCol",e,4);r.instanceCount=0;let l={uRight:{value:new G(1,0,0)},uUp:{value:new G(0,1,0)},uTime:{value:0}},c=new Jn({uniforms:l,transparent:!0,depthWrite:!1,blending:t?Fa:Rs,vertexShader:`
      attribute vec4 iPos; attribute vec4 iCol; uniform vec3 uRight; uniform vec3 uUp;
      varying vec2 vUv; varying vec4 vCol; varying float vSeed;
      void main(){
        vec3 p = iPos.xyz + (uRight * position.x + uUp * (position.y - 0.5)) * iPos.w;
        vUv = vec2(position.x + 0.5, position.y); vCol = iCol; vSeed = fract(iPos.x * 3.7 + iPos.z * 1.3);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv; varying vec4 vCol; varying float vSeed; uniform float uTime; ${Qa}
      void main(){
        vec2 d = vUv - 0.5; float r = length(d) * 2.0;
        ${n?`float n = vn(vUv * 3.0 + vec2(vSeed * 13.0, uTime * 0.15)) * 0.55 + vn(vUv * 6.5 - vec2(uTime * 0.1, vSeed * 7.0)) * 0.45;
        float a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.55) * vCol.a;
        vec3 c = vCol.rgb * (0.82 + n * 0.32);`:"float a = smoothstep(1.0, 0.0, r); a *= a * vCol.a; vec3 c = vCol.rgb;"}
        if (a < 0.004) discard;
        gl_FragColor = ${t?"vec4(c * a, a)":"vec4(c, a)"};
      }`}),u=new Nt(r,c);u.frustumCulled=!1,u.renderOrder=s,i.add(u);let d=16,h=new Float32Array(e*d),f=0,m=e;function S(y,v,E,_,M,A,x,T,F,w,N,D,B,b=0,z=0){let W;f<m?W=f++:W=tt()*f|0;let O=W*d;h[O]=y,h[O+1]=v,h[O+2]=E,h[O+3]=_,h[O+4]=M,h[O+5]=A,h[O+6]=x,h[O+7]=T,h[O+8]=F,h[O+9]=F,h[O+10]=w,h[O+11]=N,h[O+12]=D,h[O+13]=B,h[O+14]=b,h[O+15]=z}function g(y,v,E,_){for(let x=0;x<f;x++){let T=x*d;if(h[T+8]-=y,h[T+8]<=0||_&&h[T+1]<_(h[T],h[T+2])-.2){f--,x!==f&&h.copyWithin(T,f*d,f*d+d),x--;continue}let F=h[T+14],w=h[T+15];if(h[T+4]+=F*y,w){let N=Math.exp(-w*y);h[T+3]=v+(h[T+3]-v)*N,h[T+5]=E+(h[T+5]-E)*N}h[T]+=h[T+3]*y,h[T+1]+=h[T+4]*y,h[T+2]+=h[T+5]*y,h[T+6]+=h[T+7]*y}let M=o.array,A=a.array;for(let x=0;x<f;x++){let T=x*d,F=h[T+8]/h[T+9];M[x*4]=h[T],M[x*4+1]=h[T+1],M[x*4+2]=h[T+2],M[x*4+3]=Math.max(.01,h[T+6]);let w=Math.min(1,(1-F)*8)*Math.min(1,F*2.2);A[x*4]=h[T+10],A[x*4+1]=h[T+11],A[x*4+2]=h[T+12],A[x*4+3]=h[T+13]*w}r.instanceCount=f,o.needsUpdate=!0,a.needsUpdate=!0}return{mesh:u,uniforms:l,emit:S,update:g,get count(){return f},get max(){return m},set limit(y){m=Math.min(e,y),f>m&&(f=m)},clear(){f=0,r.instanceCount=0},dispose(){i.remove(u),r.dispose(),c.dispose()}}}function f0(i,e=1400){let t=new Float32Array(e*2*3),n=new Float32Array(e*2);for(let l=0;l<e;l++){let c=(tt()-.5)*60,u=tt()*30,d=(tt()-.5)*60,h=tt();t.set([c,u,d,c,u,d],l*6),n[l*2]=0,n[l*2+1]=1}let s=new Ht;s.setAttribute("position",new Ft(t,3)),s.setAttribute("aEnd",new Ft(n,1));let r={uTime:{value:0},uCenter:{value:new G},uAmount:{value:0},uWind:{value:new Ce}},o=new Jn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float aEnd; uniform float uTime; uniform vec3 uCenter; uniform vec2 uWind; varying float vA;
      void main(){
        vec3 p = position;
        float y = mod(p.y - uTime * 22.0, 30.0);
        vec3 w = vec3(p.x + uWind.x * y * 0.25, y, p.z + uWind.y * y * 0.25);
        w.xz = mod(w.xz - uCenter.xz + 30.0, 60.0) - 30.0 + uCenter.xz;
        w.y += uCenter.y - 4.0 + aEnd * 0.9;
        w.xz += uWind * aEnd * 0.05;
        vA = aEnd;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:"uniform float uAmount; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.86, 0.95, (0.15 + vA * 0.3) * uAmount); }"}),a=new ts(s,o);return a.frustumCulled=!1,a.renderOrder=4,a.visible=!1,i.add(a),{mesh:a,uniforms:r,set count(l){s.setDrawRange(0,Math.min(e,l)*2)}}}var Ib={conifer:{name:"pine",h:1.3,colors:{leafsDark:3107636,woodBarkDark:5914408}},broad:{name:"oak",h:1,colors:{leafsGreen:5212730,woodBark:7031342}},bush:{name:"bush",h:.32,colors:{grass:7113276}},rock:{name:"rock",h:.2,colors:{dirt:9209725,grass:10196619,_defaultMat:9209725}}},Gd={house:["house-a","house-c","house-g","house-h","house-i","house-m"],shop:["house-c","house-m"],farm:["house-a","house-g"],cabin:["house-h","house-i"],lodge:["house-k"]},Pb=[...new Set(Object.values(Gd).flat())],Lb={engine:{name:"firetruck",len:1.02},police:{name:"police",len:.74},bus:{name:"van",len:1.15,stretch:1.3,swap:{ch:"b",to:15910171}},dozer:{name:"tractor-shovel",len:.8,swap:{ch:"g",to:15906565}}},bh=["#include <common>",`#include <common>
attribute vec3 aTint;
varying vec3 vTint;`,"#include <begin_vertex>",`#include <begin_vertex>
vTint = aTint;`],Nb=`
#ifdef USE_COLOR
  float roofG = diffuseColor.g - max(diffuseColor.r, diffuseColor.b);
  diffuseColor.rgb = mix(diffuseColor.rgb, vColor.rgb * (diffuseColor.g / 0.6), smoothstep(0.1, 0.2, roofG));
#endif
  float glass = step(0.6, diffuseColor.b) * step(0.3, diffuseColor.b - diffuseColor.r) * step(0.35, diffuseColor.g) * uNight;
  diffuseColor.rgb *= vTint;`,Db=(i,e)=>{let t=i==="g"?["g","r","b"]:["b","r","g"];return`
  float swK = smoothstep(0.08, 0.2, diffuseColor.${t[0]} - max(diffuseColor.${t[1]}, diffuseColor.${t[2]}));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${e.r.toFixed(3)}, ${e.g.toFixed(3)}, ${e.b.toFixed(3)}) * (0.45 + diffuseColor.${t[0]} * 0.75), swK);`};function m0(i){let e={value:0},t=h=>i.gltf.scene.children.find(f=>f.name===h),n=new Set;function s(h,{len:f,h:m,fit:S,faceX:g=!0,stretch:y=1,mat:v,dropDown:E=!0,colors:_=null}){let M=i.parts(h),A=new Map;for(let{geometry:D,material:B}of M){let b=D.clone();_&&/wood/.test(B.name)&&(b=Ub(b));for(let W of Object.keys(b.attributes))["position","normal","uv"].includes(W)||b.deleteAttribute(W);if(!b.index){let W=b.attributes.position.count,O=new(W>65535?Uint32Array:Uint16Array)(W);for(let V=0;V<W;V++)O[V]=V;b.setIndex(new Ft(O,1))}let z=_?"vc":B;if(_){b.deleteAttribute("uv"),Sh.set(_[B.name]??B.color.getHex());let W=b.attributes.position.count,O=new Float32Array(W*3);for(let V=0;V<W;V++)O.set([Sh.r,Sh.g,Sh.b],V*3);b.setAttribute("color",new Ft(O,3))}A.has(z)||A.set(z,[]),A.get(z).push(b)}let x=[];for(let[D,B]of A)x.push({geometry:B.length>1?yh(B):B[0],src:D});let T=new Cn;for(let D of x)D.geometry.computeBoundingBox(),T.union(D.geometry.boundingBox);let F=T.getSize(new G),w=1;f?w=f/(F.z*y):m&&(w=m/F.y),S&&(w=Math.min(w,S/Math.max(F.x,F.z)));let N=new ft;g&&N.makeRotationY(Math.PI/2),N.multiply(new ft().makeScale(w,w,w*y)),N.multiply(new ft().makeTranslation(-(T.min.x+T.max.x)/2,-T.min.y,-(T.min.z+T.max.z)/2));for(let D of x)D.geometry.applyMatrix4(N),E&&Fb(D.geometry),D.geometry.computeBoundingSphere(),D.material=v(D.src),n.add(D.geometry),n.add(D.material);return x.size=new G(F.x*w,F.y*w,F.z*w*y),x}let r=new Map,o=(h,f)=>(r.has(h)||r.set(h,f()),r.get(h)),a={};for(let[h,f]of Object.entries(Ib))a[h]=s(f.name,{h:f.h,faceX:!1,colors:f.colors,mat:()=>o("veg",()=>new mi({vertexColors:!0}))});let l=h=>o("house:"+h.uuid,()=>{let f=new mi({map:h.map,color:16777215});return f.onBeforeCompile=m=>{m.uniforms.uNight=e,m.vertexShader=m.vertexShader.replace(bh[0],bh[1]).replace(bh[2],bh[3]),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
varying vec3 vTint;`).replace("#include <color_fragment>",Nb).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(1.0, 0.72, 0.32) * glass * 1.8;`)},f.customProgramCacheKey=()=>"wc-house",f}),c={};for(let h of Pb)c[h]=s(h,{fit:h==="house-k"?1.1:.86,faceX:!1,mat:l});let u={};for(let[h,f]of Object.entries(Lb))u[h]=s(f.name,{len:f.len,stretch:f.stretch||1,dropDown:!1,mat:m=>o("unit:"+h+":"+m.uuid,()=>{let S=new mi({map:m.map,color:16777215});if(f.swap){let g=new je(f.swap.to);S.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+Db(f.swap.ch,g))},S.customProgramCacheKey=()=>"wc-swap-"+h}return S})});let d=s("ambulance",{len:.95,dropDown:!1,mat:h=>o("unit:amb:"+h.uuid,()=>new mi({map:h.map}))});return{veg:a,houses:c,units:u,ambulance:d,night:e,keep:n}}var Sh=new je;function Ub(i){i.computeBoundingBox();let e=i.boundingBox,t=e.getCenter(new G),n=e.getSize(new G),s=n.y*.6,r=Math.min(n.x,n.z,s*.25)*.35;return new is(r*.8,r,s,5,1,!0).translate(t.x,e.min.y+s/2,t.z).toNonIndexed()}var Hd=new G,wh=new G,p0=new G;function Fb(i){let e=i.attributes.position,t=i.index.array,n=[];for(let s=0;s<t.length;s+=3){Hd.fromBufferAttribute(e,t[s]),wh.fromBufferAttribute(e,t[s+1]).sub(Hd),p0.fromBufferAttribute(e,t[s+2]).sub(Hd),wh.cross(p0);let r=wh.length();r>0&&wh.y/r>-.75&&n.push(t[s],t[s+1],t[s+2])}i.setIndex(new Ft(new t.constructor(n),1))}var _t=8,Th=-.12,g0=[15985368,15259573,14279656,15783360,13621440,15321504,16052454],x0=[11027247,8014390,5595243,9190191,7033924,4151915,10115642],y0={house:{s:[1,1,1]},shop:{s:[1.1,.95,1],wall:15127459,roof:5203056},farm:{s:[1.1,1.05,1],wall:16184042,roof:7031354},barn:{s:[1.4,1.3,1.15],wall:11022890,roof:4867136},cabin:{s:[.9,.95,.9],wall:9067062,roof:4152634},lodge:{s:[1.6,1.4,1.45],wall:8015406,roof:3099187}};function _0(i,e=null){let t={...r0(),...o0()},n=new mi({vertexColors:!0}),s=Object.fromEntries(ja.map(w=>[w,a0(w)])),r=l0(),o=c0(),a=h0(),l=new er(.58,.72,28);l.rotateX(-Math.PI/2);let c=new pa(.5,16);c.rotateX(-Math.PI/2);let u=new Li(1,1);u.translate(.5,0,0);let d={value:0},h=null,f=Bb();function m(w,N){S();let D=w.map,{W:B,H:b,N:z,hv:W,type:O}=D,V=B+1,$=new Rn;i.add($);let Q=(C,P)=>{C=vt(C,0,B-.001),P=vt(P,0,b-.001);let U=Math.floor(C),q=Math.floor(P),Y=C-U,pe=P-q,Re=W[q*V+U],Le=W[q*V+U+1],rt=W[(q+1)*V+U],_e=W[(q+1)*V+U+1];return(Re*(1-Y)+Le*Y)*(1-pe)+(rt*(1-Y)+_e*Y)*pe},ie=(C,P)=>Math.max(Q(C,P),Th),Ie=document.createElement("canvas");Ie.width=B*_t,Ie.height=b*_t;let Be=Ie.getContext("2d");Ob(Be,w,N);let re=new no(Ie);re.colorSpace=en,re.anisotropy=4;let we=new Uint8Array(z*4),ke=new ws(we,B,b,ei);ke.magFilter=an,ke.minFilter=an,ke.needsUpdate=!0;let Fe=new Float32Array(V*(b+1)*3),Pe=new Float32Array(V*(b+1)*2),Qe=[];for(let C=0;C<=b;C++)for(let P=0;P<=B;P++){let U=C*V+P;Fe[U*3]=P,Fe[U*3+1]=W[U],Fe[U*3+2]=C,Pe[U*2]=P/B,Pe[U*2+1]=1-C/b}for(let C=0;C<b;C++)for(let P=0;P<B;P++){let U=C*V+P,q=U+1,Y=U+V,pe=Y+1;P+C&1?Qe.push(U,Y,q,q,Y,pe):Qe.push(U,Y,pe,U,pe,q)}let $e=new Ht;$e.setAttribute("position",new Ft(Fe,3)),$e.setAttribute("uv",new Ft(Pe,2)),$e.setIndex(Qe),$e.computeVertexNormals(),re.flipY=!0;let Je=new mi({map:re});Je.onBeforeCompile=C=>{C.uniforms.uState={value:ke},C.uniforms.uTime=d,C.uniforms.uGrid={value:new Ce(B,b)},C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uState; uniform float uTime; uniform vec2 uGrid;
${Qa}`).replace("#include <map_fragment>",`#include <map_fragment>
          vec2 suv = vec2(vMapUv.x, 1.0 - vMapUv.y);
          vec4 st = texture2D(uState, suv);
          float nn = vn(suv * uGrid * 3.0) * 0.6 + vn(suv * uGrid * 9.0) * 0.4;
          vec3 ash = mix(vec3(0.055, 0.05, 0.048), vec3(0.26, 0.24, 0.22), nn * nn);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.26, 0.2), st.a * 0.72);
          diffuseColor.rgb *= 1.0 - st.b * 0.3;
          diffuseColor.rgb = mix(diffuseColor.rgb, ash, smoothstep(0.04, 0.85, st.r));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float fl = 0.72 + 0.28 * sin(uTime * 6.0 + nn * 14.0) * sin(uTime * 2.3 + nn * 6.0);
          float hot = smoothstep(0.32, 0.6, st.g);
          // flames light the ground; smouldering ash only glints in specks
          totalEmissiveRadiance += vec3(1.0, 0.33, 0.05) * (hot * st.g * st.g * 2.4 * fl + (1.0 - hot) * st.g * smoothstep(0.8, 0.97, vn(suv * uGrid * 11.0 + uTime * 0.04)) * 1.6);`)};let Me=new Nt($e,Je);Me.receiveShadow=!0,$.add(Me);{let C=[],P=[],U=[],q=[];for(let ge=0;ge<=B;ge++)q.push([ge,0]);for(let ge=1;ge<=b;ge++)q.push([B,ge]);for(let ge=B-1;ge>=0;ge--)q.push([ge,b]);for(let ge=b-1;ge>=1;ge--)q.push([0,ge]);q.push([0,0]);let Y=new je(N?3812386:8018492),pe=new je(N?1906193:4863268),Re=new je(2911886);for(let[ge,ut]of q){let mt=W[ut*V+ge],Sn=Math.max(mt,Th),$t=C.length/3;C.push(ge,Sn,ut,ge,mt,ut,ge,-3,ut);let Pn=mt<Th?Re:Y;if(P.push(Pn.r,Pn.g,Pn.b,Y.r,Y.g,Y.b,pe.r,pe.g,pe.b),$t){let wn=$t-3;U.push(wn,$t,wn+1,$t,$t+1,wn+1,wn+1,$t+1,wn+2,$t+1,$t+2,wn+2)}}let Le=new Ht;Le.setAttribute("position",new Bt(C,3)),Le.setAttribute("color",new Bt(P,3)),Le.setIndex(U),Le.computeVertexNormals();let rt=new Nt(Le,new mi({vertexColors:!0,side:Yn}));$.add(rt);let _e=new Nt(new Li(B+30,b+30),new ln({color:N?724762:6126179,transparent:!0,opacity:.25}));_e.rotation.x=-Math.PI/2,_e.position.set(B/2,-3.2,b/2),$.add(_e)}let Xe=new Ea({color:N?1719637:3114672,transparent:!0,opacity:.84,shininess:90,specular:N?3359829:10471648});Xe.onBeforeCompile=C=>{C.uniforms.uTime=d,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uTime;
${Qa}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          float w1 = vn(vW.xz * 1.3 + vec2(uTime * 0.35, uTime * 0.2)), w2 = vn(vW.xz * 2.7 - vec2(uTime * 0.25, -uTime * 0.3));
          normal = normalize(normal + vec3((w1 - 0.5) * 0.35, 0.0, (w2 - 0.5) * 0.35));`)};let oe=new Li(B,b);oe.rotateX(-Math.PI/2),oe.translate(B/2,Th,b/2);let me=new Nt(oe,Xe);me.receiveShadow=!0,me.renderOrder=1,$.add(me);let xe={conifer:0,broad:0,bush:0,rock:0,bale:0},Ne=[],Te=3,nt=new Int32Array(z*Te).fill(-1),et=new Uint8Array(z),yt=["conifer","broad","bush","rock","bale"],pt=(C,P,U,q,Y,pe,Re)=>{let Le=yt.indexOf(P),rt=xe[P]++;Ne.push([Le,rt,U,q,Y,pe,Re]),et[C]<Te&&(nt[C*Te+et[C]++]=Le<<24|rt)};for(let C=0;C<z;C++){let P=O[C],U=C%B,q=C/B|0,Y=Le=>vn(C,Le,w.def.seed),pe=()=>U+.2+Y(7)*.6,Re=()=>q+.2+Y(8)*.6;P===le.FOREST?(pt(C,Y(1)<.72?"conifer":"broad",pe(),Re(),.95+Y(2)*.5,Y(3)*6.28,Y(4)),Y(5)<.45&&pt(C,Y(6)<.6?"conifer":"bush",U+.15+Y(9)*.7,q+.15+Y(10)*.7,.55+Y(11)*.35,Y(12)*6.28,Y(13))):P===le.BRUSH?(pt(C,"bush",pe(),Re(),.9+Y(2)*.6,Y(3)*6.28,Y(4)),Y(5)<.55&&pt(C,Y(6)<.25?"broad":"bush",U+.15+Y(9)*.7,q+.15+Y(10)*.7,Y(6)<.25?.55:.7+Y(11)*.4,Y(12)*6.28,Y(13))):P===le.GRASS?Y(1)<.035?pt(C,Y(2)<.7?"broad":"conifer",pe(),Re(),.8+Y(3)*.4,Y(4)*6.28,Y(5)):Y(1)<.07&&pt(C,"bush",pe(),Re(),.6+Y(3)*.4,Y(4)*6.28,Y(5)):P===le.TOWN?Y(1)<.16?pt(C,"broad",pe(),Re(),.7+Y(3)*.35,Y(4)*6.28,Y(5)):Y(1)<.3&&pt(C,"bush",pe(),Re(),.6+Y(3)*.3,Y(4)*6.28,Y(5)):P===le.CROP?Y(1)<.035&&pt(C,"bale",pe(),Re(),1,Y(4)*6.28,Y(5)):P===le.ROCK&&pt(C,"rock",pe(),Re(),.8+Y(2)*.7,Y(3)*6.28,Y(4))}let Tt=yt.map(C=>{let P=Math.max(1,xe[C]),q=(e&&e.veg[C]?e.veg[C]:[{geometry:t[C],material:n}]).map((pe,Re)=>{let Le=new Bn(pe.geometry,pe.material,Re?1:P);return Le.count=xe[C],Le.castShadow=C!=="bale"&&C!=="rock",Le.receiveShadow=!1,$.add(Le),Le}),Y=q[0];Y.instanceColor=new On(new Float32Array(P*3),3);for(let pe of q.slice(1))pe.instanceMatrix=Y.instanceMatrix,pe.instanceColor=Y.instanceColor;return{m:Y,ms:q,base:new Float32Array(P*3),tr:new Float32Array(P*5)}}),k=new ft,K=new Fn,ee=new Kn,ce=new G,J=new G,Ee=new je;for(let[C,P,U,q,Y,pe,Re]of Ne){let Le=Tt[C],rt=Q(U,q);Le.tr.set([U,rt,q,Y,pe],P*5);let _e=.82+Re*.36,ge=yt[C]==="bush"?.06*(Re-.5):0;Le.base.set([_e+ge,_e,_e-ge*2],P*3),Le.m.instanceColor.setXYZ(P,_e+ge,_e,_e-ge*2),be(Le,P,1,1)}function be(C,P,U,q,Y=0){let pe=P*5;ee.set(Y,C.tr[pe+4],Y*.5),K.setFromEuler(ee),ce.set(C.tr[pe],C.tr[pe+1]-.02,C.tr[pe+2]),J.set(C.tr[pe+3]*U,C.tr[pe+3]*q,C.tr[pe+3]*U),k.compose(ce,K,J),C.m.setMatrixAt(P,k)}for(let C of Tt){C.m.instanceMatrix.needsUpdate=!0,C.m.instanceColor.needsUpdate=!0;for(let P of C.ms)P.computeBoundingSphere()}let Se=Math.max(1,w.houses.length),L=new Bn(t.walls,n,Se),R=new Bn(t.roof,n,Se),Z=new Bn(t.rubble,n,Se),ve=new ln({color:16765562}),ne=new Bn(t.windows,ve,Se);for(let C of[L,R,Z])C.castShadow=!0,C.receiveShadow=!0,C.instanceColor=new On(new Float32Array(Se*3),3),$.add(C);$.add(ne),ne.visible=!!N;let ye={},Ae=[];e&&(e.night.value=N?1:0),w.houses.forEach(C=>{let P=e&&Gd[C.kind];if(!P){Ae.push(null);return}let U=P[vn(C.id,5,w.def.seed)*P.length|0];ye[U]||(ye[U]={n:0}),Ae.push([U,ye[U].n++])});for(let[C,P]of Object.entries(ye))P.ms=e.houses[C].map(U=>{let q=new Bn(U.geometry,U.material,P.n);return q.castShadow=!0,q.receiveShadow=!0,q.instanceColor=new On(new Float32Array(P.n*3),3),U.geometry.setAttribute("aTint",new On(new Float32Array(P.n*3).fill(1),3)),$.add(q),q});let he=[];w.houses.forEach((C,P)=>{let U=y0[C.kind]||y0.house,q=rt=>vn(C.id,rt,w.def.seed),Y=U.wall??g0[q(1)*g0.length|0],pe=U.roof??x0[q(2)*x0.length|0],Re=Q(C.x,C.y)-.03,Le=[0,Math.PI/2,Math.PI,-Math.PI/2][C.rot]||0;he.push({x:C.x,y:Re,z:C.y,rot:Le,s:U.s,wall:Y,roof:pe,kind:C.kind}),Ee.set(Y),L.instanceColor.setXYZ(P,Ee.r,Ee.g,Ee.b),Ee.set(pe),R.instanceColor.setXYZ(P,Ee.r,Ee.g,Ee.b),Z.instanceColor.setXYZ(P,1,1,1),de(P,"ok")});function de(C,P){let U=he[C];ee.set(0,U.rot,0),K.setFromEuler(ee),ce.set(U.x,U.y,U.z);let q=P==="lost",Y=Ae[C],pe=P==="burning"?[1.25,.62,.42]:P==="saved"?[.62,.58,.55]:[1,1,1];if(Y){let Re=ye[Y[0]],Le=Y[1],rt=q?0:U.kind==="lodge"?1.2:1;J.set(rt,rt,rt),k.compose(ce,K,J),Ee.set(U.roof);for(let _e of Re.ms)_e.setMatrixAt(Le,k),_e.instanceColor.setXYZ(Le,Ee.r,Ee.g,Ee.b),_e.geometry.attributes.aTint.setXYZ(Le,pe[0],pe[1],pe[2]),_e.instanceMatrix.needsUpdate=!0,_e.instanceColor.needsUpdate=!0,_e.geometry.attributes.aTint.needsUpdate=!0}J.set(q||Y?0:U.s[0],q||Y?0:U.s[1],q||Y?0:U.s[2]),k.compose(ce,K,J),L.setMatrixAt(C,k),R.setMatrixAt(C,k),ne.setMatrixAt(C,k),J.set(q?U.s[0]:0,q?1:0,q?U.s[2]:0),k.compose(ce,K,J),Z.setMatrixAt(C,k),Ee.set(U.wall),L.instanceColor.setXYZ(C,Ee.r*pe[0],Ee.g*pe[1],Ee.b*pe[2]),Ee.set(U.roof),R.instanceColor.setXYZ(C,Ee.r*pe[0],Ee.g*pe[1],Ee.b*pe[2]);for(let Re of[L,R,Z,ne])Re.instanceMatrix.needsUpdate=!0,Re.instanceColor&&(Re.instanceColor.needsUpdate=!0)}for(let C of[L,R,Z,ne])C.computeBoundingSphere();for(let C of Object.values(ye))for(let P of C.ms)P.computeBoundingSphere();let De=new Nt(t.station,n),H=D.base.pad;if(De.position.set(H.x,Q(H.x,H.y)-.02,H.y),De.rotation.y=D.base.side==="n"?Math.PI:D.base.side==="e"?Math.PI/2:D.base.side==="w"?-Math.PI/2:0,De.castShadow=!0,De.receiveShadow=!0,De.scale.setScalar(1.05),$.add(De),e){let C=new Rn;for(let P of e.ambulance){let U=new Nt(P.geometry,P.material);U.castShadow=!0,C.add(U)}C.position.set(-1.3,0,.78),C.rotation.y=-Math.PI/2,De.add(C)}let fe=D.hydrants.slice(0,-1),ue=new Bn(t.hydrant,n,Math.max(1,fe.length));ue.count=fe.length,fe.forEach((C,P)=>{let U=C%B+.82,q=(C/B|0)+.82;k.makeTranslation(U,Q(U,q),q),ue.setMatrixAt(P,k)}),$.add(ue);let ze=[];for(let C=0;C<z;C++)D.bridge[C]&&ze.push(C);if(ze.length){let C=new Bn(t.deck,n,ze.length);C.castShadow=!0,C.receiveShadow=!0,ze.forEach((P,U)=>{let q=P%B+.5,Y=(P/B|0)+.5,pe=P>=B&&D.bridge[P-B]||P+B<z&&(D.bridge[P+B]||O[P+B]===le.ROAD)&&!(D.bridge[P-1]||D.bridge[P+1]);ee.set(0,pe?Math.PI/2:0,0),K.setFromEuler(ee),ce.set(q,.05,Y),J.set(1.02,1,1),k.compose(ce,K,J),C.setMatrixAt(U,k)}),$.add(C)}let Oe=new Bn(new Li(.86,.86).rotateX(-Math.PI/2),new ln({color:16765503,transparent:!0,opacity:.38,depthWrite:!1}),900);Oe.count=0,Oe.renderOrder=2,Oe.frustumCulled=!1,$.add(Oe);let He=new Ht;He.setAttribute("position",new Ft(new Float32Array(384),3)),He.setAttribute("color",new Ft(new Float32Array(384),3));let st=new ts(He,new Qi({vertexColors:!0,transparent:!0,opacity:.85,depthTest:!1}));st.renderOrder=6,st.frustumCulled=!1,$.add(st);let Mt=new Ht;Mt.setAttribute("position",new Ft(new Float32Array(400*3),3));let Ue=new es(Mt,new Qi({color:16769126,depthTest:!1}));Ue.renderOrder=7,Ue.frustumCulled=!1,Ue.visible=!1,$.add(Ue);let ot=new Ht;ot.setAttribute("position",new Ft(new Float32Array(126),3));{let C=[];for(let P=0;P<20;P++){let U=P*2;C.push(U,U+1,U+2,U+1,U+3,U+2)}ot.setIndex(C)}let gt=new Nt(ot,new ln({color:14697530,transparent:!0,opacity:.45,depthWrite:!1,side:Yn}));gt.renderOrder=6,gt.frustumCulled=!1,gt.visible=!1,$.add(gt);let qe=null,p=w.houses.map(C=>{let P=new oa(new Qr({map:f.res[1],depthTest:!1,transparent:!0,sizeAttenuation:!1}));return P.scale.set(.05,.05,1),P.center.set(.5,0),P.renderOrder=8,P.position.set(C.x,Q(C.x,C.y)+(C.kind==="lodge"?1.5:1),C.y),P.visible=!1,$.add(P),P});return h={sim:w,group:$,cv:Ie,ctx:Be,groundTex:re,stData:we,stateTex:ke,terrain:Me,tmat:Je,waterMesh:me,wmat:Xe,inst:Tt,cellInst:nt,cellN:et,KINDS:yt,setM:be,walls:L,roofs:R,rubble:Z,wins:ne,houseM:de,hState:w.houses.map(()=>"ok"),planMesh:Oe,orderLines:st,lineGeo:He,dragLine:Ue,dragGeo:Mt,ribbon:gt,ribbonGeo:ot,markers:p,gy:Q,surf:ie,units:new Map,planes:new Map,smoulder:new Float32Array(z),seenFire:new Uint8Array(z),brkDrawn:new Uint8Array(z),groundDirty:0,night:N,boxSel:qe,st:De,hm:ue},h}function S(){h&&(i.remove(h.group),h.group.traverse(w=>{if(w.isMesh||w.isLine||w.isSprite){w.geometry&&!(e&&e.keep.has(w.geometry))&&!Object.values(t).includes(w.geometry)&&!Object.values(s).includes(w.geometry)&&w.geometry!==r&&w.geometry!==o&&w.geometry!==a&&w.geometry!==l&&w.geometry!==c&&w.geometry!==u&&w.geometry.dispose();let N=Array.isArray(w.material)?w.material:[w.material];for(let D of N)D&&D!==n&&!(e&&e.keep.has(D))&&D.dispose()}}),h.groundTex.dispose(),h.stateTex.dispose(),h=null)}let g=new ft,y=new Fn,v=new Kn,E=new je;function _(w,N,D,B){if(!h)return;let b=h.sim,z=b.map,{W,N:O,type:V}=z;d.value=N;let $=b.takeDirty(),Q=new Set;for(let Me of $){let Xe=b.fire[Me];Xe===1&&!h.seenFire[Me]&&(h.seenFire[Me]=1),Xe===2&&h.seenFire[Me]!==2&&(h.seenFire[Me]=2,h.smoulder[Me]=1),b.brk[Me]&&!h.brkDrawn[Me]&&(h.brkDrawn[Me]=1,x(Me),h.groundDirty=1);for(let oe=0;oe<h.cellN[Me];oe++){let me=h.cellInst[Me*3+oe],xe=me>>24,Ne=me&16777215,Te=h.inst[xe],nt=Te.base;if(b.brk[Me]&&xe!==3){h.setM(Te,Ne,0,0),Q.add(xe);continue}Xe===1?Te.m.instanceColor.setXYZ(Ne,nt[Ne*3]*1.1,nt[Ne*3+1]*.5,nt[Ne*3+2]*.28):Xe===2?(Te.m.instanceColor.setXYZ(Ne,.13,.12,.11),h.setM(Te,Ne,xe===0?.45:.6,xe===2?.45:.92,xe===0?0:.18)):Xe===3&&Te.m.instanceColor.setXYZ(Ne,nt[Ne*3]*.55,nt[Ne*3+1]*.45,nt[Ne*3+2]*.35),Q.add(xe)}}for(let Me of Q)h.inst[Me].m.instanceColor.needsUpdate=!0,h.inst[Me].m.instanceMatrix.needsUpdate=!0;h.groundDirty&&(h.groundDirty+=w)>.35&&(h.groundTex.needsUpdate=!0,h.groundDirty=0),b.houses.forEach((Me,Xe)=>{h.hState[Xe]!==Me.state&&(h.hState[Xe]=Me.state,h.houseM(Xe,Me.state))});let ie=h.stData,Ie=b.fire,Be=b.heat,re=b.wet,we=b.ret,ke=b.burnT,Fe=h.smoulder;for(let Me=0;Me<O;Me++){let Xe=Ie[Me],oe=Me*4,me=0,xe=0;if(Xe===1){let Ne=Zt[V[Me]].burn||1;me=.35+(1-ke[Me]/Ne)*.6,xe=Math.min(1,Be[Me]*.95)}else Xe===2?(me=1,Fe[Me]>0&&(Fe[Me]=Math.max(0,Fe[Me]-w/50),xe=Fe[Me]*.3)):Xe===3&&(me=.55);ie[oe]=me*255,ie[oe+1]=xe*255,ie[oe+2]=re[Me]*255,ie[oe+3]=we[Me]*255}h.stateTex.needsUpdate=!0,M(w,N,D,B),A(w),b.houses.forEach((Me,Xe)=>{let oe=h.markers[Xe],me=Me.residents>0&&Me.state!=="lost";if(oe.visible=me||Me.kind==="lodge"&&Me.state!=="lost"&&B.protectLodge,!oe.visible)return;let xe=Me.threat>.35;oe.material.map=Me.residents>0?(xe?f.hot:f.res)[Math.min(4,Me.residents)]:f.star;let Ne=(B.small?.075:.05)*(xe?1+.12*Math.sin(N*8):1);oe.scale.set(Ne,Ne,1)});let Pe=0;for(let Me of b.units){let Xe=Me.job;if(!(!Xe||Xe.kind!=="line"))for(let oe=Xe.k;oe<Xe.cells.length&&Pe<900;oe++){let me=Xe.cells[oe];if(b.brk[me])continue;let xe=me%W+.5,Ne=(me/W|0)+.5;g.makeTranslation(xe,h.surf(xe,Ne)+.06,Ne),h.planMesh.setMatrixAt(Pe++,g)}}h.planMesh.count=Pe,h.planMesh.instanceMatrix.needsUpdate=!0;let Qe=h.lineGeo.attributes.position.array,$e=h.lineGeo.attributes.color.array,Je=0;for(let Me of b.units){if(!Me.sel||!Me.job||Je>=64)continue;let Xe=Me.job,oe,me,xe=8191050;if(Xe.kind==="line"){let Te=Xe.cells[Math.min(Xe.k,Xe.cells.length-1)];oe=Te%W+.5,me=(Te/W|0)+.5,xe=16765503}else if(Xe.kind==="evac"){let Te=b.houses[Xe.house];if(!Te)continue;oe=Me.mode==="safe"?z.base.pad.x:Te.x,me=Me.mode==="safe"?z.base.pad.y:Te.y,xe=8368895}else if(Xe.kind==="refill"||Xe.kind==="return"){let Te=Me.path&&Me.path[Me.path.length-1];if(!Te)continue;[oe,me]=Te,xe=7328767}else if(Xe.x!==void 0)oe=Xe.x,me=Xe.y,xe=Xe.kind==="move"?8191050:16747084;else continue;let Ne=h.surf(Me.x,Me.y)+.25+(Me.type==="heli"?Me.z:0);Qe.set([Me.x,Ne,Me.y,oe,h.surf(oe,me)+.2,me],Je*6),E.set(xe),$e.set([E.r,E.g,E.b,E.r,E.g,E.b],Je*6),Je++}h.lineGeo.setDrawRange(0,Je*2),h.lineGeo.attributes.position.needsUpdate=!0,h.lineGeo.attributes.color.needsUpdate=!0}function M(w,N,D,B){let b=h.sim,z=new Set,W=B.unitScale||1;for(let O of b.units){z.add(O.id);let V=h.units.get(O.id);if(!V){let Be;if(e&&e.units[O.type]){Be=new Rn;for(let $e of e.units[O.type]){let Je=new Nt($e.geometry,$e.material);Je.castShadow=!0,Be.add(Je)}}else Be=new Nt(s[O.type],n),Be.castShadow=!0;let re=new Nt(l,new ln({color:8191050,transparent:!0,opacity:.95,depthWrite:!1}));re.renderOrder=5;let we=new Nt(c,new ln({color:0,transparent:!0,opacity:.22,depthWrite:!1}));we.renderOrder=1;let ke=new Rn,Fe=new Nt(u,new ln({color:1316383,transparent:!0,opacity:.8,depthTest:!1})),Pe=new Nt(u,new ln({color:5227519,depthTest:!1})),Qe=new Nt(u,new ln({color:8191050,depthTest:!1}));Fe.scale.set(.9,.14,1),Fe.position.x=-.45,Pe.scale.set(.84,.08,1),Pe.position.set(-.42,0,.001),Qe.scale.set(.84,.05,1),Qe.position.set(-.42,-.1,.001);for(let $e of[Fe,Pe,Qe])$e.renderOrder=9;ke.add(Fe,Pe,Qe),V={mesh:Be,ring:re,shadow:we,gauge:ke,fill:Pe,hp:Qe,rotor:null,bucket:null,bob:Math.random()*6},O.type==="heli"&&(V.rotor=new Nt(r,n),V.rotor.position.y=.36,Be.add(V.rotor),V.bucket=new Nt(o,n),V.bucket.castShadow=!0),h.group.add(Be,re,we,ke),V.bucket&&h.group.add(V.bucket),h.units.set(O.id,V)}let $=h.surf(O.x,O.y),Q=O.type==="heli",ie=Q?$+O.z+.4*Math.sin(N*2+V.bob)*.15:$+(O.type==="crew"&&O.moving?Math.abs(Math.sin(N*9+V.bob))*.04:0);V.mesh.position.set(O.x,ie,O.y),V.mesh.rotation.set((Q&&O.moving,0),-O.hd,Q&&O.moving?-.15:0,"YXZ"),V.mesh.scale.setScalar(W*(Q?1.15:1)),V.rotor&&(V.rotor.rotation.y=N*28),V.bucket&&(V.bucket.position.set(O.x,ie-.95*W,O.y),V.bucket.scale.setScalar(W),V.bucket.visible=!0,V.bucket.material=n),V.ring.visible=!!O.sel,V.ring.position.set(O.x,$+.05,O.y),V.ring.scale.setScalar(W*(O.type==="bus"?1.3:1)),V.shadow.visible=Q,V.shadow.position.set(O.x,$+.03,O.y),V.shadow.scale.setScalar(W*.9);let Ie={engine:100,heli:1}[O.type];if(V.gauge.visible=!!O.sel||Ie&&O.water<Ie*.3&&B.showGauges||O.hp<99,V.gauge.visible){V.gauge.position.set(O.x,ie+(Q?.7:.85)*W,O.y),V.gauge.quaternion.copy(D.quaternion),V.gauge.scale.setScalar(W*.9),V.fill.visible=!!Ie,Ie&&(V.fill.scale.x=.84*Math.max(.02,O.water/Ie));let Be={engine:100,crew:100,dozer:150,heli:100,bus:100,police:100}[O.type];V.hp.scale.x=.84*Math.max(.02,O.hp/Be),V.hp.material.color.setHex(O.hp/Be>.5?8191050:16734780)}}for(let[O,V]of h.units)if(!z.has(O)){h.group.remove(V.mesh,V.ring,V.shadow,V.gauge),V.bucket&&h.group.remove(V.bucket);for(let $ of[V.ring,V.shadow,V.fill,V.hp])$.material.dispose();V.gauge.children[0].material.dispose(),h.units.delete(O)}}function A(){let w=h.sim,N=new Set;for(let D of w.planes){N.add(D.id);let B=h.planes.get(D.id);B||(B=new Nt(a,n),B.castShadow=!0,B.scale.setScalar(1.4),h.group.add(B),h.planes.set(D.id,B));let b=D.x0+D.dx*D.s,z=D.y0+D.dy*D.s,W=3.2+Math.max(0,-D.s)*.12+Math.max(0,D.s-D.len)*.16;B.position.set(b,h.surf(vt(b,0,h.sim.W-.01),vt(z,0,h.sim.H-.01))+W,z),B.rotation.set(0,-Math.atan2(D.dy,D.dx),0)}for(let[D,B]of h.planes)N.has(D)||(h.group.remove(B),h.planes.delete(D))}function x(w){let{W:N}=h.sim.map,D=w%N*_t,B=(w/N|0)*_t,b=h.ctx;b.fillStyle="#8a6a45",b.fillRect(D-.5,B-.5,_t+1,_t+1),b.fillStyle="rgba(60,40,22,0.45)";for(let z=0;z<6;z++)b.fillRect(D+vn(w,z,1)*(_t-2),B+vn(w,z,2)*(_t-2),2,1.5);b.fillStyle="rgba(190,160,110,0.35)",b.fillRect(D+1,B+_t*.45,_t-2,1)}function T(w){if(!h)return;if(!w||w.length<2){h.dragLine.visible=!1;return}let N=h.dragGeo.attributes.position.array,D=0;for(let[B,b]of w){if(D>=400)break;N[D*3]=B,N[D*3+1]=h.surf(B,b)+.15,N[D*3+2]=b,D++}h.dragGeo.setDrawRange(0,D),h.dragGeo.attributes.position.needsUpdate=!0,h.dragLine.visible=!0}function F(w,N,D,B,b){if(!h)return;if(w===null){h.ribbon.visible=!1;return}let z=D-w,W=B-N,O=Math.hypot(z,W)||1;z/=O,W/=O;let V=Math.min(b,Math.max(6,O)),$=h.ribbonGeo.attributes.position.array,Q=-W*1.25,ie=z*1.25;for(let Ie=0;Ie<=20;Ie++){let Be=Ie/20*V,re=w+z*Be,we=N+W*Be;$.set([re+Q,h.surf(re+Q,we+ie)+.12,we+ie,re-Q,h.surf(re-Q,we-ie)+.12,we-ie],Ie*6)}h.ribbonGeo.attributes.position.needsUpdate=!0,h.ribbon.visible=!0}return{build:m,update:_,dispose:S,showDrag:T,showRibbon:F,get V(){return h},groundAt(w){if(!h)return null;let{W:N,H:D}=h.sim.map,B=w.origin,b=w.direction,z=0,W=null;B.y>12&&b.y<0&&(z=Math.max(0,(B.y-12)/-b.y));for(let O=0;O<2400;O++){let V=B.x+b.x*z,$=B.y+b.y*z,Q=B.z+b.z*z,ie=h.surf(V,Q);if($<=ie){let Ie=W??z-.25,Be=z;for(let ke=0;ke<8;ke++){let Fe=(Ie+Be)/2;B.y+b.y*Fe<=h.surf(B.x+b.x*Fe,B.z+b.z*Fe)?Be=Fe:Ie=Fe}let re=B.x+b.x*Be,we=B.z+b.z*Be;return re>=0&&we>=0&&re<=N&&we<=D?{x:re,y:we}:{x:vt(re,0,N-.01),y:vt(we,0,D-.01),outside:!0}}if(W=z,z+=.25,$<-4)break}return null}}}function Ob(i,e,t){let n=e.map,{W:s,H:r,N:o,type:a,h:l}=n,c=e.def.seed,u=document.createElement("canvas");u.width=s,u.height=r;let d=u.getContext("2d"),h=d.createImageData(s,r),f={[le.NONE]:[150,140,120],[le.GRASS]:[150,176,86],[le.CROP]:[214,190,102],[le.BRUSH]:[118,132,70],[le.FOREST]:[70,98,52],[le.TOWN]:[138,172,92],[le.HOUSE]:[128,160,86],[le.ROAD]:[128,152,84],[le.WATER]:[52,96,104],[le.ROCK]:[142,136,124],[le.PAD]:[170,165,150],[le.SAND]:[214,200,150]};for(let v=0;v<o;v++){let E=f[a[v]],_=vn(v,1,c)-.5,M=l[v]/Math.max(1,n.relief);n.bridge[v]&&(E=f[le.WATER]);let A=1+_*.09+(M-.5)*.08,x=a[v]===le.GRASS?(vn(v>>3,2,c)-.5)*18:0;h.data[v*4]=vt(E[0]*A+x,0,255),h.data[v*4+1]=vt(E[1]*A+x*.5,0,255),h.data[v*4+2]=vt(E[2]*A-x*.3,0,255),h.data[v*4+3]=255}d.putImageData(h,0,0),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(u,0,0,s*_t,r*_t);let m=(v,E)=>vn(v,E,c+9);for(let v=0;v<o;v++){let E=a[v],_=v%s*_t,M=(v/s|0)*_t;if(E===le.GRASS||E===le.TOWN||E===le.BRUSH)for(let A=0;A<5;A++)i.fillStyle=m(v,A)<.5?"rgba(255,255,210,0.13)":"rgba(40,60,20,0.14)",i.fillRect(_+m(v,A+9)*_t,M+m(v,A+19)*_t,1.6,1.6);else if(E===le.FOREST)for(let A=0;A<6;A++)i.fillStyle=m(v,A)<.6?"rgba(30,45,20,0.3)":"rgba(120,90,50,0.2)",i.fillRect(_+m(v,A+9)*_t,M+m(v,A+19)*_t,2,2);else if(E===le.CROP){i.fillStyle="rgba(150,120,50,0.42)";for(let A=1;A<_t;A+=3)i.fillRect(_,M+A,_t,1);i.fillStyle="rgba(255,240,170,0.25)";for(let A=2;A<_t;A+=3)i.fillRect(_,M+A,_t,1)}else if(E===le.ROCK)i.fillStyle="rgba(90,86,80,0.35)",i.fillRect(_+m(v,3)*4,M+m(v,4)*4,4,3);else if(E===le.SAND)for(let A=0;A<4;A++)i.fillStyle="rgba(170,150,100,0.3)",i.fillRect(_+m(v,A+9)*_t,M+m(v,A+19)*_t,1.4,1.4);else E===le.WATER&&!n.bridge[v]&&(i.fillStyle="rgba(20,50,70,0.25)",i.fillRect(_,M,_t,_t))}for(let v of n.houses){let E=(v.x-.5)*_t,_=(v.y-.5)*_t;i.fillStyle=v.kind==="barn"||v.kind==="farm"?"rgba(170,140,95,0.6)":"rgba(205,195,170,0.55)",i.fillRect(E+1,_+1,_t-2,_t-2)}let S=n.base.pad;i.fillStyle="#bdb6a6",i.fillRect((S.x-1.5)*_t,(S.y-1.5)*_t,_t*3,_t*3),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=1.2,i.strokeRect((S.x-1.4)*_t,(S.y-1.4)*_t,_t*2.8,_t*2.8);let g=n.roads.slice().sort((v,E)=>(v.kind==="track")-(E.kind==="track")),y=v=>{let _=v.map(M=>[(M%s+.5)*_t,((M/s|0)+.5)*_t]);for(let M=0;M<2;M++){let A=[_[0]];for(let x=0;x<_.length-1;x++){let T=_[x],F=_[x+1];A.push([T[0]*.75+F[0]*.25,T[1]*.75+F[1]*.25],[T[0]*.25+F[0]*.75,T[1]*.25+F[1]*.75])}A.push(_[_.length-1]),_=A}i.beginPath(),i.moveTo(_[0][0],_[0][1]);for(let[M,A]of _)i.lineTo(M,A)};i.lineCap="round",i.lineJoin="round";for(let v of[0,1,2])for(let E of g){let _=E.kind==="track";if(!(_&&v===2)){if(y(E.cells),v===0)i.strokeStyle=_?"rgba(120,96,60,0.55)":"#6e6a5e",i.lineWidth=_t*(_?.75:1.02);else if(v===1)i.strokeStyle=_?"#b49a6c":"#55565b",i.lineWidth=_t*(_?.5:.8);else{if(E.kind!=="road")continue;i.strokeStyle="rgba(246,214,90,0.8)",i.lineWidth=1,i.setLineDash([3,4])}i.stroke(),i.setLineDash([])}}i.fillStyle="rgba(255,255,255,0.8)",i.font=`bold ${_t*1.1}px sans-serif`,i.textAlign="center",i.textBaseline="middle",i.beginPath(),i.arc((S.x+.9)*_t,(S.y+.9)*_t,_t*.55,0,Math.PI*2),i.strokeStyle="rgba(255,255,255,0.8)",i.stroke(),t&&(i.fillStyle="rgba(0,10,30,0.08)",i.fillRect(0,0,s*_t,r*_t))}function Bb(){let i=(n,s,r)=>{let o=document.createElement("canvas");o.width=64,o.height=76;let a=o.getContext("2d");if(a.fillStyle=s,a.strokeStyle="#14161f",a.lineWidth=4,a.beginPath(),a.moveTo(32,74),a.lineTo(22,58),a.lineTo(42,58),a.closePath(),a.fill(),a.beginPath(),a.roundRect(4,4,56,56,14),a.fill(),a.stroke(),a.fillStyle="#14161f",r){a.beginPath();for(let c=0;c<10;c++){let u=-Math.PI/2+c*Math.PI/5,d=c%2?9:20;a.lineTo(32+Math.cos(u)*d,32+Math.sin(u)*d)}a.fill()}else a.beginPath(),a.arc(22,20,7,0,Math.PI*2),a.fill(),a.beginPath(),a.roundRect(14,29,16,22,6),a.fill(),a.font="bold 30px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(n),44,37);let l=new no(o);return l.colorSpace=en,l},e=[null],t=[null];for(let n=1;n<=4;n++)e.push(i(n,"#ffffff")),t.push(i(n,"#ff6a4a"));return{res:e,hot:t,star:i(0,"#ffd23f",!0)}}function Eh(i){let e=new Map,t=new Map,n=i.clone();return v0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function v0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)v0(i.children[n],e.children[n],t)}var Ah=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Rh(t,Pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t,Pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ls.extractUrlBase(e);o=ls.resolveURL(c,this.path)}else o=ls.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new oo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===T0){try{o[Pt.KHR_BINARY_GLTF]=new uf(e)}catch(d){s&&s(d);return}r=JSON.parse(o[Pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Pt.KHR_MATERIALS_UNLIT:o[d]=new Yd;break;case Pt.KHR_DRACO_MESH_COMPRESSION:o[d]=new df(r,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:o[d]=new ff;break;case Pt.KHR_MESH_QUANTIZATION:o[d]=new pf;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function kb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function on(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qd=class{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new je(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Wn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new or(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new sr(u),c.distance=d;break;case"spot":c=new La(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yd=class{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(r,r)}return Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return on(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},lf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},hf=class{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let m of d){let S=new ft,g=new G,y=new Fn,v=new G(1,1,1),E=new Bn(m.geometry,m.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),E.setMatrixAt(M,S.compose(g,y,v));let _=null;for(let M in l)if(M==="_COLOR_0"){let A=l[M];E.instanceColor=new On(A.array,A.itemSize,A.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let x=E.geometry;_=new Ht,_.name=x.name;for(let T in x.attributes)_.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)_.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)_.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),E.geometry=_}let A=l[M];_.setAttribute(M,new On(A.array,A.itemSize,A.normalized))}jt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},T0="glTF",el=12,M0={JSON:1313821514,BIN:5130562},uf=class{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==T0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-el,r=new DataView(e,el),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===M0.JSON){let c=new Uint8Array(e,el+o,a);this.content=n.decode(c)}else if(l===M0.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},df=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=gf[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=gf[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=To[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let S=f.attributes[m],g=l[m];g!==void 0&&(S.normalized=g)}d(f)},a,c,Wn,h)})})}},ff=class{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pf=class{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}},Ch=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,m=e*c,S=m-c,g=-2*f+3*h,y=f-h,v=1-g,E=y-h+d;for(let _=0;_!==a;_++){let M=o[S+_+a],A=o[S+_+l]*u,x=o[m+_+a],T=o[m+_]*u;r[_]=v*M+E*A+g*x+y*T}return r}},zb=new Fn,mf=class extends Ch{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return zb.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},To={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},b0={9728:tn,9729:an,9984:bc,9985:fo,9986:ur,9987:gi},S0={33071:fi,33648:qr,10497:Ms},Vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hb={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ks},Wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),i.DefaultMaterial}function xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Wb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xb(i){let e,t=i.extensions&&i.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xd(t.attributes):e=i.indices+":"+Xd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xd(i.targets[n]);return e}function Xd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yb=new ft,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xr(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ls.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Vd[s.type],a=To[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Vd[s.type],c=To[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,S,g;if(f&&f!==d){let y=Math.floor(h/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+y+":"+s.count,E=t.cache.get(v);E||(S=new c(a,y*f,s.count*f/u),E=new js(S,f/u),t.cache.add(v,E)),g=new bs(E,l,h%f/u,m)}else a===null?S=new c(s.count*l):S=new c(a,h,s.count*l),g=new Ft(S,l,m);if(s.sparse!==void 0){let y=Vd.SCALAR,v=To[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new v(o[1],E,s.sparse.count*y),A=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,T=M.length;x<T;x++){let F=M[x];if(g.setX(F,A[x*l]),l>=2&&g.setY(F,A[x*l+1]),l>=3&&g.setZ(F,A[x*l+2]),l>=4&&g.setW(F,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=b0[h.magFilter]||an,u.minFilter=b0[h.minFilter]||gi,u.wrapS=S0[h.wrapS]||Ms,u.wrapT=S0[h.wrapT]||Ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,m){let S=f;t.isImageBitmapLoader===!0&&(S=function(g){let y=new xn(g);y.needsUpdate=!0,f(y)}),t.load(ls.resolveURL(h,r.path),S,void 0,m)})})}let d=u.then(function(h){return c===!0&&a.revokeObjectURL(l),ki(h,o),h.userData.mimeType=o.mimeType||qb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new to,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qi,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return nr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Pt.KHR_MATERIALS_UNLIT]){let d=s[Pt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Wn),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,en)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yn);let u=r.alphaMode||Wd.OPAQUE;if(u===Wd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ln&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==ln&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ln){let d=r.emissiveFactor;a.emissive=new je().setRGB(d[0],d[1],d[2],Wn)}return r.emissiveTexture!==void 0&&o!==ln&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),ki(d,r),t.associations.set(d,{materials:e}),r.extensions&&xr(s,d,r),d})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return w0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Xb(c),d=s[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=w0(new Ht,c,t),c.mode===xi.TRIANGLE_STRIP?h=h.then(f=>Bd(f,Xa)):c.mode===xi.TRIANGLE_FAN&&(h=h.then(f=>Bd(f,mo))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Gb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,m=u.length;f<m;f++){let S=u[f],g=o[f],y,v=c[f];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,_=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");E&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),y=E&&_?new aa(S,v):new Nt(S,v),y.isSkinnedMesh===!0&&y.normalizeSkinWeights()}else if(g.mode===xi.LINES)y=new ts(S,v);else if(g.mode===xi.LINE_STRIP)y=new es(S,v);else if(g.mode===xi.LINE_LOOP)y=new ca(S,v);else if(g.mode===xi.POINTS)y=new ha(S,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(y.geometry.morphAttributes).length>0&&Wb(y,r),y.name=t.createUniqueName(r.name||"mesh_"+e),ki(y,r),g.extensions&&xr(s,y,g),t.assignFinalMaterial(y),d.push(y)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&xr(s,d[0],r),d[0];let h=new Rn;r.extensions&&xr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(ah.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new ft;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new la(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],m=s.samplers[f.sampler],S=f.target,g=S.node,y=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;S.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",y)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(S))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],m=d[2],S=d[3],g=d[4],y=[];for(let E=0,_=h.length;E<_;E++){let M=h[E],A=f[E],x=m[E],T=S[E],F=g[E];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,A,x,T,F);if(w)for(let N=0;N<w.length;N++)y.push(w[N])}let v=new Ra(r,void 0,y);return ki(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Yb)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,m=d[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new eo:c.length>1?u=new Rn:c.length===1?u=c[0]:u=new jt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),ki(u,r),r.extensions&&xr(n,u,r),r.matrix!==void 0){let d=new ft;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Rn;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&xr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?r.add(Eh(h)):r.add(h)}let c=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof In||h instanceof xn)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ps[r.path]===Ps.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ps[r.path]){case Ps.weights:u=rs;break;case Ps.rotation:u=os;break;case Ps.translation:case Ps.scale:u=As;break;default:n.itemSize===1?u=rs:u=As;break}let d=s.interpolation!==void 0?Hb[s.interpolation]:Zs,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let S=new u(l[f]+"."+Ps[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),o.push(S)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof os?mf:Ch;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $b(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){let u=xf(To[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new G,l=new G;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let S=xf(To[h.componentType]);l.multiplyScalar(S)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function w0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=gf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ct.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),ki(i,e),$b(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Vb(i,e.targets,t):i})}async function E0(i,{shadows:e=!0}={}){let t=await new Ah().loadAsync(i),n=new Map;for(let u of t.scene.children)n.set(u.name,u);let s=new Set;t.scene.traverse(u=>{if(u.isMesh){u.castShadow=e,u.receiveShadow=e;for(let d of Array.isArray(u.material)?u.material:[u.material])if(!s.has(d)){s.add(d);for(let h of["map","emissiveMap"]){let f=d[h];f&&(f.magFilter=tn,f.minFilter=tn,f.generateMipmaps=!1,f.needsUpdate=!0)}}}});let r=new Map(t.animations.map(u=>[u.name,u])),o=new Map,a=new Map,l=u=>{let d=n.get(u);if(!d)throw new Error(`kenney: no model "${u}"`);return d},c=null;return{names:[...n.keys()],has:u=>n.has(u),clone(u){let d=l(u);c===null&&(c=new Set,t.scene.traverse(f=>{if(f.isSkinnedMesh){let m=f;for(;m.parent&&m.parent!==t.scene;)m=m.parent;c.add(m.name)}}));let h=c.has(u)?Eh(d):d.clone(!0);return h.position.set(0,0,0),h.rotation.set(0,0,0),h.scale.set(1,1,1),h},clip(u,d){let h=r.get(`${u}:${d}`);if(!h)throw new Error(`kenney: no clip "${u}:${d}"`);return h},parts(u){if(o.has(u))return o.get(u);let d=l(u);d.updateMatrixWorld(!0);let h=new ft().copy(d.matrixWorld).invert(),f=[];return d.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh)return;let S=Kb(m.geometry.clone());S.applyMatrix4(new ft().multiplyMatrices(h,m.matrixWorld)),f.push({geometry:S,material:m.material})}),o.set(u,f),f},size(u){if(!a.has(u)){let d=new G;new Cn().setFromObject(this.clone(u)).getSize(d),a.set(u,d)}return a.get(u).clone()},gltf:t}}function Kb(i){for(let e of Object.keys(i.attributes)){let t=i.attributes[e];if(t.array instanceof Float32Array&&!t.isInterleavedBufferAttribute)continue;let n=new Float32Array(t.count*t.itemSize);for(let s=0;s<t.count;s++)for(let r=0;r<t.itemSize;r++)n[s*t.itemSize+r]=t.getComponent?t.getComponent(s,r):[t.getX,t.getY,t.getZ,t.getW][r].call(t,s);i.setAttribute(e,new Ft(n,t.itemSize))}return i}function A0(i){let e=null,t=null,n=null,s=!!i.get("muted",!1),r=()=>!1,o={};function a(){if(e){e.state==="suspended"&&!r()&&e.resume().catch(()=>{});return}let g=window.AudioContext||window.webkitAudioContext;if(g)try{e=new g,t=e.createGain(),t.gain.value=s?0:.85,t.connect(e.destination),u()}catch{e=null}}addEventListener("pointerdown",a,!0),addEventListener("keydown",g=>{g.key!=="Escape"&&a()},!0);let l=null,c=()=>{if(!l){let g=e.sampleRate*2;l=e.createBuffer(1,g,e.sampleRate);let y=l.getChannelData(0),v=0;for(let E=0;E<g;E++){let _=Math.random()*2-1;v=.97*v+.03*_,y[E]=_*.6+v*3}}return l};function u(){try{let g=(y,v,E)=>{let _=e.createBufferSource();_.buffer=c(),_.loop=!0;let M=e.createBiquadFilter();M.type=y,M.frequency.value=v,M.Q.value=E;let A=e.createGain();return A.gain.value=0,_.connect(M),M.connect(A),A.connect(t),_.start(),{g:A,fl:M}};n={roar:g("lowpass",380,.7),wind:g("bandpass",600,.6),hiss:g("highpass",2600,.5),rotor:g("lowpass",160,1.2)}}catch{n=null}}let d=(g,y)=>{if(!e||s||e.state!=="running")return!1;let v=e.currentTime;return y&&o[g]&&v-o[g]<y?!1:(o[g]=v,!0)};function h(g,y,v="sine",E=.1,_=0,M=0){try{let A=e.currentTime+_,x=e.createOscillator(),T=e.createGain();x.type=v,x.frequency.setValueAtTime(g,A),M&&x.frequency.exponentialRampToValueAtTime(M,A+y),T.gain.setValueAtTime(1e-4,A),T.gain.exponentialRampToValueAtTime(E,A+.012),T.gain.exponentialRampToValueAtTime(1e-4,A+y),x.connect(T),T.connect(t),x.start(A),x.stop(A+y+.03)}catch{}}function f(g,y,v,E,_="bandpass",M=0,A=1){try{let x=e.createBufferSource(),T=e.createBiquadFilter(),F=e.createGain(),w=e.currentTime+M;x.buffer=c(),T.type=_,T.Q.value=A,T.frequency.setValueAtTime(v,w),T.frequency.exponentialRampToValueAtTime(E,w+g),F.gain.setValueAtTime(y,w),F.gain.exponentialRampToValueAtTime(1e-4,w+g),x.connect(T),T.connect(F),F.connect(t),x.start(w,Math.random()*1.5),x.stop(w+g+.02)}catch{}}let m={click(){d("click",.03)&&h(880,.05,"triangle",.05)},select(g){if(!d("select",.06))return;let y={engine:520,crew:600,dozer:440,heli:700,bus:480,police:760}[g]||560;h(y,.07,"square",.035),h(y*1.5,.07,"square",.025,.06)},order(){d("order",.08)&&(h(660,.06,"triangle",.05),h(990,.08,"triangle",.04,.05),f(.08,.04,3e3,1500,"bandpass",0,3))},radio(g){if(!d("radio",.25))return;f(.07,.05,2400,1800,"bandpass",0,4);let y=g==="alert"?440:g==="warn"?620:g==="good"?880:760;h(y,.09,"square",.03,.06),g==="alert"&&h(y*.8,.12,"square",.03,.17)},siren(){if(d("siren",1.2))for(let g=0;g<3;g++)h(720,.22,"triangle",.035,g*.44,960),h(960,.22,"triangle",.035,g*.44+.22,720)},drop(){d("drop",.2)&&(f(1.1,.3,1600,200,"lowpass",0,.7),f(.6,.12,4e3,900,"bandpass",.15,1))},tanker(){d("tanker",.5)&&(f(2.6,.22,200,900,"bandpass",0,1.5),h(110,2.4,"sawtooth",.025,0,160))},ignite(){d("ignite",.4)&&f(.5,.15,900,300,"bandpass",0,1)},thunder(){d("thunder",1)&&f(1.8,.35,500,40,"lowpass",0,.6)},house(){d("house",.6)&&(f(1.2,.25,600,80,"lowpass",0,.8),h(90,.8,"sine",.15,0,45))},win(){d("win")&&[523,659,784,1047].forEach((g,y)=>h(g,.3,"triangle",.08,y*.13))},lose(){d("lose")&&[392,330,262].forEach((g,y)=>h(g,.38,"triangle",.08,y*.2))},chop(){d("chop",.3)&&f(.06,.06,1800,900,"bandpass",0,3)}};function S(g,y,v,E){if(!n||!e||s)return;let _=e.currentTime,M=(A,x)=>A.setTargetAtTime(x,_,.4);M(n.roar.g.gain,Math.min(.32,g*.32)),M(n.roar.fl.frequency,260+g*500),M(n.wind.g.gain,Math.min(.12,.015+y*.008)),M(n.wind.fl.frequency,420+y*40),M(n.hiss.g.gain,Math.min(.09,v*.05)),M(n.rotor.g.gain,Math.min(.12,E*.06)),g>.05&&Math.random()<g*.5&&f(.03+Math.random()*.04,.05+g*.12,2500+Math.random()*3e3,800,"bandpass",Math.random()*.05,2)}return{sfx:m,ambience:S,unlock:a,get muted(){return s},setMuted(g){s=g,i.set("muted",g),t&&(t.gain.value=g?0:.85)},setBlocked(g){r=g},suspend(){e&&e.state==="running"&&e.suspend().catch(()=>{})},resume(){e&&e.state==="suspended"&&!r()&&e.resume().catch(()=>{})},quiet(){if(!n||!e)return;let g=e.currentTime;for(let y of Object.values(n))y.g.gain.setTargetAtTime(0,g,.2)}}}function R0(i){let e=window.SL,t=(_,M)=>(M||document).querySelector(_),n={get(_,M){try{let A=localStorage.getItem(i+":"+_);return A==null?M:JSON.parse(A)}catch{return M}},set(_,M){try{localStorage.setItem(i+":"+_,JSON.stringify(M))}catch{}},del(_){try{localStorage.removeItem(i+":"+_)}catch{}}},s=matchMedia("(prefers-reduced-motion: reduce)"),r=t("#live"),o=0;function a(_){r&&(clearTimeout(o),r.textContent="",o=setTimeout(()=>{r.textContent=_},60))}let l=new Set,c=[],u=[],d=()=>l.size>0;function h(_){let M=d();l.add(_),M||c.forEach(A=>A(_))}function f(_){!l.delete(_)||d()||u.forEach(M=>M())}if(e)try{e.onPause(()=>h("portal")),e.onResume(()=>f("portal"))}catch{}addEventListener("sl:pause",()=>h("portal")),addEventListener("sl:resume",()=>f("portal")),document.addEventListener("visibilitychange",()=>{document.hidden?h("hidden"):f("hidden")});let m=t("#help"),S=null;function g(){if(!m||m.open)return;S=document.activeElement,typeof m.showModal=="function"?m.showModal():m.setAttribute("open",""),m.scrollTop=0;let _=t("#helpTitle");_&&_.focus(),h("help")}m&&(t("#helpClose")?.addEventListener("click",()=>{m.close?m.close():(m.removeAttribute("open"),f("help"))}),m.addEventListener("close",()=>{f("help"),S&&S.focus&&S.focus({preventScroll:!0})}));function y(_,{mods:M=!1}={}){addEventListener("keydown",A=>{if(m&&m.open||!M&&(A.ctrlKey||A.metaKey||A.altKey))return;let x=A.target;x&&x.closest&&x.closest("button,select,input,a,textarea")&&(A.key===" "||A.key==="Enter")||_(A)})}let v=!1;function E(){if(!v){v=!0;try{e&&e.ready&&e.ready()}catch{}}}return{$:t,store:n,say:a,onKey:y,ready:E,openHelp:g,pause:h,resume:f,paused:d,onPause:_=>c.push(_),onResume:_=>u.push(_),get reduced(){return s.matches},reasons:l}}var zi=(i,e="0 0 32 32")=>`<svg viewBox="${e}" aria-hidden="true" focusable="false">${i}</svg>`,Ls={engine:zi('<rect x="3" y="12" width="16" height="10" rx="1.5" fill="#e0402f"/><path d="M19 15h5l4 4v3h-9z" fill="#e0402f"/><rect x="20.5" y="16" width="3.5" height="3" fill="#bfe3f5"/><rect x="4" y="9" width="14" height="2" rx="1" fill="#e8e8e8"/><rect x="3" y="17" width="16" height="1.6" fill="#fff"/><circle cx="8" cy="23.5" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23.5" r="2.6" fill="#1b1d26"/>'),crew:zi('<circle cx="10" cy="9" r="3" fill="#f2c230"/><rect x="7" y="13" width="6" height="9" rx="2" fill="#f2c230"/><rect x="7.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="10.5" y="21" width="2" height="6" fill="#4a4636"/><circle cx="21" cy="10" r="3" fill="#e8b820"/><rect x="18" y="14" width="6" height="8" rx="2" fill="#e8b820"/><rect x="18.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="21.5" y="21" width="2" height="6" fill="#4a4636"/><path d="M24 14l5-6" stroke="#b08a52" stroke-width="2" stroke-linecap="round"/><path d="M27 7l3 2" stroke="#9aa" stroke-width="2.4" stroke-linecap="round"/>'),dozer:zi('<rect x="5" y="20" width="18" height="6" rx="3" fill="#2a2a30"/><rect x="7" y="12" width="14" height="8" fill="#f2b705"/><rect x="9" y="7" width="7" height="6" fill="#f2b705"/><rect x="10" y="8" width="5" height="3" fill="#3a4a5c"/><path d="M23 13h3v13h-3z" fill="#6a6a70"/><circle cx="9" cy="23" r="1.6" fill="#555"/><circle cx="19" cy="23" r="1.6" fill="#555"/>'),heli:zi('<ellipse cx="14" cy="16" rx="8" ry="5" fill="#e0402f"/><path d="M18 13a5 4 0 0 1 5 4h-5z" fill="#bfe3f5"/><rect x="2" y="14.5" width="8" height="2.4" fill="#e0402f"/><rect x="1" y="11" width="2.4" height="6" fill="#eee"/><rect x="4" y="7" width="24" height="1.6" rx=".8" fill="#2a2a30"/><rect x="13" y="8" width="2" height="4" fill="#2a2a30"/><path d="M9 22h12M11 21v-1M19 21v-1" stroke="#2a2a30" stroke-width="1.6"/><path d="M15 23v3" stroke="#222" stroke-width="1"/><path d="M12.5 26h5l-1 3h-3z" fill="#e86a2a"/>'),bus:zi('<rect x="3" y="9" width="26" height="13" rx="2.5" fill="#f2c51b"/><rect x="5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="10.5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="16" y="11.5" width="4" height="4" fill="#33465a"/><rect x="21.5" y="11.5" width="5.5" height="6" fill="#bfe3f5"/><circle cx="9" cy="23" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23" r="2.6" fill="#1b1d26"/>'),police:zi('<path d="M4 18l3-6h14l5 6v4H4z" fill="#2747a8"/><path d="M8 13h12l3.5 5H6z" fill="#f2f2f2"/><path d="M9 14h4v3H7.5zM14.5 14h4.5l2 3h-6.5z" fill="#33465a"/><rect x="11" y="9.5" width="3" height="2.2" fill="#ff3b30"/><rect x="14" y="9.5" width="3" height="2.2" fill="#2f7bff"/><circle cx="9" cy="22.5" r="2.4" fill="#1b1d26"/><circle cx="21" cy="22.5" r="2.4" fill="#1b1d26"/>'),tanker:zi('<path d="M3 16.5c0-1.4 2-2.5 5-2.5h15l5 2.5-5 2.5H8c-3 0-5-1.1-5-2.5z" fill="#f2f2f2"/><path d="M23 14l5 2.5-5 2.5z" fill="#e0402f"/><path d="M12 15l4-10h3l-2 10zM12 18l4 9h3l-2-9z" fill="#e0402f"/><path d="M3 13l2 3.5h2.5L6 11z" fill="#e0402f"/><path d="M6 24c4-1 9-1 14 0" stroke="#e0443a" stroke-width="2.2" stroke-dasharray="2 2"/>'),person:zi('<circle cx="16" cy="9" r="4.5" fill="currentColor"/><rect x="10" y="15" width="12" height="13" rx="5" fill="currentColor"/>'),house:zi('<path d="M5 15L16 6l11 9v12H5z" fill="currentColor"/><rect x="13.5" y="19" width="5" height="8" fill="#14161f"/>'),flame:zi('<path d="M16 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 1 5 3 6-1-6 1-10 2-14z" fill="#ff7a2a"/><path d="M16 15c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 1 2 1 2 0-3 0-4 1-6z" fill="#ffd36a"/>')},Zb={[le.NONE]:"#968c78",[le.GRASS]:"#97b057",[le.CROP]:"#d6be66",[le.BRUSH]:"#788446",[le.FOREST]:"#46623a",[le.TOWN]:"#8aac5c",[le.HOUSE]:"#d8d0c0",[le.ROAD]:"#4e4e54",[le.WATER]:"#2f7fa8",[le.ROCK]:"#8e887c",[le.PAD]:"#c9c2b2",[le.SAND]:"#d6c896"};function C0(i){let e=i.getContext("2d"),t=null,n=null,s=1,r=1;function o(l){s=l.W,r=l.H,i.width=s,i.height=r,t=new Uint8ClampedArray(s*r*4);let c=document.createElement("canvas").getContext("2d");for(let u=0;u<s*r;u++){let d=l.map.bridge[u]?le.ROAD:l.map.type[u];c.fillStyle=Zb[d]||"#888",c.fillRect(0,0,1,1);let h=c.getImageData(0,0,1,1).data,f=.9+l.map.h[u]/Math.max(1,l.map.relief)*.2;t[u*4]=h[0]*f,t[u*4+1]=h[1]*f,t[u*4+2]=h[2]*f,t[u*4+3]=255}n=e.createImageData(s,r)}function a(l,c,u,d){if(!n)return;let h=n.data;h.set(t);let{fire:f,brk:m,ret:S,heat:g}=l,y=s*r;for(let v=0;v<y;v++){let E=f[v],_=v*4;if(E===1){let M=.7+.3*Math.sin(d*9+v);h[_]=255,h[_+1]=90+g[v]*120*M,h[_+2]=20}else E===2?(h[_]=34,h[_+1]=30,h[_+2]=28):E===3?(h[_]=74,h[_+1]=62,h[_+2]=52):m[v]&&(h[_]=150,h[_+1]=112,h[_+2]=70);S[v]>.05&&E!==1&&(h[_]=h[_]*.5+110,h[_+1]*=.6,h[_+2]*=.6)}for(let v of l.houses){let E=Math.floor(v.y)*s+Math.floor(v.x),_=E*4,M=v.state==="lost"?[20,18,16]:v.state==="burning"?[255,60,30]:v.residents>0?[255,255,255]:[235,225,205];h[_]=M[0],h[_+1]=M[1],h[_+2]=M[2]}e.putImageData(n,0,0);for(let v of l.units)e.fillStyle=v.sel?"#7cfc4a":v.type==="heli"?"#7fdcff":"#ffffff",e.fillRect(v.x-1,v.y-1,2.2,2.2);for(let v of l.planes)e.fillStyle="#ff5a4a",e.fillRect(v.x0+v.dx*v.s-1,v.y0+v.dy*v.s-1,2.5,2.5);c&&(e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=Math.max(.6,s/110),e.beginPath(),c.forEach(([v,E],_)=>_?e.lineTo(v,E):e.moveTo(v,E)),e.closePath(),e.stroke())}return{build:o,draw:a}}function Ih(i,e={}){let t=i.W,n=i.H,s=i.map.type,r=0,o=new Map,a=i.def.bot||{},l=(h,f,m,S)=>Math.hypot(h-m,f-S);function c(){let h=i.houses.filter(S=>S.state!=="lost"),f=[],m=new Set;for(let S of h){if(m.has(S))continue;let g=[S];m.add(S);for(let E=0;E<g.length;E++)for(let _ of h)!m.has(_)&&l(_.x,_.y,g[E].x,g[E].y)<5.5&&(m.add(_),g.push(_));let y=g.map(E=>E.x),v=g.map(E=>E.y);f.push({hs:g,x0:Math.min(...y),x1:Math.max(...y),y0:Math.min(...v),y1:Math.max(...v),cx:y.reduce((E,_)=>E+_)/g.length,cy:v.reduce((E,_)=>E+_)/g.length,res:g.reduce((E,_)=>E+_.residents,0),id:g.map(E=>E.id).sort((E,_)=>E-_)[0]})}return f}function u(){i.result||i.t<r||(r=i.t+(e.every||1),d())}function d(){let h=i.burningList().filter(w=>i.fire[w]===1),f=i.units,m=w=>!w.job,S=c();for(let w of S){w.d=1e9,w.fx=0,w.fy=0;let N=0;for(let D of h){let B=i.cx(D),b=i.cy(D),z=l(B,b,w.cx,w.cy);z<w.d&&(w.d=z),z<30&&(w.fx+=B,w.fy+=b,N++)}N?(w.fx/=N,w.fy/=N):(w.fx=w.cx-Math.cos(i.weather.dir)*20,w.fy=w.cy-Math.sin(i.weather.dir)*20),w.prio=w.d-w.res*2-w.hs.length*.4}S.sort((w,N)=>w.prio-N.prio);let g=i.roster.tanker-i.tankerUses,y=g>0&&!a.noTanker?pn.cost:0,v=a.dispatch||["police","bus","engine","dozer","crew","heli","engine","crew","heli"],E=i.houses.reduce((w,N)=>w+N.residents,0);for(let w of v)(w==="bus"||w==="police")&&!E||a.skip&&a.skip.includes(w)||i.canDispatch(w)==="ok"&&i.money-Ut[w].cost>=(w==="bus"||w==="police"?0:y)&&i.dispatch(w);let _=new Set(f.filter(w=>w.job&&w.job.kind==="evac").map(w=>w.job.house)),M=i.houses.filter(w=>w.residents>0&&w.state!=="lost"&&!_.has(w.id));for(let w of M){w._d=1e9;for(let N of h){let D=l(i.cx(N),i.cy(N),w.x,w.y);D<w._d&&(w._d=D)}}M.sort((w,N)=>w._d-N._d);for(let w of f){if(!Ut[w.type].cap||!m(w)||!M.length)continue;let N=0,D=1e9;M.forEach((b,z)=>{let W=b._d*1.5+l(w.x,w.y,b.x,b.y);W<D&&(D=W,N=z)});let B=M.splice(N,1)[0];i.order([w.id],"evac",B.x,B.y,{house:B.id})}let x=f.filter(w=>(w.type==="dozer"||w.type==="crew")&&w.hp>40).filter(w=>m(w));if(x.length)for(let w of S){if(w.d>(a.lineRange||40)||!x.length)continue;let N=(a.margin||2)+(w.hs.length>4?.5:0),D=Math.max(.5,w.x0-N-.5),B=Math.min(t-.5,w.x1+N+.5),b=Math.max(.5,w.y0-N-.5),z=Math.min(n-.5,w.y1+N+.5),W=w.fx-w.cx,O=w.fy-w.cy,V=Math.hypot(W,O)||1,$=Math.cos(i.weather.dir),Q=Math.sin(i.weather.dir),ie=[["n",[D,b,B,b],0,-1],["s",[D,z,B,z],0,1],["w",[D,b,D,z],-1,0],["e",[B,b,B,z],1,0]];for(let[Ie,Be,re,we]of ie){if(!((re*W+we*O)/V>-.15||-(re*$+we*Q)>.3)||!x.length)continue;let Fe=w.id+Ie;if(o.has(Fe)&&i.t-o.get(Fe)<25)continue;let Pe=i.lineCells(Be[0],Be[1],Be[2],Be[3]).filter($e=>i.fire[$e]===0&&!i.brk[$e]&&Zt[s[$e]].k>0&&s[$e]!==le.HOUSE);if(Pe.length<2){o.set(Fe,i.t);continue}if(Pe.some($e=>i.heat[$e]>.5))continue;let Qe=x.splice(0,S.length>1&&x.length>2||x.length>1&&Pe.length>12?2:1);i.line(Qe.map($e=>$e.id),[[Be[0],Be[1]],[Be[2],Be[3]]]),o.set(Fe,i.t)}}let T=f.filter(w=>w.job&&(w.job.kind==="spray"||w.job.kind==="drop")).map(w=>[w.job.x,w.job.y]),F=(w,N,D)=>{let B=1e9;for(let b of S)for(let z of b.hs){let W=l(i.cx(w),i.cy(w),z.x,z.y);W<B&&(B=W)}return B+l(i.cx(w),i.cy(w),N.x,N.y)*D};for(let w of f){if(w.type!=="engine"&&w.type!=="heli")continue;let N=w.job;if(N&&(N.kind==="refill"||N.kind==="return")||N&&(N.kind==="spray"||N.kind==="drop")&&i.nearestBurning(N.x,N.y,6)>=0&&i.t-(N.at||0)<12)continue;if(!h.length){N&&N.kind!=="move"&&i.order([w.id],"stop");continue}let D=-1,B=1e9,b=Math.max(1,h.length/400|0);for(let O=0;O<h.length;O+=b){let V=h[O];if(w.type==="engine"&&s[V]===le.FOREST&&h.length>60&&!a.engineForest)continue;let $=F(V,w,w.type==="heli"?.12:.35);for(let[Q,ie]of T)l(i.cx(V),i.cy(V),Q,ie)<3.5&&($+=6);$<B&&(B=$,D=V)}D<0&&(D=h[0]);let z=i.cx(D),W=i.cy(D);i.order([w.id],w.type==="engine"?"spray":"drop",z,W),w.job&&(w.job.at=i.t),T.push([z,W])}for(let w of f){if(w.type!=="crew"||!m(w)||!h.length)continue;let N=-1,D=1e9;for(let B of h){if(I0[s[B]]!==1)continue;let b=F(B,w,.5);b<D&&(D=b,N=B)}N>=0&&D<30&&i.order([w.id],"fight",i.cx(N),i.cy(N))}if(g>0&&i.tankerCd<=0&&i.money>=pn.cost&&!a.noTanker){let w=S.find(N=>N.d<(a.tankerRange||26)&&N.d>5);if(w){let N=-1,D=1e9;for(let B of h){let b=l(i.cx(B),i.cy(B),w.cx,w.cy);b<D&&(D=b,N=B)}if(N>=0){let B=i.cx(N),b=i.cy(N),z=(w.cx-B)/D,W=(w.cy-b)/D,O=Math.min(4,D*.4),V=B+z*O,$=b+W*O,Q=-W,ie=z;i.tanker(V-Q*pn.len/2,$-ie*pn.len/2,V+Q*pn.len/2,$+ie*pn.len/2)}}}}return{tick:u,think:d}}var I0=[];for(let i of[le.GRASS,le.CROP,le.TOWN,le.BRUSH])I0[i]=1;var Jb="wildfire-command",Jt=R0(Jb),Ge=Jt.$,Bh=new URLSearchParams(location.search),jb=Bh.has("debug"),Yh=matchMedia("(pointer: coarse)").matches,vi=Ge("#cv"),ii;try{ii=new uh({canvas:vi,antialias:!Yh,powerPreference:"high-performance"})}catch{throw Ge("#nogl").hidden=!1,Ge("#title").hidden=!0,Jt.ready(),new Error("WebGL is not available")}ii.outputColorSpace=en;ii.shadowMap.enabled=!0;ii.shadowMap.type=ar;ii.info.autoReset=!1;var Hn=new ia,ti=new gn(36,1,.5,700),yr=new Ia(14084351,6969916,1.25),bn=new or(16773336,2.3);bn.castShadow=!0;bn.shadow.bias=-6e-4;bn.shadow.normalBias=.035;Hn.add(yr,bn,bn.target);var Qb=new G(-.55,1,.45).normalize(),kh=[0,1,2].map(()=>{let i=new sr(16747066,0,26,1.5);return i.userData={x:0,y:0,i:0},Hn.add(i),i});Hn.fog=new na(12375008,80,240);var eS=E0("models.glb").then(m0).catch(i=>(console.warn("models.glb did not load; drawing procedural models",i),null)),Xt=null,yi=d0(Hn,2600),_i=Mh(Hn,800,{soft:!0,order:4}),Ds=Mh(Hn,600,{additive:!0,order:5}),hi=Mh(Hn,1e3,{order:3}),Eo=f0(Hn),ni=new Nt(new er(.35,.55,24).rotateX(-Math.PI/2),new ln({color:8191050,transparent:!0,depthTest:!1}));ni.renderOrder=9;ni.visible=!1;ni.userData.t=9;Hn.add(ni);var fs=A0(Jt.store),Vt=fs.sfx,H0=C0(Ge("#mini")),G0=[{pr:2,shadow:2048,flames:2600,smoke:800,glow:600,drops:1e3,rain:1400,lights:3},{pr:1.5,shadow:1024,flames:1600,smoke:480,glow:360,drops:600,rain:900,lights:2},{pr:1,shadow:0,flames:900,smoke:260,glow:200,drops:360,rain:500,lights:1}],Us=Bh.has("q")?vt(Number(Bh.get("q"))|0,0,2):Yh?1:0,P0=Bh.has("q"),L0=1;function bf(){let i=G0[Us];L0=Math.min(devicePixelRatio||1,i.pr),ii.setPixelRatio(L0),bn.castShadow=i.shadow>0,i.shadow&&bn.shadow.mapSize.x!==i.shadow&&(bn.shadow.mapSize.set(i.shadow,i.shadow),bn.shadow.map&&(bn.shadow.map.dispose(),bn.shadow.map=null)),yi.limit=i.flames,_i.limit=i.smoke,Ds.limit=i.glow,hi.limit=i.drops,Eo.count=i.rain,kh.forEach((e,t)=>{e.visible=t<i.lights}),V0()}function V0(){ii.setSize(innerWidth,innerHeight,!1),ti.aspect=innerWidth/innerHeight,ti.updateProjectionMatrix()}addEventListener("resize",()=>{V0(),Do||Po()});var mn={stars:Jt.store.get("stars",{}),season:Object.assign({seed:0,day:1,best:0},Jt.store.get("season",{}))};mn.season.seed||(mn.season.seed=1+Math.floor(Math.random()*99999));function W0(){Jt.store.set("stars",mn.stars),Jt.store.set("season",mn.season)}var Lf=()=>{let i=1;for(let e=0;e<hn.length;e++)(mn.stars[hn[e].id]||0)>0&&(i=Math.max(i,e+2));return Math.min(hn.length,i)},wt="title",te=null,Qt=null,Bs=-1,ui=1,zh=1,il=0,Fs=0,un="select",Sf=0,Nf=!1,Mr=!1,At=new Set,wf={},ht={x:30,y:30,dist:50,tx:30,ty:30,tdist:50,yaw:0,gy:0,orbit:0},Hh=null,Dh=!1,X0=()=>({...xh(4242,7),start:[],roster:{},goals:[{kind:"houses",pct:0}],bonus:[],limit:99999});function Df(i,e){Qt=i,Bs=e,te=gh(i),Xt.build(te,!!i.night),H0.build(te),At.clear(),wf={},un="select",il=0,Sf=0,Nf=!1,_i.clear(),Ds.clear(),hi.clear(),sS(!!i.night),tS(!0),Hh=Ih(te),wt!=="title"&&(J0(),j0(),sl.replaceChildren(),Co.length=0)}function tS(i){let e=te.map.base.pad,t=te.burningList(),n=e.x,s=e.y;if(t.length){n=0,s=0;for(let h of t)n+=te.cx(h),s+=te.cy(h);n/=t.length,s/=t.length}let r=te.map.town,o=[[n,s],[e.x,e.y]];if(r)o.push([r.x,r.y]);else for(let h of te.houses.slice(0,3))o.push([h.x,h.y]);let a=Math.min(...o.map(h=>h[0])),l=Math.max(...o.map(h=>h[0])),c=Math.min(...o.map(h=>h[1])),u=Math.max(...o.map(h=>h[1])),d=Math.max(l-a,(u-c)*1.3,16);ht.tx=(a+l)/2,ht.ty=(c+u)/2+1,ht.tdist=vt(d*1.05+10,26,te.W*1.15),i&&(ht.x=ht.tx,ht.y=ht.ty,ht.dist=ht.tdist,ht.gy=Xt.V.surf(ht.x,ht.y))}var Tf=new je,nS=new je(9076850),iS=new je(2759702),Ph=new je,Ao=!1;function sS(i){Ao=i,i?(Tf.set(791074),yr.color.set(4872842),yr.groundColor.set(1577484),yr.intensity=.78,bn.color.set(10466559),bn.intensity=.55,yi.uniforms.uBright.value=1.3):(Tf.set(12178403),yr.color.set(14084351),yr.groundColor.set(6969916),yr.intensity=1.25,bn.color.set(16773336),bn.intensity=2.3,yi.uniforms.uBright.value=1)}function ks(i,e){wt="brief",Df(i,e),Uo(),Ge("#briefEye").textContent=i.season?`Fire Season \xB7 Day ${i.day}`:`Mission ${e+1} of ${hn.length} \xB7 ${i.region}`,Ge("#briefTitle").textContent=i.name,Ge("#briefText").textContent=i.brief;let t=Ge("#briefGoals");t.replaceChildren();for(let c of te.goals){let u=document.createElement("li");u.textContent=c.text+(c.primary?"":" (bonus star)"),c.primary||(u.className="b"),t.append(u)}let n=te.weather,s=(i.events||[]).map(c=>c.kind==="wind"?"a wind shift":c.kind==="rain"?"rain later":c.kind==="humid"?"drying air":null).filter(Boolean),r=(i.fires||[]).filter(c=>c.t).length;Ge("#briefWx").textContent=`Wind ${Math.round(n.speed)} m/s blowing to the ${Mo(n.dir)}, humidity ${Math.round(n.hum)}%${s.length?`. Expect ${[...new Set(s)].join(" and ")}`:""}${r?`. Lightning: ${r} more ${r===1?"start":"starts"} likely`:""}${i.night?". Night operation":""}.`;let o=Ge("#briefUnits");o.replaceChildren();let a={};for(let c of i.start||[])a[c]=(a[c]||0)+1;for(let c of ja){let u=a[c]||0,d=te.roster[c]||0;if(!u&&!d)continue;let h=document.createElement("span");h.innerHTML=Ls[c],h.append(`${u?u+" on scene":""}${u&&d?", ":""}${d?`${d} on call ($${Ut[c].cost})`:""}`),h.title=Ut[c].name,o.append(h)}if(te.roster.tanker){let c=document.createElement("span");c.innerHTML=Ls.tanker,c.append(`${te.roster.tanker} tanker ${te.roster.tanker===1?"drop":"drops"} ($${pn.cost})`),o.append(c)}let l=document.createElement("span");if(l.className="res",l.textContent=`Budget $${te.money.toLocaleString("en")}`,o.append(l),te.residents0){let c=document.createElement("span");c.className="res",c.innerHTML=Ls.person,c.append(`${te.residents0} residents at home`),o.append(c)}Ge("#briefTip").textContent=i.tip||"Tip: pause the fire with Space whenever you need to think. Orders still work while it is paused.",Ge("#briefTip").hidden=!1,Ge("#briefGo").focus({preventScroll:!0}),Jt.say(`${i.name}. ${i.brief}`)}function Ef(){wt==="brief"&&(wt="play",ui=1,zh=1,Uo(),Z0(),J0(),j0(),sl.replaceChildren(),Co.length=0,te.say(`${Qt.region}: ${Qt.name}. ${te.residents0?`${te.residents0} residents still at home. `:""}Good luck, commander.`,"info"),Qt.tip&&br({text:Qt.tip,kind:"good"},14),Vt.siren(),vi.focus({preventScroll:!0}),Jt.say(`Mission started: ${Qt.name}.`))}function q0(){Nf=!0,wt="over";let i=te.result==="win",e=te.stats||te.summary();Ge("#overEye").textContent=Qt.season?`Fire Season \xB7 Day ${Qt.day} \xB7 After-action report`:`Mission ${Bs+1} \xB7 After-action report`,Ge("#overTitle").textContent=i?te.stars===3?"Outstanding work":"Fire out":"Mission failed",Ge("#overReason").textContent=te.reason;let t=Ge("#overStars");t.replaceChildren();for(let o=0;o<3;o++){let a=o<te.stars;t.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${a?"#ffd23f":"rgba(255,255,255,.12)"}" stroke="${a?"#8a5a00":"rgba(255,255,255,.3)"}" stroke-width="1.2"/></svg>`)}t.setAttribute("aria-label",`${te.stars} of 3 stars`),t.setAttribute("role","img");let n=[["Time",bo(e.time)],["Land burnt",`${e.burntPct}%`],["Homes saved",`${e.saved} / ${e.houses}`],["Residents safe",e.residents?`${e.evacuated} / ${e.residents}`:"none at home"],["Spent",`$${e.spent.toLocaleString("en")}`],["Units lost",String(e.unitsLost)]];Ge("#overStats").innerHTML=n.map(([o,a])=>`<div><span>${o}</span><b>${a}</b></div>`).join("");let s=Ge("#overGoals");s.replaceChildren();for(let o of te.goals){let a=document.createElement("li"),l=document.createElement("span");l.className="sr-only",l.textContent=o.state==="ok"?"Met: ":"Missed: ",a.append(l,`${o.text}${o.primary?"":" (bonus)"}`),a.className=(o.primary?"":"b ")+(o.state==="ok"?"ok":"fail"),s.append(a)}Qt.season?i&&(mn.season.best=Math.max(mn.season.best,Qt.day),mn.season.day=Qt.day+1):i&&(mn.stars[Qt.id]=Math.max(mn.stars[Qt.id]||0,te.stars)),W0();let r=Ge("#overNext");Qt.season?(r.hidden=!i,r.textContent="Next day"):(r.hidden=!i||Bs>=hn.length-1,r.textContent="Next mission"),Uo(),(r.hidden?Ge("#overRetry"):r).focus({preventScroll:!0}),i?Vt.win():Vt.lose(),Jt.say(`${i?"Mission complete":"Mission failed"}. ${te.reason} ${te.stars} of 3 stars.`)}function Sr(){wt="title",Df(X0(),-1),Uo(),Y0();for(let i=0;i<600;i++)te.stepOnce()}function Y0(){let i=Lf(),e=hn.filter(n=>mn.stars[n.id]>0).length,t=hn.reduce((n,s)=>n+(mn.stars[s.id]||0),0);Ge("#titleSub").textContent=e?`Campaign: ${e} of ${hn.length} missions, ${t} stars \xB7 Fire Season best: day ${mn.season.best||"\u2013"}`:`${hn.length} missions and an endless fire season`,Ge("#play").textContent=e&&e<hn.length?"Continue":"Play"}function rS(){for(let i=0;i<hn.length;i++)if(!(mn.stars[hn[i].id]>0))return i;return 0}function $h(){let i=Ge("#mgrid");i.replaceChildren();let e=Lf();hn.forEach((n,s)=>{let r=document.createElement("button");r.type="button",r.className="mcard",r.disabled=s>=e;let o=mn.stars[n.id]||0;r.innerHTML=`<small>${s+1} \xB7 ${n.night?"NIGHT \xB7 ":""}${n.region.toUpperCase()}</small><b></b><span class="st" aria-label="${o} of 3 stars">${"\u2605".repeat(o)}${"\u2606".repeat(3-o)}</span>`,r.querySelector("b").textContent=s>=e?"Locked":n.name,r.addEventListener("click",()=>{Ge("#missions").hidden=!0,ks(n,s),Vt.click()}),i.append(r)});let t=document.createElement("button");t.type="button",t.className="mcard season",t.innerHTML=`<small>ENDLESS \xB7 SEEDED</small><b>Fire Season: day ${mn.season.day}</b><span class="muted" style="font-size:.8rem">A new landscape every day, harder as the season goes on. Best: day ${mn.season.best||"\u2013"}</span>`,t.addEventListener("click",()=>{Ge("#missions").hidden=!0,Uf(),Vt.click()}),i.append(t),Ge("#missions").hidden=!1,Ge("#title").hidden=!0,(i.querySelector(".mcard:not(:disabled)")||Ge("#missionsClose")).focus({preventScroll:!0})}function Uf(){ks(xh(mn.season.seed,mn.season.day),-1)}var oS=Ge("#hud"),sl=Ge("#log"),N0=Ge("#tray"),_r=Ge("#orders"),D0=Ge("#tip"),Lo=Yh;function Uo(){Ge("#title").hidden=wt!=="title",Ge("#brief").hidden=wt!=="brief",Ge("#over").hidden=wt!=="over",oS.hidden=!(wt==="play"||wt==="over"),Ge("#menu").hidden=!Mr,wt==="title"&&Y0()}Ge("#play").addEventListener("click",()=>{let i=rS();ks(hn[i],i),Vt.click()});Ge("#missionsBtn").addEventListener("click",()=>{$h(),Vt.click()});Ge("#seasonBtn").addEventListener("click",()=>{Uf(),Vt.click()});Ge("#missionsClose").addEventListener("click",()=>{Ge("#missions").hidden=!0,wt==="title"?Ge("#title").hidden=!1:wt==="over"&&Sr(),Ge("#missionsBtn").focus({preventScroll:!0})});Ge("#briefGo").addEventListener("click",()=>{Ef(),Vt.click()});Ge("#briefBack").addEventListener("click",()=>{Sr(),Vt.click(),Ge("#play").focus({preventScroll:!0})});Ge("#overRetry").addEventListener("click",()=>{ks(Qt,Bs)});Ge("#overNext").addEventListener("click",()=>{Qt.season?Uf():ks(hn[Bs+1],Bs+1)});Ge("#overMenu").addEventListener("click",()=>{Sr(),$h()});Ge("#menuBtn").addEventListener("click",()=>Af());Ge("#resume").addEventListener("click",()=>Kh());Ge("#restart").addEventListener("click",()=>{Kh(),ks(Qt,Bs)});Ge("#quit").addEventListener("click",()=>{Kh(),Sr(),$h()});for(let i of["#helpBtn","#helpBtn2"])Ge(i).addEventListener("click",()=>Jt.openHelp());Ge("#goalsToggle").addEventListener("click",()=>{let i=Ge("#goals").classList.toggle("closed");Ge("#goalsToggle").setAttribute("aria-expanded",String(!i))});(innerHeight<460||innerWidth<620)&&(Ge("#goals").classList.add("closed"),Ge("#goalsToggle").setAttribute("aria-expanded","false"));var $0=document.querySelectorAll("[data-mute]");function K0(){for(let i of $0)i.setAttribute("aria-pressed",String(fs.muted)),i.setAttribute("aria-label","Mute sound")}for(let i of $0)i.addEventListener("click",()=>{fs.setMuted(!fs.muted),K0()});K0();for(let i of document.querySelectorAll("[data-speed]"))i.addEventListener("click",()=>{rl(Number(i.dataset.speed))});function rl(i){i>0&&(zh=i),ui=i,Z0(),Vt.click(),Jt.say(i?`Speed ${i} times`:"Fire paused. You can still give orders.")}function Z0(){for(let i of document.querySelectorAll("[data-speed]"))i.setAttribute("aria-pressed",String(Number(i.dataset.speed)===ui));Ge("#paused").hidden=!(ui===0&&wt==="play")}function Af(){wt!=="play"||Mr||(Mr=!0,Uo(),Ge("#resume").focus({preventScroll:!0}),ol(),Po(),fs.quiet())}function Kh(){Mr&&(Mr=!1,Uo(),vi.focus({preventScroll:!0}),Jt.paused()||Zh())}for(let i of _r.querySelectorAll("[data-cmd]"))i.addEventListener("click",()=>Ns(i.dataset.cmd));Ge("#mini").addEventListener("pointerdown",i=>{if(!te)return;let e=i.currentTarget.getBoundingClientRect();ht.tx=vt((i.clientX-e.left)/e.width*te.W,0,te.W),ht.ty=vt((i.clientY-e.top)/e.height*te.H,0,te.H),i.preventDefault()});var Ro={};function J0(){N0.replaceChildren();for(let e in Ro)delete Ro[e];let i=new Set(Qt.start||[]);for(let e of[...ja,"tanker"]){if(e==="tanker"?!te.roster.tanker:!te.roster[e]&&!i.has(e))continue;let t=document.createElement("div");t.className="card",t.dataset.type=e;let n={engine:"Engines",crew:"Crews",dozer:"Dozers",heli:"Helis",bus:"Buses",police:"Police",tanker:"Tanker"}[e];t.innerHTML=`<button type="button" class="pick">${Ls[e]}<span><b>0</b><small></small></span><i class="cd" style="width:0"></i></button><button type="button" class="add"></button>`,t.querySelector("small").textContent=n;let s=t.querySelector(".pick"),r=t.querySelector(".add");s.addEventListener("click",()=>{if(e==="tanker"){Mi(un==="tanker"?"select":"tanker");return}aS(e)}),r.addEventListener("click",()=>{if(e==="tanker"){Mi("tanker");return}te.dispatch(e)&&(Vt.siren(),Jt.say(`${Ut[e].name} dispatched.`)),No()}),N0.append(t),Ro[e]={el:t,pick:s,add:r,n:t.querySelector("b"),cd:t.querySelector(".cd")}}No()}var _f={t:"",at:0};function aS(i){let e=te.units.filter(s=>s.type===i);if(!e.length){te.canDispatch(i)==="ok"&&br({text:`No ${Ut[i].plural.toLowerCase()} on scene yet. Press + to dispatch one.`,kind:"info"},5);return}let t=performance.now();e.every(s=>At.has(s.id))&&At.size===e.length&&_f.t===i&&t-_f.at<600&&Rf(e),At.clear();for(let s of e)At.add(s.id);_f={t:i,at:t},Vt.select(i),ds()}function No(){if(te){for(let[i,e]of Object.entries(Ro)){if(i==="tanker"){let a=te.roster.tanker-te.tankerUses,l=te.canDispatch("tanker");e.n.textContent=a,e.add.textContent=te.tankerCd>0?`${Math.ceil(te.tankerCd)} s`:a>0?`$${pn.cost}`:"none",e.add.disabled=l!=="ok",e.pick.disabled=l!=="ok"&&un!=="tanker",e.cd.style.width=te.tankerCd>0?`${(1-te.tankerCd/pn.cooldown)*100}%`:"0",e.el.classList.toggle("armed",un==="tanker"),e.pick.setAttribute("aria-label",`Air tanker: ${a} drops left. ${l==="ok"?"Press to set a drop line":l==="cooldown"?"Reloading":l==="money"?"Not enough budget":"None left"}`);continue}let t=te.units.filter(a=>a.type===i).length,n=te.pending.filter(a=>a.type===i).length;e.n.textContent=t+(n?`+${n}`:"");let s=te.canDispatch(i),r=te.roster[i]-(te.dispatched[i]||0);e.add.disabled=s!=="ok",e.add.textContent=r<=0?"none left":`+ $${Ut[i].cost}`,e.add.setAttribute("aria-label",r<=0?`No more ${Ut[i].plural.toLowerCase()} to call`:`Dispatch a ${Ut[i].name.toLowerCase()} for $${Ut[i].cost}, ${r} on call`),e.pick.setAttribute("aria-label",`${Ut[i].plural}: ${t} on scene. Select them`);let o=te.units.some(a=>a.type===i&&At.has(a.id));e.el.classList.toggle("sel",o)}Ge("#mMoney").textContent=`$${te.money.toLocaleString("en")}`}}function j0(){let i=Ge("#goalList");i.replaceChildren();for(let e of te.goals){let t=document.createElement("li");t.innerHTML="<i></i><span></span>",t.querySelector("span").textContent=e.text,e.primary||t.classList.add("bonus"),i.append(t),e.el=t}Ge("#mRegion").textContent=Qt.season?`Fire Season \xB7 Day ${Qt.day}`:`Mission ${Bs+1} \xB7 ${Qt.region}`,Ge("#mName").textContent=Qt.name}function lS(){let i=0;for(let n of te.goals)n.el&&(n.el.className=(n.primary?"":"bonus ")+(n.state==="ok"?"ok":n.state==="fail"?"fail":""),n.el.querySelector("i").textContent=n.state==="ok"?"\u2713":n.state==="fail"?"\u2717":"",n.primary&&n.state!=="fail"&&i++);let e=te.houses.filter(n=>n.kind!=="barn"&&n.state==="lost").length,t=te.houses.reduce((n,s)=>n+s.residents,0);Ge("#tHomes").innerHTML=`${Ls.house}${te.housesTotal-e}/${te.housesTotal}`,Ge("#tRes").innerHTML=te.residents0?`${Ls.person}${t} home`:"",Ge("#tFire").innerHTML=`${Ls.flame}${te.burningList().length}`,Ge("#goalsCount").textContent=`${i}/${te.goals.filter(n=>n.primary).length}`,Ge("#mClock").textContent=`${bo(te.t)} / ${bo(te.limit)}`}var Co=[];function br(i,e=7){let t=document.createElement("div");for(t.className=i.kind||"info",t.textContent=i.text,i.x!==void 0&&(t.title="Show on the map",t.addEventListener("click",()=>{ht.tx=i.x,ht.ty=i.y})),sl.prepend(t),Co.push({d:t,t:e});sl.children.length>3;)sl.lastChild.remove()}function Os(){return te?te.units.filter(i=>At.has(i.id)):[]}function ds(){for(let n of te.units)n.sel=At.has(n.id);let i=Os();if(_r.hidden=!i.length||wt!=="play",!i.length){un!=="tanker"&&Mi("select"),No();return}let e=n=>i.some(s=>s.type===n),t=e("engine")&&!e("heli")&&!e("crew")?"Spray":e("heli")&&!e("engine")&&!e("crew")?"Drop water":e("crew")&&!e("engine")&&!e("heli")?"Beat out":e("engine")||e("heli")||e("crew")?"Attack":"Evacuate";Ge("#actLabel").textContent=t,_r.querySelector("[data-cmd=line]").hidden=!(e("crew")||e("dozer")),_r.querySelector("[data-cmd=refill]").hidden=!(e("engine")||e("heli")),_r.querySelector("[data-cmd=act]").hidden=!(e("engine")||e("heli")||e("crew")||e("bus")||e("police")),un==="line"&&!(e("crew")||e("dozer"))&&Mi("select"),Q0(),No()}function Q0(){let i=Os();if(i.length)if(i.length===1){let e=i[0];Ge("#selName").textContent=e.name,Ge("#selState").textContent=cS(e)}else{let e={};for(let t of i)e[t.type]=(e[t.type]||0)+1;Ge("#selName").textContent=`${i.length} units`,Ge("#selState").textContent=Object.entries(e).map(([t,n])=>`${n} ${n===1?Ut[t].name.toLowerCase():Ut[t].plural.toLowerCase()}`).join(", ")}}function cS(i){let e=i.job,t=Ut[i.type].water?` \xB7 water ${i.type==="heli"?i.water>=1?"full":"empty":Math.round(i.water)+"%"}`:"",n=i.hp<Ut[i.type].hp?` \xB7 ${Math.round(i.hp/Ut[i.type].hp*100)}% fit`:"";return e?({move:"Moving",return:"Returning to station",refill:i.mode==="fill"?"Refilling":"Going for water",spray:i.spraying>=0?"Spraying":"Moving to spray",fight:i.spraying>=0?"Beating out flames":"Moving to the flames",drop:"Bucket run",line:`Cutting line ${e.k}/${e.cells.length}`,evac:i.mode==="safe"?`Driving ${i.cargo} to safety`:i.mode==="load"?`Loading residents (${i.cargo})`:"Going to collect residents"}[e.kind]||e.kind)+t+n:"Standing by"+t+n}var vf={move:"Tap or click where to go",act:"Tap or click a spot to attack or soak it",line:"Drag along the ground to draw the firebreak",tanker:"Drag across the map to set the retardant line, or tap for a line across the wind"};function Mi(i){if(document.body.classList.toggle("touch",Lo),i==="line"&&!Os().some(e=>e.type==="crew"||e.type==="dozer")&&(br({text:"Select a hand crew or dozer first, then cut a line.",kind:"info"},4),i="select"),i==="tanker"&&te&&te.canDispatch("tanker")!=="ok"){let e=te.canDispatch("tanker");br({text:e==="cooldown"?`The tanker is reloading: ${Math.ceil(te.tankerCd)} s.`:e==="money"?"Not enough budget for a tanker drop.":"No tanker drops left.",kind:"warn"},4),i="select"}un=i;for(let e of _r.querySelectorAll("[data-cmd]"))e.hasAttribute("aria-pressed")&&e.setAttribute("aria-pressed",String(e.dataset.cmd===i));D0.hidden=!vf[i],D0.textContent=(vf[i]||"")+(vf[i]&&!Lo?" \xB7 Esc cancels":""),Ro.tanker&&Ro.tanker.el.classList.toggle("armed",i==="tanker"),Xt.showDrag(null),Xt.showRibbon(null)}function Ns(i){if(!te||wt!=="play")return;let e=[...At];if(i==="move"||i==="act"||i==="line"){Mi(un===i?"select":i),Vt.click();return}if(!e.length)return;te.order(e,i==="return"?"return":i,0,0)&&(Vt.order(),Jt.say(i==="stop"?"Units stopped.":i==="refill"?"Going to refill.":"Recalled to the station."))}function Uh(i,e){let t=[...At];if(!t.length)return;let n;if(un==="move")n=te.order(t,"move",i,e)?["move"]:[];else if(un==="act"){n=[];for(let s of Os()){let r=s.type==="engine"?"spray":s.type==="heli"?"drop":s.type==="crew"?"fight":null;r?(te.order([s.id],r,i,e),n.push(r)):n.push(...te.act([s.id],i,e))}}else n=te.act(t,i,e);if(Mi("select"),n.length){Vt.order(),ni.position.set(i,Xt.V.surf(i,e)+.08,e),ni.visible=!0,ni.userData.t=0,ni.material.color.setHex(n.includes("spray")||n.includes("drop")||n.includes("fight")?16747084:n.includes("evac")?8368895:n.includes("refill")?7328767:8191050);let s={move:"moving",spray:"spraying",drop:"dropping water",fight:"attacking the flames",evac:"evacuating",refill:"refilling"};Jt.say(`Order: ${[...new Set(n)].map(r=>s[r]||r).join(", ")}.`)}}function Rf(i){i.length&&(ht.tx=i.reduce((e,t)=>e+t.x,0)/i.length,ht.ty=i.reduce((e,t)=>e+t.y,0)/i.length)}var Gh=new Ua,Vh=new Ce,vr=new G,U0=new oi(new G(0,1,0),0);function Wh(i,e){return!Xt||!Xt.V?null:(Vh.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Gh.setFromCamera(Vh,ti),Xt.groundAt(Gh.ray))}function Cf(i,e){return Vh.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Gh.setFromCamera(Vh,ti),U0.constant=-ht.gy,Gh.ray.intersectPlane(U0,vr)?{x:vr.x,y:vr.z}:null}function eg(i,e,t){return vr.set(i,t,e).project(ti),{x:(vr.x*.5+.5)*innerWidth,y:(1-(vr.y*.5+.5))*innerHeight,front:vr.z<1}}function tg(i,e,t){let n=null,s=t;for(let r of te.units){let o=eg(r.x,r.y,Xt.V.surf(r.x,r.y)+(r.type==="heli"?r.z:.3));if(!o.front)continue;let a=Math.hypot(o.x-i,o.y-e);a<s&&(s=a,n=r)}return n}var Hi=new Map,Et=null,al=Ge("#boxsel");vi.addEventListener("pointerdown",i=>{if(wt!=="play")return;vi.focus({preventScroll:!0});try{vi.setPointerCapture(i.pointerId)}catch{}if(Hi.set(i.pointerId,{x:i.clientX,y:i.clientY}),i.pointerType!=="mouse"&&!Lo&&(Lo=!0,Mi(un)),Hi.size===2){let[n,s]=[...Hi.values()];Et={kind:"pinch",d0:Math.hypot(n.x-s.x,n.y-s.y)||1,dist0:ht.tdist,mx:(n.x+s.x)/2,my:(n.y+s.y)/2},Xt.showDrag(null),Xt.showRibbon(null),al.hidden=!0;return}if(Hi.size>2)return;let e=Wh(i.clientX,i.clientY),t={sx:i.clientX,sy:i.clientY,lx:i.clientX,ly:i.clientY,moved:!1,t:performance.now(),shift:i.shiftKey};i.pointerType==="mouse"&&i.button===1?Et={kind:"pan",...t,moved:!0}:i.pointerType==="mouse"&&i.button===2?Et={kind:"rclick",...t}:un==="line"?Et={kind:"line",...t,pts:e?[[e.x,e.y]]:[]}:un==="tanker"?Et={kind:"tanker",...t,a:e,b:e}:Et={kind:i.pointerType==="mouse"?"lclick":"tap",...t},i.preventDefault()});vi.addEventListener("pointermove",i=>{let e=Hi.get(i.pointerId);if(!e){i.pointerType==="mouse"&&wt==="play"&&te&&(vi.style.cursor=tg(i.clientX,i.clientY,22)?"pointer":un!=="select"?"crosshair":"default");return}if(e.x=i.clientX,e.y=i.clientY,!Et)return;if(Et.kind==="pinch"){if(Hi.size<2)return;let[s,r]=[...Hi.values()],o=Math.hypot(s.x-r.x,s.y-r.y)||1,a=(s.x+r.x)/2,l=(s.y+r.y)/2;ht.tdist=ht.dist=vt(Et.dist0*(Et.d0/o),12,te.W*1.25),F0(Et.mx,Et.my,a,l),Et.mx=a,Et.my=l;return}let t=i.clientX-Et.sx,n=i.clientY-Et.sy;if(!Et.moved&&Math.hypot(t,n)>(i.pointerType==="mouse"?6:12)&&(Et.moved=!0),Et.kind==="line"){let s=Wh(i.clientX,i.clientY);if(!s)return;let r=Et.pts[Et.pts.length-1];(!r||Math.hypot(s.x-r[0],s.y-r[1])>.6)&&(Et.pts.push([s.x,s.y]),Xt.showDrag(Et.pts))}else if(Et.kind==="tanker"){let s=Wh(i.clientX,i.clientY);if(!s||!Et.a)return;Et.b=s,Xt.showRibbon(Et.a.x,Et.a.y,s.x,s.y,pn.len)}else if(Et.kind==="lclick"&&Et.moved){al.hidden=!1;let s=Math.min(Et.sx,i.clientX),r=Math.min(Et.sy,i.clientY);Object.assign(al.style,{left:s+"px",top:r+"px",width:Math.abs(t)+"px",height:Math.abs(n)+"px"})}else(Et.kind==="tap"||Et.kind==="rclick"||Et.kind==="pan")&&Et.moved&&F0(Et.lx,Et.ly,i.clientX,i.clientY);Et.lx=i.clientX,Et.ly=i.clientY});function F0(i,e,t,n){let s=Cf(i,e),r=Cf(t,n);!s||!r||(ht.tx=ht.x=vt(ht.x+s.x-r.x,0,te.W),ht.ty=ht.y=vt(ht.y+s.y-r.y,0,te.H))}function ng(i){if(!Hi.has(i.pointerId))return;Hi.delete(i.pointerId);let e=Et;if(e&&e.kind==="pinch"){Hi.size||(Et=null);return}if(Et=null,!e||wt!=="play"||i.type==="pointercancel"){al.hidden=!0,Xt.showDrag(null),Xt.showRibbon(null);return}if(e.kind==="line"){if(Xt.showDrag(null),e.pts.length>=2){let s=te.line([...At],e.pts);s&&(Vt.order(),Jt.say(`Firebreak ordered: ${s} cells.`))}else if(e.pts.length===1&&!e.moved)return;Mi("select");return}if(e.kind==="tanker"){if(Xt.showRibbon(null),e.a){let s=e.moved&&e.b?e.b:e.a;te.tanker(e.a.x,e.a.y,s.x,s.y)&&(Vt.tanker(),Jt.say("Air tanker inbound."))}Mi("select"),No();return}if(e.kind==="lclick"&&e.moved){al.hidden=!0;let s=Math.min(e.sx,i.clientX),r=Math.max(e.sx,i.clientX),o=Math.min(e.sy,i.clientY),a=Math.max(e.sy,i.clientY);e.shift||At.clear();for(let l of te.units){let c=eg(l.x,l.y,Xt.V.surf(l.x,l.y)+.3);c.front&&c.x>=s&&c.x<=r&&c.y>=o&&c.y<=a&&At.add(l.id)}At.size&&Vt.select(Os()[0].type),ds();return}if(e.moved)return;let t=tg(i.clientX,i.clientY,e.kind==="tap"?34:24),n=Wh(i.clientX,i.clientY);if(e.kind==="rclick"){n&&Uh(n.x,n.y);return}if(e.kind==="lclick"){if(t&&un==="select"){e.shift?At.has(t.id)?At.delete(t.id):At.add(t.id):(At.clear(),At.add(t.id)),Vt.select(t.type),ds();return}if((un==="move"||un==="act")&&n){Uh(n.x,n.y);return}e.shift||(At.clear(),ds());return}if(t&&un==="select"){At.clear(),At.add(t.id),Vt.select(t.type),ds();return}if(n&&At.size){Uh(n.x,n.y);return}if(n&&!At.size){let s=te.houses.find(r=>r.residents>0&&Math.hypot(r.x-n.x,r.y-n.y)<1.5);br({text:s?"People live here. Select a bus or police car, then tap the house.":"Tap a unit or a card below to select it, then tap where it should go.",kind:"info"},4)}}vi.addEventListener("pointerup",ng);vi.addEventListener("pointercancel",ng);vi.addEventListener("contextmenu",i=>i.preventDefault());vi.addEventListener("wheel",i=>{if(wt!=="play"||!te)return;i.preventDefault();let e=Math.exp(vt(i.deltaY,-120,120)*.0022);ht.tdist=vt(ht.tdist*e,12,te.W*1.25)},{passive:!1});var Gi={},Xh={ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"s2",S:"s2",ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r"};Jt.onKey(i=>{if(!Ge("#missions").hidden&&i.key==="Escape"){Ge("#missions").hidden=!0,wt==="title"&&(Ge("#title").hidden=!1);return}if(Mr){(i.key==="Escape"||i.key==="p"||i.key==="P")&&(i.preventDefault(),Kh());return}if(wt==="brief"&&i.key==="Escape"){Sr();return}if(wt!=="play")return;let e=i.key,t=i.ctrlKey||i.metaKey;if(t&&!/^Digit[1-9]$/.test(i.code))return;if(Xh[e]&&!t){Gi[Xh[e]]=1,i.preventDefault();return}if(/^Digit[1-9]$/.test(i.code)){let s=i.code.slice(5);if(t||i.shiftKey){At.size&&(wf[s]=[...At],br({text:`Group ${s} saved (${At.size} units).`,kind:"info"},3)),i.preventDefault();return}let r=(wf[s]||[]).filter(o=>te.units.some(a=>a.id===o));if(r.length){let o=r.length===At.size&&r.every(a=>At.has(a));At.clear(),r.forEach(a=>At.add(a)),o&&Rf(Os()),Vt.select(Os()[0].type),ds()}return}if(i.repeat)return;if(e===" "){i.preventDefault(),rl(ui?0:zh||1);return}if(e==="+"||e==="="){rl(ui>=4?4:ui===0?zh:ui*2);return}if(e==="-"||e==="_"){rl(ui<=1?ui===0?0:1:ui/2);return}if(e==="Escape"){un!=="select"?Mi("select"):At.size?(At.clear(),ds()):Af();return}if(e==="p"||e==="P"){Af();return}let n=e.toLowerCase();n==="m"?Ns("move"):n==="f"?Ns("act"):n==="l"?Ns("line"):n==="r"?Ns("refill"):n==="b"?Ns("return"):n==="h"?Ns("stop"):n==="t"?Mi(un==="tanker"?"select":"tanker"):n==="c"&&Rf(Os())},{mods:!0});addEventListener("keyup",i=>{Xh[i.key]&&(Gi[Xh[i.key]]=0)});addEventListener("blur",()=>{for(let i in Gi)Gi[i]=0});var O0=0,B0=0,k0=0,z0=0,Fh=new G,ig=new G;function qh(i){if(!te)return;for(let f of te.takeEvents())if(wt!=="title")if(f.type==="msg")wt==="play"&&(br(f,f.kind==="alert"?9:7),Vt.radio(f.kind),f.kind==="alert"&&Jt.say(f.text));else if(f.type==="drop")Vt.drop(),dS(f.x,f.y);else if(f.type==="tanker")Vt.tanker();else if(f.type==="house"&&te.houses[f.id].state==="burning")Vt.house();else if(f.type==="lightning")Vt.thunder(),Jt.reduced||(tl=1);else if(f.type==="spot")Vt.ignite();else if(f.type==="scoop")for(let m=0;m<30;m++)hi.emit(f.x+(tt()-.5),Xt.V.surf(f.x,f.y)+.1,f.y+(tt()-.5),(tt()-.5)*2,2+tt()*2,(tt()-.5)*2,.14,.2,.7,.85,.93,1,.8,-8);else f.type==="arrive"&&Vt.siren();if(wt==="title"&&(te.result||te.t>330)){Df(X0(),-1);for(let f=0;f<600;f++)te.stepOnce()}wt==="play"&&te.result&&!Nf&&(Sf+=i,Sf>2.4&&q0());let e=ht.dist*.9*i;wt==="play"&&(ht.tx=vt(ht.tx+((Gi.r||0)-(Gi.l||0))*e,0,te.W),ht.ty=vt(ht.ty+((Gi.s2||0)-(Gi.u||0))*e,0,te.H)),(wt==="title"||wt==="brief")&&!Jt.reduced&&(ht.orbit+=i*.05),ht.x=vo(ht.x,ht.tx,8,i),ht.y=vo(ht.y,ht.ty,8,i),ht.dist=vo(ht.dist,ht.tdist,8,i),ht.gy=vo(ht.gy,Xt.V.surf(ht.x,ht.y),3,i);let t=ti.aspect<.85,n=ht.dist*(t?1.35:1),s=.98-(ht.dist<25?(25-ht.dist)*.008:0),r=0,o=ht.x,a=ht.y;wt==="title"?(s=.62,r=Math.sin(ht.orbit)*.5+.25,n=te.W*(t?.95:.62),o=te.W*.5,a=te.H*.55):wt==="brief"&&(s=.8,r=Math.sin(ht.orbit*1.6)*.35,n=te.W*(t?1.05:.78),o=te.W*.5,a=te.H*.52),ti.position.set(o+Math.sin(r)*Math.cos(s)*n,ht.gy+Math.sin(s)*n,a+Math.cos(r)*Math.cos(s)*n),ti.lookAt(o,ht.gy,a),ti.updateMatrixWorld(),Fh.setFromMatrixColumn(ti.matrixWorld,0),ig.setFromMatrixColumn(ti.matrixWorld,1);let l=vt(n*.55,14,te.W*.8);bn.target.position.set(o,0,a),bn.position.copy(bn.target.position).addScaledVector(Qb,80);let c=bn.shadow.camera;Math.abs(c.right-l)>l*.06&&(c.left=-l,c.right=l,c.top=l,c.bottom=-l,c.near=1,c.far=200,c.updateProjectionMatrix());let u=te.burningList().length,d=vt(u/500,0,.55);Ph.copy(Tf).lerp(Ao?iS:nS,d),tl>0&&(Ph.lerp(new je(14542591),tl*.6),tl=Math.max(0,tl-i*3)),ii.setClearColor(Ph),Hn.fog.color.copy(Ph),Hn.fog.near=n*1.3,Hn.fog.far=n*3.4+40;let h={unitScale:vt(ht.dist/42,1,2.3),small:Lo&&innerHeight<520,showGauges:!0,protectLodge:(Qt.goals||[]).some(f=>f.kind==="protect")};Xt.update(i,Fs,ti,h),uS(i,h),(k0-=i)<=0&&(k0=.3,fS());for(let f of kh)f.intensity=vo(f.intensity,f.userData.i,3,i)*(.9+.1*Math.sin(Fs*13+f.userData.x)),f.position.set(f.userData.x,Xt.V.surf(f.userData.x,f.userData.y)+2.6,f.userData.y);if(ni.userData.t<.6){ni.userData.t+=i;let f=ni.userData.t/.6;ni.scale.setScalar(1+f*1.6),ni.material.opacity=1-f}else ni.visible=!1;for(let f=Co.length-1;f>=0;f--){let m=Co[f];m.t-=i,m.t<.8&&m.d.classList.add("fade"),m.t<=0&&(m.d.remove(),Co.splice(f,1))}if(wt==="play"&&(O0-=i)<=0&&(O0=.15,hS()),wt==="play"&&(B0-=i)<=0&&(B0=.25,H0.draw(te,sg(),At,Fs)),(z0-=i)<=0){z0=.2;let f=te.units.filter(S=>S.spraying>=0&&S.type==="engine").length,m=te.units.filter(S=>S.type==="heli").length;fs.ambience(wt==="play"||wt==="title"?vt(u/260,0,1)*(wt==="title"?.5:1):0,te.weather.speed,f,m)}}var tl=0;function sg(){let i=[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]].map(([e,t])=>Cf(e,t));return i.every(Boolean)?i.map(e=>[e.x,e.y]):null}function hS(){lS(),No(),At.size&&Q0();for(let t of[...At])te.units.some(n=>n.id===t)||At.delete(t);!At.size&&!_r.hidden&&ds();for(let t of te.units)t.sel=At.has(t.id);let i=te.weather,e=(i.dir*180/Math.PI+90+360)%360;Ge("#dialArrow").style.transform=`rotate(${e.toFixed(1)}deg)`,Ge("#wSpd").textContent=Math.round(i.speed*(1+i.gust)),Ge("#wDir").textContent=`to the ${Mo(i.dir)}`,Ge("#wHum").textContent=i.rain>.05?"Raining":`Humidity ${Math.round(i.hum)}%`,Ge("#wHum").className=i.rain>.05?"rain":"",Ge("#wx").setAttribute("aria-label",`Wind ${Math.round(i.speed)} metres per second blowing to the ${Mo(i.dir)}, humidity ${Math.round(i.hum)} percent${i.rain>.05?", raining":""}`)}function uS(i,e){let t=Xt.V,n=te.W,s=te.map.type,r=te.weather,o=r.speed*(1+r.gust),a=Math.cos(r.dir),l=Math.sin(r.dir);yi.uniforms.uTime.value=Fs,yi.uniforms.uRight.value.set(Fh.x,0,Fh.z).normalize(),yi.uniforms.uWind.value.set(a*o*.05,l*o*.05);for(let M of[_i,Ds,hi])M.uniforms.uRight.value.copy(Fh),M.uniforms.uUp.value.copy(ig),M.uniforms.uTime.value=Fs;let c=sg(),u=0,d=n,h=0,f=te.H;c&&(u=Math.min(...c.map(M=>M[0]))-3,d=Math.max(...c.map(M=>M[0]))+3,h=Math.min(...c.map(M=>M[1]))-4,f=Math.max(...c.map(M=>M[1]))+3);let m=te.burningList();yi.begin();let S=0;for(let M of m){let A=M%n,x=M/n|0;A>=u&&A<=d&&x>=h&&x<=f&&S++}let g=Math.min(1,yi.max/Math.max(1,S*2.4));for(let M of m){if(te.fire[M]!==1)continue;let A=M%n,x=M/n|0;if(A<u||A>d||x<h||x>f)continue;let T=s[M],F=te.heat[M],w=te.crown[M],N=2,D=.85,B=.95,b=0;T===le.BRUSH?(D=1.05,B=1.35):T===le.FOREST?(D=1.15,B=1.8,b=.15,w&&(B=2.9,D=1.4,b=.45)):T===le.HOUSE?(N=3,D=1.35,B=2.3,b=.15):T===le.TOWN&&(D=.7,B=.8);for(let z=0;z<N;z++){if(g<1&&vn(M,z,7)>g)continue;let W=A+.15+vn(M,z,1)*.7,O=x+.15+vn(M,z,2)*.7,V=.7+vn(M,z,3)*.6;if(!yi.add(W,t.surf(W,O)+b*V-.05,O,D*V*(.65+F*.4),B*V*(.3+F*.8),vn(M,z,4)))break}}yi.end();let y=.11*o,v=a*y,E=l*y;if(m.length){let M=Math.min(m.length*.4,90)*i*(_i.max/800);for(;M>0&&!(M<1&&tt()>M);M--){let A=m[tt()*m.length|0];if(te.fire[A]!==1)continue;let x=A%n+.2+tt()*.6,T=(A/n|0)+.2+tt()*.6,F=te.heat[A],w=s[A]===le.FOREST||s[A]===le.HOUSE,N=Ao?.2+tt()*.1:.46+tt()*.2,D=Ao?.06:.02;_i.emit(x,t.surf(x,T)+(w?1.4:.7),T,v*.5,.8+tt()*.7+F*.5,E*.5,1+F*.6,.75+tt()*.45,6+tt()*4,N+D,N,N-D,Ao?.5:.44,.08,.3),(F>.8||te.crown[A])&&tt()<.5&&Ds.emit(x,t.surf(x,T)+.6,T,v*.6+(tt()-.5),1.4+tt()*2.2,E*.6+(tt()-.5),.09+tt()*.07,-.02,1+tt()*1.6,1,.55,.16,1,-.4,.6)}}for(let M of te.embers){let A=M.t/M.T,x=M.x0+(M.x1-M.x0)*A,T=M.y0+(M.y1-M.y0)*A,F=t.surf(x,T)+.6+Math.sin(Math.PI*A)*(1.5+M.T*1.2);Ds.emit(x,F,T,0,0,0,.26,-.2,.35,1,.62,.2,1)}for(let M of te.units){let A=t.surf(M.x,M.y),x=s[te.cellOf(M.x,M.y)]===le.ROAD;if(M.spraying>=0&&M.type==="engine"){let T=M.x+Math.cos(M.hd)*.25,F=M.y+Math.sin(M.hd)*.25,w=A+.62*e.unitScale;for(let N=0;N<Math.ceil(i*160);N++){let D=M.sprayX+(tt()-.5)*1.2,B=M.sprayY+(tt()-.5)*1.2,b=.5+tt()*.12,z=t.surf(D,B)+.1;hi.emit(T,w,F,(D-T)/b,(z-w+4.5*b*b)/b,(B-F)/b,.09+tt()*.07,.25,b,.82,.92,1,.85,-9)}te.fire[M.spraying]===1&&tt()<i*14&&_i.emit(M.sprayX,t.surf(M.sprayX,M.sprayY)+.4,M.sprayY,v*.4,1+tt(),E*.4,.6,.9,2.2,.9,.92,.95,.45,.1,.5)}else M.spraying>=0&&M.type==="crew"&&tt()<i*10&&(_i.emit(M.sprayX+(tt()-.5)*.6,t.surf(M.sprayX,M.sprayY)+.2,M.sprayY+(tt()-.5)*.6,0,.8,0,.35,.6,1.4,.5,.46,.42,.5,.2,1),tt()<.2&&Vt.chop());if(M.cutting&&tt()<i*(M.type==="dozer"?22:8)&&hi.emit(M.x+(tt()-.5)*.5,A+.15,M.y+(tt()-.5)*.5,(tt()-.5)*1.5,.8+tt(),(tt()-.5)*1.5,.22,.7,.7,.62,.5,.34,.6,-1,1.5),M.moving&&M.type!=="heli"&&!x&&M.type!=="crew"&&tt()<i*12&&hi.emit(M.x-Math.cos(M.hd)*.4,A+.12,M.y-Math.sin(M.hd)*.4,tt()-.5,.5+tt()*.4,tt()-.5,.2,.8,.8,.72,.62,.46,.45,-.5,1.5),M.type==="heli"&&M.z<2.6&&tt()<i*16){let T=tt()*6.28,F=s[te.cellOf(M.x,M.y)]===le.WATER;hi.emit(M.x+Math.cos(T)*.6,A+.08,M.y+Math.sin(T)*.6,Math.cos(T)*2.4,.3,Math.sin(T)*2.4,.18,.6,.6,F?.85:.72,F?.93:.62,F?1:.46,.5,-.5,2)}}for(let M of te.planes)if(M.dropping)for(let A=0;A<Math.ceil(i*260);A++){let x=M.x0+M.dx*(M.s-tt()*.8)+(tt()-.5)*.8,T=M.y0+M.dy*(M.s-tt()*.8)+(tt()-.5)*.8,F=t.surf(x,T);hi.emit(x,F+2.9,T,M.dx*3,-2-tt()*2,M.dy*3,.2+tt()*.15,.7,.85,.86,.26,.22,.78,-4,1.2)}if(tt()<i*6){let M=tt()*te.N|0;if(t.smoulder[M]>.3){let A=M%n+.5,x=(M/n|0)+.5;_i.emit(A,t.surf(A,x)+.1,x,v*.3,.4,E*.3,.3,.4,3,.55,.53,.5,.25,.05,.4)}}let _=(M,A)=>t.surf(M,A);_i.update(i,v,E),Ds.update(i,v*1.5,E*1.5),hi.update(i,v*.3,E*.3,_),Eo.mesh.visible=r.rain>.02,Eo.uniforms.uAmount.value=r.rain,Eo.uniforms.uTime.value=Fs,Eo.uniforms.uCenter.value.set(ht.x,ht.gy,ht.y),Eo.uniforms.uWind.value.set(v,E)}function dS(i,e){let t=Xt.V,n=t.surf(i,e);for(let s=0;s<140;s++){let r=tt()*6.28,o=tt()*.6;hi.emit(i+Math.cos(r)*o,n+2.2+tt()*.8,e+Math.sin(r)*o,Math.cos(r)*(1+tt()*2.5),-1-tt()*3,Math.sin(r)*(1+tt()*2.5),.16+tt()*.12,.5,.6+tt()*.4,.82,.92,1,.85,-7)}for(let s=0;s<14;s++){let r=tt()*6.28,o=tt()*2;_i.emit(i+Math.cos(r)*o,n+.3,e+Math.sin(r)*o,Math.cos(r)*.8,.6+tt()*.6,Math.sin(r)*.8,.8,1.1,2.4,.92,.94,.96,.5,.1,.6)}}function fS(){let i=te.burningList(),e=new Uint8Array(i.length),t=G0[Us];for(let n=0;n<kh.length;n++){let s=kh[n];if(n>=t.lights||!i.length){s.userData.i=0;continue}let r=-1,o=0;for(let h=0;h<i.length;h+=Math.max(1,i.length/200|0))!e[h]&&te.heat[i[h]]>o&&(o=te.heat[i[h]],r=h);if(r<0){s.userData.i=0;continue}let a=te.cx(i[r]),l=te.cy(i[r]),c=0,u=0,d=0;for(let h=0;h<i.length;h++){let f=te.cx(i[h]),m=te.cy(i[h]);Math.abs(f-a)<9&&Math.abs(m-l)<9&&(c+=f,u+=m,d++,e[h]=1)}s.userData.x=c/d,s.userData.y=u/d,s.userData.i=Math.min(70,8+d*1.6)*(Ao?1.7:1)}}var Do=!1,If=0,Io=0,Mf=0,Lh=0,nl=0,Nh=0,Pf=0,Oh=0;function rg(i){if(!te||te.result)return;let e=wt==="play"?ui:wt==="title"?2:0;if(!e)return;il+=i*e;let t=0;for(;il>=Dt&&t<20;)te.stepOnce(),Dh&&Hh.tick(),il-=Dt,t++;t>=20&&(il=0)}function Po(){ii.info.reset(),ii.render(Hn,ti)}function og(i){if(Io=0,!Do)return;if(!Xt){Do=!1;return}let e=i-(If||i);If=i;let t=Math.min(.05,e/1e3);Fs+=t,rg(t),qh(t),Po(),++Mf===2&&Jt.ready(),!P0&&Us<2&&Mf>3&&(Nh=e>100?Nh+1:0,Nh>=3&&(Us++,bf(),Nh=0,Lh=0,nl=0)),!P0&&Us<2&&Mf>60&&(Lh+=e/1e3,nl++,nl>=120&&(Lh/nl>1/45&&(Us++,bf()),Lh=0,nl=0)),Pf+=e/1e3,Oh++,Io=requestAnimationFrame(og)}function Zh(){Do||(Do=!0,If=0,Io=requestAnimationFrame(og))}function ol(){Do=!1,Io&&cancelAnimationFrame(Io),Io=0}Jt.onPause(()=>{ol(),fs.suspend();for(let i in Gi)Gi[i]=0});Jt.onResume(()=>{fs.resume(),Mr||Zh()});fs.setBlocked(()=>Jt.paused());document.body.classList.toggle("touch",Lo);Yh&&(Ge("#keys").textContent="Tap a unit, then tap where it should go \xB7 pinch to zoom \xB7 drag to look around");(async()=>(Xt=_0(Hn,await eS),bf(),Sr(),qh(.016),ii.compile(Hn,ti),Zh(),jb&&pS()))();function pS(){let i=()=>{if(!te)return{state:wt};let e=te.counts2();return{state:wt,mission:Qt&&Qt.id,t:te.t,result:te.result,reason:te.reason,stars:te.stars,money:te.money,spent:te.spent,...e,houses:te.housesTotal,lost:te.houses.filter(t=>t.kind!=="barn"&&t.state==="lost").length,residentsHome:te.houses.reduce((t,n)=>t+n.residents,0),evacuated:te.evacuated,caught:te.caught,units:te.units.map(t=>({id:t.id,type:t.type,x:+t.x.toFixed(2),y:+t.y.toFixed(2),water:+t.water.toFixed(1),hp:Math.round(t.hp),job:t.job?t.job.kind:null,mode:t.mode})),weather:{...te.weather},goals:te.goals.map(t=>({kind:t.kind,state:t.state,primary:t.primary})),nan:te.check(),fx:{flames:yi.count,flamesMax:yi.max,smoke:_i.count,smokeMax:_i.max,glow:Ds.count,glowMax:Ds.max,drops:hi.count,dropsMax:hi.max,units3d:Xt.V?Xt.V.units.size:0},quality:Us,speed:ui,mode:un}};window.__wc={CAMPAIGN:hn,seasonMission:xh,snap:i,get sim(){return te},get state(){return wt},get quality(){return Us},get commander(){return Hh},start(e){let t=typeof e=="number"?e:hn.findIndex(s=>s.id===e),n=typeof e=="object"?e:hn[t];return ks(n,typeof e=="object"?-1:t),Ef(),i()},brief(e){typeof e!="number"&&(e=hn.findIndex(t=>t.id===e)),ks(hn[e],e)},startMission:Ef,toTitle:Sr,openMissions:$h,showOver:()=>{te.result&&q0()},step(e){ol();let t=Math.round(e/Dt);for(let n=0;n<t&&!te.result;n++)te.stepOnce(),Dh&&Hh.tick();return qh(.016),Po(),i()},frames(e=10,t=1/30){ol();for(let n=0;n<e;n++)Fs+=t,rg(t),qh(t),Po();return i()},set commanderOn(e){Dh=e},get commanderOn(){return Dh},select(e){At.clear(),e.forEach(t=>At.add(t)),ds()},orderAt:Uh,setMode:Mi,command:Ns,setSpeed:rl,cam:ht,render:Po,resume(){Zh()},halt:ol,scene:Hn,get view(){return Xt},fps(){let e=Oh?Oh/Pf:0;return Pf=0,Oh=0,e},info(){let e=ii.info.render;return{calls:e.calls,triangles:e.triangles,geometries:ii.info.memory.geometries,textures:ii.info.memory.textures}},save:mn,persist:W0,unlockedCount:Lf,headless(e,t={}){let n=gh(e),s=t.commander?Ih(n):null,r=t.sec??1e9;for(;!n.result&&n.t<r;)n.stepOnce(),s&&s.tick();let o=n.counts2();return{result:n.result,reason:n.reason,stars:n.stars,t:n.t,hash:n.hash(),nan:n.check(),stats:n.summary(),...o,residents0:n.residents0,units:n.units.length,peak:n.peakBurning,embersMax:40}},createSim:gh,createCommander:Ih}}})();
